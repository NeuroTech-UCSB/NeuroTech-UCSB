/**
 * ============================================================================
 * PROJECTS OVERVIEW PAGE (`/projects`) — Interactive 50/50 Project Directory
 * ============================================================================
 *
 * To add, remove, reorder, or edit projects, open `content/projects.ts`.
 */

import type { Metadata } from "next";
import { getProjectsCatalog } from "@/content/get-content";
import { JoinClubBanner } from "@/app/components/shared/JoinClubBanner";
import { ProjectsDirectory } from "./ProjectsDirectory";
import "./projects.css";

export const metadata: Metadata = {
  title: "Projects — NeuroTech@UCSB",
  description:
    "Six student teams at UC Santa Barbara working on custom EEG hardware, brain-computer interfaces, optical fNIRS sensing, machine learning, and faculty research.",
};

export default function ProjectsPage() {
  const catalog = getProjectsCatalog();

  return (
    <>
      <section className="projects-workspace-section">
        <div className="wide-container">
          <ProjectsDirectory projects={catalog.projects} />
        </div>
      </section>

      <JoinClubBanner />
    </>
  );
}
