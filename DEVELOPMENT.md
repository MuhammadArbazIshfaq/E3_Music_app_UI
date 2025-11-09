# Component Development Guide

## Creating New Components

### 1. UI Components (`src/components/ui/`)

Small, reusable components that don't contain business logic.

**Example: Creating a new Badge component**

```typescript
// src/components/ui/NewComponent.tsx
import React from 'react';

interface NewComponentProps {
  // Define your props
  variant?: 'default' | 'primary';
  children: React.ReactNode;
}

export const NewComponent: React.FC<NewComponentProps> = ({
  variant = 'default',
  children,
}) => {
  return (
    <div className={`base-classes ${variant === 'primary' ? 'primary-classes' : 'default-classes'}`}>
      {children}
    </div>
  );
};
```

### 2. Layout Components (`src/components/layout/`)

Components that define the structure of pages.

### 3. Section Components (`src/components/sections/`)

Larger components that make up page sections.

## Best Practices

1. **Always use TypeScript** - Define interfaces for all props
2. **Use Tailwind for styling** - Avoid inline styles
3. **Make components reusable** - Think about different use cases
4. **Keep components small** - One responsibility per component
5. **Use proper naming** - PascalCase for components, camelCase for functions
6. **Export properly** - Named exports for utilities, default for components
7. **Add hover states** - Improve user experience
8. **Consider accessibility** - Use semantic HTML and ARIA labels

## Styling Guidelines

### Color Palette
- Primary: `#7FE67F` (green accent)
- Dark backgrounds: `dark-100` to `dark-500`
- Text: `white`, `gray-300`, `gray-400`

### Common Patterns
```typescript
// Hover effect
className="hover:bg-dark-200 transition-colors"

// Card
className="bg-dark-300 rounded-lg p-4"

// Button
className="bg-primary text-dark-500 px-4 py-2 rounded-lg hover:bg-primary-light"

// Text hierarchy
<h1 className="text-4xl font-bold text-white">
<h2 className="text-2xl font-bold text-white">
<p className="text-sm text-gray-400">
```

## Adding New Pages

1. Create a new file in `src/app/[page-name]/page.tsx`
2. Use the same layout structure
3. Import necessary components
4. Add navigation link in Sidebar

```typescript
// src/app/artists/page.tsx
'use client';

import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';

export default function ArtistsPage() {
  return (
    <div className="min-h-screen bg-dark-500">
      <Sidebar />
      <TopBar />
      <main className="ml-64 mr-80 mt-20 pb-32">
        {/* Your content here */}
      </main>
    </div>
  );
}
```

## State Management

Currently using React useState. For production, consider:

- **Zustand** - Lightweight state management
- **Redux Toolkit** - For complex state
- **React Query** - For server state

Example with Zustand:

```typescript
// src/store/playerStore.ts
import create from 'zustand';

interface PlayerState {
  isPlaying: boolean;
  currentTrack: Track | null;
  setIsPlaying: (playing: boolean) => void;
  setCurrentTrack: (track: Track) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  isPlaying: false,
  currentTrack: null,
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setCurrentTrack: (track) => set({ currentTrack: track }),
}));
```

## API Integration

When ready to connect to backend:

```typescript
// src/lib/api.ts
const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export async function fetchArtist(id: string) {
  const response = await fetch(`${API_BASE}/artists/${id}`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`,
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch artist');
  }
  
  return response.json();
}
```

## Testing

When implementing tests:

```typescript
// src/components/ui/__tests__/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from '../Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
  
  it('calls onClick handler', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    screen.getByText('Click me').click();
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## Performance Optimization

1. **Use Next.js Image** - Automatic optimization
2. **Lazy load components** - For off-screen content
3. **Memoize expensive computations** - useMemo, useCallback
4. **Virtual scrolling** - For long lists
5. **Code splitting** - Dynamic imports

```typescript
// Dynamic import example
const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <div>Loading...</div>,
});
```

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

### Environment Variables
Don't forget to set environment variables in your deployment platform!
