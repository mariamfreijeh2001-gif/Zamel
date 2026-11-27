import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-ar",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const fontClassNames = `${manrope.variable} ${plexArabic.variable}`;
