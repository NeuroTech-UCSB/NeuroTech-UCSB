/**
 * ============================================================================
 * JOIN US PAGE (`/apply`) — Recruitment Overview & Embedded Google Forms Hub
 * ============================================================================
 *
 * - When `application.status` in `content/site-settings.ts` is `"closed"`,
 *   this page shows the recruitment snapshot and the 5 role tracks.
 * - When you set `status: "open"` and paste Google Form URLs into `forms`,
 *   this page automatically switches to the interactive multi-tab Google Forms
 *   hub (`ApplicationFormsHub.tsx`) where students can apply right on the page.
 */

import type { Metadata } from "next";
import Link from "next/link";
import {
  getHomepageContent,
  getProjectsCatalog,
  getSiteSettings,
} from "@/content/get-content";
import { MajorExplorer } from "@/app/components/shared/MajorExplorer";
import { CurvedDividerSection } from "@/app/components/shared/CurvedDividerSection";
import type { ApplicationFormTrack } from "@/content/types";
import { ApplicationFormsHub } from "./ApplicationFormsHub";
import "./apply.css";

export const metadata: Metadata = {
  title: "Join Us — NeuroTech@UCSB",
  description:
    "How to join NeuroTech@UCSB across project teams, research, publishing, internships, and leadership.",
};

const JOIN_STEPS = [
  {
    num: "01",
    title: "Explore our teams",
    detail:
      "Read through our six hardware, BCI, and clinical teams, plus publishing and officer roles. Any UCSB major can apply.",
  },
  {
    num: "02",
    title: "Pick an open track",
    detail:
      "When fall recruitment opens, dedicated Google Forms for every open role appear directly on this page.",
  },
  {
    num: "03",
    title: "Learn and build on campus",
    detail:
      "Join project leads and teammates from across UCSB to design circuits, write code, run studies, or publish articles together.",
  },
];

export default function ApplyPage() {
  const settings = getSiteSettings();
  const homepage = getHomepageContent();
  const projectsCatalog = getProjectsCatalog();
  const { application } = settings;

  const instagram = settings.socials.find(
    (social) => social.id === "instagram" && social.href
  );

  // Collect every form track marked `open: true` with a valid Google Form URL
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
      {/* Top 60/40 Recruitment Intro & Cycle Summary */}
      <section className="apply-header">
        <div className="page-container">
          <div className="apply-header-split">
            <div className="apply-header-left">
              <p className="section-label">Join Us</p>
              <h1 className="apply-header-title">Join NeuroTech@UCSB</h1>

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

              <p className="page-intro-text">{application.body}</p>

              <div className="apply-header-actions">
                {instagram?.href && (
                  <a
                    href={instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="slide-fill-button is-outlined"
                  >
                    <span className="slide-fill-label">
                      <span>Follow {instagram.handle}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                )}
                <Link href="/#contact" className="underline-hover-link">
                  Contact us
                </Link>
                <Link href="/explore#faq" className="underline-hover-link">
                  <span>Read the FAQ</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Right: Recruitment Cycle Summary Box */}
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
                  <dd>None required, learn on a team</dd>
                </div>
                <div className="apply-cycle-row">
                  <dt>Club Tracks</dt>
                  <dd>{plannedRoles.length} recruitment areas</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Live Multi-Form Google Forms Hub (when open) OR Clean 2-Column Process + Role Tracks */}
      {hasOpenForms ? (
        <ApplicationFormsHub forms={openForms} />
      ) : (
        plannedRoles.length > 0 && (
          <CurvedDividerSection tone="light">
            <div className="page-container section-spacing">
              <div className="section-head">
                <p className="section-label">How Recruitment Works</p>
                <h2>Ways to get involved next cycle</h2>
                <p>
                  When applications reopen
                  {application.returnTiming
                    ? ` ${application.returnTiming.toLowerCase()}`
                    : ""}
                  , dedicated Google Forms for each open role appear right here.
                </p>
              </div>

              <div className="apply-process-layout">
                <ol className="apply-steps-col">
                  {JOIN_STEPS.map((step) => (
                    <li key={step.num} className="apply-step-item">
                      <span className="apply-step-badge" aria-hidden="true">
                        {step.num}
                      </span>
                      <div>
                        <h3 className="apply-step-title">{step.title}</h3>
                        <p className="apply-step-detail">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <ol className="apply-rail-tracks">
                  {plannedRoles.map((role, index) => (
                    <li key={role.id} className="apply-rail-track">
                      <span className="apply-rail-node">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="apply-rail-title">{role.label}</h3>
                        <p className="apply-rail-summary">{role.summary}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </CurvedDividerSection>
        )
      )}

      {/* Curved Dark Return: Interactive UCSB Major Explorer */}
      <CurvedDividerSection tone="dark">
        <div className="page-container section-spacing">
          <div className="section-head">
            <p className="section-label">All Majors Welcome</p>
            <h2>{homepage.majorExplorer.heading}</h2>
            <p>{homepage.majorExplorer.body}</p>
          </div>

          <MajorExplorer
            areas={homepage.majorExplorer.areas}
            projects={projectsCatalog.projects}
          />
        </div>
      </CurvedDividerSection>
    </>
  );
}
