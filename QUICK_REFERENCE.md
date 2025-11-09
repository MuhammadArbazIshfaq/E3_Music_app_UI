# Quick Reference Guide

## 🚀 Quick Start

After the refactoring, here's everything you need to know to work with the new structure.

## 📁 Key Files

### Configuration (src/config/)
- **constants.ts** - All app-wide constants (LAYOUT, ROUTES, COLORS, etc.)
- **fonts.ts** - Font configuration
- **metadata.ts** - SEO and metadata

### Layout Components (src/components/layout/)
- **HtmlShell.tsx** - HTML wrapper
- **AppLayout.tsx** - App layout wrapper
- **LayoutProviders.tsx** - Client-side providers
- **Sidebar.tsx** - Left navigation (uses constants)
- **TopBar.tsx** - Top header (uses constants)

## 🎯 Common Tasks

### Change App Name
```typescript
// In src/config/constants.ts
export const APP_CONFIG = {
  name: 'YOUR WAVE', // Change this
  tagline: 'Your music, your wave',
  description: '...',
};
```
Updates automatically in:
- Sidebar logo
- Page metadata
- Anywhere using APP_CONFIG.name

### Change Layout Dimensions
```typescript
// In src/config/constants.ts
export const LAYOUT = {
  SIDEBAR_WIDTH: 64,        // Sidebar width in pixels
  RIGHT_SIDEBAR_WIDTH: 80,  // Right sidebar width
  TOP_BAR_HEIGHT: 20,       // Top bar height (multiply by 4 for px)
  PLAYER_HEIGHT: 24,        // Player height (multiply by 4 for px)
  MAIN_CONTENT_PADDING_BOTTOM: 32, // Bottom spacing
} as const;
```
Updates automatically in:
- All components using these values
- All spacing calculations
- All inline styles

### Add a New Route
```typescript
// In src/config/constants.ts
export const ROUTES = {
  home: '/',
  browse: '/browse',
  discover: '/discover', // ← Add this
  // ... rest
} as const;

// Use it anywhere:
import { ROUTES } from '@/config/constants';
<Link href={ROUTES.discover}>Discover</Link>
```

### Add a Navigation Item
```typescript
// In src/config/constants.ts
export const NAV_ITEMS = {
  main: [
    { id: 'library', label: 'Library', path: ROUTES.library, icon: 'library' },
    { id: 'discover', label: 'Discover', path: ROUTES.discover, icon: 'compass' }, // ← Add this
    // ... rest
  ],
  myMusic: [
    // ... my music items
  ],
} as const;
```
It automatically appears in the Sidebar!

### Change Theme Colors
```typescript
// In src/config/constants.ts
export const COLORS = {
  primary: '#22c55e',   // Main brand color
  accent: '#3b82f6',    // Secondary color
  // ... rest
} as const;
```

### Toggle a Feature
```typescript
// In src/config/constants.ts
export const FEATURES = {
  enableAuth: true,
  enableSocial: true,
  enableOfflineMode: false,
  enableDownloads: false, // ← Toggle this
  // ... rest
} as const;

// In your component:
import { FEATURES } from '@/config/constants';

{FEATURES.enableDownloads && <DownloadButton />}
```

### Change Player Settings
```typescript
// In src/config/constants.ts
export const PLAYER_CONFIG = {
  defaultVolume: 70,       // Default volume (0-100)
  initialProgress: 28,     // Starting position in seconds
  seekInterval: 5,         // Skip forward/backward interval
  autoplay: false,
  crossfade: false,
  crossfadeDuration: 3,
  quality: {
    low: '128kbps',
    medium: '256kbps',
    high: '320kbps',
  },
  defaultQuality: 'high',
} as const;
```

### Update API Endpoints
```typescript
// In src/config/constants.ts
export const API_ENDPOINTS = {
  baseUrl: '/api',
  
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    // ... add more
  },
  
  artists: {
    list: '/artists',
    details: (id: string) => `/artists/${id}`,
    // ... add more
  },
  
  // ... rest
} as const;

// Usage:
const response = await fetch(API_ENDPOINTS.artists.details('artist-123'));
```

## 💡 Usage Patterns

### Import Constants
```typescript
import { 
  LAYOUT, 
  ROUTES, 
  COLORS, 
  NAV_ITEMS,
  APP_CONFIG,
  PLAYER_CONFIG,
  FEATURES,
  API_ENDPOINTS 
} from '@/config/constants';
```

### Dynamic Styling
```tsx
// Inline styles (recommended for dynamic values)
<div style={{ width: `${LAYOUT.SIDEBAR_WIDTH}px` }} />

// Tailwind with arbitrary values
<div className={`ml-[${LAYOUT.SIDEBAR_WIDTH}px]`} />
```

