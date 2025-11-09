import type { Metadata } from "next";
import { fontClassName } from "@/config/fonts";
import { baseMetadata } from "@/config/metadata";
import { HtmlShell } from "@/components/layout/HtmlShell";
import { AppLayout } from "@/components/layout/AppLayout";
import "./globals.css";

// Export metadata from centralized configuration
export const metadata: Metadata = baseMetadata;

interface RootLayoutProps {
  children: React.ReactNode;
}

/**
 * Root Layout for the Application
 * 
 * This is the main layout file required by Next.js App Router.
 * It delegates most logic to separate components for better maintainability.
 * 
 * Structure:
 * - HtmlShell: Handles <html> and <body> tags with font configuration
 * - AppLayout: Handles providers and base layout structure
 * 
 * @param children - Page content
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <HtmlShell fontClassName={fontClassName}>
      <AppLayout>
        {children}
      </AppLayout>
    </HtmlShell>
  );
}
