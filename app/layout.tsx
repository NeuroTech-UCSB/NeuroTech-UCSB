/**
 * ============================================================================
 * ROOT SITE LAYOUT — Shared Outer Frame Around Every Page
 * ============================================================================
 *
 * Think of this file like the outer `<html>` and `<body>` of a standard HTML
 * website. The fonts, top Navbar, and bottom Footer stay on every page while
 * `{children}` swaps in whichever page the visitor opened (`/`, `/about`, etc.).
 */

import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { AnimationSettingsProvider } from "./components/layout/AnimationSettings";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import { PageFadeWrapper } from "./components/layout/PageFadeWrapper";

/* Load our 4 Google Fonts once and bind them to CSS variables used in theme.css */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  variable: "--font-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeuroTech@UCSB",
  description:
    "UC Santa Barbara's student neurotechnology club — building brain-computer interfaces, neural hardware, and open research.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${inter.variable}`}
    >
      {/* suppressHydrationWarning prevents browser extensions like Grammarly from triggering warnings */}
      <body suppressHydrationWarning>
        <AnimationSettingsProvider>
          {/* Keyboard accessibility shortcut to skip straight past the navbar */}
          <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">
            <PageFadeWrapper>{children}</PageFadeWrapper>
          </main>
          <Footer />
        </AnimationSettingsProvider>
      </body>
    </html>
  );
}
