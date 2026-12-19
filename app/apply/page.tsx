import type { Metadata } from "next";
import Link from "next/link";
import {
  getHomepageContent,
  getProjectsCatalog,
  getSiteSettings,
} from "@/content/get-content";
import { DisciplineTracks } from "@/app/components/shared/DisciplineTracks";
import type { ApplicationFormTrack } from "@/content/types";
import { ApplicationFormsHub } from "./ApplicationFormsHub";
import "./apply.css";

export const metadata: Metadata = {
  title: "Join Us — NeuroTech@UCSB",
  description:
    "How to join NeuroTech@UCSB across project teams, research, publishing, internships, and leadership.",
};

export default function ApplyPage() {
  const settings = getSiteSettings();
  const homepage = getHomepageContent();
  const projectsCatalog = getProjectsCatalog();
  const { application } = settings;

  const instagram = settings.socials.find(
    (social) => social.id === "instagram" && social.href
  );

  // Build the active list of open embedded Google Forms from content/site-settings.ts
  const configuredForms = (application.forms ?? []).filter(
    (form): form is ApplicationFormTrack & { formUrl: string } =>
      Boolean(form.open && form.formUrl)
  );

  const openForms: ApplicationFormTrack[] =
    application.status === "open"
      ? configuredForms.length > 0
        ? configuredForms
        : application.formUrl
          ? [
              {
                id: "general-application",
                label: "General Application",
                summary:
                  "Apply to join NeuroTech@UCSB across project teams, research, or publishing.",
                formUrl: application.formUrl,
                open: true,
              },
            ]
          : []
      : [];

  const hasOpenForms = openForms.length > 0;
  const plannedRoles = application.forms ?? [];

  return (
    <>
      {/* Asymmetric 60/40 Recruitment Split (distinct from every other route) */}
      <section className="apply-hero">
        <div className="wrap">
          <div className="apply-hero-split">
            <div className="apply-hero-left">
              <p className="eyebrow">Join Us</p>
              <h1 className="apply-hero-title">{application.headline}</h1>

              {!hasOpenForms && (
                <div className="apply-status-row">
                  <p className="status-line">
                    Recruitment Closed For This Year
                    {application.returnTiming
                      ? ` · Reopens ${application.returnTiming}`
                      : ""}
                  </p>
                </div>
              )}

              <p className="page-lead">{application.body}</p>

              <div className="apply-hero-actions">
                {instagram?.href && (
                  <a
                    href={instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fill-swipe-cta"
                  >
                    <span className="fill-swipe-label">
                      <span>Follow {instagram.handle}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                )}
                <Link href="/#contact" className="sweep-link">
                  Contact us
                </Link>
                <Link href="/explore#faq" className="sweep-link">
                  <span>Read the FAQ</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Right: Crisp architectural Recruitment Cycle Snapshot */}
            <aside
              aria-label="Recruitment cycle overview"
              className="apply-cycle-panel"
            >
              <p className="apply-cycle-kicker">Recruitment Snapshot</p>
              <dl className="apply-cycle-grid">
                <div className="apply-cycle-row">
                  <dt>Status</dt>
                  <dd className={hasOpenForms ? "is-open" : ""}>
                    {hasOpenForms ? "Applications Open" : "Closed for 2025–26"}
                  </dd>
                </div>
                <div className="apply-cycle-row">
                  <dt>Next Cycle</dt>
                  <dd>{application.returnTiming ?? "Fall Quarter"}</dd>
                </div>
                <div className="apply-cycle-row">
                  <dt>Eligibility</dt>
                  <dd>All UCSB undergraduate majors</dd>
                </div>
                <div className="apply-cycle-row">
                  <dt>Experience</dt>
                  <dd>None required — learn on a team</dd>
                </div>
                <div className="apply-cycle-row">
                  <dt>Open Areas</dt>
                  <dd>{plannedRoles.length} club recruitment tracks</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Live multi-form Google Forms hub (renders automatically once opened in site-settings.ts) */}
      {hasOpenForms ? (
        <ApplicationFormsHub forms={openForms} />
      ) : (
        plannedRoles.length > 0 && (
          <section className="paper paper-reveal block">
            <div className="wrap">
              <div className="section-head">
                <p className="eyebrow">Recruitment Tracks</p>
                <h2>Ways to get involved next cycle</h2>
                <p>
                  When applications reopen
                  {application.returnTiming
                    ? ` ${application.returnTiming.toLowerCase()}`
                    : ""}
                  , dedicated forms for each open role will appear directly on
                  this page.
                </p>
              </div>

              <ol className="apply-tracks-grid">
                {plannedRoles.map((role, index) => (
                  <li key={role.id} className="apply-track-card">
                    <span className="apply-track-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="apply-track-title">{role.label}</h3>
                    <p className="apply-track-summary">{role.summary}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )
      )}

      {/* Interactive Discipline & UCSB Major Explorer */}
      <section className="block">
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
    </>
  );
}
