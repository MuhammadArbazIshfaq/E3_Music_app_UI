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


export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-500">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <TopBar onMenuClick={() => setIsSidebarOpen(true)} />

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

      <div className="hidden xl:block">
        <RightSidebar album={mockCuratedAlbum} />
      </div>

      <MusicPlayer track={mockTracks[0]} />
    </div>
  );
}
