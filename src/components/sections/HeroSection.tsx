// src/components/sections/HeroSection.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle, Play } from 'lucide-react';
import { Artist } from '@/types';
import { formatNumber } from '@/utils/formatters';

interface HeroSectionProps {
  artist: Artist;
}

const HeroSection: React.FC<HeroSectionProps> = ({ artist }) => {
  return (
    <section className="relative h-48 sm:h-64 md:h-72 lg:h-80 bg-gradient-to-b from-gray-500 to-dark-400 overflow-hidden rounded-lg">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={artist.imageUrl}
          alt={artist.name}
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-400 via-dark-400/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end px-4 sm:px-6 md:px-8 lg:px-12 pb-4 sm:pb-6 md:pb-8">
        <div className="flex items-center space-x-2 mb-2 md:mb-3">
          {artist.verified && (
            <>
              <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-blue-500 fill-blue-500" />
              <span className="text-xs md:text-sm text-gray-300">Verified User</span>
            </>
          )}
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-2 md:mb-4">
          {artist.name}
        </h1>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <button className="flex items-center space-x-2 bg-white text-dark-500 px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:scale-105 transition-transform text-sm md:text-base">
            <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            <span className="md:hidden">Play</span>
          </button>
          <p className="text-gray-300 text-xs sm:text-sm md:text-base">
            <span className="font-semibold">{formatNumber(artist.monthlyListeners)}</span> listeners for the month
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
