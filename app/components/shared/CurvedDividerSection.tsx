"use client";
// Runs in the browser so the curved arch gently flattens as you scroll into view.

import { useEffect, useRef, type ReactNode } from "react";
import { useAnimationSettings } from "@/app/components/layout/AnimationSettings";

/**
 * ============================================================================
 * CURVED DIVIDER SECTION — Smooth Curved Arch Between Dark & Light Sections
 * ============================================================================
 *
 * Wraps a page section inside a wide curved top edge that smoothly flattens as
 * you scroll down. Because the curved edge and section background are painted
 * on the same HTML container, there is never a seam or misalignment.
 */

const WATERMARK_ITEMS = [
  "NeuroTech@UCSB",
  "Build · Mentor · Impact",
  "Open Neural Hardware",
  "Every Major Welcome",
  "Student-Led Research",
];

// Repeating 3 times per group guarantees each half is >2600px wide so the
// scrolling marquee never shows an empty gap on wide monitors
const WATERMARK_GROUP = [
  ...WATERMARK_ITEMS,
  ...WATERMARK_ITEMS,
  ...WATERMARK_ITEMS,
];

interface CurvedDividerSectionProps {
  id?: string;
  /** "light" = clean satin off-white canvas; "dark" = deep UCSB navy section */
  tone: "light" | "dark";
  /** Optional continuous scrolling text bar along the top of a light section */
  withWatermark?: boolean;
  className?: string;
  children: ReactNode;
}

export function CurvedDividerSection({
  id,
  tone,
  withWatermark = false,
  className = "",
  children,
}: CurvedDividerSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useAnimationSettings();

  useEffect(() => {
    const section = sectionRef.current;
    const surface = surfaceRef.current;
    const content = contentRef.current;
    if (!section || !surface || !content) return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    let rafId = 0;

    const updateCurveOnScroll = () => {
      rafId = 0;
      if (reducedMotion || !desktopQuery.matches) {
        surface.style.setProperty("--dome-curve", "0.4");
        content.style.opacity = "1";
        content.style.transform = "none";
        return;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // 0 when the curved edge enters the bottom of the screen; 1 near the navbar
      const raw = (vh - rect.top) / (vh * 0.88);
      const t = Math.max(0, Math.min(1, raw));
      const smooth = t * t * (3 - 2 * t);

      const curve = Math.max(0, 1 - smooth * 1.05);
      surface.style.setProperty("--dome-curve", curve.toFixed(4));

      // Gently fades and lifts the section content as the curve rises
      const revealRaw = Math.max(0, Math.min(1, (t - 0.14) / 0.56));
      const reveal = revealRaw * revealRaw * (3 - 2 * revealRaw);
      const liftPx = (1 - reveal) * 44;

      content.style.opacity = reveal.toFixed(3);
      content.style.transform = `translate3d(0, ${liftPx.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateCurveOnScroll);
    };

    updateCurveOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    desktopQuery.addEventListener("change", onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktopQuery.removeEventListener("change", onScroll);
    };
  }, [reducedMotion]);

  const isLight = tone === "light";

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`curved-band-outer ${
        isLight ? "is-outer-light" : "is-outer-dark"
      } ${className}`}
    >
      <div
        ref={surfaceRef}
        data-nav-theme={isLight ? "light" : "dark"}
        className={`curved-band-surface ${
          isLight ? "light-surface is-surface-light" : "is-surface-dark"
        }`}
      >
        <div ref={contentRef} className="curved-band-inner">
          {isLight && withWatermark && <SeamlessWatermarkBar />}
          {children}
        </div>
      </div>
    </section>
  );
}

/**
 * Seamless infinite horizontal ticker bar along the top of the light section.
 * Places two identical wide copies side by side and slides them -50% in CSS
 * so the loop restarts invisibly with zero end gap.
 */
export function SeamlessWatermarkBar() {
  return (
    <div className="watermark-strip" aria-hidden="true">
      <div className="watermark-track">
        <div className="watermark-group">
          {WATERMARK_GROUP.map((item, idx) => (
            <span key={`a-${idx}`} className="watermark-item">
              {item}
            </span>
          ))}
        </div>
        <div className="watermark-group" aria-hidden="true">
          {WATERMARK_GROUP.map((item, idx) => (
            <span key={`b-${idx}`} className="watermark-item">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
