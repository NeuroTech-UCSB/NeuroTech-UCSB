"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";

const WATERMARK_BASE = [
  "NeuroTech@UCSB",
  "Build · Mentor · Impact",
  "Open Neural Hardware",
  "Every Major Welcome",
  "Student-Led Research",
];

// 3 repetitions per group (>2600px per half) guarantees zero blank gaps on any screen width
const WATERMARK_GROUP = [
  ...WATERMARK_BASE,
  ...WATERMARK_BASE,
  ...WATERMARK_BASE,
];

interface CurvedSectionProps {
  id?: string;
  tone: "paper" | "dark";
  /** Optional seamless infinite watermark bar along the top of the curved sheet */
  withWatermark?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Unified Zero-Seam Curved Section Overtake.
 *
 * Renders the curved dome AND the entire section body as ONE continuous element
 * with a single unified background—so lab-paper grid lines NEVER misalign and
 * there is ZERO horizontal seam. Begins rising cleanly only after the preceding
 * section ends (never covering text above early), while fading & lifting the
 * incoming content smoothly WITH the rising curve.
 */
export function CurvedSection({
  id,
  tone,
  withWatermark = false,
  className = "",
  children,
}: CurvedSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    const section = sectionRef.current;
    const surface = surfaceRef.current;
    const content = contentRef.current;
    if (!section || !surface || !content) return;

    const mql = window.matchMedia("(min-width: 768px)");
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (reducedMotion || !mql.matches) {
        surface.style.setProperty("--dome-curve", "0.4");
        content.style.opacity = "1";
        content.style.transform = "none";
        return;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Progress 0 when the dome enters bottom of viewport (vh),
      // reaching 1 as the dome settles near the top (12% of vh)
      const raw = (vh - rect.top) / (vh * 0.88);
      const t = Math.max(0, Math.min(1, raw));
      const smooth = t * t * (3 - 2 * t);

      // Smoothly flatten the convex arch from full curve (1) down to crisp flat (0)
      const curve = Math.max(0, 1 - smooth * 1.05);
      surface.style.setProperty("--dome-curve", curve.toFixed(4));

      // Reveal incoming section content WITH the rising curve (like the old site)
      const revealRaw = Math.max(0, Math.min(1, (t - 0.14) / 0.56));
      const reveal = revealRaw * revealRaw * (3 - 2 * revealRaw);
      const liftPx = (1 - reveal) * 44;

      content.style.opacity = reveal.toFixed(3);
      content.style.transform = `translate3d(0, ${liftPx.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mql.addEventListener("change", onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", onScroll);
    };
  }, [reducedMotion]);

  const isPaper = tone === "paper";

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`curved-section-outer ${
        isPaper ? "is-outer-paper" : "is-outer-dark"
      } ${className}`}
    >
      <div
        ref={surfaceRef}
        data-nav-theme={isPaper ? "light" : "dark"}
        className={`curved-section-surface ${
          isPaper ? "paper is-surface-paper" : "is-surface-dark"
        }`}
      >
        <div ref={contentRef} className="curved-section-inner">
          {isPaper && withWatermark && <SeamlessWatermarkStrip />}
          {children}
        </div>
      </div>
    </section>
  );
}

/**
 * 100% seamless infinite horizontal watermark strip.
 * Uses two identical wide groups side by side; translating by -50% loops
 * seamlessly forever with zero end gap on any screen width.
 */
export function SeamlessWatermarkStrip() {
  return (
    <div className="paper-watermark-strip" aria-hidden="true">
      <div className="paper-watermark-track">
        <div className="paper-watermark-group">
          {WATERMARK_GROUP.map((item, idx) => (
            <span key={`a-${idx}`} className="paper-watermark-item">
              {item}
            </span>
          ))}
        </div>
        <div className="paper-watermark-group" aria-hidden="true">
          {WATERMARK_GROUP.map((item, idx) => (
            <span key={`b-${idx}`} className="paper-watermark-item">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
