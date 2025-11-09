// src/components/layout/HtmlShell.tsx
import React from 'react';

interface HtmlShellProps {
  children: React.ReactNode;
  lang?: string;
  fontClassName?: string;
}

/**
 * HtmlShell Component
 * 
 * Wraps the entire application with HTML and Body tags.
 * Handles font loading, language, and any global attributes.
 * 
 * @param children - Child components to render
 * @param lang - Language code (default: 'en')
 * @param fontClassName - Font CSS variable class
 */
export const HtmlShell: React.FC<HtmlShellProps> = ({
  children,
  lang = 'en',
  fontClassName = '',
}) => {
  return (
    <html lang={lang} suppressHydrationWarning>
      <body 
        className={fontClassName}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
};
