'use client';

import React from 'react';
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
 * Main landing page displaying:
 * - Artist hero section
 * - Tour dates
 * - Popular tracks
 * - Curated album (right sidebar)
 * - Music player (bottom)
 * 
 * Layout uses constants for consistent spacing
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-dark-500">
      {/* Left Sidebar Navigation */}
      <Sidebar />

      {/* Top Navigation Bar */}
      <TopBar />

      {/* Main Content Area */}
      <main 
        style={{
          marginLeft: `${LAYOUT.SIDEBAR_WIDTH}px`,
          marginRight: `${LAYOUT.RIGHT_SIDEBAR_WIDTH}px`,
          marginTop: `${LAYOUT.TOP_BAR_HEIGHT}px`,
          paddingBottom: `${LAYOUT.PLAYER_HEIGHT}px`,
        }}
      >
        <HeroSection artist={mockArtist} />
        <TourDatesSection tourDates={mockTourDates} />
        <PopularSection tracks={mockTracks} />
      </main>

      {/* Right Sidebar - Curated Album */}
      <RightSidebar album={mockCuratedAlbum} />

      {/* Bottom Music Player */}
      <MusicPlayer track={mockTracks[0]} />
    </div>
  );
}
