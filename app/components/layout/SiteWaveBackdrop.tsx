"use client";

import { usePathname } from "next/navigation";
import NeuralWaveCanvas from "@/app/homepage/NeuralWaveCanvas";
import { NeuralGridBackdrop } from "./NeuralGridBackdrop";

/**
 * Site-wide signature backdrop selector:
 * - Homepage (`/`) renders its full interactive flowing waves inside HeroSection.
 * - Big centered title/stage pages (`/apply`, `/publications/*`) use the calm
 *   flowing waves behind their big display headline.
 * - Content & list pages (`/about`, `/projects`, `/projects/[slug]`, `/explore`)
 *   all share one cohesive, line-free Interactive Neural Dot Matrix that wakes
 *   up softly near your cursor without clashing with horizontal dividers or text.
 */
export function SiteWaveBackdrop() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  const useCenteredWaveStage =
    pathname === "/apply" || pathname.startsWith("/publications");

  return (
    <div className="site-wave-backdrop" aria-hidden="true">
      {useCenteredWaveStage ? (
        <NeuralWaveCanvas variant="ambient" />
      ) : (
        <NeuralGridBackdrop />
      )}
    </div>
  );
}
