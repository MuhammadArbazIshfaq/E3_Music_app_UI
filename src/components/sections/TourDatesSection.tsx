// src/components/sections/TourDatesSection.tsx
'use client';

import React from 'react';
import { TourDate } from '@/types';
import { formatTourDate, getShortMonth } from '@/utils/formatters';
import { Card } from '@/components/ui/Card';

interface TourDatesSectionProps {
  tourDates: TourDate[];
}

const TourDatesSection: React.FC<TourDatesSectionProps> = ({ tourDates }) => {
  return (
    <section className="py-6 md:py-8">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6">Currently on tour</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {tourDates.map((tour) => {
          const day = tour.date.getDate();
          const month = getShortMonth(tour.date);
          
          return (
            <Card key={tour.id} className="p-3 md:p-4">
              <div className="flex space-x-3 md:space-x-4">
                {/* Date Badge */}
                <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-dark-200 rounded-lg flex flex-col items-center justify-center">
                  <span className="text-xs text-gray-400 font-medium">{month}</span>
                  <span className="text-xl md:text-2xl font-bold text-white">{day}</span>
                </div>
                
                {/* Tour Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm md:text-base text-white font-semibold mb-1 truncate">{tour.city}</h3>
                  <p className="text-xs md:text-sm text-gray-400 mb-1">{tour.artistName}</p>
                  <p className="text-xs md:text-sm text-gray-500 truncate">
                    {tour.time} • {tour.venue}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default TourDatesSection;
