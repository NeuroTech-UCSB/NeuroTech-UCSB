import Link from "next/link";
import {
  getHomepageContent,
  getProjectsCatalog,
} from "@/content/get-content";
import { HeroSection } from "./homepage/HeroSection";
import { NeuralConstellation } from "./homepage/NeuralConstellation";
import { CurvedSection } from "./components/shared/CurvedSection";
import { ProjectGallery } from "./components/shared/ProjectGallery";
import { DisciplineTracks } from "./components/shared/DisciplineTracks";
import { JoinBand } from "./components/shared/JoinBand";
import "./homepage/homepage.css";

export default function HomePage() {
  const homepage = getHomepageContent();
  const projectsCatalog = getProjectsCatalog();

  return (
    <>
      {/* Act 1: Ultra-Spacious Centered Cosmic Hero */}
      <HeroSection hero={homepage.hero} />

      {/* Act 2: Scroll-Driven Neural Split — Build · Mentor · Impact */}
      <section id="mission" className="constellation-band">
        <div className="wrap">
          <div className="constellation-intro">
            <p className="eyebrow">{homepage.whatWeDo.mottoFull}</p>
            <h2>Real biosignals. Student-built hardware.</h2>
          </div>

          <NeuralConstellation pillars={homepage.whatWeDo.pillars} />
        </div>
      </section>

      {/* Act 3: Unified Zero-Seam Curved Lab Graph-Paper Sheet */}
      <CurvedSection id="building" tone="paper" withWatermark>
        {/* Asymmetric Poetic Editorial Mission Block */}
        <div className="wrap paper-editorial-block">
          <div className="paper-editorial-split">
            <svg
              className="paper-signal-emblem"
              viewBox="0 0 220 220"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="110"
                cy="110"
                r="88"
                stroke="rgba(4,20,45,0.14)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />
              <circle
                cx="110"
                cy="110"
                r="58"
                stroke="rgba(22,77,176,0.28)"
                strokeWidth="1.4"
              />
              <path
                d="M 28 112 L 62 112 L 76 74 L 94 148 L 114 62 L 134 144 L 150 96 L 164 112 L 194 112"
                stroke="#164db0"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="schematic-flow-line"
              />
              <circle
                cx="114"
                cy="62"
                r="4.5"
                fill="#ffd044"
                stroke="#04142d"
                strokeWidth="1.5"
              />
              <circle
                cx="94"
                cy="148"
                r="4"
                fill="#4cc9c0"
                stroke="#04142d"
                strokeWidth="1.5"
              />
            </svg>

            <div>
              <p className="paper-poetic-statement">
                NeuroTech@UCSB brings undergraduates from{" "}
                <span className="marker-highlight">every UCSB major</span> into
                one room to work with{" "}
                <span className="wave-underline">real brain signals</span>,
                design custom hardware from scratch, and share what we learn
                across campus.
              </p>

              <Link href="/about" className="text-arrow-link">
                <span>Read our story</span>
                <span className="arrow-glyph" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Projects Showcase on Lab Graph Paper */}
        <div className="wrap block">
          <div className="paper-projects-header">
            <div className="section-head">
              <p className="eyebrow">Projects</p>
              <h2>See what we&apos;re building</h2>
              <p>{homepage.projectsSpotlight.body}</p>
            </div>

            <Link
              href={homepage.projectsSpotlight.viewAllHref}
              className="fill-swipe-cta is-outlined"
            >
              <span className="fill-swipe-label">
                <span>Browse all projects</span>
                <span className="arrow-glyph" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </div>

          <ProjectGallery projects={projectsCatalog.projects} />
        </div>
      </CurvedSection>

      {/* Act 4: Unified Curved Dark Return — Interactive UCSB Major Explorer */}
      <CurvedSection
        id="disciplines"
        tone="dark"
        className="disciplines-dark-stage"
      >
        <div className="wrap block pre-join-clearance">
          <div className="section-head">
            <p className="eyebrow">All Majors Welcome</p>
            <h2>Open to every UCSB major</h2>
            <p>{homepage.disciplines.body}</p>
          </div>

          <DisciplineTracks
            tracks={homepage.disciplines.tracks}
            projects={projectsCatalog.projects}
          />
        </div>
      </CurvedSection>

      {/* Act 5: Centerpiece Accelerating Sticky Pitch-Black Curved Dome Overtake */}
      <JoinBand mode="overtake" />
    </>
  );
}
