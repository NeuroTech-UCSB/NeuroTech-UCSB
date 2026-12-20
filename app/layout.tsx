import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "./components/layout/MotionProvider";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import { PageTransitionShell } from "./components/layout/PageTransitionShell";

/**
 * High-contrast editorial + technical typography for NeuroTech@UCSB:
 * - Instrument Serif: Clean upright editorial display headings
 * - Space Grotesk:    Bold geometric wordmark & clean structural subheadings
 * - IBM Plex Mono:    Crisp technical monospace for nav, tags, controls & notes
 * - Inter:            Effortless readability for longer body paragraphs
 */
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
    "UC Santa Barbara's student neurotechnology community — building brain-computer interfaces, neural hardware, and open research.",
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
      <body>
        <MotionProvider>
          <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">
            <PageTransitionShell>{children}</PageTransitionShell>
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
