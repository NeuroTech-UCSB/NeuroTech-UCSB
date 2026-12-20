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

const HERO_STARS = [
  { x: 7, y: 14, r: 0.9, c: "#ffffff", o: 0.42 },
  { x: 16, y: 28, r: 1.1, c: "#ffd044", o: 0.48 },
  { x: 24, y: 12, r: 0.8, c: "#a9d4ff", o: 0.36 },
  { x: 35, y: 20, r: 0.9, c: "#ffffff", o: 0.34 },
  { x: 47, y: 11, r: 1.0, c: "#7ac6ff", o: 0.42 },
  { x: 58, y: 15, r: 1.2, c: "#ffd044", o: 0.48 },
  { x: 69, y: 10, r: 0.9, c: "#ffffff", o: 0.46 },
  { x: 79, y: 19, r: 1.2, c: "#a9d4ff", o: 0.5 },
  { x: 89, y: 14, r: 0.9, c: "#ffffff", o: 0.4 },
  { x: 94, y: 26, r: 1.1, c: "#ffd044", o: 0.46 },
  { x: 11, y: 52, r: 0.9, c: "#a9d4ff", o: 0.3 },
  { x: 22, y: 66, r: 1.0, c: "#ffffff", o: 0.34 },
  { x: 38, y: 74, r: 1.1, c: "#ffd044", o: 0.42 },
  { x: 64, y: 71, r: 1.2, c: "#ffffff", o: 0.42 },
  { x: 78, y: 62, r: 1.1, c: "#7ac6ff", o: 0.4 },
  { x: 88, y: 54, r: 1.0, c: "#ffd044", o: 0.44 },
  { x: 93, y: 74, r: 0.9, c: "#ffffff", o: 0.36 },
  { x: 14, y: 78, r: 0.9, c: "#7ac6ff", o: 0.34 },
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
          r={star.r * 0.13}
          fill={star.c}
          opacity={star.o}
        />
      ))}
    </svg>
  );
});

/**
 * Isolated lag-free 5-band EEG wave canvas + discreet bottom-right pill switcher.
 * State lives strictly here so switching Delta -> Gamma never touches Hero DOM.
 */
function HeroWaveLayer() {
  const [band, setBand] = useState<WaveBandIndex>(2); // Default: Alpha
  const { reducedMotion, toggleMotion } = useMotionPreference();
  const activeBand = WAVE_BANDS[band];

  return (
    <>
      <NeuralWaveCanvas band={band} variant="hero" className="hero-waves" />

      <div className="hero-wave-dock hero-enter-5">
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
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4.5 2.75L13 8l-8.5 5.25V2.75z" />
            </svg>
          ) : (
            <svg
              width="12"
              height="12"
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
    </>
  );
}

interface HeroSectionProps {
  hero: HomepageContent["hero"];
}

export function HeroSection({ hero }: HeroSectionProps) {
  const cortexRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreference();

  // Scroll-linked cortex expansion + gentle upward drift as Hero hands off to Act 2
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
      if (y > 950) return;
      const p = Math.max(0, Math.min(1, y / 680));
      const driftPx = p * 54;
      const scale = 1 + p * 0.08;
      const opacity = 0.72 - p * 0.56;
      el.style.transform = `translate3d(-50%, calc(-50% - ${driftPx.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
      el.style.opacity = Math.max(0.08, opacity).toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateDrift);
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

      {/* Centered atmospheric glowing 3D cortex (softly behind wordmark) */}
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

      {/* Ultra-spacious centered hero composition (~80% negative space) */}
      <div className="wide hero-content">
        <div className="hero-center-lockup">
          <div className="hero-wordmark-block">
            <h1 className="hero-title">
              <span className="hero-line-mask">
                <span className="hero-title-inline hero-enter-1">
                  <span className="hero-title-primary">{hero.brandPrimary}</span>
                  <span className="hero-title-secondary">
                    {hero.brandSecondary}
                  </span>
                </span>
              </span>
            </h1>
            <p className="hero-sub-origin hero-enter-2">{hero.subLabel}</p>
          </div>

          {/* Single clean boxless fill-swipe CTA floating in open space */}
          <div className="hero-cta-wrap hero-enter-3">
            <Link href={hero.primaryCtaHref} className="fill-swipe-cta hero-cta">
              <span className="fill-swipe-label">
                <span>{hero.primaryCtaLabel}</span>
                <span className="arrow-glyph" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom-center 2-phrase Sanity-ready cycling prompt */}
        <div className="hero-bottom-center hero-enter-4">
          <HeroTypewriter phrases={hero.cyclingLines} />
        </div>

        {/* Discreet bottom-right 5-band wave switcher + horizon silk waves */}
        <HeroWaveLayer />
      </div>
    </section>
  );
}
