"use client";

import type { MouseEvent } from "react";
import type { HomepageContent } from "@/content/types";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import { ScrollReveal } from "./ScrollReveal";
import { SignalDivider } from "./SignalDivider";

/**
 * ============================================================================
 * MISSION SECTION — Constant Dual-Direction Skill Marquee + Build/Mentor/Impact
 * ============================================================================
 *
 * - Row 1 glides continuously left (Engineering, Hardware & Signal Processing)
 * - Row 2 glides continuously right (Biopsych, Research & Publishing)
 * - B.M.I. cards use fixed padding (zero layout shift!) and a subtle, calm
 *   3D card tilt on hover — clearly informational, never styled like buttons
 */

interface MissionSectionProps {
  data: HomepageContent["whatWeDo"];
}

export default function MissionSection({ data }: MissionSectionProps) {
  const { reducedMotion } = useMotionPreference();

  const handleCardMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-ny * 4).toFixed(2);
    const rotateY = (nx * 5).toFixed(2);
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleCardLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <section aria-labelledby="mission-heading" className="mission-section">
      {/* Continuous dual-direction interdisciplinary marquee */}
      <div className="kinetic-ribbon-wrap" aria-hidden="true">
        <div className="marquee-row">
          <div className="marquee-track marquee-left">
            {[0, 1].map((copy) => (
              <div key={`left-${copy}`} className="marquee-group">
                {data.tickerRowLeft.map((item, idx) => (
                  <span
                    key={`l-${copy}-${idx}`}
                    className={`kinetic-ribbon-item ${
                      idx % 3 === 0 ? "is-accent" : ""
                    }`}
                  >
                    {item}
                    <span className="kinetic-ribbon-dot">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-row">
          <div className="marquee-track marquee-right">
            {[0, 1].map((copy) => (
              <div key={`right-${copy}`} className="marquee-group">
                {data.tickerRowRight.map((item, idx) => (
                  <span
                    key={`r-${copy}-${idx}`}
                    className={`kinetic-ribbon-item ${
                      idx % 3 === 1 ? "is-gold" : ""
                    }`}
                  >
                    {item}
                    <span className="kinetic-ribbon-dot">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mission-body-wrap">
        <div className="section-container">
          <div className="mission-grid">
            <ScrollReveal direction="left" className="mission-lead">
              <SignalDivider className="mission-divider" />
              <h2 id="mission-heading" className="section-heading">
                <span className="wave-underline-word">
                  Real biosignals.
                  <svg
                    className="wave-underline-svg"
                    viewBox="0 0 220 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 2 7 Q 18 1 34 7 T 66 7 T 98 7 T 130 7 T 162 7 T 194 7 T 218 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                Student-built hardware.
              </h2>
              <p className="section-intro">{data.body}</p>

              <div className="mission-motto-bar">
                <span className="mission-motto-code">{data.mottoShort}</span>
                <span className="mission-motto-words">{data.mottoFull}</span>
              </div>
            </ScrollReveal>

            <div className="mission-pillars-stack">
              {data.pillars.map((pillar, index) => (
                <ScrollReveal key={pillar.id} delayMs={index * 90} direction="up">
                  <article
                    onMouseMove={handleCardMove}
                    onMouseLeave={handleCardLeave}
                    className="mission-pillar-card"
                  >
                    <span className="mission-pillar-letter" aria-hidden="true">
                      {pillar.code}
                    </span>
                    <div>
                      <h3 className="mission-pillar-title">{pillar.title}</h3>
                      <p className="mission-pillar-desc">{pillar.description}</p>
                    </div>
                  </article>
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
