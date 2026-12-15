import type { Metadata } from "next";
import Link from "next/link";
import { getAboutPageContent } from "@/content/get-content";
import { ClubLogo } from "@/app/components/layout/ClubLogo";
import { SignalDivider } from "@/app/homepage/SignalDivider";
import "./about.css";

export const metadata: Metadata = {
  title: "About — NeuroTech @ UCSB",
  description:
    "How NeuroTech @ UCSB brings undergraduates across engineering, neuroscience, computer science, and writing together to build neural hardware and run campus research.",
};

export default function AboutPage() {
  const content = getAboutPageContent();

  return (
    <div className="about-page">
      <div className="film-grain" aria-hidden="true" />

      {/* 1. Opening Editorial Split Hero */}
      <section className="about-container" aria-labelledby="about-heading">
        <div className="about-hero-grid">
          <div>
            <div className="about-crest-row">
              <ClubLogo size={46} />
              <span className="about-crest-label">
                UC Santa Barbara · Student Neurotechnology
              </span>
            </div>
            <h1 id="about-heading" className="about-heading">
              {content.heading}
            </h1>
            <p className="about-lead">{content.lead}</p>
          </div>

          <aside className="about-mission-panel" aria-label="Club mission">
            <p className="about-kicker">{content.missionHeading}</p>
            <p className="about-mission-text">{content.missionBody}</p>
            <div className="about-motto-strip">
              <span className="about-motto-code">{content.mottoShort}</span>
              <span className="about-motto-words">{content.mottoFull}</span>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. Build / Mentor / Impact Typographic Strip */}
      <section
        className="about-pillars-band"
        aria-labelledby="about-pillars-heading"
      >
        <div className="about-container">
          <h2 id="about-pillars-heading" className="about-section-heading">
            {content.pillarsHeading}
          </h2>

          <div className="about-pillars-row">
            {content.pillars.map((pillar) => (
              <div key={pillar.id} className="about-pillar-col">
                <span className="about-pillar-letter" aria-hidden="true">
                  {pillar.code}
                </span>
                <h3 className="about-pillar-title">{pillar.title}</h3>
                <p className="about-pillar-body">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why We Started — Sticky Intro + Editorial List */}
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

      {/* 4. NeuroTechX Student Network */}
      <section
        id="neurotechx"
        className="about-network-section"
        aria-labelledby="about-network-heading"
      >
        <div className="about-container">
          <div className="about-network-grid">
            <div className="about-network-main">
              <p className="about-kicker">Broader network</p>
              <h2
                id="about-network-heading"
                className="about-section-heading"
                style={{ marginTop: "10px" }}
              >
                {content.networkHeading}
              </h2>
              <p className="about-network-body">{content.networkBody}</p>
              <a
                href={content.networkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="about-network-link"
              >
                <span>Visit NeuroTechX</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <aside className="about-network-aside" aria-label="Chapter emphasis">
              <p className="about-kicker" style={{ color: "var(--color-cyan)" }}>
                What we focus on
              </p>
              <ul className="about-highlights-list">
                {content.networkHighlights.map((item) => (
                  <li key={item.title}>
                    <span className="about-highlight-title">{item.title}</span>
                    <span className="about-highlight-detail">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. For Sponsors & Faculty Partners (leads straight into the full Footer contact form) */}
      <section
        className="about-partner-section"
        aria-labelledby="about-partner-heading"
      >
        <div className="about-container">
          <div className="about-partner-box">
            <div>
              <p className="about-kicker">Partner with us</p>
              <h2
                id="about-partner-heading"
                className="about-section-heading"
                style={{ marginTop: "10px" }}
              >
                {content.partnerHeading}
              </h2>
              <p className="about-partner-body">{content.partnerBody}</p>
            </div>

            <div className="about-partner-actions">
              <a href="#contact" className="about-primary-btn">
                <span>Send us a note</span>
                <span aria-hidden="true">↓</span>
              </a>
              <Link href="/projects" className="about-secondary-btn">
                <span>Browse projects</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
