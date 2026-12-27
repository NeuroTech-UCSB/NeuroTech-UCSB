"use client";
// Runs in the browser for the category filter buttons and scroll entrance animation.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAnimationSettings } from "@/app/components/layout/AnimationSettings";
import { ProjectDiagram } from "@/app/components/projects/ProjectDiagram";
import type {
  ProjectCategory,
  ProjectDiagramType,
  ProjectEntry,
} from "@/content/types";

type CategoryFilter = "all" | ProjectCategory;

const CATEGORY_FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All projects" },
  { value: "bci", label: "BCI & Control" },
  { value: "hardware", label: "Hardware & Sensing" },
  { value: "research", label: "Clinical & Research" },
];

// Small corner badge displayed inside each project's schematic box
const CHANNEL_TAG: Record<ProjectDiagramType, string> = {
  ssvep: "SSVEP",
  analog: "EEG PCB",
  flight: "BCI FLIGHT",
  optical: "fNIRS",
  clinical: "CNN EEG",
  biofeedback: "UCSB STUDY",
};

interface ProjectCardsGridProps {
  projects: ProjectEntry[];
  showFilters?: boolean;
}

/**
 * ============================================================================
 * PROJECT CARDS GRID — Filterable 3-Column Grid of Student Projects
 * ============================================================================
 *
 * - Project titles, hooks, and skills come from `content/projects.ts`.
 * - Card hover dimming (`opacity: 0.8`) and layout live in `app/globals.css`.
 */
export function ProjectCardsGrid({
  projects,
  showFilters = true,
}: ProjectCardsGridProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [hasRevealed, setHasRevealed] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useAnimationSettings();

  // Gently reveal cards in sequence once the grid scrolls into view
  useEffect(() => {
    const el = gridRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const isVisible = reducedMotion || hasRevealed;

  return (
    <div>
      {showFilters && (
        <div
          className="project-filter-bar"
          role="group"
          aria-label="Filter projects by focus area"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const count =
              filter.value === "all"
                ? projects.length
                : projects.filter((p) => p.category === filter.value).length;
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.value)}
                className={`project-filter-btn ${isActive ? "is-active" : ""}`}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>
      )}

      <div
        ref={gridRef}
        className={`project-grid ${isVisible ? "is-revealed" : ""}`}
      >
        {visibleProjects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="project-card"
            style={
              {
                "--card-delay": `${(index % 3) * 65 + Math.floor(index / 3) * 90}ms`,
              } as React.CSSProperties
            }
          >
            <div className="diagram-box">
              <ProjectDiagram
                waveStyle={project.diagramType}
                label={project.title}
              />
              <span className={`project-channel-tag is-${project.accentColor}`}>
                {CHANNEL_TAG[project.diagramType]}
              </span>
            </div>

            <p className="project-card-tag">{project.shortTag}</p>
            <h3 className="project-card-title">
              <span>{project.title}</span>
              <span className="project-card-arrow" aria-hidden="true">
                →
              </span>
            </h3>
            <p className="project-card-summary">{project.shortSummary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
