// Mock data for YouTube clone

export const mockVideos = [
  {
    id: '1',
    title: 'Building a React App from Scratch - Complete Tutorial',
    description: 'Learn how to build a modern React application from the ground up with hooks, routing, and state management.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&h=360&fit=crop',
    duration: '25:43',
    views: '1.2M',
    uploadDate: '2 days ago',
    channel: {
      id: 'ch1',
      name: 'Tech Academy',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&face=center',
      subscribers: '2.3M',
      verified: true
    },
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    likes: 45000,
    dislikes: 1200,
    comments: 2300
  },
  {
    id: '2',
    title: 'JavaScript ES6+ Features You Must Know',
    description: 'Explore the latest JavaScript features including arrow functions, destructuring, async/await, and more.',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=640&h=360&fit=crop',
    duration: '18:30',
    views: '856K',
    uploadDate: '5 days ago',
    channel: {
      id: 'ch2',
      name: 'Code Masters',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c2dd?w=40&h=40&fit=crop&face=center',
      subscribers: '1.8M',
      verified: true
    },
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    likes: 32000,
    dislikes: 800,
    comments: 1500
  },
  {
    id: '3',
    title: 'CSS Grid Layout - Complete Guide',
    description: 'Master CSS Grid layout with practical examples and real-world use cases.',
    thumbnail: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=640&h=360&fit=crop',
    duration: '32:15',
    views: '2.1M',
    uploadDate: '1 week ago',
    channel: {
      id: 'ch3',
      name: 'Design Pros',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&face=center',
      subscribers: '950K',
      verified: false
    },
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    likes: 68000,
    dislikes: 2100,
    comments: 4200
  },
  {
    id: '4',
    title: 'Node.js REST API with MongoDB',
    description: 'Build a complete REST API using Node.js, Express, and MongoDB with authentication.',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=640&h=360&fit=crop',
    duration: '45:20',
    views: '3.4M',
    uploadDate: '2 weeks ago',
    channel: {
      id: 'ch4',
      name: 'Backend Guru',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&face=center',
      subscribers: '4.2M',
      verified: true
    },
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    likes: 125000,
    dislikes: 3500,
    comments: 8700
  },
  {
    id: '5',
    title: 'Python Machine Learning Basics',
    description: 'Introduction to machine learning with Python using scikit-learn and pandas.',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=640&h=360&fit=crop',
    duration: '28:45',
    views: '1.8M',
    uploadDate: '3 days ago',
    channel: {
      id: 'ch5',
      name: 'AI Learning Hub',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&face=center',
      subscribers: '3.1M',
      verified: true
    },
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    likes: 87000,
    dislikes: 2200,
    comments: 5400
  },
  {
    id: '6',
    title: 'Docker for Beginners - Complete Course',
    description: 'Learn Docker containerization from basics to advanced deployment strategies.',
    thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=640&h=360&fit=crop',
    duration: '1:15:30',
    views: '920K',
    uploadDate: '1 day ago',
    channel: {
      id: 'ch6',
      name: 'DevOps Central',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&face=center',
      subscribers: '1.5M',
      verified: true
    },
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    likes: 34000,
    dislikes: 900,
    comments: 2800
  }
];

export const mockComments = [
  {
    id: 'c1',
    videoId: '1',
    user: {
      name: 'John Developer',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=40&h=40&fit=crop&face=center'
    },
    text: 'This is an amazing tutorial! Really helped me understand React hooks better.',
    timestamp: '2 hours ago',
    likes: 45,
    replies: [
      {
        id: 'r1',
        user: {
          name: 'Sarah Code',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c2dd?w=40&h=40&fit=crop&face=center'
        },
        text: 'I agree! The explanation was very clear.',
        timestamp: '1 hour ago',
        likes: 12
      }
    ]
  },
  {
    id: 'c2',
    videoId: '1',
    user: {
      name: 'Mike Frontend',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&face=center'
    },
    text: 'Could you make a follow-up video about Redux integration?',
    timestamp: '5 hours ago',
    likes: 23,
    replies: []
  }
];

export const mockUser = {
  id: 'user1',
  name: 'Current User',
  email: 'user@example.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&face=center',
  subscribedChannels: ['ch1', 'ch2', 'ch4'],
  likedVideos: ['1', '3', '5'],
  watchHistory: ['1', '2', '3'],
  playlists: [
    {
      id: 'pl1',
      name: 'Web Development',
      videos: ['1', '2', '3'],
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=320&h=180&fit=crop'
    }
  ]
};

export const mockChannels = [
  {
    id: 'ch1',
    name: 'Tech Academy',
    description: 'Learn programming and web development with our comprehensive tutorials.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&face=center',
    banner: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=1200&h=300&fit=crop',
    subscribers: '2.3M',
    totalViews: '45M',
    joinDate: 'Jan 2020',
    verified: true,
    videos: ['1']
  }
];

export const mockSearchResults = [
  ...mockVideos.slice(0, 3),
  {
    id: '7',
    title: 'Advanced React Patterns',
    description: 'Explore advanced React patterns including render props, HOCs, and compound components.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&h=360&fit=crop',
    duration: '42:18',
    views: '678K',
    uploadDate: '4 days ago',
    channel: {
      id: 'ch1',
      name: 'Tech Academy',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&face=center',
      subscribers: '2.3M',
      verified: true
    },
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    likes: 28000,
    dislikes: 650,
    comments: 1800
  }
];