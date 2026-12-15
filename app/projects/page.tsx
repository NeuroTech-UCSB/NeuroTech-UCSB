import type { Metadata } from "next";
import { getProjectsCatalog } from "@/content/get-content";
import ProjectsOverview from "./ProjectsOverview";

export const metadata: Metadata = {
  title: "Projects — NeuroTech @ UCSB",
  description:
    "Explore NeuroTech @ UCSB's six student teams across custom EEG and optical hardware, brain-computer interfaces, machine learning, and faculty-proposed biofeedback research.",
};

export default function ProjectsPage() {
  const content = getProjectsCatalog();
  return <ProjectsOverview content={content} />;
}
