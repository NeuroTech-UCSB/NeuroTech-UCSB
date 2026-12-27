"use client";

import Link from "next/link";
import { useState } from "react";
import type { HomepageContent, ProjectPreview } from "@/content/types";
import { ScrollReveal } from "./ScrollReveal";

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
    <section
      aria-labelledby="disciplines-heading"
      className="disciplines-section"
    >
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

        <div
          role="tablist"
          aria-label="Club engineering, research, and publishing disciplines"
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

              <ul
                className="discipline-skills-row"
                aria-label="Skills practiced"
              >
                {activeTrack.skillsList.map((skill) => (
                  <li key={skill} className="discipline-skill-item">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="discipline-matches-box">
              {matchedProjects.length > 0 ? (
                <>
                  <p className="discipline-matches-label">
                    Active project teams using these skills (
                    {matchedProjects.length})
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
                        <span
                          className="discipline-match-arrow"
                          aria-hidden="true"
                        >
                          ↑
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <p className="discipline-matches-label">
                    Where this team contributes
                  </p>

                  <div className="discipline-match-list">
                    {(activeTrack.teamHighlights ?? []).map((item) =>
                      item.href ? (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="discipline-match-button"
                          style={{ textDecoration: "none" }}
                        >
                          <div>
                            <span className="discipline-match-name">
                              {item.name}
                            </span>
                            <span className="discipline-match-tag">
                              {item.tag}
                            </span>
                          </div>
                          <span
                            className="discipline-match-arrow"
                            aria-hidden="true"
                          >
                            →
                          </span>
                        </Link>
                      ) : (
                        <div
                          key={item.name}
                          className="discipline-highlight-row"
                        >
                          <span className="discipline-match-name">
                            {item.name}
                          </span>
                          <span className="discipline-match-tag">
                            {item.tag}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
