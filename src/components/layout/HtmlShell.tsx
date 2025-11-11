import React from 'react';

interface HtmlShellProps {
  children: React.ReactNode;
  lang?: string;
  fontClassName?: string;
}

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
