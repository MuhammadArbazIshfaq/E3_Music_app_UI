// src/data/mockData.ts
// Mock data for the application

import { Artist, Track, TourDate, Album } from '@/types';

export const mockArtist: Artist = {
  id: '1',
  name: 'White Lies',
  imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
  verified: true,
  monthlyListeners: 1922341,
  bio: 'British indie rock band from London',
  genres: ['Indie Rock', 'Post-Punk Revival'],
};

export const mockTracks: Track[] = [
  {
    id: '1',
    name: 'Tokyo',
    artist: 'White Lies',
    artistId: '1',
    album: 'FIVE',
    albumId: '1',
    duration: 292,
    coverUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80',
    likes: 12543,
    isLiked: false,
  },
  {
    id: '2',
    name: 'Is My Love Enough?',
    artist: 'White Lies',
    artistId: '1',
    album: 'Friends',
    albumId: '2',
    duration: 354,
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
    likes: 8932,
    isLiked: false,
  },
  {
    id: '3',
    name: 'Bigger Than Us',
    artist: 'White Lies',
    artistId: '1',
    album: 'Bigger Than Us',
    albumId: '3',
    duration: 285,
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80',
    likes: 15670,
    isLiked: false,
  },
];

export const mockTourDates: TourDate[] = [
  {
    id: '1',
    city: 'London',
    venue: 'Roundhouse',
    date: new Date(2024, 8, 4), // Sept 4
    time: '7:00 PM',
    artistId: '1',
    artistName: 'All Day White Lies',
    ticketsAvailable: true,
  },
  {
    id: '2',
    city: 'Barcelona',
    venue: 'Veni-O',
    date: new Date(2024, 8, 13), // Sept 13
    time: 'Fri 8:00 PM',
    artistId: '1',
    artistName: 'INPUT press White Lies',
    ticketsAvailable: true,
  },
  {
    id: '3',
    city: 'Paris',
    venue: 'La Cigale',
    date: new Date(2024, 8, 8), // Sept 8
    time: '11:00 PM',
    artistId: '1',
    artistName: 'White Lies (all night)',
    ticketsAvailable: true,
  },
  {
    id: '4',
    city: 'Hong Kong',
    venue: 'Souyuen Farm',
    date: new Date(2024, 10, 8), // Nov 8
    time: 'Fri 10:00 PM',
    artistId: '1',
    artistName: 'SH FU MIZ FESTIVAL 2024',
    ticketsAvailable: true,
  },
  {
    id: '5',
    city: 'Berlin',
    venue: 'TookClub',
    date: new Date(2024, 11, 1), // Dec 1
    time: 'Fri 7:00 PM',
    artistId: '1',
    artistName: 'White Lies',
    ticketsAvailable: true,
  },
  {
    id: '6',
    city: 'Amsterdam',
    venue: 'WEco',
    date: new Date(2024, 11, 7), // Dec 7
    time: 'Sun 8:00 PM',
    artistId: '1',
    artistName: 'All Day White Lies',
    ticketsAvailable: true,
  },
];

export const mockCuratedAlbum: Album = {
  id: 'curated-1',
  title: 'Big TV',
  artist: 'White Lies',
  artistId: '1',
  coverUrl: 'https://images.unsplash.com/photo-1576662712957-9c79ae1280f8?w=400&q=80',
  releaseYear: 2013,
  type: 'curated',
  tracks: [
    {
      id: 'c1',
      name: 'Getting Even',
      artist: 'White Lies',
      artistId: '1',
      album: 'Big TV',
      albumId: 'curated-1',
      duration: 202,
      coverUrl: 'https://images.unsplash.com/photo-1576662712957-9c79ae1280f8?w=400&q=80',
      likes: 456000,
    },
    {
      id: 'c2',
      name: 'Be Your Man',
      artist: 'White Lies',
      artistId: '1',
      album: 'Big TV',
      albumId: 'curated-1',
      duration: 345,
      coverUrl: 'https://images.unsplash.com/photo-1576662712957-9c79ae1280f8?w=400&q=80',
      likes: 456000,
    },
    {
      id: 'c3',
      name: 'Space II',
      artist: 'White Lies',
      artistId: '1',
      album: 'Big TV',
      albumId: 'curated-1',
      duration: 272,
      coverUrl: 'https://images.unsplash.com/photo-1576662712957-9c79ae1280f8?w=400&q=80',
      likes: 456000,
    },
    {
      id: 'c4',
      name: 'Tricky To Love',
      artist: 'White Lies',
      artistId: '1',
      album: 'Big TV',
      albumId: 'curated-1',
      duration: 254,
      coverUrl: 'https://images.unsplash.com/photo-1576662712957-9c79ae1280f8?w=400&q=80',
      likes: 456000,
    },
    {
      id: 'c5',
      name: 'Heaven Wait',
      artist: 'White Lies',
      artistId: '1',
      album: 'Big TV',
      albumId: 'curated-1',
      duration: 245,
      coverUrl: 'https://images.unsplash.com/photo-1576662712957-9c79ae1280f8?w=400&q=80',
      likes: 456000,
    },
    {
      id: 'c6',
      name: 'Goldmine',
      artist: 'White Lies',
      artistId: '1',
      album: 'Big TV',
      albumId: 'curated-1',
      duration: 266,
      coverUrl: 'https://images.unsplash.com/photo-1576662712957-9c79ae1280f8?w=400&q=80',
      likes: 456000,
    },
  ],
};
