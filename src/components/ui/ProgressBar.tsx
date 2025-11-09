// src/components/ui/ProgressBar.tsx
import React from 'react';

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  className?: string;
  showThumb?: boolean;
  onChange?: (value: number) => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  className = '',
  showThumb = false,
  onChange,
}) => {
  const percentage = (value / max) * 100;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onChange) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const newValue = (percentage / 100) * max;
    onChange(Math.min(Math.max(newValue, 0), max));
  };

  return (
    <div
      className={`relative h-1 bg-gray-600 rounded-full cursor-pointer group ${className}`}
      onClick={handleClick}
    >
      <div
        className="absolute h-full bg-primary rounded-full transition-all duration-100"
        style={{ width: `${percentage}%` }}
      >
        {showThumb && (
          <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </div>
    </div>
  );
};
