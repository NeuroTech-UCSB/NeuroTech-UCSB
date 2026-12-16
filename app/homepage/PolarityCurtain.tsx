"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";

/**
 * ============================================================================
 * POLARITY CURTAIN — Seamless Dark Navy -> Crisp Light Overtake
 * ============================================================================
 *
 * Overlaps the lower portion of MissionSection with a transparent sticky stage
 * so the curved ice-white dome is already pinned at the viewport bottom while
 * Mission is still on screen, then sweeps rapidly up (~3x scroll speed) right
 * beneath the Impact card before handing straight off into ProjectsSection.
 */
export default function PolarityCurtain() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    const track = trackRef.current;
    const sheet = sheetRef.current;
    if (!track || !sheet) return;

    const mql = window.matchMedia("(min-width: 768px)");
    let rafId = 0;

    const update = () => {
      if (reducedMotion || !mql.matches) {
        sheet.style.setProperty("--wipe", "1");
        return;
      }

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const travel = Math.max(1, track.offsetHeight - vh);

      // Starts at the exact same spot beneath Mission, but rises smoothly
      // over a longer ~46vh track using cubic smoothstep (less abrupt)
      const raw = -rect.top / travel;
      const t = Math.max(0, Math.min(1, raw));
      const wipe = t * t * (3 - 2 * t);

      sheet.style.setProperty("--wipe", wipe.toFixed(4));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mql.addEventListener("change", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", onScroll);
    };
  }, [reducedMotion]);

  return (
    <div ref={trackRef} className="curtain-track-light" aria-hidden="true">
      <div className="curtain-sticky-stage">
        <div
          ref={sheetRef}
          data-nav-theme="light"
          className="curtain-sheet-light"
        />
      </div>
    </div>
  );
}
