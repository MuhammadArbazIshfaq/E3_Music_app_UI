// src/components/layout/Sidebar.tsx
'use client';

import React from 'react';
import { Compass, Music, Disc, Mic, Radio, Heart, Library, Podcast, LogOut } from 'lucide-react';
import { APP_CONFIG, ROUTES, NAV_ITEMS, LAYOUT } from '@/config/constants';

/**
 * Sidebar Component
 * 
 * Left navigation sidebar with:
 * - App logo
 * - Main navigation items
 * - My Music section
 * - Log out button
 * 
 * Uses constants for routes and layout dimensions
 */
const Sidebar: React.FC = () => {
  // Icon mapping for navigation items
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    library: Library,
    browse: Compass,
    music: Music,
    disc: Disc,
    mic: Mic,
    radio: Radio,
    heart: Heart,
  };

  return (
    <aside 
      className="bg-dark-400 h-screen fixed left-0 top-0 flex flex-col border-r border-dark-300"
      style={{ width: `${LAYOUT.SIDEBAR_WIDTH}px` }}
    >
      {/* Logo */}
      <div className="px-6 py-6">
        <h1 className="text-2xl font-bold text-primary italic">
          {APP_CONFIG.name.toUpperCase()}
        </h1>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4">
        <div className="space-y-1">
          {NAV_ITEMS.main.map((item) => {
            const Icon = iconMap[item.icon] || Music;
            const isActive = item.path === ROUTES.browse; // Active state logic
            
            return (
              <button
                key={item.id}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary text-dark-500 font-medium'
                    : 'text-gray-400 hover:text-white hover:bg-dark-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* My Music Section */}
        <div className="mt-8">
          <h3 className="px-4 text-sm font-semibold text-gray-500 mb-3">My music</h3>
          <div className="space-y-1">
            {NAV_ITEMS.myMusic.map((item) => {
              const Icon = item.icon === 'music' ? Music : item.icon === 'heart' ? Heart : Podcast;
              
              return (
                <button
                  key={item.id}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-dark-300 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Log out */}
      <div className="px-4 py-6">
        <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
