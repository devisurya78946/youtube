// App Constants
export const APP_NAME = 'YouTube Clone';
export const API_ENDPOINTS = {
  AUTH: '/auth',
  VIDEOS: '/videos',
  USERS: '/users',
  CHANNELS: '/channels',
  COMMENTS: '/comments',
};

// Video Categories
export const VIDEO_CATEGORIES = [
  'All',
  'Music',
  'Gaming',
  'News',
  'Live',
  'Sports',
  'Learning',
  'Fashion',
  'Comedy',
  'Tech',
  'Cooking',
  'Travel',
  'Science',
  'Entertainment',
  'Film & Animation',
  'Autos & Vehicles',
  'Pets & Animals',
];

// File Upload Constants
export const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
export const ALLOWED_VIDEO_TYPES = [
  'video/mp4',
  'video/avi',
  'video/mov',
  'video/wmv',
  'video/flv',
  'video/webm',
];

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
];

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const VIDEO_GRID_SIZES = {
  MOBILE: 1,
  TABLET: 2,
  DESKTOP: 4,
  LARGE: 5,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'user_data',
  THEME: 'theme_preference',
  SIDEBAR_STATE: 'sidebar_state',
  WATCH_HISTORY: 'watch_history',
};

// Routes
export const ROUTES = {
  HOME: '/',
  WATCH: '/watch',
  UPLOAD: '/upload',
  CHANNEL: '/channel',
  SEARCH: '/results',
  SUBSCRIPTIONS: '/feed/subscriptions',
  HISTORY: '/feed/history',
  LIKED_VIDEOS: '/playlist/liked',
  SETTINGS: '/settings',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  AUTH_REQUIRED: 'Please sign in to continue.',
  FILE_TOO_LARGE: 'File size exceeds the maximum limit.',
  INVALID_FILE_TYPE: 'Invalid file type.',
  UPLOAD_FAILED: 'Upload failed. Please try again.',
  VIDEO_NOT_FOUND: 'Video not found.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  VIDEO_UPLOADED: 'Video uploaded successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  SUBSCRIBED: 'Subscribed successfully!',
  UNSUBSCRIBED: 'Unsubscribed successfully!',
  COMMENT_ADDED: 'Comment added successfully!',
  VIDEO_LIKED: 'Video liked!',
  VIDEO_UNLIKED: 'Video unliked!',
};

// Theme Configuration
export const THEME = {
  COLORS: {
    PRIMARY: '#ff0000',
    SECONDARY: '#065fd4',
    SUCCESS: '#00d562',
    WARNING: '#ff9500',
    ERROR: '#ff4444',
    INFO: '#2196f3',
  },
  BREAKPOINTS: {
    SM: '640px',
    MD: '768px',
    LG: '1024px',
    XL: '1280px',
    '2XL': '1536px',
  },
};

// Video Player Settings
export const PLAYER_CONFIG = {
  CONTROLS_HIDE_DELAY: 3000,
  SEEK_STEP: 10,
  VOLUME_STEP: 0.1,
  QUALITY_OPTIONS: ['auto', '1080p', '720p', '480p', '360p', '240p'],
  PLAYBACK_SPEEDS: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
};

// Social Share URLs
export const SOCIAL_SHARE = {
  FACEBOOK: 'https://www.facebook.com/sharer/sharer.php?u=',
  TWITTER: 'https://twitter.com/intent/tweet?url=',
  LINKEDIN: 'https://www.linkedin.com/sharing/share-offsite/?url=',
  REDDIT: 'https://reddit.com/submit?url=',
  WHATSAPP: 'https://wa.me/?text=',
};

export default {
  APP_NAME,
  API_ENDPOINTS,
  VIDEO_CATEGORIES,
  MAX_FILE_SIZE,
  ALLOWED_VIDEO_TYPES,
  ALLOWED_IMAGE_TYPES,
  DEFAULT_PAGE_SIZE,
  VIDEO_GRID_SIZES,
  STORAGE_KEYS,
  ROUTES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  THEME,
  PLAYER_CONFIG,
  SOCIAL_SHARE,
};