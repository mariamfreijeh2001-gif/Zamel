import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
});

export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-ar",
  display: "swap",
  // Two weights keep the preload budget small; 500/700 fall back to the nearest face.
  weight: ["400", "600"],
});

export const fontClassNames = `${inter.variable} ${plexArabic.variable}`;
