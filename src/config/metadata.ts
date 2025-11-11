// src/config/metadata.ts
import type { Metadata } from "next";


export const baseMetadata: Metadata = {
  title: {
    default: "Your Wave - Music Streaming",
    template: "%s | Your Wave", // For page-specific titles
  },
  description: "Stream your favorite music with Your Wave. Discover new artists, create playlists, and enjoy unlimited music streaming.",
  keywords: [
    "music streaming",
    "online music",
    "playlist",
    "artists",
    "albums",
    "songs",
    "music player",
    "streaming service",
  ],
  authors: [{ name: "Your Wave Team" }],
  creator: "Your Wave",
  publisher: "Your Wave",
  applicationName: "Your Wave",
  
  // Open Graph metadata for social media sharing
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourwave.com",
    siteName: "Your Wave",
    title: "Your Wave - Music Streaming",
    description: "Stream your favorite music with Your Wave",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Your Wave - Music Streaming Platform",
        type: "image/jpeg",
      },
    ],
  },
  
  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    title: "Your Wave - Music Streaming",
    description: "Stream your favorite music with Your Wave",
    creator: "@yourwave",
    images: ["/twitter-image.jpg"],
  },
  
  // Search engine directives
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  
  // Icons and manifest
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  
  // Additional metadata
  category: "entertainment",
};


export const generatePageMetadata = (
  title: string,
  description?: string,
  image?: string
): Metadata => {
  return {
    title,
    description: description || baseMetadata.description,
    openGraph: {
      ...baseMetadata.openGraph,
      title,
      description: description || baseMetadata.description as string,
      images: image ? [{ url: image }] : baseMetadata.openGraph?.images,
    },
    twitter: {
      ...baseMetadata.twitter,
      title,
      description: description || baseMetadata.description as string,
      images: image ? [image] : baseMetadata.twitter?.images,
    },
  };
};


export const generateArtistMetadata = (
  artistName: string,
  artistImage?: string,
  monthlyListeners?: number
): Metadata => {
  const description = monthlyListeners
    ? `Listen to ${artistName} on Your Wave. ${monthlyListeners.toLocaleString()} monthly listeners.`
    : `Listen to ${artistName} on Your Wave.`;
    
  return generatePageMetadata(artistName, description, artistImage);
};


export const generateAlbumMetadata = (
  albumTitle: string,
  artistName: string,
  albumImage?: string
): Metadata => {
  const description = `Listen to ${albumTitle} by ${artistName} on Your Wave.`;
  return generatePageMetadata(`${albumTitle} - ${artistName}`, description, albumImage);
};
