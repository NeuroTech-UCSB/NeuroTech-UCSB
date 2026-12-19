import type { Metadata } from "next";
import { getProjectsCatalog } from "@/content/get-content";
import { JoinBand } from "@/app/components/shared/JoinBand";
import { ProjectsDirectory } from "./ProjectsDirectory";
import "./projects.css";

export const metadata: Metadata = {
  title: "Projects — NeuroTech@UCSB",
  description:
    "Six student-led NeuroTech@UCSB teams working across custom EEG hardware, brain-computer interfaces, optical fNIRS sensing, machine learning, and faculty research.",
};

export default function ProjectsPage() {
  const catalog = getProjectsCatalog();

  return (
    <>
      <section className="projects-workspace-section">
        <div className="wide">
          <ProjectsDirectory projects={catalog.projects} />
        </div>
      </section>

      <JoinBand />
    </>
  );
}
