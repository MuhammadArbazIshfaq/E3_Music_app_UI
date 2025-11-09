// src/types/index.ts
// Core type definitions for the music streaming application

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  verified: boolean;
  monthlyListeners: number;
  bio?: string;
  genres?: string[];
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  coverUrl: string;
  releaseYear: number;
  tracks: Track[];
  type: 'album' | 'single' | 'ep' | 'curated';
}

export interface Track {
  id: string;
  name: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  duration: number; // in seconds
  coverUrl: string;
  likes: number;
  isLiked?: boolean;
  playCount?: number;
}

export interface TourDate {
  id: string;
  city: string;
  venue: string;
  date: Date;
  time: string;
  artistId: string;
  artistName: string;
  ticketsAvailable: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  coverUrl: string;
  tracks: Track[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  playlists: Playlist[];
  likedSongs: string[]; // track IDs
  following: string[]; // artist IDs
}

export type NavigationItem = {
  id: string;
  label: string;
  icon: string;
  path: string;
  active?: boolean;
};

export type PlayerState = {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
};
