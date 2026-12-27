"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

interface MotionContextValue {
  /** True when either the OS requests reduced motion or the user toggled Motion Off */
  reducedMotion: boolean;
  /** Toggle between full motion and reduced motion */
  toggleMotion: () => void;
}

const MotionContext = createContext<MotionContextValue>({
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

function getServerSnapshot(): boolean {
  return false;
}

function subscribeMotion(callback: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onChange = () => callback();

  mediaQuery.addEventListener("change", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);

  return () => {
    mediaQuery.removeEventListener("change", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getReducedMotionSnapshot,
    getServerSnapshot
  );

  // Mirror state on <html data-motion="..."> so CSS and JS stay synchronized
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
    <MotionContext.Provider value={{ reducedMotion, toggleMotion }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
