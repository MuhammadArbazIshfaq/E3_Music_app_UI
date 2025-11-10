// src/config/constants.ts

/**
 * Application-wide constants and configuration
 */

// ============================================================================
// APPLICATION CONFIGURATION
// ============================================================================

export const APP_CONFIG = {
  name: 'Your Wave',
  tagline: 'Music Streaming',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  locale: 'en_US',
  version: '1.0.0',
} as const;

// ============================================================================
// LAYOUT DIMENSIONS (in pixels)
// ============================================================================

export const LAYOUT = {
  // Desktop
  SIDEBAR_WIDTH: 256, // was w-64 in Tailwind
  RIGHT_SIDEBAR_WIDTH: 320, // was w-80 in Tailwind
  TOP_BAR_HEIGHT: 80, // was h-20 in Tailwind
  PLAYER_HEIGHT: 96, // was h-24 in Tailwind
  MAIN_CONTENT_PADDING_BOTTOM: 128, // was pb-32 in Tailwind
  
  // Tablet
  SIDEBAR_WIDTH_TABLET: 200,
  TOP_BAR_HEIGHT_TABLET: 64,
  PLAYER_HEIGHT_TABLET: 80,
  
  // Mobile
  TOP_BAR_HEIGHT_MOBILE: 56,
  PLAYER_HEIGHT_MOBILE: 72,
} as const;

// ============================================================================
// RESPONSIVE BREAKPOINTS (matches Tailwind defaults)
// ============================================================================

export const BREAKPOINTS = {
  sm: '640px',   // Mobile landscape / Small tablets
  md: '768px',   // Tablets
  lg: '1024px',  // Desktop / Laptop
  xl: '1280px',  // Large desktop
  '2xl': '1536px', // Extra large desktop
} as const;

export const BREAKPOINTS_NUM = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

// ============================================================================
// COLORS
// ============================================================================

export const COLORS = {
  primary: '#7FE67F',
  primaryLight: '#9FEE9F',
  primaryDark: '#5FD65F',
  
  dark: {
    100: '#2A2A2A',
    200: '#232323',
    300: '#1E1E1E',
    400: '#191919',
    500: '#141414',
  },
  
  gray: {
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
  },
} as const;

// ============================================================================
// ROUTES
// ============================================================================

export const ROUTES = {
  // Main routes
  home: '/',
  browse: '/browse',
  
  // Content routes
  artists: '/artists',
  albums: '/albums',
  songs: '/songs',
  playlists: '/playlists',
  radio: '/radio',
  
  // Library routes
  library: '/library',
  liked: '/library/liked',
  recent: '/library/recent',
  
  // User routes
  profile: '/profile',
  settings: '/settings',
  
  // Search
  search: '/search',
  
  // Authentication routes
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
  },
  
  // Dynamic routes helpers
  artist: (id: string) => `/artist/${id}`,
  album: (id: string) => `/album/${id}`,
  playlist: (id: string) => `/playlist/${id}`,
  track: (id: string) => `/track/${id}`,
  genre: (name: string) => `/genre/${name}`,
} as const;

// ============================================================================
// NAVIGATION ITEMS
// ============================================================================

export const NAV_ITEMS = {
  main: [
    { id: 'library', label: 'Library', path: ROUTES.library, icon: 'library' },
    { id: 'browse', label: 'Browse', path: ROUTES.browse, icon: 'browse' },
    { id: 'songs', label: 'Songs', path: ROUTES.songs, icon: 'music' },
    { id: 'albums', label: 'Albums', path: ROUTES.albums, icon: 'disc' },
    { id: 'artists', label: 'Artists', path: ROUTES.artists, icon: 'mic' },
    { id: 'radio', label: 'Radio', path: ROUTES.radio, icon: 'radio' },
  ],
  
  myMusic: [
    { id: 'tracks', label: 'Tracks', path: ROUTES.songs, icon: 'music' },
    { id: 'favorite', label: 'Favorite', path: ROUTES.liked, icon: 'heart' },
    { id: 'podcast', label: 'Podcast', path: '/my-music/podcast', icon: 'mic' },
  ],
} as const;

// ============================================================================
// API CONFIGURATION
// ============================================================================

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  retryAttempts: 3,
  retryDelay: 1000,
} as const;

