"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Fast, non-blocking page transition wrapper (inspired by Open Project's instant
 * route swaps). Keeps the dark grain canvas & adaptive navbar fixed and untouched
 * while incoming page content smoothly resolves from a subtle blur & 10px lift.
 */
export function PageTransitionShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";

  return (
    <div key={pathname} className="page-transition-stage">
      {children}
    </div>
  );
}
