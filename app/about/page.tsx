import type { Metadata } from "next";
import Link from "next/link";
import { getAboutPageContent } from "@/content/get-content";
import { ClubLogo } from "@/app/components/layout/ClubLogo";
import { SignalDivider } from "@/app/homepage/SignalDivider";
import "./about.css";

export const metadata: Metadata = {
  title: "About — NeuroTech@UCSB",
  description:
    "How NeuroTech@UCSB brings undergraduates across engineering, neuroscience, computer science, and writing together to build neural hardware and run campus research.",
};

export default function AboutPage() {
  const content = getAboutPageContent();

  return (
    <div className="about-page">
      <div className="film-grain" aria-hidden="true" />

      {/* 1. Who We Are — Open Editorial Header + B·M·I */}
      <section className="about-hero-section" aria-labelledby="about-heading">
        <div className="about-container">
          <div className="about-hero-grid">
            <div>
              <div className="about-crest-row">
                <ClubLogo size={42} />
                <span className="about-crest-label">
                  UC Santa Barbara · Student Neurotechnology
                </span>
              </div>
              <h1 id="about-heading" className="about-heading">
                {content.heading}
              </h1>
              <p className="about-lead">{content.lead}</p>
            </div>

            <aside className="about-mission-block" aria-label="Club mission">
              <p className="about-kicker">{content.missionHeading}</p>
              <p className="about-mission-text">{content.missionBody}</p>
              <div className="about-motto-strip">
                <span className="about-motto-code">{content.mottoShort}</span>
                <span className="about-motto-words">{content.mottoFull}</span>
              </div>
            </aside>
          </div>

          <div className="about-pillars-row" aria-label={content.pillarsHeading}>
            {content.pillars.map((pillar) => (
              <div key={pillar.id} className="about-pillar-col">
                <span className="about-pillar-letter" aria-hidden="true">
                  {pillar.code}
                </span>
                <h2 className="about-pillar-title">{pillar.title}</h2>
                <p className="about-pillar-body">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Why We Started — Sticky Heading + Open Narrative List */}
      <section
        id="why"
        className="about-why-section"
        aria-labelledby="about-why-heading"
      >
        <div className="about-container">
          <div className="about-why-grid">
            <div className="about-why-lead">
              <h2 id="about-why-heading" className="about-section-heading">
                {content.whyHeading}
              </h2>
              <p className="about-why-intro">{content.whyIntro}</p>
              <SignalDivider className="about-why-divider" />
            </div>

            <ul className="about-reasons-list">
              {content.reasons.map((reason) => (
                <li key={reason.title} className="about-reason-row">
                  <h3 className="about-reason-title">{reason.title}</h3>
                  <p className="about-reason-body">{reason.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. NeuroTechX Chapter — Clean Borderless Split + Partner Note */}
      <section
        id="neurotechx"
        className="about-network-section"
        aria-labelledby="about-network-heading"
      >
        <div className="about-container">
          <div className="about-network-grid">
            <div className="about-network-main">
              <p className="about-kicker">Broader network</p>
              <h2 id="about-network-heading" className="about-section-heading">
                {content.networkHeading}
              </h2>
              <p className="about-network-body">{content.networkBody}</p>
              <div className="about-network-links">
                <a
                  href={content.networkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-text-link"
                >
                  <span>Visit NeuroTechX</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <Link href="/projects" className="about-text-link is-subtle">
                  <span>Browse our projects</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <aside className="about-network-aside" aria-label="Chapter focus">
              <ul className="about-highlights-list">
                {content.networkHighlights.map((item) => (
                  <li key={item.title} className="about-highlight-row">
                    <span className="about-highlight-title">{item.title}</span>
                    <span className="about-highlight-detail">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="about-partner-strip">
            <p className="about-partner-text">
              <strong>Sponsors, faculty, and campus labs:</strong>{" "}
              {content.partnerBody}
            </p>
            <a href="#contact" className="about-text-link">
              <span>Reach out below</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
