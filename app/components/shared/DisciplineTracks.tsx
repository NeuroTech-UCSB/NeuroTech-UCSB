"use client";

import Link from "next/link";
import { useState } from "react";
import type { DisciplineTrack, ProjectEntry } from "@/content/types";

interface DisciplineTracksProps {
  tracks: DisciplineTrack[];
  projects: ProjectEntry[];
}

/**
 * Interactive 2-column Discipline & UCSB Major Explorer.
 * Keeps labels compact on the left while surfacing verified UCSB majors
 * as crisp, immediately scannable tags (+ an explicit "+ Any UCSB Major" chip)
 * alongside skills and direct project links on the right.
 */
export function DisciplineTracks({ tracks, projects }: DisciplineTracksProps) {
  const [selectedId, setSelectedId] = useState<string>(tracks[0]?.id ?? "");

  const projectById = new Map(
    projects.map((project) => [
      project.slug === "chronic-pain" ? "chronic-pain-project" : project.slug,
      project,
    ])
  );

  const activeTrack =
    tracks.find((track) => track.id === selectedId) ?? tracks[0];

  if (!activeTrack) return null;

  const linkedProjects = activeTrack.projectIds
    .map((id) => projectById.get(id))
    .filter((item): item is ProjectEntry => Boolean(item));

  return (
    <div className="discipline-explorer">
      {/* Left: Clean clickable discipline selector */}
      <div
        role="tablist"
        aria-label="Club focus areas"
        className="discipline-tabs"
      >
        {tracks.map((track) => {
          const isSelected = track.id === activeTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              id={`disc-tab-${track.id}`}
              aria-selected={isSelected}
              aria-controls={`disc-panel-${track.id}`}
              onClick={() => setSelectedId(track.id)}
              className={`discipline-tab-btn ${isSelected ? "is-active" : ""}`}
            >
              <span>
                <span className="discipline-tab-name">{track.label}</span>
                <span className="discipline-tab-sub">{track.majors}</span>
              </span>
              <span className="discipline-tab-arrow" aria-hidden="true">
                →
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Scannable UCSB major tags + description + teams */}
      <div
        key={activeTrack.id}
        role="tabpanel"
        id={`disc-panel-${activeTrack.id}`}
        aria-labelledby={`disc-tab-${activeTrack.id}`}
        className="discipline-detail-pane"
      >
        <p className="discipline-detail-desc">{activeTrack.description}</p>

        <div className="discipline-majors-wrap">
          <p className="discipline-group-label">
            Common UCSB majors (everyone welcome)
          </p>
          <ul className="major-tags-list">
            {activeTrack.majorTags.map((major) => (
              <li key={major} className="major-tag">
                {major}
              </li>
            ))}
            <li className="major-tag is-all-majors">+ Any UCSB Major</li>
          </ul>
        </div>

        <p className="discipline-group-label">Skills practiced</p>
        <p className="discipline-skills-line">
          {activeTrack.skillsList.join(" · ")}
        </p>

        <p className="discipline-group-label">Where you&apos;ll use this</p>
        <div className="track-links">
          {linkedProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="track-link-chip"
            >
              <span>{project.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}

          {activeTrack.teamHighlights?.map((highlight) =>
            highlight.href ? (
              <Link
                key={highlight.name}
                href={highlight.href}
                className="track-link-chip"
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
