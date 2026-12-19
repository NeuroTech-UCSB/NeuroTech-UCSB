import type { Metadata } from "next";
import {
  getExplorePageContent,
  getVisibleConferences,
} from "@/content/get-content";
import { SectionProgressRail } from "@/app/components/shared/SectionProgressRail";
import { JoinBand } from "@/app/components/shared/JoinBand";
import "./explore.css";

export const metadata: Metadata = {
  title: "Explore — NeuroTech@UCSB",
  description:
    "Planned workshops, California NeuroTech Conference (CNTC), campus outreach, and frequently asked questions about NeuroTech@UCSB.",
};

const EXPLORE_PROGRESS_SECTIONS = [
  { id: "workshops", label: "Workshops" },
  { id: "events", label: "Events" },
  { id: "faq", label: "FAQ" },
];

export default function ExplorePage() {
  const explore = getExplorePageContent();
  const conferences = getVisibleConferences();

  return (
    <>
      <SectionProgressRail sections={EXPLORE_PROGRESS_SECTIONS} />

      {/* Compact editorial header with inline moving-underline index */}
      <section className="explore-head">
        <div className="wrap">
          <div className="explore-head-row">
            <div>
              <p className="eyebrow">Explore</p>
              <h1 className="explore-head-title">{explore.heading}</h1>
              <p className="page-lead">{explore.intro}</p>
            </div>

            <nav aria-label="Jump to section" className="explore-index-nav">
              <a href="#workshops" className="sweep-link">
                01 Planned Workshops
              </a>
              <a href="#events" className="sweep-link">
                02 Events &amp; Conferences
              </a>
              <a href="#faq" className="sweep-link">
                03 FAQ
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* Planned Workshops — Open 2x2 editorial grid (distinct from numbered single rows) */}
      <section id="workshops" className="block explore-workshops-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Planned Workshops</p>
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

      {/* Events & Conferences — 2-column vertical-rule editorial split on .paper lab sheet */}
      <section id="events" className="paper paper-reveal block">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Community</p>
            <h2>{explore.eventsHeading}</h2>
            <p>{explore.eventsIntro}</p>
          </div>

          <div className="explore-events-split">
            <div className="explore-event-col">
              {conferences.map((conf) => (
                <div key={conf.id}>
                  <p className="explore-event-kicker">Statewide Conference</p>
                  <h3 className="explore-event-title">
                    {conf.isExternal ? (
                      <a
                        href={conf.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sweep-link explore-event-link"
                      >
                        <span>{conf.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span>{conf.label}</span>
                    )}
                  </h3>
                  {conf.note && (
                    <p className="explore-event-desc">{conf.note}</p>
                  )}
                </div>
              ))}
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
      </section>

      {/* Open Project-inspired Sticky-Margin FAQ Layout (all items start closed) */}
      <section id="faq" className="block">
        <div className="wrap">
          <div className="explore-faq-split">
            <div className="explore-faq-sticky">
              <p className="eyebrow">Questions</p>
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
      </section>

      <JoinBand />
    </>
  );
}
