"use client";

import { useEffect, useRef } from "react";
import type { HomepageContent } from "@/content/types";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import { ScrollReveal } from "./ScrollReveal";
import { SignalDivider } from "./SignalDivider";

/**
 * ============================================================================
 * MISSION SECTION — Kinetic Scroll Ribbon + Build / Mentor / Impact
 * ============================================================================
 *
 * - Dual horizontal typography ribbon shifts opposite directions as you scroll
 * - Clean architectural Build · Mentor · Impact rows (no repetitive card boxes)
 * - Ends with a sweeping curved horizon shifting smoothly into the Light Band
 */

interface MissionSectionProps {
  data: HomepageContent["whatWeDo"];
}

export default function MissionSection({ data }: MissionSectionProps) {
  const { reducedMotion } = useMotionPreference();
  const sectionRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const topTrack = topTrackRef.current;
    const bottomTrack = bottomTrackRef.current;
    if (!section || !topTrack || !bottomTrack) return;

    if (reducedMotion) {
      topTrack.style.transform = "";
      bottomTrack.style.transform = "";
      return;
    }

    let rafId = 0;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const progress = Math.max(
        0,
        Math.min(1, (window.innerHeight - rect.top) / Math.max(1, total))
      );

      // Opposite horizontal motion directly coupled to scroll position
      const shiftA = -40 - progress * 220;
      const shiftB = -240 + progress * 200;
      topTrack.style.transform = `translate3d(${shiftA.toFixed(1)}px, 0, 0)`;
      bottomTrack.style.transform = `translate3d(${shiftB.toFixed(1)}px, 0, 0)`;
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

  const repeatedItems = [...data.tickerItems, ...data.tickerItems, ...data.tickerItems];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="mission-heading"
      className="mission-section"
    >
      {/* Dual scroll-coupled horizontal discipline ticker */}
      <div className="kinetic-ribbon-wrap" aria-hidden="true">
        <div ref={topTrackRef} className="kinetic-ribbon-track">
          {repeatedItems.map((item, idx) => (
            <span
              key={`row1-${idx}`}
              className={`kinetic-ribbon-item ${idx % 3 === 0 ? "is-accent" : ""}`}
            >
              {item} ·
            </span>
          ))}
        </div>
        <div ref={bottomTrackRef} className="kinetic-ribbon-track">
          {repeatedItems.map((item, idx) => (
            <span
              key={`row2-${idx}`}
              className={`kinetic-ribbon-item ${idx % 4 === 1 ? "is-gold" : ""}`}
            >
              {item} ·
            </span>
          ))}
        </div>
      </div>

      <div className="mission-body-wrap">
        <div className="section-container">
          <div className="mission-grid">
            <ScrollReveal direction="left" className="mission-lead">
              <SignalDivider className="mission-divider" />
              <h2 id="mission-heading" className="section-heading">
                {data.heading}
              </h2>
              <p className="section-intro">{data.body}</p>

              <div className="mission-motto-bar">
                <span className="mission-motto-code">{data.mottoShort}</span>
                <span className="mission-motto-words">{data.mottoFull}</span>
              </div>
            </ScrollReveal>

            <div className="mission-pillars-list">
              {data.pillars.map((pillar, index) => (
                <ScrollReveal key={pillar.id} delayMs={index * 90} direction="up">
                  <div className="mission-pillar-row">
                    <span className="mission-pillar-letter" aria-hidden="true">
                      {pillar.code}
                    </span>
                    <div>
                      <h3 className="mission-pillar-title">{pillar.title}</h3>
                      <p className="mission-pillar-desc">{pillar.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sweeping curved polarity shift: Deep Navy (#061D35) -> Crisp Light (#F7FBFF) */}
      <svg
        className="curved-horizon-bridge"
        viewBox="0 0 1440 112"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 0 112 L 0 72 Q 720 -16 1440 72 L 1440 112 Z"
          fill="#f7fbff"
        />
      </svg>
    </section>
  );
}
