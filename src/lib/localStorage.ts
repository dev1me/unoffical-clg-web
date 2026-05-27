// localStorage-based database and authentication system
export interface User {
  id: string;
  email: string;
  username: string;
  password: string; // In real app, this would be hashed
  photoURL?: string;
  branch: string;
  year: number;
  interests: string[];
  roles: string[];
  bio: string;
  createdAt: number;
  updatedAt: number;
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  category: 'Exam' | 'Event' | 'General';
  date: number;
  postedBy: string;
  postedByName: string;
  createdAt: number;
  updatedAt: number;
}

export interface ForumTopic {
  id: string;
  title: string;
  description: string;
  author: string;
  authorName: string;
  timestamp: number;
  upvotes: number;
  downvotes: number;
  replyCount: number;
  tags: string[];
}

export interface ForumReply {
  id: string;
  topicId: string;
  content: string;
  author: string;
  authorName: string;
  timestamp: number;
  upvotes: number;
  downvotes: number;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'pdf' | 'link' | 'document';
  url: string;
  tags: string[];
  subject: string;
  uploadedBy: string;
  uploaderName: string;
  downloadCount: number;
  createdAt: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: number;
  endDate?: number;
  location: string;
  club: string;
  organizer: string;
  organizerName: string;
  maxAttendees?: number;
  rsvpCount: number;
  imageUrl?: string;
  createdAt: number;
}

export interface RSVP {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  status: 'going' | 'interested' | 'not_going';
  timestamp: number;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  description: string;
  price?: number;
  category: string;
  condition: 'new' | 'like_new' | 'good' | 'fair' | 'poor';
  images: string[];
  sellerId: string;
  sellerName: string;
  sellerContact: string;
  status: 'available' | 'pending' | 'sold' | 'reserved';
  createdAt: number;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  description: string;
  website?: string;
  createdAt: number;
}

export interface PlacementOpportunity {
  id: string;
  companyId: string;
  companyName: string;
  role: string;
  package: string;
  eligibility: string;
  description: string;
  requirements: string[];
  applicationDeadline: number;
  interestedStudents: string[];
  createdAt: number;
}

// Database operations
class LocalStorageDB {
  private getCollection<T>(collectionName: string): T[] {
    const data = localStorage.getItem(collectionName);
    return data ? JSON.parse(data) : [];
  }

  private setCollection<T>(collectionName: string, data: T[]): void {
    localStorage.setItem(collectionName, JSON.stringify(data));
  }

  // Generic CRUD operations
  create<T extends { id: string }>(collectionName: string, item: T): T {
    const collection = this.getCollection<T>(collectionName);
    collection.push(item);
    this.setCollection(collectionName, collection);
    return item;
  }

  read<T>(collectionName: string): T[] {
    return this.getCollection<T>(collectionName);
  }

  readById<T extends { id: string }>(collectionName: string, id: string): T | null {
    const collection = this.getCollection<T>(collectionName);
    return collection.find(item => item.id === id) || null;
  }

  update<T extends { id: string }>(collectionName: string, id: string, updates: Partial<T>): T | null {
    const collection = this.getCollection<T>(collectionName);
    const index = collection.findIndex(item => item.id === id);
    if (index !== -1) {
      collection[index] = { ...collection[index], ...updates };
      this.setCollection(collectionName, collection);
      return collection[index];
    }
    return null;
  }

  delete<T extends { id: string }>(collectionName: string, id: string): boolean {
    const collection = this.getCollection<T>(collectionName);
    const index = collection.findIndex(item => item.id === id);
    if (index !== -1) {
      collection.splice(index, 1);
      this.setCollection(collectionName, collection);
      return true;
    }
    return false;
  }

  // Query operations
  query<T>(collectionName: string, predicate: (item: T) => boolean): T[] {
    const collection = this.getCollection<T>(collectionName);
    return collection.filter(predicate);
  }
}

// Authentication operations
class LocalStorageAuth {
  private currentUserKey = 'currentUser';
  private usersCollection = 'users';

  getCurrentUser(): User | null {
    const userData = localStorage.getItem(this.currentUserKey);
    return userData ? JSON.parse(userData) : null;
  }

