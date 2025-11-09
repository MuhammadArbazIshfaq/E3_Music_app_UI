// src/components/layout/AppLayout.tsx
import React from 'react';
import { LayoutProviders } from './LayoutProviders';

interface AppLayoutProps {
  children: React.ReactNode;
}

/**
 * AppLayout Component
 * 
 * Main layout wrapper that handles providers and common layout structure.
 * Separated from app/layout.tsx for better reusability and testing.
 * 
 * This component:
 * - Wraps children with necessary providers
 * - Applies base layout styles
 * - Can be tested independently of Next.js
 * 
 * @param children - Page content to render
 */
export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <LayoutProviders>
      <div className="min-h-screen bg-dark-500">
        {children}
      </div>
    </LayoutProviders>
  );
};
