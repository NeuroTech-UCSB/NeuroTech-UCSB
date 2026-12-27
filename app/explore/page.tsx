/**
 * ============================================================================
 * EXPLORE PAGE (`/explore`) — Planned Workshops, Events, Conferences & FAQ
 * ============================================================================
 *
 * To edit workshops, campus outreach copy, or FAQs, open `content/explore.ts`.
 * To add future conference links (like CNTC '27), open `content/navigation.ts`.
 */

import type { Metadata } from "next";
import {
  getExplorePageContent,
  getVisibleConferences,
} from "@/content/get-content";
import { SideScrollMenu } from "@/app/components/shared/SideScrollMenu";
import { CurvedDividerSection } from "@/app/components/shared/CurvedDividerSection";
import { JoinClubBanner } from "@/app/components/shared/JoinClubBanner";
import "./explore.css";

export const metadata: Metadata = {
  title: "Explore — NeuroTech@UCSB",
  description:
    "Planned workshops, California NeuroTech Conference (CNTC), campus outreach, and frequently asked questions about NeuroTech@UCSB.",
};

const EXPLORE_SIDE_SECTIONS = [
  { id: "workshops", label: "Workshops" },
  { id: "events", label: "Events" },
  { id: "faq", label: "FAQ" },
];

export default function ExplorePage() {
  const explore = getExplorePageContent();
  const conferences = getVisibleConferences();

  return (
    <>
      <SideScrollMenu sections={EXPLORE_SIDE_SECTIONS} />

      {/* Page header with 01 / 02 / 03 quick jump links */}
      <section className="explore-header">
        <div className="page-container">
          <div className="explore-header-row">
            <div>
              <p className="section-label">Explore</p>
              <h1 className="explore-header-title">Explore NeuroTech</h1>
              <p className="page-intro-text">{explore.intro}</p>
            </div>

            <nav aria-label="Jump to section" className="explore-index-nav">
              <a href="#workshops" className="underline-hover-link">
                01 Planned Workshops
              </a>
              <a href="#events" className="underline-hover-link">
                02 Events &amp; Conferences
              </a>
              <a href="#faq" className="underline-hover-link">
                03 FAQ
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* Planned Workshops — 2x2 grid */}
      <section
        id="workshops"
        className="section-spacing explore-workshops-section"
      >
        <div className="page-container">
          <div className="section-head">
            <p className="section-label">Planned Workshops</p>
            <h2>{explore.workshopsHeading}</h2>
            <p>{explore.workshopsIntro}</p>
          </div>

          <ol className="explore-workshops-grid">
            {explore.workshopAreas.map((area, index) => (
              <li key={area.title} className="explore-workshop-cell">
                <span className="explore-workshop-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="explore-workshop-title">{area.title}</h3>
                <p className="explore-workshop-detail">{area.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Curved Light Section: Events & Conferences */}
      <CurvedDividerSection id="events" tone="light">
        <div className="page-container section-spacing">
          <div className="section-head">
            <p className="section-label">Community</p>
            <h2>{explore.eventsHeading}</h2>
            <p>{explore.eventsIntro}</p>
          </div>

          <div className="explore-events-split">
            <div className="explore-event-col">
              {conferences.map((conf) =>
                conf.isExternal ? (
                  <a
                    key={conf.id}
                    href={conf.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="explore-event-card-link"
                  >
                    <p className="explore-event-kicker">Statewide Conference</p>
                    <h3 className="explore-event-title">
                      <span className="explore-event-title-text">
                        {conf.label}
                      </span>
                      <span className="explore-event-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </h3>
                    {conf.note && (
                      <p className="explore-event-desc">{conf.note}</p>
                    )}
                  </a>
                ) : (
                  <div key={conf.id}>
                    <p className="explore-event-kicker">Statewide Conference</p>
                    <h3 className="explore-event-title">{conf.label}</h3>
                    {conf.note && (
                      <p className="explore-event-desc">{conf.note}</p>
                    )}
                  </div>
                )
              )}
            </div>

            <div className="explore-event-col is-right">
              <p className="explore-event-kicker">UCSB Campus</p>
              <h3 className="explore-event-title">
                {explore.campusOutreachTitle}
              </h3>
              <p className="explore-event-desc">{explore.campusOutreachBody}</p>
            </div>
          </div>
        </div>
      </CurvedDividerSection>

      {/* Curved Dark Return: Sticky-Margin FAQ Accordion (all start closed) */}
      <CurvedDividerSection id="faq" tone="dark">
        <div className="page-container section-spacing">
          <div className="explore-faq-split">
            <div className="explore-faq-sticky">
              <p className="section-label">Questions</p>
              <h2 className="explore-faq-heading">FAQ</h2>
              <p className="explore-faq-intro">{explore.faqIntro}</p>
            </div>

            <div className="accordion-list explore-faq-list">
              {explore.faqs.map((faq) => (
                <details key={faq.question} className="accordion-item">
                  <summary className="accordion-summary">
                    <span className="accordion-title">{faq.question}</span>
                    <span className="accordion-plus" aria-hidden="true" />
                  </summary>
                  <div className="accordion-body">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </CurvedDividerSection>

      <JoinClubBanner />
    </>
  );
}
