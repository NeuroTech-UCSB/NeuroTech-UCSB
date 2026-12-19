import Link from "next/link";
import {
  getHomepageContent,
  getProjectsCatalog,
} from "@/content/get-content";
import { HeroSection } from "./homepage/HeroSection";
import { EditorialRows } from "./components/shared/EditorialRows";
import { ProjectGallery } from "./components/shared/ProjectGallery";
import { DisciplineTracks } from "./components/shared/DisciplineTracks";
import { JoinBand } from "./components/shared/JoinBand";
import "./homepage/homepage.css";

export default function HomePage() {
  const homepage = getHomepageContent();
  const projectsCatalog = getProjectsCatalog();

  return (
    <>
      <HeroSection hero={homepage.hero} />

      {/* Mission & B·M·I Pillars with scroll-filled vertical neural rail */}
      <section id="mission" className="block">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{homepage.whatWeDo.mottoFull}</p>
            <h2>{homepage.whatWeDo.heading}</h2>
            <p>
              NeuroTech@UCSB brings undergraduates from{" "}
              <span className="marker-highlight">every UCSB major</span> into
              the same room. Together we design neural hardware, run research
              studies with UCSB faculty, and share what we learn.
            </p>
          </div>

          <EditorialRows
            withSignalRail
            items={homepage.whatWeDo.pillars.map((pillar) => ({
              id: pillar.id,
              title: pillar.title,
              description: pillar.description,
            }))}
          />

          <div className="section-actions">
            <Link href="/about" className="text-arrow-link">
              <span>About the club</span>
              <span className="arrow-glyph" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Gallery inside crisp lab-grid .paper band */}
      <section id="building" className="paper paper-reveal block">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Projects</p>
            <h2>{homepage.projectsSpotlight.heading}</h2>
            <p>{homepage.projectsSpotlight.body}</p>
          </div>

          <ProjectGallery projects={projectsCatalog.projects} />

          <div className="section-actions">
            <Link
              href={homepage.projectsSpotlight.viewAllHref}
              className="fill-swipe-cta"
            >
              <span className="fill-swipe-label">
                <span>{homepage.projectsSpotlight.viewAllLabel}</span>
                <span className="arrow-glyph" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Discipline & UCSB Major Explorer */}
      <section id="disciplines" className="block">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">All Majors Welcome</p>
            <h2>{homepage.disciplines.heading}</h2>
            <p>{homepage.disciplines.body}</p>
          </div>

          <DisciplineTracks
            tracks={homepage.disciplines.tracks}
            projects={projectsCatalog.projects}
          />
        </div>
      </section>

      {/* Closing Join the Club Band */}
      <JoinBand />
    </>
  );
}
