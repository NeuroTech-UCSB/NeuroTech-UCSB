"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProjectCategory, ProjectsCatalogContent } from "@/content/types";
import { SignalDivider } from "@/app/homepage/SignalDivider";
import "./projects.css";

interface ProjectsOverviewProps {
  content: ProjectsCatalogContent;
}

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "hardware", label: "Hardware & Sensing" },
  { id: "bci", label: "BCI & Control" },
  { id: "research", label: "Clinical & Research" },
];

export default function ProjectsOverview({ content }: ProjectsOverviewProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>(
    "all"
  );

  const visibleProjects =
    activeFilter === "all"
      ? content.projects
      : content.projects.filter((project) => project.category === activeFilter);

  const countFor = (filterId: "all" | ProjectCategory) =>
    filterId === "all"
      ? content.projects.length
      : content.projects.filter((p) => p.category === filterId).length;

  return (
    <div className="projects-page">
      <div className="film-grain" aria-hidden="true" />

      <div className="projects-container">
        <header className="projects-intro-block">
          <div className="projects-title-row">
            <h1 className="projects-heading">{content.heading}</h1>
            <SignalDivider className="projects-signal-rule" />
          </div>
          <p className="projects-intro-text">{content.intro}</p>
        </header>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by focus area"
          className="projects-filter-bar"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${filter.label} (${countFor(filter.id)})`}
                onClick={() => setActiveFilter(filter.id)}
                className={`projects-filter-btn ${isSelected ? "is-active" : ""}`}
              >
                <span>{filter.label}</span>{" "}
                <span className="projects-filter-count" aria-hidden="true">
                  {countFor(filter.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Editorial Project Ledger */}
        <ul className="projects-ledger">
          {visibleProjects.map((project) => (
            <li
              key={project.slug}
              className={`project-ledger-item project-tone-${project.accentTone}`}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="project-row-link"
              >
                <div>
                  <span className="project-row-category">
                    {project.shortTag}
                  </span>
                  <h2 className="project-row-title">{project.title}</h2>
                </div>

                <div>
                  <p className="project-row-summary">{project.shortSummary}</p>
                  <p className="project-row-skills">
                    {project.skills.join(" · ")}
                  </p>
                </div>

                <span className="project-row-cta">
                  <span>Read more</span>
                  <span className="project-row-cta-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
