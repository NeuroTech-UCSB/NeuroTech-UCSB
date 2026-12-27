"use client";
// "use client" tells Next.js this file runs in the visitor's browser
// (needed because it reads browser preferences and reacts to button clicks).

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

/**
 * ============================================================================
 * ANIMATION SETTINGS — Shared Play / Pause State for the Whole Website
 * ============================================================================
 *
 * Think of React Context like a shared JavaScript setting that every page
 * and component can read automatically:
 * - Respects the visitor's OS "Reduce Motion" accessibility setting.
 * - Remembers if they clicked "Pause animations" in the footer or banner.
 * - Mirrors the state onto `<html data-motion="reduced">` so CSS pauses too.
 */

interface AnimationSettingsValue {
  /** True when animations should pause (either OS setting or manual toggle) */
  reducedMotion: boolean;
  /** Switches between animations playing and paused */
  toggleMotion: () => void;
}

const AnimationSettingsContext = createContext<AnimationSettingsValue>({
  reducedMotion: false,
  toggleMotion: () => {},
});

const STORAGE_KEY = "neurotech-motion-preference";
const CHANGE_EVENT = "neurotech-motion-change";

function getReducedMotionSnapshot(): boolean {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "reduced") return true;
  if (saved === "full") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// During server-side rendering (before browser loads), default to normal motion
function getServerSnapshot(): boolean {
  return false;
}

function subscribeMotion(callback: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onChange = () => callback();

  mediaQuery.addEventListener("change", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);

  // Cleanup: stops listening when the page unloads
  return () => {
    mediaQuery.removeEventListener("change", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function AnimationSettingsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getReducedMotionSnapshot,
    getServerSnapshot
  );

  // Copy the state onto <html data-motion="..."> so CSS rules in globals.css stay in sync
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion
      ? "reduced"
      : "full";
  }, [reducedMotion]);

  const toggleMotion = useCallback(() => {
    const next = !getReducedMotionSnapshot();
    window.localStorage.setItem(STORAGE_KEY, next ? "reduced" : "full");
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return (
    <AnimationSettingsContext.Provider value={{ reducedMotion, toggleMotion }}>
      {children}
    </AnimationSettingsContext.Provider>
  );
}

/** Helper function any component can call to read `reducedMotion` or toggle it */
export function useAnimationSettings() {
  return useContext(AnimationSettingsContext);
}
