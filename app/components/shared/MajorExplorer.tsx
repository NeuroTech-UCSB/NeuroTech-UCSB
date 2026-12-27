"use client";
// Runs in the browser because clicking a focus area tab updates the right panel.

import Link from "next/link";
import { useState } from "react";
import type { MajorFocusArea, ProjectEntry } from "@/content/types";

interface MajorExplorerProps {
  areas: MajorFocusArea[];
  projects: ProjectEntry[];
}

/**
 * ============================================================================
 * MAJOR EXPLORER — Interactive 2-Column Focus Area & UCSB Major Tabs
 * ============================================================================
 *
 * Used on the Homepage (`/`) and Join Us page (`/apply`).
 * - Edit the focus areas, UCSB majors, and skills in `content/homepage.ts`
 *   under `majorExplorer.areas`.
 * - Edit colors and spacing in `app/globals.css` under `.major-explorer-*`.
 */
export function MajorExplorer({ areas, projects }: MajorExplorerProps) {
  // Remembers which focus-area tab is currently selected (defaults to the first tab)
  const [selectedId, setSelectedId] = useState<string>(areas[0]?.id ?? "");

  // Quick lookup table mapping each project ID to its full project entry
  const projectById = new Map(
    projects.map((project) => [
      project.slug === "chronic-pain" ? "chronic-pain-project" : project.slug,
      project,
    ])
  );

  const activeArea =
    areas.find((area) => area.id === selectedId) ?? areas[0];

  if (!activeArea) return null;

  const linkedProjects = activeArea.projectIds
    .map((id) => projectById.get(id))
    .filter((item): item is ProjectEntry => Boolean(item));

  return (
    <div className="major-explorer">
      {/* Left column: clickable focus-area tabs */}
      <div
        role="tablist"
        aria-label="Club focus areas"
        className="major-explorer-tabs"
      >
        {areas.map((area) => {
          const isSelected = area.id === activeArea.id;
          return (
            <button
              key={area.id}
              type="button"
              role="tab"
              id={`major-tab-${area.id}`}
              aria-selected={isSelected}
              aria-controls={`major-panel-${area.id}`}
              onClick={() => setSelectedId(area.id)}
              className={`major-explorer-tab-btn ${
                isSelected ? "is-active" : ""
              }`}
            >
              <span>
                <span className="major-explorer-tab-name">{area.label}</span>
                <span className="major-explorer-tab-sub">{area.subtitle}</span>
              </span>
              <span className="major-explorer-tab-arrow" aria-hidden="true">
                →
              </span>
            </button>
          );
        })}
      </div>

      {/* Right column: UCSB major tags, skills practiced, and direct project links */}
      <div
        key={activeArea.id}
        role="tabpanel"
        id={`major-panel-${activeArea.id}`}
        aria-labelledby={`major-tab-${activeArea.id}`}
        className="major-explorer-panel"
      >
        <p className="major-explorer-desc">{activeArea.description}</p>

        <div className="major-explorer-tags-group">
          <p className="major-explorer-group-label">
            Common UCSB majors (all majors welcome)
          </p>
          <ul className="major-tags-list">
            {activeArea.majorTags.map((major) => (
              <li key={major} className="major-tag">
                {major}
              </li>
            ))}
            <li className="major-tag is-all-majors">+ Any UCSB Major</li>
          </ul>
        </div>

        <p className="major-explorer-group-label">Skills practiced</p>
        <p className="major-explorer-skills-line">
          {activeArea.skillsList.join(" · ")}
        </p>

        <p className="major-explorer-group-label">Where you&apos;ll use this</p>
        <div className="major-explorer-links">
          {linkedProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="major-explorer-link-chip"
            >
              <span>{project.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}

          {activeArea.teamHighlights?.map((highlight) =>
            highlight.href ? (
              <Link
                key={highlight.name}
                href={highlight.href}
                className="major-explorer-link-chip"
              >
                <span>{highlight.name}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ) : null
          )}
        </div>
      </div>
    </div>
  );
}
