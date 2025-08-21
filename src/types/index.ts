export interface User {
  uid: string;
  email: string;
  username: string; // Changed from name to username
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
  status: 'available' | 'sold' | 'reserved';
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

export interface MapLocation {
  id: string;
  name: string;
  type: 'library' | 'lab' | 'hostel' | 'cafeteria' | 'admin' | 'sports' | 'other';
  coordinates: {
    x: number;
    y: number;
  };
  description: string;
  facilities: string[];
  openHours?: string;
  contact?: string;
}

export interface Vote {
  id: string;
  topicId: string;
  userId: string;
  type: 'upvote' | 'downvote';
  timestamp: number;
}