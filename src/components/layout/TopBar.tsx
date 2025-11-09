// src/components/layout/TopBar.tsx
'use client';

import React from 'react';
import { SearchBar } from '@/components/ui/SearchBar';
import { Avatar } from '@/components/ui/Avatar';
import { Bell, Grid, Instagram, Menu } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';
import { LAYOUT } from '@/config/constants';

/**
 * TopBar Component
 * 
 * Fixed header bar containing:
 * - Breadcrumb navigation
 * - Search bar
 * - Action icons (grid, menu, social)
 * - Notifications
 * - User profile
 * 
 * Uses LAYOUT constants for height and positioning
 */
const TopBar: React.FC = () => {
  return (
    <header 
      className="bg-dark-400 border-b border-dark-300 fixed top-0 z-40"
      style={{ 
        height: `${LAYOUT.TOP_BAR_HEIGHT}px`,
        left: `${LAYOUT.SIDEBAR_WIDTH}px`,
        right: `${LAYOUT.RIGHT_SIDEBAR_WIDTH}px`
      }}
    >
      <div className="h-full px-8 flex items-center justify-between">
        {/* Left: Breadcrumb Navigation */}
        <div className="flex items-center space-x-4 text-sm">
          <button className="text-gray-400 hover:text-white transition-colors">
            Artists
          </button>
          <span className="text-gray-600">›</span>
          <button className="text-white font-medium">
            Top 2024
          </button>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-2xl mx-8">
          <SearchBar />
        </div>

        {/* Right: Icons and User Profile */}
        <div className="flex items-center space-x-4">
          <IconButton icon={<Grid className="w-5 h-5" />} variant="ghost" />
          <IconButton icon={<Menu className="w-5 h-5" />} variant="ghost" />
          <IconButton icon={<Instagram className="w-5 h-5" />} variant="ghost" />
          <IconButton icon={<Bell className="w-5 h-5" />} variant="ghost" />
          
          <div className="flex items-center space-x-3 ml-4">
            <Avatar
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"
              alt="User"
              size="md"
            />
            <span className="text-white font-medium">Sam Y.</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
