import type { Metadata } from "next";
import { getAboutPageContent } from "@/content/get-content";
import { SectionProgressRail } from "@/app/components/shared/SectionProgressRail";
import { CurvedSection } from "@/app/components/shared/CurvedSection";
import { JoinBand } from "@/app/components/shared/JoinBand";
import "./about.css";

export const metadata: Metadata = {
  title: "About — NeuroTech@UCSB",
  description:
    "Who we are, why we started NeuroTech@UCSB, and how our UC Santa Barbara student chapter connects to the NeuroTechX network.",
};

const ABOUT_PROGRESS_SECTIONS = [
  { id: "mission", label: "Mission" },
  { id: "why", label: "Why We Started" },
  { id: "neurotechx", label: "NeuroTechX" },
  { id: "collaborate", label: "Collaborate" },
];

export default function AboutPage() {
  const about = getAboutPageContent();

  return (
    <>
      <SectionProgressRail sections={ABOUT_PROGRESS_SECTIONS} />

      {/* Centered editorial hero */}
      <section className="about-hero">
        <div className="wrap about-hero-inner">
          <p className="eyebrow">About NeuroTech@UCSB</p>
          <h1 className="about-hero-title">{about.heading}</h1>
          <p className="about-hero-lead">{about.lead}</p>

          <nav aria-label="Jump to section" className="about-jump-links">
            <a href="#mission" className="sweep-link">
              mission
            </a>
            <span className="about-jump-sep" aria-hidden="true">
              /
            </span>
            <a href="#why" className="sweep-link">
              why we started
            </a>
            <span className="about-jump-sep" aria-hidden="true">
              /
            </span>
            <a href="#neurotechx" className="sweep-link">
              neurotechx
            </a>
          </nav>
        </div>
      </section>

      {/* Narrow centered origin essay + 3-column progression pillars */}
      <section id="mission" className="block about-mission-section">
        <div className="wrap">
          <div className="about-thesis-wrap">
            <p className="eyebrow">{about.mottoFull}</p>
            <h2 className="about-thesis-heading">{about.missionHeading}</h2>
            <p className="about-thesis-body">
              Students interested in neuroscience and engineering don&apos;t
              always get the chance to work together. We created a{" "}
              <span className="marker-highlight">shared campus space</span> to
              learn from each other, work with{" "}
              <span className="wave-underline">real biosignals</span>, and build
              neurotechnology projects before graduation.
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

      {/* Unified Zero-Seam Curved Lab-Paper Sheet: Why We Started */}
      <CurvedSection id="why" tone="paper">
        <div className="wrap block">
          <div className="about-why-split">
            <div className="about-why-sticky">
              <p className="eyebrow">Our story</p>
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
      </CurvedSection>

      {/* Unified Curved Dark Return: NeuroTechX Chapter */}
      <CurvedSection id="neurotechx" tone="dark">
        <div className="wrap block">
          <div className="about-network-split">
            <div className="about-network-lead">
              <p className="eyebrow">Global Network</p>
              <h2 className="about-network-heading">{about.networkHeading}</h2>
              <p className="about-network-body">{about.networkBody}</p>

              <div className="about-network-cta">
                <a
                  href={about.networkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fill-swipe-cta is-outlined"
                >
                  <span className="fill-swipe-label">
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
      </CurvedSection>

      {/* Sponsors & Faculty Band */}
      <JoinBand
        id="collaborate"
        eyebrow="Collaborate"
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
