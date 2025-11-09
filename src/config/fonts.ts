// src/config/fonts.ts
import { Inter } from "next/font/google";

/**
 * Primary font configuration for the application
 * Uses Inter font family with optimized settings
 */
export const interFont = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap", // Better performance - shows fallback font while loading
  weight: ["300", "400", "500", "600", "700", "800"], // Available font weights
  preload: true,
});

/**
 * Font class name to apply to body element
 * Usage: <body className={fontClassName}>
 */
export const fontClassName = interFont.variable;

/**
 * Font family configuration for Tailwind CSS
 * Import this in tailwind.config.ts if needed
 */
export const fontFamily = {
  sans: ["var(--font-inter)", "system-ui", "sans-serif"],
};

/**
 * Get font class with additional classes
 * @param additionalClasses - Additional Tailwind classes to append
 * @returns Combined class string
 */
export const getFontClass = (additionalClasses?: string): string => {
  return additionalClasses 
    ? `${fontClassName} ${additionalClasses}`
    : fontClassName;
};
