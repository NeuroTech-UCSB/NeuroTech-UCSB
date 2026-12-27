/**
 * ============================================================================
 * PUBLISHING SHARED LAYOUT — Background Waves & Podcast/Articles Switcher
 * ============================================================================
 *
 * Wraps both `/publications/podcast` and `/publications/medium-blog` so the
 * Podcast | Articles underline glides smoothly when switching tabs.
 */

import type { ReactNode } from "react";
import { BrainwaveBackground } from "@/app/homepage/BrainwaveBackground";
import { PublishingSwitchNav } from "./PublishingSwitchNav";
import "./publishing.css";

export default function PublicationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="publishing-page">
      <BrainwaveBackground
        band={1}
        variant="ambient"
        className="publishing-ambient-waves"
      />
      <div className="page-container publishing-container">
        <PublishingSwitchNav />
        {children}
      </div>
    </div>
  );
}
