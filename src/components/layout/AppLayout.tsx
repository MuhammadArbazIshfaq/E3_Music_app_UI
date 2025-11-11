import React from 'react';
import { LayoutProviders } from './LayoutProviders';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <LayoutProviders>
      <div className="min-h-screen bg-dark-500">
        {children}
      </div>
    </LayoutProviders>
  );
};
