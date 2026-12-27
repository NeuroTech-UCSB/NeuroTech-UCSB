import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "./components/layout/MotionProvider";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import { SiteWaveBackdrop } from "./components/layout/SiteWaveBackdrop";

/**
 * Fonts for NeuroTech@UCSB:
 * - Outfit:         Clean geometric display font for headlines & wordmark
 * - Inter:          Readable body font for paragraphs
 * - JetBrains Mono: Crisp technical font for navbar, labels, and buttons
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
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <MotionProvider>
          <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a>
          <SiteWaveBackdrop />
          <Navbar />
          <main id="main-content" className="site-main">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
