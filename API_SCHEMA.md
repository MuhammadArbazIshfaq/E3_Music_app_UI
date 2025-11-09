# API Schema Documentation

## Overview

This document outlines the proposed backend API schema and database design to support the music streaming application.

## Database Design

### Technology Recommendations

- **Primary Database:** PostgreSQL (relational data)
- **Cache Layer:** Redis (session management, real-time features)
- **File Storage:** AWS S3 or similar (audio files, images)
- **CDN:** CloudFront or similar (media delivery)
- **Search Engine:** Elasticsearch (fast full-text search)

---

## Entity Relationship Diagram

```
User ──< UserLikes >── Track
User ──< UserFollows >── Artist
User ──< Playlist >──< PlaylistTrack >── Track
Artist ──< Album ──< Track
Artist ──< TourDate
Track >── Album
Track >── Artist
```

---

## Database Tables

### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  subscription_type VARCHAR(20) DEFAULT 'free',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP,
  email_verified BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
```

### Artists Table

```sql
CREATE TABLE artists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  bio TEXT,
  image_url TEXT,
  banner_url TEXT,
  verified BOOLEAN DEFAULT FALSE,
  monthly_listeners INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_artists_slug ON artists(slug);
CREATE INDEX idx_artists_name ON artists(name);
```

### Albums Table

```sql
CREATE TABLE albums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  artist_id UUID REFERENCES artists(id) ON DELETE CASCADE,
  cover_url TEXT,
  release_date DATE,
  album_type VARCHAR(20) DEFAULT 'album', -- album, single, ep, compilation
  total_tracks INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_albums_artist ON albums(artist_id);
CREATE INDEX idx_albums_release_date ON albums(release_date DESC);
```

### Tracks Table

```sql
CREATE TABLE tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  artist_id UUID REFERENCES artists(id) ON DELETE CASCADE,
  album_id UUID REFERENCES albums(id) ON DELETE SET NULL,
  duration INTEGER NOT NULL, -- in seconds
  audio_url TEXT NOT NULL,
  cover_url TEXT,
  lyrics TEXT,
  play_count BIGINT DEFAULT 0,
  like_count INTEGER DEFAULT 0,
  track_number INTEGER,
  release_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tracks_artist ON tracks(artist_id);
CREATE INDEX idx_tracks_album ON tracks(album_id);
CREATE INDEX idx_tracks_play_count ON tracks(play_count DESC);
```

### Playlists Table

```sql
CREATE TABLE playlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  cover_url TEXT,
  is_public BOOLEAN DEFAULT TRUE,
  follower_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_playlists_user ON playlists(user_id);
CREATE INDEX idx_playlists_public ON playlists(is_public);
```

### Playlist Tracks Table

```sql
CREATE TABLE playlist_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  playlist_id UUID REFERENCES playlists(id) ON DELETE CASCADE,
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(playlist_id, track_id)
);

CREATE INDEX idx_playlist_tracks_playlist ON playlist_tracks(playlist_id);
CREATE INDEX idx_playlist_tracks_position ON playlist_tracks(playlist_id, position);
```

### Tour Dates Table

```sql
CREATE TABLE tour_dates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id UUID REFERENCES artists(id) ON DELETE CASCADE,
  venue VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  time TIME,
  ticket_url TEXT,
  sold_out BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tour_dates_artist ON tour_dates(artist_id);
CREATE INDEX idx_tour_dates_date ON tour_dates(date);
```

### User Likes Table

```sql
CREATE TABLE user_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, track_id)
);

CREATE INDEX idx_user_likes_user ON user_likes(user_id);
CREATE INDEX idx_user_likes_track ON user_likes(track_id);
```

### User Follows Table

```sql
CREATE TABLE user_follows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  artist_id UUID REFERENCES artists(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, artist_id)
);

CREATE INDEX idx_user_follows_user ON user_follows(user_id);
CREATE INDEX idx_user_follows_artist ON user_follows(artist_id);
```

### Play History Table

```sql
CREATE TABLE play_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE,
  played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  duration_played INTEGER -- seconds played
);

CREATE INDEX idx_play_history_user ON play_history(user_id, played_at DESC);
CREATE INDEX idx_play_history_track ON play_history(track_id);
```

---

## API Endpoints Reference

### Authentication Endpoints

```typescript
POST /api/auth/register
Body: {
  email: string;
  username: string;
  password: string;
  displayName: string;
}
Response: {
  user: User;
  accessToken: string;
  refreshToken: string;
}

POST /api/auth/login
Body: {
  email: string;
  password: string;
}
Response: {
  user: User;
  accessToken: string;
  refreshToken: string;
}

POST /api/auth/refresh
Body: {
  refreshToken: string;
}
Response: {
  accessToken: string;
}

POST /api/auth/logout
Headers: { Authorization: Bearer <token> }
Response: { message: "Logged out successfully" }
```

### Artist Endpoints

```typescript
GET /api/artists?page=1&limit=20&genre=indie
Response: {
  artists: Artist[];
  pagination: {
    page: number;
    limit: number;
    total: number;
  }
}

