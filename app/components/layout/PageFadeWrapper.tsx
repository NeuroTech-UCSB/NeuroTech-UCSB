"use client";
// Runs in the browser so we can detect whenever the page URL changes.

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * ============================================================================
 * PAGE FADE WRAPPER — Smooth Fade-In When Switching Pages
 * ============================================================================
 *
 * Wraps the main content of every page inside `app/layout.tsx`.
 * Putting `key={pathname}` on the `<div>` tells React to replay the CSS fade-in
 * (`.page-fade-container` in `globals.css`) every time you visit a new page.
 */
export function PageFadeWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";

  return (
    <div key={pathname} className="page-fade-container">
      {children}
    </div>
  );
}
