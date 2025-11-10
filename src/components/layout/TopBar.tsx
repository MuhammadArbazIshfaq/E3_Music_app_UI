// src/components/layout/TopBar.tsx
'use client';

import React from 'react';
import { SearchBar } from '@/components/ui/SearchBar';
import { Avatar } from '@/components/ui/Avatar';
import { Bell, Grid, Instagram, Menu as MenuIcon } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';
import { LAYOUT } from '@/config/constants';

/**
 * TopBar Component
 * 
 * Responsive fixed header bar:
 * - Desktop: Full features with search, icons, and profile
 * - Tablet: Simplified layout
 * - Mobile: Hamburger menu, minimal controls
 * 
 * Uses LAYOUT constants for height and positioning
 */

interface TopBarProps {
  onMenuClick?: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onMenuClick }) => {
  return (
    <header 
      className="bg-dark-400 border-b border-dark-300 fixed top-0 z-40 left-0 right-0 lg:left-64"
      style={{ 
        height: `${LAYOUT.TOP_BAR_HEIGHT}px`,
      }}
    >
      <div className="h-full px-4 md:px-8 flex items-center justify-between gap-4">
        {/* Left: Hamburger (Mobile) + Breadcrumb */}
        <div className="flex items-center space-x-4">
          {/* Hamburger Menu - Mobile Only */}
          <button
            onClick={onMenuClick}
            className="lg:hidden text-gray-400 hover:text-white transition-colors"
            aria-label="Open menu"
          >
            <MenuIcon className="w-6 h-6" />
          </button>

          {/* Breadcrumb Navigation - Hidden on small mobile */}
          <div className="hidden sm:flex items-center space-x-4 text-sm">
            <button className="text-gray-400 hover:text-white transition-colors">
              Artists
            </button>
            <span className="text-gray-600">›</span>
            <button className="text-white font-medium">
              Top 2024
            </button>
          </div>
        </div>

        {/* Center: Search Bar - Hidden on mobile */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-8">
          <SearchBar />
        </div>

        {/* Right: Icons and User Profile */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Desktop Icons - Hidden on mobile */}
          <div className="hidden lg:flex items-center space-x-4">
            <IconButton icon={<Grid className="w-5 h-5" />} variant="ghost" />
            <IconButton icon={<MenuIcon className="w-5 h-5" />} variant="ghost" />
            <IconButton icon={<Instagram className="w-5 h-5" />} variant="ghost" />
          </div>
          
          {/* Notification - Always visible */}
          <IconButton icon={<Bell className="w-5 h-5" />} variant="ghost" />
          
          {/* User Profile */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <Avatar
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"
              alt="User"
              size="md"
            />
            <span className="hidden md:inline text-white font-medium">Sam Y.</span>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar - Below header */}
      <div className="md:hidden px-4 py-3 border-t border-dark-300">
        <SearchBar />
      </div>
    </header>
  );
};

export default TopBar;