export const API_ENDPOINTS = {
  // Authentication
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    me: '/auth/me',
  },
  
  // Artists
  artists: {
    list: '/artists',
    details: (id: string) => `/artists/${id}`,
    tracks: (id: string) => `/artists/${id}/tracks`,
    albums: (id: string) => `/artists/${id}/albums`,
    tours: (id: string) => `/artists/${id}/tours`,
    follow: (id: string) => `/artists/${id}/follow`,
  },
  
  // Tracks
  tracks: {
    list: '/tracks',
    details: (id: string) => `/tracks/${id}`,
    popular: '/tracks/popular',
    play: (id: string) => `/tracks/${id}/play`,
    like: (id: string) => `/tracks/${id}/like`,
    stream: (id: string) => `/tracks/${id}/stream`,
  },
  
  // Albums
  albums: {
    list: '/albums',
    details: (id: string) => `/albums/${id}`,
    tracks: (id: string) => `/albums/${id}/tracks`,
    like: (id: string) => `/albums/${id}/like`,
  },
  
  // Playlists
  playlists: {
    list: '/playlists',
    create: '/playlists',
    details: (id: string) => `/playlists/${id}`,
    update: (id: string) => `/playlists/${id}`,
    delete: (id: string) => `/playlists/${id}`,
    addTrack: (id: string) => `/playlists/${id}/tracks`,
    removeTrack: (id: string, trackId: string) => `/playlists/${id}/tracks/${trackId}`,
  },
  
  // Search
  search: '/search',
  
  // User
  user: {
    likedTracks: '/me/liked-tracks',
    likedAlbums: '/me/liked-albums',
    following: '/me/following',
    recent: '/me/recent',
  },
} as const;

// ============================================================================
// FEATURE FLAGS
// ============================================================================

export const FEATURES = {
  enableSearch: true,
  enableSocialLogin: false,
  enableOfflineMode: false,
  enableAnalytics: false,
  enableLyrics: false,
  enableLiveStreams: false,
  enableSharing: true,
  enableComments: false,
} as const;

// ============================================================================
// PLAYER CONFIGURATION
// ============================================================================

export const PLAYER_CONFIG = {
  defaultVolume: 70,
  initialProgress: 28, // Initial playback position in seconds
  seekInterval: 5, // seconds
  autoplay: false,
  crossfade: false,
  crossfadeDuration: 3, // seconds
  
  // Quality settings
  quality: {
    low: '128kbps',
    medium: '256kbps',
    high: '320kbps',
  },
  defaultQuality: 'high',
} as const;

// ============================================================================
// PAGINATION
// ============================================================================

export const PAGINATION = {
  defaultPageSize: 20,
  maxPageSize: 100,
  pageSizes: [10, 20, 50, 100],
} as const;

// ============================================================================
// LOCAL STORAGE KEYS
// ============================================================================

export const STORAGE_KEYS = {
  accessToken: 'yourwave_access_token',
  refreshToken: 'yourwave_refresh_token',
  user: 'yourwave_user',
  theme: 'yourwave_theme',
  volume: 'yourwave_volume',
  playerState: 'yourwave_player_state',
  recentSearches: 'yourwave_recent_searches',
} as const;

// ============================================================================
// VALIDATION
// ============================================================================

export const VALIDATION = {
  // Password requirements
  password: {
    minLength: 8,
    maxLength: 128,
    requireUppercase: true,
    requireLowercase: true,
    requireNumber: true,
    requireSpecialChar: false,
  },
  
  // Username requirements
  username: {
    minLength: 3,
    maxLength: 30,
    pattern: /^[a-zA-Z0-9_-]+$/,
  },
  
  // Playlist name
  playlistName: {
    minLength: 1,
    maxLength: 100,
  },
} as const;

// ============================================================================
// ANIMATION DURATIONS
// ============================================================================

export const ANIMATION = {
  fast: 150,
  normal: 200,
  slow: 300,
  slower: 500,
} as const;

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type AppRoute = typeof ROUTES;
export type FeatureFlags = typeof FEATURES;
export type ApiEndpoints = typeof API_ENDPOINTS;
export type NavItem = typeof NAV_ITEMS.main[number];
