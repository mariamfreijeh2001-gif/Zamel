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
  weight: ["400", "500", "600", "700"],
});

export const fontClassNames = `${inter.variable} ${plexArabic.variable}`;
