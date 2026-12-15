"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { HomepageContent } from "@/content/types";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import { SignalWaveArt } from "@/app/components/projects/SignalWaveArt";
import { ScrollReveal } from "./ScrollReveal";

interface ProjectsSectionProps {
  data: HomepageContent["projectsSpotlight"];
  activeProjectId: string;
  onSelectProject: (id: string) => void;
}

export default function ProjectsSection({
  data,
  activeProjectId,
  onSelectProject,
}: ProjectsSectionProps) {
  const { reducedMotion } = useMotionPreference();
  const hoverTimerRef = useRef<number | null>(null);
  const stageTiltRef = useRef<HTMLDivElement>(null);

  const targetProject =
    data.projects.find((p) => p.id === activeProjectId) ?? data.projects[0];

  const [transitionState, setTransitionState] = useState<{
    currentId: string;
    outgoingId: string | null;
    sweepId: number;
  }>({
    currentId: targetProject?.id ?? "",
    outgoingId: null,
    sweepId: 0,
  });

  useEffect(() => {
    if (!targetProject) return;
    const nextId = targetProject.id;

    let clearTimer: number | null = null;
    const startRaf = requestAnimationFrame(() => {
      setTransitionState((prev) => {
        if (prev.currentId === nextId) return prev;
        if (reducedMotion) {
          return { currentId: nextId, outgoingId: null, sweepId: prev.sweepId };
        }
        return {
          currentId: nextId,
          outgoingId: prev.currentId,
          sweepId: prev.sweepId + 1,
        };
      });

      if (!reducedMotion) {
        clearTimer = window.setTimeout(() => {
          setTransitionState((prev) =>
            prev.currentId === nextId ? { ...prev, outgoingId: null } : prev
          );
        }, 620);
      }
    });

    return () => {
      cancelAnimationFrame(startRaf);
      if (clearTimer !== null) window.clearTimeout(clearTimer);
    };
  }, [targetProject, reducedMotion]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const currentProject =
    data.projects.find((p) => p.id === transitionState.currentId) ??
    targetProject;
  const outgoingProject = transitionState.outgoingId
    ? (data.projects.find((p) => p.id === transitionState.outgoingId) ?? null)
    : null;
  const isSweeping = Boolean(outgoingProject) && !reducedMotion;

  const handleRowHover = (id: string) => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      onSelectProject(id);
    }, 140);
  };

  const handleRowLeave = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleRowClick = (id: string) => {
    handleRowLeave();
    onSelectProject(id);
  };

  const handleStagePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const card = stageTiltRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-ny * 4).toFixed(2);
    const rotateY = (nx * 5).toFixed(2);
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleStagePointerLeave = () => {
    const card = stageTiltRef.current;
    if (card) {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <section
      id="building"
      aria-labelledby="projects-heading"
      className="projects-section"
    >
      <div className="section-container">
        <ScrollReveal direction="up">
          <div className="section-header-row">
            <div>
              <h2
                id="projects-heading"
                className="section-heading section-heading-light"
              >
                {data.heading}
              </h2>
              <p className="section-intro section-intro-light">{data.body}</p>
            </div>

            <Link
              href={data.viewAllHref}
              className="projects-view-all-link learn-more-hover"
            >
              <span>{data.viewAllLabel}</span>
              <span className="learn-more-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </ScrollReveal>

        <div className="projects-grid">
          <ScrollReveal direction="left" delayMs={70}>
            <div
              role="tablist"
              aria-label="NeuroTech @ UCSB projects"
              className="projects-tablist-light"
              onMouseLeave={handleRowLeave}
            >
              {data.projects.map((project) => {
                const isSelected = project.id === targetProject?.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`project-panel-${project.id}`}
                    onClick={() => handleRowClick(project.id)}
                    onMouseEnter={() => handleRowHover(project.id)}
                    className={`project-tab-light project-tone-${project.accentTone} ${
                      isSelected ? "is-active" : ""
                    }`}
                  >
                    <span
                      className="project-tab-rail-light"
                      aria-hidden="true"
                    />
                    <div className="project-tab-top">
                      <h3 className="project-tab-title-light">
                        {project.title}
                      </h3>
                      <span
                        className="project-tab-arrow-light"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>
                    <p className="project-tab-skills-light">{project.skills}</p>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {currentProject && (
            <ScrollReveal direction="right" delayMs={120}>
              <div
                ref={stageTiltRef}
                id={`project-panel-${currentProject.id}`}
                role="tabpanel"
                onMouseMove={handleStagePointerMove}
                onMouseLeave={handleStagePointerLeave}
                className={`project-stage-card project-stage-tilt project-tone-${currentProject.accentTone}`}
              >
                <div className="project-wave-banner">
                  {isSweeping && outgoingProject && (
                    <div
                      key={`out-${transitionState.sweepId}`}
                      className="diagram-layer diagram-layer-outgoing"
                    >
                      <SignalWaveArt
                        waveStyle={outgoingProject.waveStyle}
                        accentTone={outgoingProject.accentTone}
                      />
                    </div>
                  )}

                  <div
                    key={`in-${transitionState.sweepId}`}
                    className={`diagram-layer ${
                      isSweeping ? "diagram-layer-incoming" : ""
                    }`}
                  >
                    <SignalWaveArt
                      waveStyle={currentProject.waveStyle}
                      accentTone={currentProject.accentTone}
                    />
                  </div>

                  {isSweeping && (
                    <div
                      key={`beam-${transitionState.sweepId}`}
                      className="oscilloscope-sweep-beam"
                      aria-hidden="true"
                    />
                  )}

                  <div className="project-wave-overlay-tag">
                    <span className="project-diagram-badge">
                      {currentProject.shortTag}
                    </span>
                  </div>
                </div>

                <div className="project-details-light">
                  <div
                    key={currentProject.id}
                    className="project-details-fade"
                  >
                    <h3 className="project-details-title-light">
                      {currentProject.title}
                    </h3>
                    <p className="project-details-skills-light">
                      {currentProject.skills}
                    </p>
                    <p className="project-details-summary-light">
                      {currentProject.summary}
                    </p>
                    <div className="project-details-cta-wrap">
                      <Link
                        href={currentProject.href}
                        className="project-detail-link learn-more-hover"
                      >
                        <span>Explore {currentProject.title}</span>
                        <span className="learn-more-arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
