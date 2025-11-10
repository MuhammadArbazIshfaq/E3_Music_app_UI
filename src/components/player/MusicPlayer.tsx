// src/components/player/MusicPlayer.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Repeat, 
  Shuffle, 
  Volume2, 
  Heart,
  ListMusic,
  Repeat1
} from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Track } from '@/types';
import { formatDuration } from '@/utils/formatters';
import { LAYOUT, PLAYER_CONFIG } from '@/config/constants';

interface MusicPlayerProps {
  track: Track;
}

/**
 * MusicPlayer Component
 * 
 * Responsive fixed bottom music player:
 * - Desktop: Full controls with volume, shuffle, repeat
 * - Tablet: Simplified layout
 * - Mobile: Essential controls only (play/pause, skip)
 * 
 * Uses LAYOUT and PLAYER_CONFIG constants
 */
const MusicPlayer: React.FC<MusicPlayerProps> = ({ track }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState<number>(PLAYER_CONFIG.initialProgress);
  const [volume, setVolume] = useState<number>(PLAYER_CONFIG.defaultVolume);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-dark-500 border-t border-dark-300 z-50"
      style={{ height: `${LAYOUT.PLAYER_HEIGHT}px` }}
    >
      <div className="h-full px-3 md:px-6 flex items-center justify-between gap-2 md:gap-4">
        {/* Left: Currently Playing Track Info */}
        <div className="flex items-center space-x-2 md:space-x-4 flex-1 min-w-0 md:w-80">
          <div className="relative w-10 h-10 md:w-14 md:h-14 rounded overflow-hidden flex-shrink-0">
            <Image
              src={track.coverUrl}
              alt={track.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1 hidden sm:block">
            <p className="text-white font-medium truncate text-xs md:text-sm">{track.artist}</p>
            <p className="text-gray-400 truncate text-xs md:text-sm">{track.name}</p>
          </div>
          <IconButton
            icon={<Heart className={`w-4 h-4 md:w-5 md:h-5 ${isLiked ? 'fill-primary text-primary' : ''}`} />}
            variant="ghost"
            onClick={() => setIsLiked(!isLiked)}
          />
        </div>

        {/* Center: Player Controls */}
        <div className="flex-1 max-w-2xl px-2 md:px-8">
          <div className="flex flex-col items-center">
            {/* Control Buttons */}
            <div className="flex items-center space-x-2 md:space-x-4 mb-1 md:mb-2">
              {/* Shuffle - Hidden on mobile */}
              <div className="hidden md:block">
                <IconButton icon={<Shuffle className="w-4 h-4" />} variant="ghost" size="sm" />
              </div>
              
              <IconButton icon={<SkipBack className="w-4 h-4 md:w-5 md:h-5" />} variant="ghost" />
              
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 md:w-5 md:h-5 text-dark-500 fill-dark-500" />
                ) : (
                  <Play className="w-4 h-4 md:w-5 md:h-5 text-dark-500 fill-dark-500 ml-0.5" />
                )}
              </button>
              
              <IconButton icon={<SkipForward className="w-4 h-4 md:w-5 md:h-5" />} variant="ghost" />
              
              {/* Repeat - Hidden on mobile */}
              <div className="hidden md:block">
                <IconButton icon={<Repeat className="w-4 h-4" />} variant="ghost" size="sm" />
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full flex items-center space-x-2 md:space-x-3">
              <span className="text-xs text-gray-400 w-8 md:w-10 text-right">
                {formatDuration(currentTime)}
              </span>
              <ProgressBar
                value={currentTime}
                max={track.duration}
                onChange={setCurrentTime}
                showThumb
                className="flex-1"
              />
              <span className="text-xs text-gray-400 w-8 md:w-10">
                {formatDuration(track.duration)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Volume and Additional Controls - Hidden on mobile/tablet */}
        <div className="hidden lg:flex items-center space-x-3 w-64 xl:w-80 justify-end">
          <IconButton icon={<ListMusic className="w-5 h-5" />} variant="ghost" />
          <div className="flex items-center space-x-2">
            <IconButton icon={<Volume2 className="w-5 h-5" />} variant="ghost" size="sm" />
            <ProgressBar
              value={volume}
              max={100}
              onChange={setVolume}
              className="w-20 xl:w-24"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
