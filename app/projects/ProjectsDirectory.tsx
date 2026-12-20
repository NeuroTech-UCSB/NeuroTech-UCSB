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
 * Zero-hero 50/50 Interactive Master-Detail Projects Workspace.
 *
 * - Hovering or focusing any project row immediately previews its live schematic
 *   and tints the right pane to that project's accent tone (gold / cyan / cobalt).
 * - Clicking ANY project row navigates directly to `/projects/[slug]`!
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
      {/* Compact utility bar */}
      <div className="projects-workspace-head">
        <div>
          <p className="eyebrow">Student Teams</p>
          <h1 className="projects-workspace-title">Our Projects</h1>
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
        {/* Left: Direct-click project rows (hover previews, click opens page!) */}
        <ul
          className="projects-directory-list"
          aria-label="NeuroTech@UCSB projects"
        >
          {visibleProjects.map((project, index) => {
            const isSelected = project.slug === activeProject.slug;
            return (
              <li
                key={project.slug}
                className={`directory-row is-tone-${project.accentTone} ${
                  isSelected ? "is-active" : ""
                }`}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  onMouseEnter={() => setActiveSlug(project.slug)}
                  onFocus={() => setActiveSlug(project.slug)}
                  className="directory-row-link"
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
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Sticky live preview pane tinted to hovered project's accent */}
        <aside
          key={activeProject.slug}
          aria-label={`${activeProject.title} live preview`}
          className={`projects-preview-pane is-tone-${activeProject.accentTone}`}
        >
          <div className="projects-preview-card">
            <Link
              href={`/projects/${activeProject.slug}`}
              className="projects-preview-diagram-link"
              aria-label={`Open ${activeProject.title} project page`}
            >
              <div className="diagram-box projects-preview-diagram">
                <ProjectDiagram
                  waveStyle={activeProject.waveStyle}
                  label={activeProject.title}
                />
              </div>
            </Link>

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
                className="fill-swipe-cta is-outlined"
              >
                <span className="fill-swipe-label">
                  <span>Open project page</span>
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
