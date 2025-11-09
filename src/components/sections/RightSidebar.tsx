// src/components/sections/RightSidebar.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { Album } from '@/types';
import { formatDuration } from '@/utils/formatters';
import { Play } from 'lucide-react';
import { LAYOUT } from '@/config/constants';

interface RightSidebarProps {
  album: Album;
}

/**
 * RightSidebar Component
 * 
 * Displays currently selected album with:
 * - Album cover art
 * - Album metadata
 * - Like counter and track count
 * - Full track listing with thumbnails
 * 
 * Uses LAYOUT constants for width
 */
const RightSidebar: React.FC<RightSidebarProps> = ({ album }) => {
  return (
    <aside 
      className="bg-dark-400 h-screen fixed right-0 top-0 border-l border-dark-300 overflow-y-auto"
      style={{ width: `${LAYOUT.RIGHT_SIDEBAR_WIDTH}px` }}
    >
      <div className="p-6">
        {/* Album Cover */}
        <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-4">
          <Image
            src={album.coverUrl}
            alt={album.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Album Info */}
        <div className="mb-6">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">
            {album.type === 'curated' ? 'Curated Album' : 'Album'}
          </p>
          <h2 className="text-2xl font-bold text-white mb-2">{album.title}</h2>
          <div className="flex items-center text-gray-400 text-sm space-x-2">
            <span className="font-medium">{album.artist}</span>
          </div>
        </div>

        {/* Like Counter */}
        <div className="flex items-center space-x-2 mb-6">
          <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
          </svg>
          <span className="text-white font-medium">456k Likes</span>
          <span className="text-gray-400">• 22 Songs</span>
        </div>

        {/* Track List */}
        <div className="space-y-3">
          {album.tracks.map((track, index) => (
            <div
              key={track.id}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-dark-300 cursor-pointer group transition-colors"
            >
              {/* Album Cover Thumbnail */}
              <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
                <Image
                  src={track.coverUrl}
                  alt={track.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 flex items-center justify-center transition-all">
                  <Play className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 fill-white" />
                </div>
              </div>

              {/* Track Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary text-dark-500">
                        {index + 1}
                      </span>
                      <p className="text-sm font-medium text-white truncate">
                        {track.name}
                      </p>
                    </div>
                    <p className="text-xs text-gray-400">{track.artist}</p>
                  </div>
                  <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                    {formatDuration(track.duration)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;
