import type { Metadata } from "next";
import {
  getExplorePageContent,
  getVisibleConferences,
} from "@/content/get-content";
import { SignalDivider } from "@/app/homepage/SignalDivider";
import { ExploreFaq } from "./ExploreFaq";
import "./explore.css";

export const metadata: Metadata = {
  title: "Explore — NeuroTech @ UCSB",
  description:
    "Workshops, California NeuroTech Conference (CNTC), campus outreach, and frequently asked questions for NeuroTech @ UCSB.",
};

export default function ExplorePage() {
  const content = getExplorePageContent();
  const conferences = getVisibleConferences();

  return (
    <div className="explore-page">
      <div className="film-grain" aria-hidden="true" />

      <div className="explore-container">
        <header className="explore-header">
          <div className="explore-title-row">
            <h1 className="explore-heading">{content.heading}</h1>
            <SignalDivider className="explore-signal-rule" />
          </div>
          <p className="explore-intro">{content.intro}</p>

          <nav aria-label="On this page" className="explore-jump-links">
            <a href="#workshops" className="explore-jump-link">
              Workshops &amp; Learning
            </a>
            <a href="#events" className="explore-jump-link">
              Events &amp; Conferences
            </a>
            <a href="#faq" className="explore-jump-link">
              FAQ
            </a>
          </nav>
        </header>

        {/* 1. Workshops & Learning */}
        <section
          id="workshops"
          className="explore-section"
          aria-labelledby="workshops-heading"
        >
          <h2 id="workshops-heading" className="explore-section-heading">
            {content.workshopsHeading}
          </h2>
          <p className="explore-section-intro">{content.workshopsIntro}</p>

          <div className="explore-workshops-grid">
            {content.workshopAreas.map((area) => (
              <div key={area.title} className="explore-workshop-item">
                <h3 className="explore-workshop-title">{area.title}</h3>
                <p className="explore-workshop-detail">{area.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Events & Conferences */}
        <section
          id="events"
          className="explore-section"
          aria-labelledby="events-heading"
        >
          <h2 id="events-heading" className="explore-section-heading">
            {content.eventsHeading}
          </h2>
          <p className="explore-section-intro">{content.eventsIntro}</p>

          <div className="explore-events-grid">
            {conferences.map((conf) => (
              <a
                key={conf.id}
                href={conf.href}
                target={conf.isExternal ? "_blank" : undefined}
                rel={conf.isExternal ? "noopener noreferrer" : undefined}
                className="explore-conference-card"
              >
                <div>
                  <p className="explore-event-kicker">Statewide Conference</p>
                  <h3 className="explore-event-title">{conf.label}</h3>
                  {conf.note && (
                    <p className="explore-event-note">{conf.note}</p>
                  )}
                </div>

                <span className="explore-event-cta">
                  <span>Visit conference site</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}

            <div className="explore-outreach-box">
              <p
                className="explore-event-kicker"
                style={{ color: "var(--color-cyan)" }}
              >
                UC Santa Barbara
              </p>
              <h3 className="explore-event-title">
                {content.campusOutreachTitle}
              </h3>
              <p className="explore-event-note">{content.campusOutreachBody}</p>
            </div>
          </div>
        </section>

        {/* 3. FAQ */}
        <section
          id="faq"
          className="explore-section"
          aria-labelledby="faq-heading"
        >
          <h2 id="faq-heading" className="explore-section-heading">
            {content.faqHeading}
          </h2>
          <p className="explore-section-intro">{content.faqIntro}</p>

          <ExploreFaq items={content.faqs} />
        </section>
      </div>
    </div>
  );
}
