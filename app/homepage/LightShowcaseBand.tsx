"use client";

import { useState } from "react";
import type { HomepageContent } from "@/content/types";
import ProjectsSection from "./ProjectsSection";
import DisciplinesSection from "./DisciplinesSection";

const LIGHT_AMBIENT_NODES = [
  { left: "4%", top: "4%", size: 5, tone: "black", delay: "0s", drift: "a" },
  { left: "16%", top: "2%", size: 4, tone: "gold", delay: "1.1s", drift: "b" },
  { left: "34%", top: "5%", size: 3, tone: "teal", delay: "2.3s", drift: "c" },
  { left: "58%", top: "3%", size: 6, tone: "black", delay: "0.7s", drift: "a" },
  { left: "79%", top: "6%", size: 4, tone: "gold", delay: "1.9s", drift: "b" },
  { left: "93%", top: "9%", size: 5, tone: "teal", delay: "1.4s", drift: "c" },
  { left: "3%", top: "18%", size: 3, tone: "gray", delay: "2.6s", drift: "b" },
  { left: "95%", top: "24%", size: 6, tone: "gold", delay: "0.4s", drift: "a" },
  { left: "5%", top: "36%", size: 5, tone: "navy", delay: "1.8s", drift: "c" },
  { left: "91%", top: "41%", size: 3, tone: "teal", delay: "3.0s", drift: "b" },
  { left: "12%", top: "49%", size: 6, tone: "gold", delay: "0.9s", drift: "a" },
  { left: "42%", top: "50%", size: 4, tone: "teal", delay: "2.2s", drift: "c" },
  { left: "69%", top: "48%", size: 5, tone: "gray", delay: "1.5s", drift: "b" },
  { left: "88%", top: "52%", size: 4, tone: "black", delay: "2.8s", drift: "a" },
  { left: "4%", top: "62%", size: 7, tone: "teal", delay: "1.3s", drift: "c" },
  { left: "94%", top: "66%", size: 4, tone: "navy", delay: "0.6s", drift: "b" },
  { left: "7%", top: "77%", size: 4, tone: "gold", delay: "2.1s", drift: "a" },
  { left: "28%", top: "82%", size: 3, tone: "gray", delay: "1.7s", drift: "c" },
  { left: "54%", top: "80%", size: 6, tone: "black", delay: "0.8s", drift: "b" },
  { left: "83%", top: "79%", size: 4, tone: "gold", delay: "2.5s", drift: "a" },
  { left: "92%", top: "88%", size: 5, tone: "teal", delay: "1.0s", drift: "c" },
  { left: "14%", top: "90%", size: 3, tone: "navy", delay: "2.9s", drift: "b" },
];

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
      <div className="light-nodes-field" aria-hidden="true">
        {LIGHT_AMBIENT_NODES.map((node, index) => (
          <span
            key={index}
            className={`light-micro-node light-node-${node.tone} star-drift-${node.drift}`}
            style={{
              left: node.left,
              top: node.top,
              width: `${node.size}px`,
              height: `${node.size}px`,
              animationDelay: node.delay,
            }}
          />
        ))}
      </div>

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
