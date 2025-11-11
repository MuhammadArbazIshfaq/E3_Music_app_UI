import type { Metadata } from "next";
import { fontClassName } from "@/config/fonts";
import { baseMetadata } from "@/config/metadata";
import { HtmlShell } from "@/components/layout/HtmlShell";
import { AppLayout } from "@/components/layout/AppLayout";
import "./globals.css";

export const metadata: Metadata = baseMetadata;

interface RootLayoutProps {
  children: React.ReactNode;
}


export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <HtmlShell fontClassName={fontClassName}>
      <AppLayout>
        {children}
      </AppLayout>
    </HtmlShell>
  );
}
