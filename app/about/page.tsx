/**
 * ============================================================================
 * ABOUT PAGE (`/about`) — Who We Are, Why We Started & NeuroTechX Network
 * ============================================================================
 *
 * To edit text on this page, open `content/about.ts`.
 * To edit layout or spacing, open `app/about/about.css`.
 */

import type { Metadata } from "next";
import { getAboutPageContent } from "@/content/get-content";
import { SideScrollMenu } from "@/app/components/shared/SideScrollMenu";
import { CurvedDividerSection } from "@/app/components/shared/CurvedDividerSection";
import { JoinClubBanner } from "@/app/components/shared/JoinClubBanner";
import "./about.css";

export const metadata: Metadata = {
  title: "About — NeuroTech@UCSB",
  description:
    "Who we are, why we started NeuroTech@UCSB, and how our UC Santa Barbara student chapter connects to the NeuroTechX network.",
};

const ABOUT_SIDE_SECTIONS = [
  { id: "mission", label: "Mission" },
  { id: "why", label: "Why We Started" },
  { id: "neurotechx", label: "NeuroTechX" },
  { id: "collaborate", label: "Collaborate" },
];

export default function AboutPage() {
  const about = getAboutPageContent();

  return (
    <>
      <SideScrollMenu sections={ABOUT_SIDE_SECTIONS} />

      {/* Centered page header with quick jump links */}
      <section className="about-header">
        <div className="page-container about-header-inner">
          <p className="section-label">About NeuroTech@UCSB</p>
          <h1 className="about-header-title">{about.heading}</h1>
          <p className="about-header-intro">{about.intro}</p>

          <nav aria-label="Jump to section" className="about-jump-links">
            <a href="#mission" className="underline-hover-link">
              Mission
            </a>
            <span className="about-jump-sep" aria-hidden="true">
              /
            </span>
            <a href="#why" className="underline-hover-link">
              Why We Started
            </a>
            <span className="about-jump-sep" aria-hidden="true">
              /
            </span>
            <a href="#neurotechx" className="underline-hover-link">
              NeuroTechX
            </a>
          </nav>
        </div>
      </section>

      {/* Mission thesis + 3-column Build / Mentor / Impact pillars */}
      <section id="mission" className="section-spacing about-mission-section">
        <div className="page-container">
          <div className="about-thesis-wrap">
            <p className="section-label">{about.mottoFull}</p>
            <h2 className="about-thesis-heading">{about.missionHeading}</h2>
            <p className="about-thesis-body">
              Students interested in neuroscience and engineering rarely get to
              work on the same projects as undergraduates. We started a{" "}
              <strong className="bold-emphasis">shared campus space</strong> to
              learn from each other, record{" "}
              <span className="eeg-underline-group">
                <span className="eeg-wave-underline">real biosignals</span>,
              </span>{" "}
              and build neurotechnology before graduation.
            </p>
          </div>

          <ol className="about-pillars-grid">
            {about.pillars.map((pillar, index) => (
              <li
                key={pillar.id}
                className={`about-pillar-col is-tone-${index}`}
              >
                <div className="about-pillar-top">
                  <span className="about-pillar-code">{pillar.code}</span>
                  <span className="about-pillar-step">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="about-pillar-title">{pillar.title}</h3>
                <p className="about-pillar-desc">{pillar.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Curved Light Section: Why We Started */}
      <CurvedDividerSection id="why" tone="light">
        <div className="page-container section-spacing">
          <div className="about-why-split">
            <div className="about-why-sticky">
              <p className="section-label">Our story</p>
              <h2 className="about-why-heading">{about.whyHeading}</h2>
              <p className="about-why-intro">{about.whyIntro}</p>
            </div>

            <ol className="about-reasons-grid">
              {about.reasons.map((reason, index) => (
                <li key={reason.title} className="about-reason-cell">
                  <span className="about-reason-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="about-reason-title">{reason.title}</h3>
                  <p className="about-reason-body">{reason.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </CurvedDividerSection>

      {/* Curved Dark Return: NeuroTechX Chapter */}
      <CurvedDividerSection id="neurotechx" tone="dark">
        <div className="page-container section-spacing">
          <div className="about-network-split">
            <div className="about-network-lead">
              <p className="section-label">Global Network</p>
              <h2 className="about-network-heading">{about.networkHeading}</h2>
              <p className="about-network-body">{about.networkBody}</p>

              <div className="about-network-cta">
                <a
                  href={about.networkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="slide-fill-button is-outlined"
                >
                  <span className="slide-fill-label">
                    <span>Visit NeuroTechX</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </div>
            </div>

            <ol className="about-network-list">
              {about.networkHighlights.map((item, index) => (
                <li key={item.title} className="about-network-item">
                  <span className="about-network-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="about-network-item-title">{item.title}</h3>
                    <p className="about-network-item-detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </CurvedDividerSection>

      {/* Sponsors & Faculty Closing Banner */}
      <JoinClubBanner
        id="collaborate"
        sectionLabel="Collaborate"
        heading={about.partnerHeading}
        body={about.partnerBody}
        primaryHref="#contact"
        primaryLabel="Contact us"
        primaryArrow="↓"
        hideInstagram
      />
    </>
  );
}
