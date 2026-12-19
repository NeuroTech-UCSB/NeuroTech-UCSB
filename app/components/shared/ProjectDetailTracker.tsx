"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  PROJECT_DIAGRAM_CAPTIONS,
  ProjectDiagram,
} from "@/app/components/projects/ProjectDiagram";
import type { ProjectEntry } from "@/content/types";

type DetailStage = "overview" | "how" | "skills";

const STAGES: { id: DetailStage; num: string; label: string }[] = [
  { id: "overview", num: "01", label: "Overview" },
  { id: "how", num: "02", label: "How it works" },
  { id: "skills", num: "03", label: "Skills" },
];

interface ProjectDetailTrackerProps {
  project: ProjectEntry;
}

/**
 * Scroll Animation #5: Project Detail Sticky Diagram Accent.
 * Tracks which narrative block (`Overview`, `How it works`, `Skills`) is in view
 * and subtly shifts the sticky left diagram's accent border & stage readout.
 */
export function ProjectDetailTracker({ project }: ProjectDetailTrackerProps) {
  const [stage, setStage] = useState<DetailStage>("overview");
  const overviewRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateStage = () => {
      rafId = 0;
      const triggerY = Math.min(window.innerHeight * 0.44, 340);
      let next: DetailStage = "overview";

      if (howRef.current && howRef.current.getBoundingClientRect().top <= triggerY) {
        next = "how";
      }
      if (
        skillsRef.current &&
        skillsRef.current.getBoundingClientRect().top <= triggerY + 60
      ) {
        next = "skills";
      }
      setStage((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateStage);
    };

    updateStage();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="project-feature-grid" data-stage={stage}>
      {/* Sticky left column: diagram + live reading stage indicator + metadata */}
      <aside className="project-visual-col">
        <figure className="project-figure">
          <div className={`diagram-box project-diagram-stage is-${stage}`}>
            <ProjectDiagram
              waveStyle={project.waveStyle}
              label={project.title}
            />
          </div>
          <figcaption className="project-diagram-caption">
            {PROJECT_DIAGRAM_CAPTIONS[project.waveStyle]}
          </figcaption>
        </figure>

        {/* Subtle 3-step reading indicator synced to scroll */}
        <ol className="project-stage-strip" aria-label="Reading progress">
          {STAGES.map((item) => (
            <li
              key={item.id}
              className={`project-stage-step ${
                stage === item.id ? "is-active" : ""
              }`}
            >
              <span className="project-stage-num">{item.num}</span>
              <span>{item.label}</span>
            </li>
          ))}
        </ol>

        <dl className="project-meta-list">
          {project.contextItems.map((item) => (
            <div key={item.label} className="project-meta-item">
              <dt className="project-meta-label">{item.label}</dt>
              <dd className="project-meta-value">{item.value}</dd>
            </div>
          ))}
        </dl>
      </aside>

      {/* Right narrative column */}
      <div className="project-narrative-col">
        <div ref={overviewRef} className="project-prose-block">
          <h2>Overview</h2>
          {project.overviewParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div ref={howRef} className="project-prose-block">
          <h2>{project.howItWorksHeading}</h2>
          {project.howItWorksBody.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {project.scopeNote && (
          <p className="project-scope-note">{project.scopeNote}</p>
        )}

        <div ref={skillsRef} className="project-skills-block">
          <h2>Skills</h2>
          <p className="project-skills-line">{project.skills.join(" · ")}</p>

          <div className="project-join-cta-wrap">
            <Link href="/apply" className="pill-btn">
              <span>How to join</span>
              <span className="arrow-glyph" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
