"use client";

import { useState } from "react";
import type { HomepageContent } from "@/content/types";
import ProjectsSection from "./ProjectsSection";
import DisciplinesSection from "./DisciplinesSection";

/**
 * ============================================================================
 * LIGHT POLARITY BAND — Projects + Interactive Discipline Explorer
 * ============================================================================
 *
 * Wraps the crisp Figma #F7FBFF light sections together with `data-nav-theme="light"`
 * so the sticky Navbar seamlessly adapts its text/border contrast while scrolling
 * through this band, then hands back to Deep Midnight Navy via a curved horizon.
 */

interface LightShowcaseBandProps {
  projectsSpotlight: HomepageContent["projectsSpotlight"];
  disciplines: HomepageContent["disciplines"];
}

export default function LightShowcaseBand({
  projectsSpotlight,
  disciplines,
}: LightShowcaseBandProps) {
  const [activeProjectId, setActiveProjectId] = useState(
    projectsSpotlight.projects[0]?.id ?? ""
  );

  const handleJumpToProject = (projectId: string) => {
    setActiveProjectId(projectId);
    const target = document.getElementById("building");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="light-band-wrapper" data-nav-theme="light">
      <ProjectsSection
        data={projectsSpotlight}
        activeProjectId={activeProjectId}
        onSelectProject={setActiveProjectId}
      />

      <DisciplinesSection
        data={disciplines}
        projects={projectsSpotlight.projects}
        onJumpToProject={handleJumpToProject}
      />

      {/* Sweeping curved return: Crisp Light (#F7FBFF) -> Deep Midnight Navy (#041325) */}
      <svg
        className="curved-horizon-bridge"
        viewBox="0 0 1440 112"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 0 112 L 0 72 Q 720 -16 1440 72 L 1440 112 Z"
          fill="#041325"
        />
      </svg>
    </div>
  );
}
