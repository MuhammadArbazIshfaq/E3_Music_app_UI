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

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-500">
      {/* Sidebar */}
      <Sidebar />

      {/* Top Bar */}
      <TopBar />

      {/* Main Content */}
      <main className="ml-64 mr-80 mt-20 pb-32">
        <HeroSection artist={mockArtist} />
        <TourDatesSection tourDates={mockTourDates} />
        <PopularSection tracks={mockTracks} />
      </main>

      {/* Right Sidebar */}
      <RightSidebar album={mockCuratedAlbum} />

      {/* Music Player */}
      <MusicPlayer track={mockTracks[0]} />
    </div>
  );
}
