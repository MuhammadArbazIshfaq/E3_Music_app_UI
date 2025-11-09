// src/components/sections/PopularSection.tsx
'use client';

import React from 'react';
import { Track } from '@/types';
import { formatDuration } from '@/utils/formatters';
import Image from 'next/image';
import { Heart, Play } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';

interface PopularSectionProps {
  tracks: Track[];
}

const PopularSection: React.FC<PopularSectionProps> = ({ tracks }) => {
  return (
    <section className="px-12 py-8">
      <h2 className="text-2xl font-bold text-white mb-6">Popular</h2>
      
      <div className="space-y-2">
        {/* Table Header */}
        <div className="grid grid-cols-[auto,3fr,2fr,1fr] gap-4 px-4 py-2 text-sm text-gray-400 border-b border-dark-300">
          <div className="w-8">#</div>
          <div>Name</div>
          <div>Album</div>
          <div className="text-right">Duration</div>
        </div>
        
        {/* Track Rows */}
        {tracks.map((track, index) => (
          <div
            key={track.id}
            className="grid grid-cols-[auto,3fr,2fr,1fr] gap-4 px-4 py-3 rounded-lg hover:bg-dark-300 group transition-colors cursor-pointer"
          >
            {/* Index / Play Button */}
            <div className="w-8 flex items-center justify-center">
              <span className="group-hover:hidden text-gray-400">{index + 1}</span>
              <Play className="hidden group-hover:block w-4 h-4 text-white fill-white" />
            </div>
            
            {/* Track Info */}
            <div className="flex items-center space-x-3 min-w-0">
              <div className="relative w-10 h-10 rounded overflow-hidden flex-shrink-0">
                <Image
                  src={track.coverUrl}
                  alt={track.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-white font-medium truncate">{track.name}</p>
                <p className="text-sm text-gray-400 truncate">{track.artist}</p>
              </div>
            </div>
            
            {/* Album */}
            <div className="flex items-center">
              <p className="text-gray-400 truncate">{track.album}</p>
            </div>
            
            {/* Duration & Like */}
            <div className="flex items-center justify-end space-x-4">
              <IconButton
                icon={<Heart className="w-4 h-4" />}
                size="sm"
                variant="ghost"
              />
              <span className="text-gray-400 w-12 text-right">{formatDuration(track.duration)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularSection;