### Type-Safe Routes
```tsx
import { ROUTES } from '@/config/constants';

// ✅ Good - autocomplete and type-safe
<Link href={ROUTES.browse}>Browse</Link>

// ❌ Bad - no autocomplete, typo-prone
<Link href="/browse">Browse</Link>
```

### Conditional Features
```tsx
import { FEATURES } from '@/config/constants';

// Simple toggle
{FEATURES.enableAuth && <LoginButton />}

// With loading state
const isEnabled = FEATURES.enableOfflineMode;
```

## 📝 Constants Reference

### APP_CONFIG
```typescript
{
  name: string,        // App name
  tagline: string,     // App tagline
  description: string, // App description
}
```

### LAYOUT
```typescript
{
  SIDEBAR_WIDTH: number,              // Left sidebar width (64px)
  RIGHT_SIDEBAR_WIDTH: number,        // Right sidebar width (80px)
  TOP_BAR_HEIGHT: number,             // Top bar height (20 → 80px)
  PLAYER_HEIGHT: number,              // Player height (24 → 96px)
  MAIN_CONTENT_PADDING_BOTTOM: number,// Bottom padding (32 → 128px)
}
```

### ROUTES
```typescript
{
  home: '/',
  browse: '/browse',
  library: '/library',
  songs: '/songs',
  albums: '/albums',
  artists: '/artists',
  radio: '/radio',
  myMusic: { ... },
  artist: {
    details: (id: string) => `/artists/${id}`,
    songs: (id: string) => `/artists/${id}/songs`,
    // ...
  },
  // ... more
}
```

### NAV_ITEMS
```typescript
{
  main: [
    { id, label, path, icon },
    // ...
  ],
  myMusic: [
    { id, label, path, icon },
    // ...
  ],
}
```

### PLAYER_CONFIG
```typescript
{
  defaultVolume: number,      // 0-100
  initialProgress: number,    // seconds
  seekInterval: number,       // seconds
  autoplay: boolean,
  crossfade: boolean,
  crossfadeDuration: number,  // seconds
  quality: { low, medium, high },
  defaultQuality: string,
}
```

### FEATURES
```typescript
{
  enableAuth: boolean,
  enableSocial: boolean,
  enableOfflineMode: boolean,
  enableDownloads: boolean,
  enableLyrics: boolean,
  enableCollabPlaylists: boolean,
  enableConcertMode: boolean,
  enableCrossfade: boolean,
}
```

## 🔧 Development Tips

### 1. Use Autocomplete
Type `ROUTES.` and let IntelliSense show you all available routes!

### 2. Go to Definition
Cmd/Ctrl + Click on any constant to jump to its definition in `constants.ts`.

### 3. Find All References
Right-click on a constant → "Find All References" to see where it's used.

### 4. Consistent Naming
All constants use SCREAMING_SNAKE_CASE:
- `LAYOUT.SIDEBAR_WIDTH` ✅
- `layout.sidebarWidth` ❌

### 5. Type Safety
TypeScript will catch typos and type errors at compile time:
```typescript
// ✅ Good
const width = LAYOUT.SIDEBAR_WIDTH;

// ❌ Error: Property 'SIDEBAR_WIDHT' does not exist
const width = LAYOUT.SIDEBAR_WIDHT;
```

### 6. Immutability
Constants are immutable thanks to `as const`:
```typescript
// ❌ Error: Cannot assign to 'SIDEBAR_WIDTH' because it is a read-only property
LAYOUT.SIDEBAR_WIDTH = 100;
```

## 🐛 Troubleshooting

### Tailwind classes not applying with constants
**Problem**: `<div className={`w-[${width}px]`} />` doesn't work

**Solution**: Use inline styles instead:
```tsx
<div style={{ width: `${width}px` }} />
```

### TypeScript errors after updating constants
**Problem**: "Property does not exist on type..."

**Solution**: Restart TypeScript server (Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server")

### Constants not updating in UI
**Problem**: Changed a constant but UI didn't update

**Solution**: 
1. Clear Next.js cache: `rm -rf .next`
2. Restart dev server: `npm run dev`

## 📚 Further Reading

- **Full Guide**: See `docs/REFACTORING_GUIDE.md`
- **Summary**: See `REFACTORING_SUMMARY.md`
- **Structure**: See `docs/PROJECT_STRUCTURE.md`

## 🎯 Quick Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run type checking
npm run type-check

# Lint code
npm run lint
```

## 📞 Need Help?

1. Check `docs/REFACTORING_GUIDE.md` for detailed explanations
2. Look at existing components for examples
3. Use TypeScript autocomplete - it's your friend!

---

Happy coding! 🎉
