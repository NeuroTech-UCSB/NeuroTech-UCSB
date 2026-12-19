"use client";

import Link from "next/link";
import { memo, useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import type { HomepageContent } from "@/content/types";
import { NeuralWaveCanvas, type WaveBandIndex } from "./NeuralWaveCanvas";
import { HeroTypewriter } from "./HeroTypewriter";

const WAVE_BANDS: { value: WaveBandIndex; label: string; range: string }[] = [
  { value: 0, label: "Delta", range: "0.5–4 Hz" },
  { value: 1, label: "Theta", range: "4–8 Hz" },
  { value: 2, label: "Alpha", range: "8–13 Hz" },
  { value: 3, label: "Beta", range: "13–30 Hz" },
  { value: 4, label: "Gamma", range: "30–100 Hz" },
];

/**
 * Memoized subtle starfield SVG behind the hero cortex.
 * Completely decoupled from wave band state so switching bands never touches it.
 */
const HERO_STARS = [
  { x: 8, y: 14, r: 0.9, c: "#ffffff", o: 0.45 },
  { x: 18, y: 26, r: 1.1, c: "#ffd044", o: 0.5 },
  { x: 29, y: 11, r: 0.8, c: "#a9d4ff", o: 0.38 },
  { x: 43, y: 15, r: 0.9, c: "#7ac6ff", o: 0.42 },
  { x: 55, y: 18, r: 1.2, c: "#ffd044", o: 0.48 },
  { x: 64, y: 10, r: 1.0, c: "#ffffff", o: 0.5 },
  { x: 74, y: 17, r: 1.3, c: "#a9d4ff", o: 0.56 },
  { x: 85, y: 13, r: 0.9, c: "#ffffff", o: 0.44 },
  { x: 93, y: 22, r: 1.1, c: "#ffd044", o: 0.5 },
  { x: 13, y: 46, r: 0.9, c: "#a9d4ff", o: 0.3 },
  { x: 51, y: 36, r: 1.0, c: "#7ac6ff", o: 0.4 },
  { x: 68, y: 31, r: 1.3, c: "#ffffff", o: 0.52 },
  { x: 79, y: 41, r: 1.0, c: "#ffd044", o: 0.46 },
  { x: 90, y: 38, r: 1.1, c: "#a9d4ff", o: 0.48 },
  { x: 11, y: 71, r: 1.0, c: "#7ac6ff", o: 0.34 },
  { x: 37, y: 74, r: 1.1, c: "#ffd044", o: 0.4 },
  { x: 60, y: 69, r: 1.2, c: "#ffffff", o: 0.44 },
  { x: 76, y: 73, r: 1.2, c: "#ffd044", o: 0.5 },
  { x: 89, y: 65, r: 1.0, c: "#ffffff", o: 0.4 },
];

const HeroStars = memo(function HeroStars() {
  return (
    <svg
      className="hero-stars"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {HERO_STARS.map((star, idx) => (
        <circle
          key={idx}
          cx={star.x}
          cy={star.y}
          r={star.r * 0.14}
          fill={star.c}
          opacity={star.o}
        />
      ))}
    </svg>
  );
});

/**
 * Isolated wave canvas + inline 5-band direct-click switcher (Delta → Gamma).
 * Zero native <select> popup -> zero macOS Chrome scroll freeze.
 */
function HeroWaveDock({ cyclingLines }: { cyclingLines: string[] }) {
  const [band, setBand] = useState<WaveBandIndex>(2); // Default: Alpha
  const { reducedMotion, toggleMotion } = useMotionPreference();
  const activeBand = WAVE_BANDS[band];

  return (
    <>
      <NeuralWaveCanvas band={band} variant="hero" className="hero-waves" />

      <div className="hero-utility-bar hero-enter-5">
        <HeroTypewriter phrases={cyclingLines} />

        <div className="hero-wave-controls">
          <div
            className="hero-band-group"
            role="group"
            aria-label="EEG wave frequency band"
          >
            {WAVE_BANDS.map((option) => {
              const isSelected = option.value === band;
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setBand(option.value)}
                  className={`hero-band-btn ${isSelected ? "is-active" : ""}`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <span className="hero-band-hz" aria-live="polite">
            {activeBand.range}
          </span>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={reducedMotion}
            aria-label={
              reducedMotion
                ? "Play background wave animation"
                : "Pause background wave animation"
            }
            title={reducedMotion ? "Play animations" : "Pause animations"}
            className="circle-btn"
          >
            {reducedMotion ? (
              <svg
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4.5 2.75L13 8l-8.5 5.25V2.75z" />
              </svg>
            ) : (
              <svg
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="3.5" y="2.8" width="3" height="10.4" rx="0.8" />
                <rect x="9.5" y="2.8" width="3" height="10.4" rx="0.8" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </>
  );
}

interface HeroSectionProps {
  hero: HomepageContent["hero"];
}

export function HeroSection({ hero }: HeroSectionProps) {
  const cortexRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreference();

  // Scroll Animation #2: Subtle GPU-only cortex drift & fade as hero exits on scroll
  useEffect(() => {
    const el = cortexRef.current;
    if (!el) return;

    if (reducedMotion) {
      el.style.transform = "";
      el.style.opacity = "";
      return;
    }

    let rafId = 0;

    const updateDrift = () => {
      rafId = 0;
      const y = window.scrollY;
      if (y > 900) return;
      const progress = Math.max(0, Math.min(1, y / 680));
      const driftPx = progress * 44;
      const opacity = 0.94 - progress * 0.48;
      el.style.transform = `translate3d(0, calc(-50% - ${driftPx.toFixed(1)}px), 0)`;
      el.style.opacity = opacity.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateDrift);
      }
    };

    updateDrift();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  return (
    <section className="hero-stage" aria-label="NeuroTech@UCSB introduction">
      <HeroStars />

      {/* 3D Cortex artwork blended seamlessly into navy with subtle scroll drift */}
      <div
        ref={cortexRef}
        className="hero-cortex-wrap hero-enter-cortex"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/cortex.jpg"
          alt=""
          className="hero-cortex-img"
          decoding="async"
        />
      </div>

      {/* Emptier, calmer, spacious Hero composition */}
      <div className="wide hero-content">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="hero-line-mask">
              <span className="hero-title-primary hero-enter-1">
                {hero.brandPrimary}
              </span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-title-secondary hero-enter-2">
                {hero.brandSecondary}
              </span>
            </span>
          </h1>

          <p className="hero-tagline hero-enter-3">{hero.tagline}</p>

          <div className="hero-actions hero-enter-4">
            <Link href={hero.primaryCtaHref} className="fill-swipe-cta">
              <span className="fill-swipe-label">
                <span>{hero.primaryCtaLabel}</span>
                <span className="arrow-glyph" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>

            <Link href="/about" className="sweep-link hero-secondary-link">
              About Us
            </Link>
          </div>
        </div>

        <HeroWaveDock cyclingLines={hero.cyclingLines} />
      </div>
    </section>
  );
}
