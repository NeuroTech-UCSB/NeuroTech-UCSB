"use client";

import { useState } from "react";
import type { HomepageContent } from "@/content/types";
import ProjectsSection from "./ProjectsSection";
import DisciplinesSection from "./DisciplinesSection";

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
    </div>
  );
}
