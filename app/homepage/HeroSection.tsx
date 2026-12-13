"use client";

import { useEffect, useRef } from "react";
import type { HomepageContent } from "@/content/types";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import NeuralWaveCanvas from "./NeuralWaveCanvas";

/**
 * ============================================================================
 * HERO SECTION — Full-Viewport 100dvh Dark Canvas + Interactive Flowing Waves
 * ============================================================================
 *
 * - Full-height centered title presence with zero bottom curve peeking in
 * - Live pointer-reactive harmonic neural waveforms behind the headline
 * - Smooth upward scroll parallax as you leave the opening screen
 */

interface HeroSectionProps {
  hero: HomepageContent["hero"];
}

export default function HeroSection({ hero }: HeroSectionProps) {
  const { reducedMotion } = useMotionPreference();
  const contentRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    const cue = cueRef.current;
    if (!content) return;

    if (reducedMotion) {
      content.style.transform = "";
      content.style.opacity = "";
      if (cue) cue.style.opacity = "";
      return;
    }

    let rafId = 0;
    const update = () => {
      const vh = Math.max(1, window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / vh));
      content.style.transform = `translate3d(0, ${(p * -54).toFixed(1)}px, 0) scale(${(
        1 -
        p * 0.04
      ).toFixed(4)})`;
      content.style.opacity = String(Math.max(0.12, 1 - p * 1.15));
      if (cue) {
        cue.style.opacity = String(Math.max(0, 1 - p * 4));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  return (
    <section className="hero-section" aria-label="Introduction">
      <div className="film-grain" aria-hidden="true" />
      <NeuralWaveCanvas />

      <div ref={contentRef} className="hero-content">
        <p className="hero-location-line">{hero.bottomLine}</p>

        <h1
          className="hero-title"
          aria-label={`${hero.brandPrimary} ${hero.brandSecondary}`}
        >
          {hero.brandPrimary}{" "}
          <span className="hero-title-accent">{hero.brandSecondary}</span>
        </h1>

        <p className="hero-tagline">{hero.tagline}</p>

        <div className="hero-actions">
          <a href={hero.primaryCtaHref} className="hero-cta-button">
            <span>{hero.primaryCtaLabel}</span>
            <span className="hero-cta-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Subtle scroll cue anchored near the bottom edge */}
      <div ref={cueRef} className="hero-scroll-cue" aria-hidden="true">
        <svg
          width="18"
          height="18"
          fill="none"
          viewBox="0 0 16 16"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.5 6l4.5 4.5L12.5 6"
          />
        </svg>
      </div>
    </section>
  );
}
