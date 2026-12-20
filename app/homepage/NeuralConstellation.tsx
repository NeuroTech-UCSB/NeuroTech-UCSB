"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import type { FocusPillar } from "@/content/types";

const PILLAR_META = [
  { stat: "6 teams", chip: "open hardware", tone: "gold" },
  { stat: "all majors", chip: "real biosignals", tone: "cyan" },
  { stat: "ucsb & cntc", chip: "student-led", tone: "cobalt" },
];

interface NeuralConstellationProps {
  pillars: FocusPillar[];
}

/**
 * Act 2 — Scroll-Driven Neural Split Showcase (Open Project's kinetic dark-space
 * magic reimagined 100% for NeuroTech@UCSB).
 *
 * As you scroll down from the centered Hero cortex, the focus splits smoothly
 * into three luminous scroll-parallax neural nodes (Build · Mentor · Impact)
 * joined by curved synaptic SVG filaments.
 */
export function NeuralConstellation({ pillars }: NeuralConstellationProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLLIElement | null)[]>([]);
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    if (reducedMotion) {
      nodeRefs.current.forEach((node) => {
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

      // Normalized progress from -1 (entering bottom) to +1 (leaving top)
      const centerRatio = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const shifts = [28, -22, 34];

      nodeRefs.current.forEach((node, idx) => {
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
    <div ref={stageRef} className="constellation-stage">
      {/* Subtle curved synaptic filaments connecting the 3 floating neural nodes */}
      <svg
        className="constellation-synapses"
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 180 180 C 370 70, 440 280, 600 220 C 760 160, 840 90, 1020 190"
          stroke="url(#synapse-grad)"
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
          <linearGradient id="synapse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffd044" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#4cc9c0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#6ea8ff" stopOpacity="0.65" />
          </linearGradient>
        </defs>
      </svg>

      <ol className="constellation-grid">
        {pillars.map((pillar, index) => {
          const meta = PILLAR_META[index] ?? PILLAR_META[0];
          return (
            <li
              key={pillar.id}
              ref={(el) => {
                nodeRefs.current[index] = el;
              }}
              className={`constellation-node is-tone-${meta.tone} is-slot-${index}`}
            >
              <span className="constellation-bubble">{meta.chip}</span>

              <div className="constellation-orb">
                <span className="constellation-orb-index">
                  {String(index + 1).padStart(2, "0")} · {meta.stat}
                </span>
                <h2 className="constellation-orb-title">{pillar.title}</h2>
              </div>

              <p className="constellation-orb-desc">{pillar.description}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
