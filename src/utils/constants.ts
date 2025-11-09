// src/utils/constants.ts
// Application-wide constants

export const APP_NAME = "YOUR WAVE";

export const NAVIGATION_ITEMS = [
  { id: 'library', label: 'Library', icon: 'library', path: '/library' },
  { id: 'browse', label: 'Browse', icon: 'browse', path: '/browse', active: true },
  { id: 'songs', label: 'Songs', icon: 'music', path: '/songs' },
  { id: 'albums', label: 'Albums', icon: 'disc', path: '/albums' },
  { id: 'artists', label: 'Artists', icon: 'mic', path: '/artists' },
  { id: 'radio', label: 'Radio', icon: 'radio', path: '/radio' },
];

export const MY_MUSIC_ITEMS = [
  { id: 'tracks', label: 'Tracks', icon: 'music', path: '/my-music/tracks' },
  { id: 'favorite', label: 'Favorite', icon: 'heart', path: '/my-music/favorite' },
  { id: 'podcast', label: 'Podcast', icon: 'mic', path: '/my-music/podcast' },
];

export const PLAYER_VOLUME_DEFAULT = 70;
export const PLAYER_SEEK_INTERVAL = 5; // seconds
