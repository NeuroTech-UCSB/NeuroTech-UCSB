"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";

/**
 * ============================================================================
 * SCROLL REVEAL — Smooth, accessible entrance transitions across sections
 * ============================================================================
 *
 * - Reveals content smoothly as it enters the viewport (never traps scrolling)
 * - Immediately visible when Motion: Off or prefers-reduced-motion is active
 * - Also supports a subtle page-wide scroll progress thread (`ScrollSignalRail`)
 */

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Optional stagger delay in milliseconds */
  delayMs?: number;
  /** Direction of subtle motion */
  direction?: "up" | "left" | "right" | "none";
}

export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  direction = "up",
}: ScrollRevealProps) {
  const { reducedMotion } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.unobserve(node);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const isVisible = reducedMotion || revealed;

  return (
    <div
      ref={ref}
      className={`scroll-reveal scroll-reveal-${direction} ${
        isVisible ? "is-revealed" : ""
      } ${className}`}
      style={
        delayMs > 0 && !reducedMotion
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
    >
      {children}
    </div>
  );
}

/**
 * Subtle right-edge scroll-progress signal thread connecting the entire page
 * from Hero -> Mission -> Projects -> Inside Club -> Join -> Footer.
 */
export function ScrollSignalRail() {
  const { reducedMotion } = useMotionPreference();
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    const update = () => {
      const scrollable = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / scrollable));
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="scroll-signal-rail" aria-hidden="true">
      <div className="scroll-signal-track">
        <div ref={fillRef} className="scroll-signal-fill" />
      </div>
    </div>
  );
}