GET /api/artists/:id
Response: {
  artist: Artist;
  stats: {
    totalTracks: number;
    totalAlbums: number;
    followers: number;
  }
}

GET /api/artists/:id/tracks?page=1&limit=50
Response: {
  tracks: Track[];
  pagination: PaginationMeta;
}

GET /api/artists/:id/albums
Response: {
  albums: Album[];
}

GET /api/artists/:id/tours
Response: {
  tourDates: TourDate[];
}

POST /api/artists/:id/follow
Headers: { Authorization: Bearer <token> }
Response: { following: boolean }

DELETE /api/artists/:id/follow
Headers: { Authorization: Bearer <token> }
Response: { following: boolean }
```

### Track Endpoints

```typescript
GET /api/tracks?page=1&limit=50&genre=rock&sort=popular
Response: {
  tracks: Track[];
  pagination: PaginationMeta;
}

GET /api/tracks/:id
Response: {
  track: Track;
  artist: Artist;
  album: Album;
}

GET /api/tracks/popular?limit=20
Response: {
  tracks: Track[];
}

POST /api/tracks/:id/play
Headers: { Authorization: Bearer <token> }
Body: { duration: number } // seconds played
Response: { success: boolean }

POST /api/tracks/:id/like
Headers: { Authorization: Bearer <token> }
Response: { liked: boolean }

DELETE /api/tracks/:id/like
Headers: { Authorization: Bearer <token> }
Response: { liked: boolean }

GET /api/tracks/:id/stream
Headers: { Authorization: Bearer <token>, Range: bytes=0-1024 }
Response: Audio stream with appropriate Content-Type and range headers
```

### Album Endpoints

```typescript
GET /api/albums/:id
Response: {
  album: Album;
  tracks: Track[];
  artist: Artist;
}

POST /api/albums/:id/like
Headers: { Authorization: Bearer <token> }
Response: { liked: boolean }
```

### Playlist Endpoints

```typescript
GET /api/playlists
Headers: { Authorization: Bearer <token> }
Response: {
  playlists: Playlist[];
}

POST /api/playlists
Headers: { Authorization: Bearer <token> }
Body: {
  name: string;
  description?: string;
  isPublic?: boolean;
}
Response: {
  playlist: Playlist;
}

GET /api/playlists/:id
Response: {
  playlist: Playlist;
  tracks: Track[];
}

PUT /api/playlists/:id
Headers: { Authorization: Bearer <token> }
Body: Partial<Playlist>
Response: { playlist: Playlist }

DELETE /api/playlists/:id
Headers: { Authorization: Bearer <token> }
Response: { success: boolean }

POST /api/playlists/:id/tracks
Headers: { Authorization: Bearer <token> }
Body: {
  trackId: string;
  position?: number;
}
Response: { success: boolean }

DELETE /api/playlists/:id/tracks/:trackId
Headers: { Authorization: Bearer <token> }
Response: { success: boolean }
```

### Search Endpoint

```typescript
GET /api/search?q=white+lies&type=all&limit=10
Response: {
  tracks: Track[];
  artists: Artist[];
  albums: Album[];
  playlists: Playlist[];
}
```

### User Library Endpoints

```typescript
GET /api/me/liked-tracks?page=1&limit=50
Headers: { Authorization: Bearer <token> }
Response: {
  tracks: Track[];
  pagination: PaginationMeta;
}

GET /api/me/following
Headers: { Authorization: Bearer <token> }
Response: {
  artists: Artist[];
}

GET /api/me/recent?limit=20
Headers: { Authorization: Bearer <token> }
Response: {
  tracks: Track[];
}
```

---

## WebSocket Events

### Player Synchronization

```typescript
// Client -> Server
{
  event: 'player:sync',
  data: {
    trackId: string;
    currentTime: number;
    isPlaying: boolean;
  }
}

// Server -> Client
{
  event: 'player:state',
  data: {
    devices: Device[];
    activeDevice: string;
  }
}
```

### Live Listener Count

```typescript
// Subscribe
{
  event: 'subscribe:listeners',
  data: { artistId: string }
}

// Update
{
  event: 'listeners:update',
  data: {
    artistId: string;
    count: number;
  }
}
```

---

## Rate Limiting

- **Authentication endpoints:** 5 requests per minute
- **Track streaming:** 1000 requests per hour per user
- **API calls:** 100 requests per minute per user
- **Search:** 20 requests per minute per user

## Caching Strategy

- **Artist data:** Cache for 1 hour
- **Track metadata:** Cache for 6 hours
- **Popular tracks:** Cache for 30 minutes
- **User playlists:** No cache (real-time)
- **Audio files:** CDN cache with long TTL

## Security Considerations

1. **Authentication:** JWT with short-lived access tokens (15 min) and refresh tokens (7 days)
2. **Password:** Bcrypt hashing with salt rounds = 12
3. **Audio streaming:** Signed URLs with expiration
4. **API:** HTTPS only, CORS configuration
5. **Rate limiting:** Redis-based rate limiting
6. **Input validation:** Server-side validation for all inputs
7. **SQL injection:** Parameterized queries only

---

This schema is designed to be scalable, maintainable, and ready for production deployment.
