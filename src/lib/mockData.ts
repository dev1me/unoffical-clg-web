import { User, Notice, ForumCategory, ForumThread, Resource, Event } from '../types';

export const currentUser: User = {
  uid: 'user-1',
  email: 'john.doe@college.edu',
  name: 'John Doe',
  photoURL: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  branch: 'CSE',
  year: 3,
  interests: ['Web Development', 'AI/ML', 'Data Structures'],
  roles: ['student'],
  bio: 'Passionate about technology and innovation. Love coding and exploring new frameworks.',
  createdAt: Date.now() - 86400000 * 30,
  updatedAt: Date.now()
};

export const mockNotices: Notice[] = [
  {
    id: 'n1',
    title: 'Mid-Semester Exam Schedule Released',
    body: '# Mid-Semester Examinations\n\nDear Students,\n\nThe mid-semester examination schedule has been released. Please check the following details:\n\n## Important Dates\n- **Exam Period**: March 15-25, 2024\n- **Time**: 9:00 AM - 12:00 PM\n- **Hall Ticket**: Download from student portal\n\n## Preparation Guidelines\n- Arrive 30 minutes before exam\n- Bring valid ID card\n- Only blue/black pens allowed\n\nGood luck with your preparations!',
    scope: { branch: 'CSE', year: [2, 3], global: false },
    attachments: [],
    authorId: 'admin-1',
    authorName: 'Academic Office',
    createdAt: Date.now() - 3600000,
    updatedAt: Date.now() - 3600000,
    reactions: { like: 45, helpful: 32 }
  },
  {
    id: 'n2',
    title: 'Annual Tech Fest 2024 - TechnoVibe',
    body: '# TechnoVibe 2024 🚀\n\nGet ready for the most exciting tech fest of the year!\n\n## Event Highlights\n- **Hackathon**: 48-hour coding marathon\n- **Tech Talks**: Industry experts sharing insights\n- **Innovation Expo**: Student project showcase\n- **Workshops**: Hands-on learning sessions\n\n## Dates & Venue\n- **When**: April 10-12, 2024\n- **Where**: Main Campus Ground\n- **Registration**: Opens March 20, 2024\n\nPrizes worth ₹5,00,000 up for grabs!',
    scope: { global: true },
    attachments: [],
    authorId: 'admin-1',
    authorName: 'Event Committee',
    createdAt: Date.now() - 7200000,
    updatedAt: Date.now() - 7200000,
    reactions: { like: 128, excited: 89, fire: 56 }
  },
  {
    id: 'n3',
    title: 'Library Timing Update',
    body: 'The central library will remain open 24/7 during the examination period (March 10-30). Students can access study halls and reference materials round the clock.',
    scope: { global: true },
    attachments: [],
    authorId: 'admin-2',
    authorName: 'Library Administration',
    createdAt: Date.now() - 10800000,
    updatedAt: Date.now() - 10800000,
    reactions: { helpful: 67, like: 34 }
  }
];

export const forumCategories: ForumCategory[] = [
  {
    id: 'general',
    name: 'General Discussion',
    description: 'General topics and college life discussions',
    color: 'bg-blue-500',
    threadCount: 156
  },
  {
    id: 'academics',
    name: 'Academics',
    description: 'Course discussions, study tips, and academic help',
    color: 'bg-green-500',
    threadCount: 234
  },
  {
    id: 'placements',
    name: 'Placements & Internships',
    description: 'Job opportunities, interview experiences, and career guidance',
    color: 'bg-purple-500',
    threadCount: 89
  },
  {
    id: 'technical',
    name: 'Technical Discussions',
    description: 'Programming, projects, and technical queries',
    color: 'bg-orange-500',
    threadCount: 178
  },
  {
    id: 'events',
    name: 'Events & Activities',
    description: 'College events, festivals, and extracurricular activities',
    color: 'bg-pink-500',
    threadCount: 67
  }
];

export const mockThreads: ForumThread[] = [
  {
    id: 't1',
    categoryId: 'technical',
    title: 'Best Resources for Learning React.js in 2024?',
    authorId: 'user-2',
    authorName: 'Alice Smith',
    tags: ['react', 'frontend', 'javascript'],
    postCount: 23,
    lastActivity: Date.now() - 1800000,
    createdAt: Date.now() - 86400000,
    isPinned: false
  },
  {
    id: 't2',
    categoryId: 'academics',
    title: 'Data Structures Mid-Sem Preparation Strategy',
    authorId: 'user-3',
    authorName: 'Bob Johnson',
    tags: ['dsa', 'exam', 'preparation'],
    postCount: 45,
    lastActivity: Date.now() - 900000,
    createdAt: Date.now() - 172800000,
    isPinned: true
  },
  {
    id: 't3',
    categoryId: 'placements',
    title: 'Google Software Engineer Interview Experience',
    authorId: 'user-4',
    authorName: 'Carol Wilson',
    tags: ['google', 'interview', 'sde'],
    postCount: 67,
    lastActivity: Date.now() - 3600000,
    createdAt: Date.now() - 259200000,
    isPinned: false
  }
];

export const mockResources: Resource[] = [
  {
    id: 'r1',
    title: 'Data Structures and Algorithms Complete Notes',
    description: 'Comprehensive notes covering all major data structures and algorithms with examples and time complexity analysis.',
    tags: ['DSA', 'Computer Science', 'Algorithms'],
    fileUrl: '#',
    uploaderId: 'user-5',
    uploaderName: 'Dr. Sarah Lee',
    size: 15728640,
    mime: 'application/pdf',
    downloadCount: 1247,
    createdAt: Date.now() - 604800000
  },
  {
    id: 'r2',
    title: 'Web Development Bootcamp Materials',
    description: 'Complete course materials for full-stack web development including HTML, CSS, JavaScript, React, and Node.js.',
    tags: ['Web Development', 'HTML', 'CSS', 'JavaScript', 'React'],
    fileUrl: '#',
    uploaderId: 'user-6',
    uploaderName: 'Mark Davis',
    size: 45097728,
    mime: 'application/zip',
    downloadCount: 892,
    createdAt: Date.now() - 1209600000
  },
  {
    id: 'r3',
    title: 'Machine Learning Cheat Sheet',
    description: 'Quick reference guide for machine learning algorithms, formulas, and implementation tips.',
    tags: ['Machine Learning', 'AI', 'Cheat Sheet'],
    fileUrl: '#',
    uploaderId: 'user-7',
    uploaderName: 'Emma Chen',
    size: 3145728,
    mime: 'application/pdf',
    downloadCount: 2156,
    createdAt: Date.now() - 1814400000
  }
];

export const mockEvents: Event[] = [
  {
    id: 'e1',
    title: 'Hackathon 2024: Build the Future',
    description: 'Join us for an exciting 48-hour hackathon where you can showcase your coding skills and build innovative solutions.',
    start: Date.now() + 604800000,
    end: Date.now() + 777600000,
    location: 'Computer Lab Complex',
    clubId: 'tech-club',
    clubName: 'Tech Innovation Club',
    organizerId: 'org-1',
    organizerName: 'Tech Club Committee',
    limits: 200,
    rsvpCount: 156,
    createdAt: Date.now() - 86400000
  },
  {
    id: 'e2',
    title: 'Career Guidance Workshop',
    description: 'Interactive workshop on resume building, interview skills, and career planning with industry professionals.',
    start: Date.now() + 259200000,
    end: Date.now() + 273600000,
    location: 'Main Auditorium',
    organizerId: 'org-2',
    organizerName: 'Placement Cell',
    limits: 500,
    rsvpCount: 342,
    createdAt: Date.now() - 172800000
  }
];