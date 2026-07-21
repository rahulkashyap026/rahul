import { Inter } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Display font falls back to Inter via CSS variable if Clash Display is not loaded.
export const displayFontClass = "--font-display";