"use client";

import { useState } from "react";
import type { HomepageContent, ProjectPreview } from "@/content/types";
import { ScrollReveal } from "./ScrollReveal";

/**
 * ============================================================================
 * DISCIPLINES SECTION — "Built Across Every Major"
 * ============================================================================
 *
 * Replaces empty event-photo placeholders with an interactive discipline-to-
 * project explorer tailored to a growing 1-year-old student club. Clicking any
 * matched project scrolls straight up to `#building` and highlights it!
 *
 * Ends with a sweeping curved dark horizon returning the page smoothly from
 * Crisp Light (#F7FBFF) back to Deep Midnight Navy (#041325).
 */

interface DisciplinesSectionProps {
  data: HomepageContent["disciplines"];
  projects: ProjectPreview[];
  onJumpToProject: (projectId: string) => void;
}

export default function DisciplinesSection({
  data,
  projects,
  onJumpToProject,
}: DisciplinesSectionProps) {
  const [activeTrackId, setActiveTrackId] = useState(data.tracks[0]?.id ?? "");
  const activeTrack =
    data.tracks.find((t) => t.id === activeTrackId) ?? data.tracks[0];

  const matchedProjects = projects.filter((project) =>
    activeTrack?.projectIds.includes(project.id)
  );

  return (
    <section aria-labelledby="disciplines-heading" className="disciplines-section">
      <div className="section-container">
        <ScrollReveal direction="up">
          <div className="disciplines-header">
            <h2
              id="disciplines-heading"
              className="section-heading section-heading-light"
            >
              {data.heading}
            </h2>
            <p className="section-intro section-intro-light">{data.body}</p>
          </div>
        </ScrollReveal>

        {/* Architectural underline tabs */}
        <div
          role="tablist"
          aria-label="Club engineering and research disciplines"
          className="discipline-tabs-bar"
        >
          {data.tracks.map((track) => {
            const isSelected = track.id === activeTrack?.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`discipline-panel-${track.id}`}
                onClick={() => setActiveTrackId(track.id)}
                className={`discipline-tab-btn ${isSelected ? "is-active" : ""}`}
              >
                {track.label}
              </button>
            );
          })}
        </div>

        {/* Active discipline details + live project matcher */}
        {activeTrack && (
          <div
            id={`discipline-panel-${activeTrack.id}`}
            key={activeTrack.id}
            role="tabpanel"
            className="discipline-panel panel-swap-animate"
          >
            <div>
              <p className="discipline-majors">{activeTrack.majors}</p>
              <p className="discipline-desc">{activeTrack.description}</p>

              <ul className="discipline-skills-row" aria-label="Skills practiced">
                {activeTrack.skillsList.map((skill) => (
                  <li key={skill} className="discipline-skill-item">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="discipline-matches-box">
              <p className="discipline-matches-label">
                Active teams using these skills ({matchedProjects.length})
              </p>

              <div className="discipline-match-list">
                {matchedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onJumpToProject(project.id)}
                    className="discipline-match-button"
                  >
                    <div>
                      <span className="discipline-match-name">
                        {project.title}
                      </span>
                      <span className="discipline-match-tag">
                        {project.shortTag}
                      </span>
                    </div>
                    <span className="discipline-match-arrow" aria-hidden="true">
                      ↑
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
