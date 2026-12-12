import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Outfit,
  Pixelify_Sans,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "./components/layout/MotionProvider";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

/**
 * Fonts for NeuroTech @ UCSB:
 * - Outfit:         Bold, modern geometric display font for headlines & wordmark
 * - Inter:          Clean, readable body font for paragraphs
 * - JetBrains Mono: Crisp technical font for navbar, labels, and buttons
 * - Pixelify Sans:  Expressive pixel-tech accent used sparingly on key focal moments
 */
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixelify-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeuroTech @ UCSB",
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
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable} ${pixelifySans.variable}`}
    >
      <body>
        <MotionProvider>
          <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
