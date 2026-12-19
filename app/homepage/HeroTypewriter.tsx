"use client";

import { useEffect, useMemo, useState } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";

interface HeroTypewriterProps {
  /** Editable phrases sourced from content/homepage.ts (Sanity-ready) */
  phrases: string[];
}

/**
 * Calm, understated cycling prompt at the bottom-left of the hero.
 * Cycles smoothly between just the phrases in `content/homepage.ts`
 * (2 crisp lines by default), and renders statically under reduced motion.
 */
export function HeroTypewriter({ phrases }: HeroTypewriterProps) {
  const { reducedMotion } = useMotionPreference();
  const safePhrases = useMemo(
    () =>
      phrases.length > 0
        ? phrases
        : ["UC Santa Barbara's student neurotech community."],
    [phrases]
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(safePhrases[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion || safePhrases.length <= 1) return;

    const current = safePhrases[phraseIndex % safePhrases.length];

    if (!deleting && charCount === current.length) {
      const hold = window.setTimeout(() => setDeleting(true), 3200);
      return () => window.clearTimeout(hold);
    }

    if (deleting && charCount === 0) {
      const next = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % safePhrases.length);
      }, 360);
      return () => window.clearTimeout(next);
    }

    const tick = window.setTimeout(
      () => setCharCount((prev) => prev + (deleting ? -1 : 1)),
      deleting ? 24 : 44
    );
    return () => window.clearTimeout(tick);
  }, [charCount, deleting, phraseIndex, reducedMotion, safePhrases]);

  const activeText =
    reducedMotion || safePhrases.length <= 1
      ? safePhrases[0]
      : safePhrases[phraseIndex % safePhrases.length].slice(0, charCount);

  return (
    <a href="#mission" className="hero-scroll-cue">
      <span className="hero-scroll-arrow" aria-hidden="true">
        ↓
      </span>
      <span className="hero-typewriter-text">
        <span>{activeText}</span>
        {!reducedMotion && safePhrases.length > 1 && (
          <span className="hero-typewriter-caret" aria-hidden="true" />
        )}
      </span>
    </a>
  );
}