  setCurrentUser(user: User | null): void {
    if (user) {
      localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    } else {
      localStorage.removeItem(this.currentUserKey);
    }
  }

  signup(email: string, password: string, profileData: Omit<User, 'id' | 'email' | 'password' | 'createdAt' | 'updatedAt' | 'roles'>): Promise<User> {
    return new Promise((resolve, reject) => {
      const users = db.read<User>(this.usersCollection);
      
      // Check if user already exists
      if (users.find(u => u.email === email || u.username === profileData.username)) {
        reject(new Error('User with this email or username already exists'));
        return;
      }

      const newUser: User = {
        id: Date.now().toString(),
        email,
        password, // In real app, this would be hashed
        ...profileData,
        roles: email === 'dev@college.edu' ? ['admin', 'student'] : ['student'],
        createdAt: Date.now(),
        updatedAt: Date.now()
      };

      db.create(this.usersCollection, newUser);
      this.setCurrentUser(newUser);
      resolve(newUser);
    });
  }

  login(email: string, password: string): Promise<User> {
    return new Promise((resolve, reject) => {
      const users = db.read<User>(this.usersCollection);
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        this.setCurrentUser(user);
        resolve(user);
      } else {
        reject(new Error('Invalid email or password'));
      }
    });
  }

  loginWithGoogle(): Promise<User> {
    return new Promise((resolve) => {
      // Mock Google login
      const mockGoogleUser: User = {
        id: Date.now().toString(),
        email: 'google.user@gmail.com',
        username: 'GoogleUser',
        password: 'google-auth',
        photoURL: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        branch: 'Computer Science Engineering',
        year: 2,
        interests: ['Technology', 'Programming'],
        roles: ['student'],
        bio: 'Signed in with Google',
        createdAt: Date.now(),
        updatedAt: Date.now()
      };

      // Check if Google user already exists
      const users = db.read<User>(this.usersCollection);
      let existingUser = users.find(u => u.email === mockGoogleUser.email);
      
      if (!existingUser) {
        existingUser = db.create(this.usersCollection, mockGoogleUser);
      }

      this.setCurrentUser(existingUser);
      resolve(existingUser);
    });
  }

  logout(): Promise<void> {
    return new Promise((resolve) => {
      this.setCurrentUser(null);
      resolve();
    });
  }

  updateProfile(updates: Partial<User>): Promise<User> {
    return new Promise((resolve, reject) => {
      const currentUser = this.getCurrentUser();
      if (!currentUser) {
        reject(new Error('No user logged in'));
        return;
      }

      const updatedUser = db.update(this.usersCollection, currentUser.id, {
        ...updates,
        updatedAt: Date.now()
      });

      if (updatedUser) {
        this.setCurrentUser(updatedUser);
        resolve(updatedUser);
      } else {
        reject(new Error('Failed to update profile'));
      }
    });
  }

  resetPassword(email: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const users = db.read<User>(this.usersCollection);
      const user = users.find(u => u.email === email);
      
      if (user) {
        // In a real app, this would send an email
        console.log(`Password reset email sent to ${email}`);
        resolve();
      } else {
        reject(new Error('No user found with this email address'));
      }
    });
  }
}

// Export instances
export const db = new LocalStorageDB();
export const auth = new LocalStorageAuth();

// Utility functions
export const generateId = (): string => Date.now().toString() + Math.random().toString(36).substr(2, 9);

// Initialize with some demo data if empty
export const initializeDemoData = (): void => {
  // Only initialize if no data exists
  if (db.read<User>('users').length === 0) {
    // Create admin user
    const adminUser: User = {
      id: '1',
      email: 'dev@college.edu',
      username: 'Dev',
      password: 'admin123',
      photoURL: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      branch: 'Computer Science Engineering',
      year: 4,
      interests: ['Web Development', 'AI/ML', 'System Design'],
      roles: ['admin', 'student'],
      bio: 'Full-stack developer and college portal creator',
      createdAt: Date.now() - 86400000,
      updatedAt: Date.now()
    };

    db.create('users', adminUser);
  }
};
