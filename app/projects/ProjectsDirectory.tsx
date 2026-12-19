"use client";

import Link from "next/link";
import { useState } from "react";
import {
  PROJECT_DIAGRAM_CAPTIONS,
  ProjectDiagram,
} from "@/app/components/projects/ProjectDiagram";
import type { ProjectCategory, ProjectEntry } from "@/content/types";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "bci", label: "BCI & Control" },
  { value: "hardware", label: "Hardware & Sensing" },
  { value: "research", label: "Clinical & Research" },
];

interface ProjectsDirectoryProps {
  projects: ProjectEntry[];
}

/**
 * Zero-hero 50/50 Master-Detail Projects Workspace (inspired by Open Project's
 * `/projects/` workspace, built natively for NeuroTech@UCSB).
 *
 * Desktop: Left scrollable directory + Right sticky live schematic preview that
 * shifts accent tint cleanly to each project's tone (gold / cyan / cobalt).
 * Mobile: Clean vertical cards below the filter strip.
 */
export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeSlug, setActiveSlug] = useState<string>(projects[0]?.slug ?? "");

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const activeProject =
    visibleProjects.find((p) => p.slug === activeSlug) ??
    visibleProjects[0] ??
    projects[0];

  const handleFilterChange = (next: FilterValue) => {
    setFilter(next);
    const nextList =
      next === "all"
        ? projects
        : projects.filter((project) => project.category === next);
    if (nextList.length > 0 && !nextList.some((p) => p.slug === activeSlug)) {
      setActiveSlug(nextList[0].slug);
    }
  };

  return (
    <div className="projects-workspace-shell">
      {/* Compact utility bar (no giant hero pushing projects below the fold) */}
      <div className="projects-workspace-head">
        <div>
          <p className="eyebrow">Student Teams</p>
          <h1 className="projects-workspace-title">Projects</h1>
        </div>

        <div className="projects-workspace-controls">
          <div
            className="projects-filter-pills"
            role="group"
            aria-label="Filter projects by focus area"
          >
            {FILTERS.map((item) => {
              const count =
                item.value === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === item.value).length;
              const isSelected = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(item.value)}
                  className={`project-filter-btn ${isSelected ? "is-active" : ""}`}
                >
                  {item.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop 50/50 Master-Detail Split */}
      <div className="projects-master-detail">
        {/* Left: Interactive directory list */}
        <div
          className="projects-directory-list"
          role="list"
          aria-label="NeuroTech@UCSB projects"
        >
          {visibleProjects.map((project, index) => {
            const isSelected = project.slug === activeProject.slug;
            return (
              <div
                key={project.slug}
                role="listitem"
                onMouseEnter={() => setActiveSlug(project.slug)}
                className={`directory-row is-tone-${project.accentTone} ${
                  isSelected ? "is-active" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveSlug(project.slug)}
                  aria-pressed={isSelected}
                  className="directory-row-btn"
                >
                  <span className="directory-row-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="directory-row-main">
                    <span className="directory-row-title">{project.title}</span>
                    <span className="directory-row-tag">
                      {project.shortTag}
                    </span>
                    <span className="directory-row-hook">
                      {project.shortSummary}
                    </span>
                  </span>
                  <span className="directory-row-caret" aria-hidden="true">
                    →
                  </span>
                </button>

                {/* Mobile direct link underneath each item */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="directory-mobile-link sweep-link"
                >
                  <span>Read technical breakdown</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Right: Sticky live preview pane tinted to active project's accent tone */}
        <aside
          key={activeProject.slug}
          aria-label={`${activeProject.title} preview`}
          className={`projects-preview-pane is-tone-${activeProject.accentTone}`}
        >
          <div className="projects-preview-card">
            <div className="diagram-box projects-preview-diagram">
              <ProjectDiagram
                waveStyle={activeProject.waveStyle}
                label={activeProject.title}
              />
            </div>

            <div className="projects-preview-meta-bar">
              <span className="projects-preview-tag">
                {activeProject.shortTag}
              </span>
              <span className="projects-preview-caption">
                {PROJECT_DIAGRAM_CAPTIONS[activeProject.waveStyle]}
              </span>
            </div>

            <h2 className="projects-preview-title">{activeProject.title}</h2>
            <p className="projects-preview-hook">
              {activeProject.shortSummary}
            </p>

            <ul className="projects-preview-skills">
              {activeProject.skills.map((skill) => (
                <li key={skill} className="projects-preview-skill-tag">
                  {skill}
                </li>
              ))}
            </ul>

            <div className="projects-preview-actions">
              <Link
                href={`/projects/${activeProject.slug}`}
                className="fill-swipe-cta"
              >
                <span className="fill-swipe-label">
                  <span>Read technical breakdown</span>
                  <span className="arrow-glyph" aria-hidden="true">
                    →
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
