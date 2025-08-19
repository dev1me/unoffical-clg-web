export interface User {
  uid: string;
  email: string;
  name: string;
  photoURL: string;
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
  body: string;
  scope: {
    branch?: string;
    year?: number[];
    global: boolean;
  };
  attachments: string[];
  authorId: string;
  authorName: string;
  createdAt: number;
  updatedAt: number;
  reactions: { [key: string]: number };
}

export interface ForumCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  threadCount: number;
}

export interface ForumThread {
  id: string;
  categoryId: string;
  title: string;
  authorId: string;
  authorName: string;
  tags: string[];
  postCount: number;
  lastActivity: number;
  createdAt: number;
  isPinned: boolean;
}

export interface ForumPost {
  id: string;
  threadId: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: number;
  likes: number;
  isAnswered: boolean;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  tags: string[];
  fileUrl: string;
  uploaderId: string;
  uploaderName: string;
  size: number;
  mime: string;
  downloadCount: number;
  createdAt: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  start: number;
  end: number;
  location: string;
  clubId?: string;
  clubName?: string;
  organizerId: string;
  organizerName: string;
  limits?: number;
  rsvpCount: number;
  createdAt: number;
}

export interface RSVP {
  eventId: string;
  userId: string;
  status: 'going' | 'maybe' | 'not_going';
  timestamp: number;
}