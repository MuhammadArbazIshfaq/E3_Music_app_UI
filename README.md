# Your Wave - Music Streaming Application

A modern, pixel-perfect recreation of a music streaming platform UI built with Next.js 16, TypeScript, and Tailwind CSS.

![Music Streaming App](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![React](https://img.shields.io/badge/React-19-61dafb) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)

## 🎯 Project Overview

This project is a professional implementation of a music streaming platform interface, focusing on:
- **Pixel-close UI replication** from provided design screenshots
- **Scalable architecture** ready for production features
- **Clean, maintainable code** with TypeScript for type safety
- **Reusable components** following best practices
- **Modern design patterns** for easy future enhancements

## 📁 Project Structure

```
src/
├── app/                      # Next.js 14 App Router
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles with Tailwind
│
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── IconButton.tsx
│   │   ├── Card.tsx
│   │   ├── SearchBar.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── Avatar.tsx
│   │   └── Badge.tsx
│   │
│   ├── layout/              # Layout components
│   │   ├── Sidebar.tsx      # Left navigation sidebar
│   │   └── TopBar.tsx       # Top header with search
│   │
│   ├── sections/            # Page sections
│   │   ├── HeroSection.tsx  # Artist hero banner
│   │   ├── TourDatesSection.tsx
│   │   ├── PopularSection.tsx
│   │   └── RightSidebar.tsx # Right album panel
│   │
│   └── player/              # Music player
│       └── MusicPlayer.tsx  # Bottom player controls
│
├── types/
│   └── index.ts             # TypeScript interfaces
│
├── utils/
│   ├── formatters.ts        # Data formatting utilities
│   └── constants.ts         # App-wide constants
│
└── data/
    └── mockData.ts          # Mock data for development
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Design Implementation

### UI Features Implemented

#### ✅ Left Sidebar
- App branding with "YOUR WAVE" logo
- Navigation menu (Library, Browse, Songs, Albums, Artists, Radio)
- "My music" section (Tracks, Favorite, Podcast)
- Active state highlighting with green accent
- Log out button

#### ✅ Top Navigation Bar
- Breadcrumb navigation (Artists › Top 2024)
- Centered search bar
- Icon buttons for grid view, menu, social, and notifications
- User profile with avatar and name

#### ✅ Hero Section
- Large artist banner with background image
- Verified user badge
- Artist name prominently displayed
- Monthly listener count
- Play button overlay

#### ✅ Currently on Tour Section
- Grid layout of tour date cards
- Date badges with month and day
- City, venue, and time information
- Artist name for each event

#### ✅ Popular Tracks Section
- Table layout with track information
- Play button on hover
- Album art thumbnails
- Duration and like button
- Track numbering

#### ✅ Right Sidebar (Curated Album)
- Album cover art
- Album title and artist
- Like count and song count
- Scrollable track list with thumbnails
- Track numbers as badges
- Hover effects on tracks

#### ✅ Bottom Music Player
- Currently playing track info
- Player controls (shuffle, previous, play/pause, next, repeat)
- Progress bar with time indicators
- Volume control
- Like and queue buttons

## 🛠️ Technology Stack

- **Framework:** Next.js 16 (App Router) with Turbopack
- **Language:** TypeScript 5
- **UI Library:** React 19
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React
- **Image Optimization:** Next.js Image component

## 📋 Design Decisions & Assumptions

### Assumptions Made

1. **Images:** Used high-quality royalty-free images from Unsplash that match the design context
2. **Icons:** Used Lucide React icons that closely match the original design style
3. **Fonts:** Used Inter font family for clean, modern typography
4. **Colors:** Extracted color palette from the design:
   - Primary Green: `#7FE67F`
   - Dark backgrounds: Multiple shades from `#141414` to `#2A2A2A`
5. **Spacing:** Used Tailwind's spacing scale for consistent margins and padding
6. **Interactions:** Added hover states and transitions for better UX

### Optimizations Added

1. **Component Reusability:** All UI elements are broken into small, reusable components
2. **Type Safety:** Full TypeScript implementation with interfaces for all data structures
3. **Performance:** Next.js Image component for optimized image loading
4. **Scalability:** Separated concerns with dedicated folders for types, utils, and data
5. **Maintainability:** Clean code with clear naming conventions and comments
6. **Future-Ready:** Structure supports easy addition of:
   - API integration
   - State management (Redux/Zustand)
   - Routing for multiple pages
   - Authentication
   - Real-time features

## 🔄 Backend Schema & API Design Proposal

### Database Schema

```typescript
// Users Collection
interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  createdAt: Date;
  subscription: 'free' | 'premium';
  preferences: UserPreferences;
}

// Artists Collection
interface Artist {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
  verified: boolean;
  genres: string[];
  monthlyListeners: number;
  socialLinks: SocialLinks;
}

// Albums Collection
interface Album {
  id: string;
  title: string;
  artistId: string;
  releaseDate: Date;
  coverUrl: string;
  type: 'album' | 'single' | 'ep';
  trackIds: string[];
}

// Tracks Collection
interface Track {
  id: string;
  title: string;
  artistId: string;
  albumId: string;
  duration: number;
  audioUrl: string;
  coverUrl: string;
  playCount: number;
  likes: number;
  releaseDate: Date;
}

// Playlists Collection
interface Playlist {
  id: string;
  name: string;
  userId: string;
  trackIds: string[];
  coverUrl: string;
  isPublic: boolean;
  followers: number;
}

// Tour Dates Collection
interface TourDate {
  id: string;
  artistId: string;
  venue: string;
  city: string;
  country: string;
  date: Date;
  time: string;
  ticketUrl: string;
  soldOut: boolean;
}
```

### API Endpoints Design

```typescript
// Authentication
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me

// Artists
GET    /api/artists              // List artists
GET    /api/artists/:id          // Get artist details
GET    /api/artists/:id/tracks   // Get artist's tracks
GET    /api/artists/:id/albums   // Get artist's albums
GET    /api/artists/:id/tours    // Get artist's tour dates
POST   /api/artists/:id/follow   // Follow artist
DELETE /api/artists/:id/follow   // Unfollow artist

// Tracks
GET    /api/tracks               // List tracks (with filters)
GET    /api/tracks/:id           // Get track details
GET    /api/tracks/popular       // Get popular tracks
POST   /api/tracks/:id/play      // Increment play count
POST   /api/tracks/:id/like      // Like track
DELETE /api/tracks/:id/like      // Unlike track
GET    /api/tracks/:id/stream    // Stream audio

// Albums
GET    /api/albums               // List albums
GET    /api/albums/:id           // Get album details
GET    /api/albums/:id/tracks    // Get album tracks
POST   /api/albums/:id/like      // Like album
DELETE /api/albums/:id/like      // Unlike album

// Playlists
GET    /api/playlists            // Get user's playlists
POST   /api/playlists            // Create playlist
GET    /api/playlists/:id        // Get playlist details
PUT    /api/playlists/:id        // Update playlist
DELETE /api/playlists/:id        // Delete playlist
POST   /api/playlists/:id/tracks // Add track to playlist
DELETE /api/playlists/:id/tracks/:trackId // Remove track

// Search
GET    /api/search?q=query&type=all|track|artist|album

// User Library
GET    /api/me/liked-tracks      // Get user's liked tracks
GET    /api/me/liked-albums      // Get user's liked albums
GET    /api/me/following         // Get followed artists
GET    /api/me/recent            // Get recently played
```

### Real-time Features (WebSocket)

```typescript
// Player state synchronization across devices
ws://api/player/sync

// Live listener count updates
ws://api/artists/:id/listeners

// Collaborative playlist editing
ws://api/playlists/:id/collaborate
```

## 🎯 Future Enhancements

### Phase 1 - Core Features
- [ ] Implement actual audio playback
- [ ] Add user authentication
- [ ] Connect to backend API
- [ ] Implement search functionality
- [ ] Add routing for different pages

### Phase 2 - Advanced Features
- [ ] Create playlist management
- [ ] Add lyrics display
- [ ] Implement queue management
- [ ] Add recommendation engine
- [ ] Social features (sharing, comments)

### Phase 3 - Premium Features
- [ ] Offline mode
- [ ] High-quality audio streaming
- [ ] Collaborative playlists
- [ ] Artist radio stations
- [ ] Concert live streams

## 📱 Responsive Design

The current implementation is optimized for desktop. For production:
- Implement mobile-first responsive breakpoints
- Add drawer navigation for mobile
- Optimize player controls for touch
- Implement swipe gestures

## 🧪 Testing Strategy

For production deployment, implement:
- **Unit tests:** Jest + React Testing Library
- **E2E tests:** Playwright or Cypress
- **Visual regression:** Percy or Chromatic
- **Performance:** Lighthouse CI

## 📄 License

This project is created for interview/demonstration purposes.

## 👤 Author

Created as a technical assessment showcasing:
- Modern web development skills
- UI/UX implementation expertise
- Clean code practices
- Scalable architecture design

---

**Note:** This is a UI-only implementation. No actual audio playback or backend integration is included in this version, but the architecture is designed to easily accommodate these features.
