import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "./components/layout/MotionProvider";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import { PageTransitionShell } from "./components/layout/PageTransitionShell";

/**
 * Fonts for NeuroTech@UCSB:
 * - Manrope:        Crisp geometric display font for headlines, brand & headings
 * - Inter:          Clean body font for paragraphs, nav & buttons
 * - JetBrains Mono: Selective technical font for eyebrows, row numbers & captions
 */
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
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
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable}`}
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
