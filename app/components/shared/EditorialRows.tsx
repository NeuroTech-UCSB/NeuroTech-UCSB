"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";

export interface EditorialRowItem {
  id?: string;
  title: string;
  description: string;
}

interface EditorialRowsProps {
  items: EditorialRowItem[];
  /** Draws a live scroll-filled vertical neural trace along the left of the rows */
  withSignalRail?: boolean;
}

/**
 * Scroll Animation #1: Staggered Editorial Row Reveal.
 * Hairlines draw left-to-right (`scaleX`) and row text glides up with an 85ms stagger.
 * Optional `withSignalRail` smoothly fills a vertical progress line connecting 01 -> 02 -> 03.
 */
export function EditorialRows({
  items,
  withSignalRail = false,
}: EditorialRowsProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);
  const { reducedMotion } = useMotionPreference();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!withSignalRail || reducedMotion) return;
    const listEl = listRef.current;
    const fillEl = railFillRef.current;
    if (!listEl || !fillEl) return;

    let rafId = 0;

    const updateRail = () => {
      rafId = 0;
      const rect = listEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.78;
      const end = vh * 0.28;
      const progress = Math.max(
        0,
        Math.min(1, (start - rect.top) / Math.max(1, rect.height + (start - end) * 0.35))
      );
      fillEl.style.transform = `scaleY(${progress.toFixed(3)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateRail);
    };

    updateRail();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [withSignalRail, reducedMotion]);

  const isVisible = reducedMotion || revealed;

  return (
    <ol
      ref={listRef}
      className={`editorial-rows ${withSignalRail ? "has-signal-rail" : ""} ${
        isVisible ? "is-revealed" : ""
      }`}
    >
      {withSignalRail && (
        <span className="editorial-signal-rail" aria-hidden="true">
          <span
            ref={railFillRef}
            className="editorial-signal-rail-fill"
            style={reducedMotion ? { transform: "scaleY(1)" } : undefined}
          />
        </span>
      )}

      {items.map((item, index) => (
        <li
          key={item.id ?? item.title}
          className="editorial-row"
          style={
            {
              "--row-delay": `${index * 85}ms`,
            } as React.CSSProperties
          }
        >
          <span className="editorial-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="editorial-title">{item.title}</h3>
          <p className="editorial-desc">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
