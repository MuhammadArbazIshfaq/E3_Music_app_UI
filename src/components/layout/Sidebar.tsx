// src/components/layout/Sidebar.tsx
'use client';

import React from 'react';
import { Home, Compass, Music, Disc, Mic, Radio, Heart, Library, Podcast } from 'lucide-react';

const Sidebar: React.FC = () => {
  const mainNavItems = [
    { icon: Library, label: 'Library', path: '/library' },
    { icon: Compass, label: 'Browse', path: '/browse', active: true },
    { icon: Music, label: 'Songs', path: '/songs' },
    { icon: Disc, label: 'Albums', path: '/albums' },
    { icon: Mic, label: 'Artists', path: '/artists' },
    { icon: Radio, label: 'Radio', path: '/radio' },
  ];

  const myMusicItems = [
    { icon: Music, label: 'Tracks', path: '/my-music/tracks' },
    { icon: Heart, label: 'Favorite', path: '/my-music/favorite' },
    { icon: Podcast, label: 'Podcast', path: '/my-music/podcast' },
  ];

  return (
    <aside className="w-64 bg-dark-400 h-screen fixed left-0 top-0 flex flex-col border-r border-dark-300">
      {/* Logo */}
      <div className="px-6 py-6">
        <h1 className="text-2xl font-bold text-primary italic">YOUR WAVE</h1>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4">
        <div className="space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  item.active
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
            {myMusicItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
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
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
