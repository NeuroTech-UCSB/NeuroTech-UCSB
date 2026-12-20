"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import { ProjectDiagram } from "@/app/components/projects/ProjectDiagram";
import type {
  ProjectCategory,
  ProjectEntry,
  ProjectWaveStyle,
} from "@/content/types";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All projects" },
  { value: "bci", label: "BCI & Control" },
  { value: "hardware", label: "Hardware & Sensing" },
  { value: "research", label: "Clinical & Research" },
];

const LAB_STAMP: Record<ProjectWaveStyle, string> = {
  ssvep: "SSVEP",
  analog: "EEG PCB",
  flight: "BCI FLIGHT",
  optical: "fNIRS",
  clinical: "CNN EEG",
  biofeedback: "UCSB STUDY",
};

interface ProjectGalleryProps {
  projects: ProjectEntry[];
  showFilters?: boolean;
}

/**
 * Project Showcase Grid with lab-notebook corner stamps & sibling-dim hover sweep.
 */
export function ProjectGallery({
  projects,
  showFilters = true,
}: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [revealed, setRevealed] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    const el = gridRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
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

  const isVisible = reducedMotion || revealed;

  return (
    <div>
      {showFilters && (
        <div
          className="project-filter-bar"
          role="group"
          aria-label="Filter projects by focus area"
        >
          {FILTERS.map((filter) => {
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
                waveStyle={project.waveStyle}
                label={project.title}
              />
              <span className={`project-lab-stamp is-${project.accentTone}`}>
                {LAB_STAMP[project.waveStyle]}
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
