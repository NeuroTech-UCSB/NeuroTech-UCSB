/**
 * ============================================================================
 * HOMEPAGE (`/`) — Main Landing Page of NeuroTech@UCSB
 * ============================================================================
 *
 * Sections appear from top to bottom in the exact order below:
 *   1. TopBanner            — Title screen, 3D cortex, typing prompt, EEG waves
 *   2. MissionOrbs          — Build · Mentor · Impact glowing orbs graphic
 *   3. Curved Light Section — Editorial chapter overview + Six project cards
 *   4. Curved Dark Section  — Interactive UCSB Major Explorer
 *   5. JoinClubBanner       — Pitch-black curved dome takeover ("Join the club")
 *
 * To edit any text on this page, open `content/homepage.ts` or `content/projects.ts`.
 */

import Link from "next/link";
import {
  getHomepageContent,
  getProjectsCatalog,
} from "@/content/get-content";
import { TopBanner } from "./homepage/TopBanner";
import { MissionOrbs } from "./homepage/MissionOrbs";
import { ChapterOverview } from "./homepage/ChapterOverview";
import { CurvedDividerSection } from "./components/shared/CurvedDividerSection";
import { ProjectCardsGrid } from "./components/shared/ProjectCardsGrid";
import { MajorExplorer } from "./components/shared/MajorExplorer";
import { JoinClubBanner } from "./components/shared/JoinClubBanner";
import "./homepage/homepage.css";

export default function HomePage() {
  const homepage = getHomepageContent();
  const projectsCatalog = getProjectsCatalog();
  const { chapterOverview } = homepage;

  return (
    <>
      {/* 1. Full-Screen Title Banner */}
      <TopBanner topBanner={homepage.topBanner} />

      {/* 2. Build · Mentor · Impact Glowing Orbs Graphic */}
      <section id="mission" className="mission-orbs-section">
        <div className="page-container">
          <div className="mission-orbs-intro">
            <p className="section-label">{homepage.whatWeDo.mottoFull}</p>
            <h2>{homepage.whatWeDo.heading}</h2>
          </div>

          <MissionOrbs pillars={homepage.whatWeDo.pillars} />
        </div>
      </section>

      {/* 3. Curved Light Section (Clean satin off-white canvas + interactive chapter showcase + projects) */}
      <CurvedDividerSection id="building" tone="light" withWatermark>
        {/* Editorial Chapter Statement + Interactive Neural Signal Card */}
        <ChapterOverview overview={chapterOverview} />

        {/* Six Student Project Cards */}
        <div className="page-container section-spacing">
          <div className="light-projects-header">
            <div className="section-head">
              <p className="section-label">Projects</p>
              <h2>{homepage.projectsSection.heading}</h2>
              <p>{homepage.projectsSection.body}</p>
            </div>

            <Link
              href={homepage.projectsSection.viewAllHref}
              className="slide-fill-button is-outlined"
            >
              <span className="slide-fill-label">
                <span>{homepage.projectsSection.viewAllLabel}</span>
                <span className="arrow-glyph" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </div>

          <ProjectCardsGrid projects={projectsCatalog.projects} />
        </div>
      </CurvedDividerSection>

      {/* 4. Curved Dark Return — Interactive UCSB Major Explorer */}
      <CurvedDividerSection
        id="disciplines"
        tone="dark"
        className="major-explorer-dark-stage"
      >
        <div className="page-container section-spacing pre-join-clearance">
          <div className="section-head">
            <p className="section-label">All Majors Welcome</p>
            <h2>{homepage.majorExplorer.heading}</h2>
            <p>{homepage.majorExplorer.body}</p>
          </div>

          <MajorExplorer
            areas={homepage.majorExplorer.areas}
            projects={projectsCatalog.projects}
          />
        </div>
      </CurvedDividerSection>

      {/* 5. Centerpiece Pitch-Black Curved Dome Takeover */}
      <JoinClubBanner mode="takeover" />
    </>
  );
}
