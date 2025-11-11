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
├── app/                      # Next.js 16 App Router
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page (responsive)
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
│   │   ├── AppLayout.tsx    # Main app layout wrapper
│   │   ├── HtmlShell.tsx    # HTML document shell
│   │   ├── LayoutProviders.tsx # Context providers
│   │   ├── Sidebar.tsx      # Left navigation (responsive)
│   │   └── TopBar.tsx       # Top header with search
│   │
│   ├── sections/            # Page sections
│   │   ├── HeroSection.tsx  # Artist hero banner
│   │   ├── TourDatesSection.tsx
│   │   ├── PopularSection.tsx
│   │   └── RightSidebar.tsx # Right album panel
│   │
│   └── player/              # Music player
│       └── MusicPlayer.tsx  # Bottom player controls (responsive)
│
├── config/                  # Configuration files
│   ├── constants.ts         # App-wide constants & breakpoints
│   ├── fonts.ts             # Font configurations
│   └── metadata.ts          # SEO metadata
│
├── types/
│   └── index.ts             # TypeScript interfaces
│
├── utils/
│   └── formatters.ts        # Data formatting utilities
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

## 🔄 Backend Schema & API Design

> **📖 Full Documentation:** See [API_SCHEMA.md](./API_SCHEMA.md) for complete backend design specifications.

This project includes a comprehensive, production-ready backend schema and API design documented in detail in the `API_SCHEMA.md` file.

### Technology Stack

- **Primary Database:** PostgreSQL 14+ (relational data with ACID compliance)
- **Cache Layer:** Redis 7+ (session management, real-time features)
- **File Storage:** AWS S3 (audio files, images)
- **CDN:** AWS CloudFront (optimized media delivery)
- **Search Engine:** Elasticsearch 8+ (fast full-text search)

### Database Architecture

**10 Core Tables with Full SQL Schemas:**

1. **users** - User accounts, authentication, and subscription management
2. **artists** - Artist profiles, verification status, and analytics
3. **albums** - Album metadata and artist relationships
4. **tracks** - Track details, audio URLs, and play statistics
5. **playlists** - User-created playlists with privacy settings
6. **playlist_tracks** - Many-to-many relationship for playlist contents
7. **tour_dates** - Concert and tour event information
8. **user_likes** - Track likes and favorites
9. **user_follows** - Artist following relationships
10. **play_history** - Listening history and analytics

All tables include:
- UUID primary keys for security and scalability
- Proper foreign key constraints and cascading deletes
- Optimized indexes for common query patterns
- Timestamps for audit trails

### API Endpoints Overview

**40+ RESTful Endpoints across 7 categories:**

#### Authentication (4 endpoints)
- User registration, login, token refresh, and logout
- JWT-based authentication with access & refresh tokens

#### Artists (7 endpoints)
- List, get details, tracks, albums, tour dates
- Follow/unfollow functionality
- Pagination and filtering support

#### Tracks (7 endpoints)
- Browse, search, popular tracks
- Stream audio with range request support
- Like/unlike, play count tracking

#### Albums (2 endpoints)
- Album details with track listings
- Like functionality

#### Playlists (7 endpoints)
- Full CRUD operations
- Add/remove tracks with position management
- Public/private playlist settings

#### Search (1 endpoint)
- Multi-entity search (tracks, artists, albums, playlists)
- Query filtering and type-specific results

#### User Library (3 endpoints)
- Liked tracks, followed artists
- Recently played history

### Real-time Features (WebSocket)

```typescript
// Player state synchronization across devices
ws://api/player/sync

// Live listener count updates  
ws://api/artists/:id/listeners
```

### Security & Performance

**Security Measures:**
- JWT authentication (15-min access tokens, 7-day refresh tokens)
- Bcrypt password hashing (12 salt rounds)
- Signed URLs for audio streaming
- Rate limiting via Redis
- SQL injection prevention (parameterized queries)
- HTTPS-only API access

**Performance Optimizations:**
- Redis caching strategy:
  - Artist data: 1 hour
  - Track metadata: 6 hours
  - Popular tracks: 30 minutes
- CDN caching for audio files (long TTL)
- Database indexing on high-traffic queries
- Pagination for large result sets

**Rate Limits:**
- Authentication: 5 req/min
- Track streaming: 1000 req/hour per user
- General API: 100 req/min per user
- Search: 20 req/min per user

### Entity Relationships

```
User ──< UserLikes >── Track
User ──< UserFollows >── Artist
User ──< Playlist >──< PlaylistTrack >── Track
Artist ──< Album ──< Track
Artist ──< TourDate
```

**For complete schema details, SQL table definitions, API request/response formats, and WebSocket event specifications, please refer to [API_SCHEMA.md](./API_SCHEMA.md).**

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

✅ **Fully Responsive Implementation** - The application adapts seamlessly across all device sizes:

### Breakpoints
- **Mobile:** < 768px (drawer navigation, stacked layout)
- **Tablet:** 768px - 1024px (adaptive sidebar, optimized spacing)
- **Desktop:** > 1024px (full sidebar, multi-column layout)

### Responsive Features
- ✅ Mobile-first design approach
- ✅ Drawer navigation for small screens
- ✅ Touch-optimized player controls
- ✅ Adaptive grid layouts for tour dates and tracks
- ✅ Responsive typography and spacing
- ✅ Collapsible sidebars on tablets
- ✅ Optimized image loading for different viewports

## 🧪 Testing Strategy

For production deployment, implement:
- **Unit tests:** Jest + React Testing Library
- **E2E tests:** Playwright or Cypress
- **Visual regression:** Percy or Chromatic
- **Performance:** Lighthouse CI

## � Documentation

This project includes comprehensive documentation:

- **[API_SCHEMA.md](./API_SCHEMA.md)** - Complete backend schema with PostgreSQL tables, API endpoints, WebSocket events, security, and caching strategies
- **[REFACTORING_GUIDE.md](./REFACTORING_GUIDE.md)** - Code organization and refactoring documentation
- **[RESPONSIVE_DESIGN.md](./RESPONSIVE_DESIGN.md)** - Responsive design implementation guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment strategies and infrastructure setup

## �📄 License

This project is created for interview/demonstration purposes.

## 👤 Author

Created as a technical assessment showcasing:
- Modern web development skills
- UI/UX implementation expertise  
- Clean code practices
- Scalable architecture design
- Production-ready backend design

---

**Note:** This is a UI implementation with comprehensive backend design documentation. The architecture is production-ready and designed to easily accommodate audio playback, authentication, and full backend integration.
