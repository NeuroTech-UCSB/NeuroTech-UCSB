"use client";
// Runs in the browser so the three glowing orbs gently shift vertically on scroll.

import { useEffect, useRef } from "react";
import { useAnimationSettings } from "@/app/components/layout/AnimationSettings";
import type { ClubPillar } from "@/content/types";

/**
 * ============================================================================
 * MISSION ORBS — Build · Mentor · Impact Glowing Orbs Graphic
 * ============================================================================
 *
 * Displays the three glowing orbs connected by curved synaptic lines right
 * beneath the homepage title screen.
 * - Edit the text for Build, Mentor, and Impact inside `content/homepage.ts`.
 * - Edit orb colors and spacing inside `app/homepage/homepage.css`.
 */

const ORB_LABELS = [
  { stat: "6 teams", chip: "open hardware", tone: "gold" },
  { stat: "all majors", chip: "real biosignals", tone: "cyan" },
  { stat: "ucsb & cntc", chip: "student-led", tone: "cobalt" },
];

interface MissionOrbsProps {
  pillars: ClubPillar[];
}

export function MissionOrbs({ pillars }: MissionOrbsProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const orbItemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const { reducedMotion } = useAnimationSettings();

  // Gently moves the three orb columns at slightly different speeds while scrolling
  useEffect(() => {
    if (reducedMotion) {
      orbItemRefs.current.forEach((node) => {
        if (node) node.style.transform = "";
      });
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const centerRatio = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const shifts = [28, -22, 34];

      orbItemRefs.current.forEach((node, idx) => {
        if (!node) return;
        const dy = centerRatio * (shifts[idx] ?? 20);
        node.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  return (
    <div ref={stageRef} className="mission-orbs-stage">
      {/* Curved synaptic lines connecting the three orbs */}
      <svg
        className="mission-orbs-synapses"
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 180 180 C 370 70, 440 280, 600 220 C 760 160, 840 90, 1020 190"
          stroke="url(#orb-synapse-grad)"
          strokeWidth="1.4"
          className="schematic-flow-line"
        />
        <path
          d="M 180 210 C 360 310, 480 280, 600 220 C 740 155, 860 310, 1020 210"
          stroke="rgba(110, 168, 255, 0.22)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <defs>
          <linearGradient
            id="orb-synapse-grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#ffd044" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#4cc9c0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#6ea8ff" stopOpacity="0.65" />
          </linearGradient>
        </defs>
      </svg>

      <ol className="mission-orbs-grid">
        {pillars.map((pillar, index) => {
          const meta = ORB_LABELS[index] ?? ORB_LABELS[0];
          return (
            <li
              key={pillar.id}
              ref={(el) => {
                orbItemRefs.current[index] = el;
              }}
              className={`mission-orb-item is-tone-${meta.tone} is-slot-${index}`}
            >
              <span className="mission-orb-pill">{meta.chip}</span>

              <div className="mission-orb-circle">
                <span className="mission-orb-index">
                  {String(index + 1).padStart(2, "0")} · {meta.stat}
                </span>
                <h3 className="mission-orb-title">{pillar.title}</h3>
              </div>

              <p className="mission-orb-desc">{pillar.description}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
