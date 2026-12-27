"use client";
// Runs in the browser for the interactive wave frequency buttons and gentle scroll drift.

import Link from "next/link";
import { memo, useEffect, useRef, useState } from "react";
import { useAnimationSettings } from "@/app/components/layout/AnimationSettings";
import type { HomepageContent } from "@/content/types";
import {
  BrainwaveBackground,
  type BrainwaveBandIndex,
} from "./BrainwaveBackground";
import { TypingSubheading } from "./TypingSubheading";

/**
 * ============================================================================
 * TOP BANNER — Main Full-Screen Title Section at the Top of the Homepage
 * ============================================================================
 *
 * - Edit the title, subtitle, button label, and cycling lines in `content/homepage.ts`.
 * - Edit sizes, colors, and spacing in `app/homepage/homepage.css`.
 */

const BRAINWAVE_BANDS: {
  value: BrainwaveBandIndex;
  label: string;
  range: string;
}[] = [
  { value: 0, label: "Delta", range: "0.5–4 Hz" },
  { value: 1, label: "Theta", range: "4–8 Hz" },
  { value: 2, label: "Alpha", range: "8–13 Hz" },
  { value: 3, label: "Beta", range: "13–30 Hz" },
  { value: 4, label: "Gamma", range: "30–100 Hz" },
];

const BACKGROUND_STARS = [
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

// `memo` tells React not to redraw these static background dots when buttons are clicked
const BackgroundStars = memo(function BackgroundStars() {
  return (
    <svg
      className="top-banner-stars"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {BACKGROUND_STARS.map((star, idx) => (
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
 * Interactive 5-band brainwave switcher (Delta -> Gamma) + Pause/Play button.
 * Separated into its own component so clicking a wave button stays instant.
 */
function WaveControlsLayer() {
  const [selectedBand, setSelectedBand] = useState<BrainwaveBandIndex>(2); // Starts on Alpha
  const { reducedMotion, toggleMotion } = useAnimationSettings();
  const activeBand = BRAINWAVE_BANDS[selectedBand];

  return (
    <>
      <BrainwaveBackground
        band={selectedBand}
        variant="banner"
        className="top-banner-waves"
      />

      <div className="top-banner-wave-dock banner-enter-5">
        <div
          className="wave-band-selector"
          role="group"
          aria-label="EEG wave frequency band"
        >
          {BRAINWAVE_BANDS.map((option) => {
            const isSelected = option.value === selectedBand;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedBand(option.value)}
                className={`wave-band-btn ${isSelected ? "is-active" : ""}`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <span className="wave-band-hz" aria-live="polite">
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

interface TopBannerProps {
  topBanner: HomepageContent["topBanner"];
}

export function TopBanner({ topBanner }: TopBannerProps) {
  const cortexRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useAnimationSettings();

  // Gently lifts and fades the 3D cortex graphic as you scroll down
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
      const progress = Math.max(0, Math.min(1, y / 680));
      const driftPx = progress * 54;
      const scale = 1 + progress * 0.08;
      const opacity = 0.72 - progress * 0.56;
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
    <section
      className="top-banner-stage"
      aria-label="NeuroTech@UCSB introduction"
    >
      <BackgroundStars />

      {/* Centered glowing 3D cortex artwork behind the title */}
      <div
        ref={cortexRef}
        className="top-banner-cortex-wrap banner-enter-cortex"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/cortex.jpg"
          alt=""
          className="top-banner-cortex-img"
          decoding="async"
        />
      </div>

      {/* Main title, button, cycling prompt, and wave switcher */}
      <div className="wide-container top-banner-content">
        <div className="top-banner-center">
          <div className="top-banner-wordmark">
            <h1 className="top-banner-title">
              <span className="top-banner-title-mask">
                <span className="top-banner-title-inline banner-enter-1">
                  <span className="top-banner-title-primary">
                    {topBanner.brandPrimary}
                  </span>
                  <span className="top-banner-title-secondary">
                    {topBanner.brandSecondary}
                  </span>
                </span>
              </span>
            </h1>
            <p className="top-banner-subtitle banner-enter-2">
              {topBanner.subLabel}
            </p>
          </div>

          <div className="top-banner-cta-wrap banner-enter-3">
            <Link
              href={topBanner.primaryButtonHref}
              className="slide-fill-button top-banner-cta"
            >
              <span className="slide-fill-label">
                <span>{topBanner.primaryButtonLabel}</span>
                <span className="arrow-glyph" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom-center 2-phrase cycling prompt */}
        <div className="top-banner-bottom-center banner-enter-4">
          <TypingSubheading phrases={topBanner.cyclingLines} />
        </div>

        {/* Bottom-right wave frequency switcher + canvas waves */}
        <WaveControlsLayer />
      </div>
    </section>
  );
}
