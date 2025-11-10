// src/components/layout/Sidebar.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Compass, Music, Disc, Mic, Radio, Heart, Library, Podcast, LogOut, X } from 'lucide-react';
import { APP_CONFIG, ROUTES, NAV_ITEMS, LAYOUT } from '@/config/constants';

/**
 * Sidebar Component
 * 
 * Responsive left navigation sidebar:
 * - Desktop: Always visible, fixed position
 * - Tablet: Narrower width
 * - Mobile: Hidden by default, shows as drawer when opened
 * 
 * Uses constants for routes and layout dimensions
 */

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="px-6 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary italic">
          {APP_CONFIG.name.toUpperCase()}
        </h1>
        {/* Close button for mobile */}
        {isMobile && (
          <button
            onClick={onClose}
            className="lg:hidden text-gray-400 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 overflow-y-auto">
        <div className="space-y-1">
          {NAV_ITEMS.main.map((item) => {
            const Icon = iconMap[item.icon] || Music;
            const isActive = item.path === ROUTES.browse;
            
            return (
              <button
                key={item.id}
                onClick={() => isMobile && onClose?.()}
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
                  onClick={() => isMobile && onClose?.()}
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
        <button 
          onClick={() => isMobile && onClose?.()}
          className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Log out</span>
        </button>
      </div>
    </>
  );

  // Mobile: Drawer overlay
  if (isMobile) {
    return (
      <>
        {/* Backdrop */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
        )}
        
        {/* Drawer */}
        <aside
          className={`bg-dark-400 h-screen fixed left-0 top-0 flex flex-col border-r border-dark-300 z-50 transition-transform duration-300 lg:hidden ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ width: `${LAYOUT.SIDEBAR_WIDTH}px` }}
        >
          {sidebarContent}
        </aside>
      </>
    );
  }

  // Desktop/Tablet: Always visible
  return (
    <aside
      className="bg-dark-400 h-screen fixed left-0 top-0 hidden lg:flex flex-col border-r border-dark-300 z-30"
      style={{ 
        width: `${LAYOUT.SIDEBAR_WIDTH}px`
      }}
    >
      {sidebarContent}
    </aside>
  );
};

export default Sidebar;
