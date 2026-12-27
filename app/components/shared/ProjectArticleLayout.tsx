"use client";
// Runs in the browser to highlight which reading section you are currently viewing.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  PROJECT_DIAGRAM_CAPTIONS,
  ProjectDiagram,
} from "@/app/components/projects/ProjectDiagram";
import type { ProjectEntry } from "@/content/types";

type ReadingSection = "overview" | "how" | "skills";

const READING_STEPS: { id: ReadingSection; num: string; label: string }[] = [
  { id: "overview", num: "01", label: "Overview" },
  { id: "how", num: "02", label: "How it works" },
  { id: "skills", num: "03", label: "Skills" },
];

interface ProjectArticleLayoutProps {
  project: ProjectEntry;
}

/**
 * ============================================================================
 * PROJECT ARTICLE LAYOUT — Sticky Visual Sidebar + Technical Writeup
 * ============================================================================
 *
 * Used on every individual project page (`/projects/<slug>`).
 * As you scroll through Overview -> How it works -> Skills on the right,
 * the sticky diagram frame on the left updates its active reading step.
 */
export function ProjectArticleLayout({ project }: ProjectArticleLayoutProps) {
  const [currentSection, setCurrentSection] =
    useState<ReadingSection>("overview");
  const overviewRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateReadingSection = () => {
      rafId = 0;
      const triggerY = Math.min(window.innerHeight * 0.44, 340);
      let next: ReadingSection = "overview";

      if (
        howRef.current &&
        howRef.current.getBoundingClientRect().top <= triggerY
      ) {
        next = "how";
      }
      if (
        skillsRef.current &&
        skillsRef.current.getBoundingClientRect().top <= triggerY + 60
      ) {
        next = "skills";
      }
      setCurrentSection((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateReadingSection);
    };

    updateReadingSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="project-feature-grid" data-stage={currentSection}>
      {/* Sticky left sidebar: diagram, 3-step reading indicator, and verified facts */}
      <aside className="project-visual-col">
        <figure className="project-figure">
          <div
            className={`diagram-box project-diagram-stage is-${currentSection}`}
          >
            <ProjectDiagram
              waveStyle={project.diagramType}
              label={project.title}
            />
          </div>
          <figcaption className="project-diagram-caption">
            {PROJECT_DIAGRAM_CAPTIONS[project.diagramType]}
          </figcaption>
        </figure>

        <ol className="project-stage-strip" aria-label="Reading progress">
          {READING_STEPS.map((step) => (
            <li
              key={step.id}
              className={`project-stage-step ${
                currentSection === step.id ? "is-active" : ""
              }`}
            >
              <span className="project-stage-num">{step.num}</span>
              <span>{step.label}</span>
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
