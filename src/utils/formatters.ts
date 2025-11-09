// src/utils/formatters.ts
// Utility functions for formatting data

/**
 * Format number of seconds to MM:SS format
 */
export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

/**
 * Format large numbers with K/M suffix
 */
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

/**
 * Format date to readable string
 */
export const formatDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = { 
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  };
  return new Intl.DateTimeFormat('en-US', options).format(date);
};

/**
 * Format date for tour display (e.g., "4 SEPT")
 */
export const formatTourDate = (date: Date): string => {
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  return `${day} ${month}`;
};

/**
 * Get short month name
 */
export const getShortMonth = (date: Date): string => {
  return date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
};

/**
 * Format time range (e.g., "7:00 PM - 10:00 PM")
 */
export const formatTimeRange = (startTime: string, endTime?: string): string => {
  if (endTime) {
    return `${startTime} - ${endTime}`;
  }
  return startTime;
};
