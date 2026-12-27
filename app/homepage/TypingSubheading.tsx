"use client";
// Runs in the browser because it adds and deletes characters on a timer.

import { useEffect, useMemo, useState } from "react";
import { useAnimationSettings } from "@/app/components/layout/AnimationSettings";

interface TypingSubheadingProps {
  /** Editable lines from `content/homepage.ts` (`topBanner.cyclingLines`) */
  phrases: string[];
}

/**
 * ============================================================================
 * TYPING SUBHEADING — Cycling Prompt at the Bottom of the Title Screen
 * ============================================================================
 *
 * Types and clears smoothly between the short phrases in `content/homepage.ts`.
 * When animations are paused, it shows the first phrase steadily.
 */
export function TypingSubheading({ phrases }: TypingSubheadingProps) {
  const { reducedMotion } = useAnimationSettings();

  const safePhrases = useMemo(
    () =>
      phrases.length > 0
        ? phrases
        : ["UC Santa Barbara's student neurotechnology club"],
    [phrases]
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(safePhrases[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion || safePhrases.length <= 1) return;

    const current = safePhrases[phraseIndex % safePhrases.length];

    // Pause for 3.2 seconds after finishing a full line
    if (!isDeleting && charCount === current.length) {
      const hold = window.setTimeout(() => setIsDeleting(true), 3200);
      return () => window.clearTimeout(hold);
    }

    // Move to the next line once the previous one finishes erasing
    if (isDeleting && charCount === 0) {
      const next = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % safePhrases.length);
      }, 360);
      return () => window.clearTimeout(next);
    }

    // Type or erase one character at a time
    const tick = window.setTimeout(
      () => setCharCount((prev) => prev + (isDeleting ? -1 : 1)),
      isDeleting ? 24 : 44
    );
    return () => window.clearTimeout(tick);
  }, [charCount, isDeleting, phraseIndex, reducedMotion, safePhrases]);

  const visibleText =
    reducedMotion || safePhrases.length <= 1
      ? safePhrases[0]
      : safePhrases[phraseIndex % safePhrases.length].slice(0, charCount);

  return (
    <a href="#mission" className="top-banner-scroll-link">
      <span className="top-banner-scroll-arrow" aria-hidden="true">
        ↓
      </span>
      <span className="top-banner-typing-text">
        <span>{visibleText}</span>
        {!reducedMotion && safePhrases.length > 1 && (
          <span className="top-banner-typing-cursor" aria-hidden="true" />
        )}
      </span>
    </a>
  );
}
