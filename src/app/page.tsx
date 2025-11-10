'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import HeroSection from '@/components/sections/HeroSection';
import TourDatesSection from '@/components/sections/TourDatesSection';
import PopularSection from '@/components/sections/PopularSection';
import RightSidebar from '@/components/sections/RightSidebar';
import MusicPlayer from '@/components/player/MusicPlayer';
import { mockArtist, mockTourDates, mockTracks, mockCuratedAlbum } from '@/data/mockData';
import { LAYOUT } from '@/config/constants';

/**
 * Home Page Component
 * 
 * Responsive main landing page displaying:
 * - Artist hero section
 * - Tour dates
 * - Popular tracks
 * - Curated album (right sidebar - desktop only)
 * - Music player (bottom)
 * 
 * Layout adapts to mobile, tablet, and desktop screens
 */
export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-500">
      {/* Left Sidebar Navigation */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Top Navigation Bar */}
      <TopBar onMenuClick={() => setIsSidebarOpen(true)} />

      {/* Main Content Area - Responsive spacing */}
      <main 
        className="pt-20 pb-24 px-4 md:px-6 lg:pl-64 xl:pr-80 lg:pt-20 md:pt-32"
        style={{
          paddingBottom: `${LAYOUT.PLAYER_HEIGHT}px`,
        }}
      >
        <HeroSection artist={mockArtist} />
        <TourDatesSection tourDates={mockTourDates} />
        <PopularSection tracks={mockTracks} />
      </main>

      {/* Right Sidebar - Desktop Only */}
      <div className="hidden xl:block">
        <RightSidebar album={mockCuratedAlbum} />
      </div>

      {/* Bottom Music Player */}
      <MusicPlayer track={mockTracks[0]} />
    </div>
  );
}
