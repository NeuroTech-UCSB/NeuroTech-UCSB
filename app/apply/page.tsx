import type { Metadata } from "next";
import Link from "next/link";
import {
  getHomepageContent,
  getProjectsCatalog,
  getSiteSettings,
} from "@/content/get-content";
import { DisciplineTracks } from "@/app/components/shared/DisciplineTracks";
import { CurvedSection } from "@/app/components/shared/CurvedSection";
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
    num: "1",
    shape: "circle",
    title: "Explore our teams",
    detail:
      "Browse our six hardware, BCI, and clinical projects—plus publishing and officer tracks. Any UCSB major is welcome.",
  },
  {
    num: "2",
    shape: "square",
    title: "Pick an open track",
    detail:
      "When fall recruitment opens, dedicated forms for each open track appear directly on this page.",
  },
  {
    num: "3",
    shape: "diamond",
    title: "Learn & build on campus",
    detail:
      "Get paired with project leads and teammates from across UCSB to design, code, test, or publish together.",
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
      {/* Asymmetric 60/40 Recruitment Split */}
      <section className="apply-hero">
        <div className="wrap">
          <div className="apply-hero-split">
            <div className="apply-hero-left">
              <p className="eyebrow">Join Us</p>
              <h1 className="apply-hero-title">Join NeuroTech@UCSB</h1>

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
                    className="fill-swipe-cta is-outlined"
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

            {/* Right: Recruitment Cycle Snapshot */}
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

      {/* Live Multi-Form Tabbed Google Forms Hub when open, OR Spline-Connected Flow on unified curved lab paper */}
      {hasOpenForms ? (
        <ApplicationFormsHub forms={openForms} />
      ) : (
        plannedRoles.length > 0 && (
          <CurvedSection tone="paper">
            <div className="wrap block">
              <div className="section-head">
                <p className="eyebrow">How Recruitment Works</p>
                <h2>Ways to get involved next cycle</h2>
                <p>
                  When applications reopen
                  {application.returnTiming
                    ? ` ${application.returnTiming.toLowerCase()}`
                    : ""}
                  , dedicated Google Forms for each open role appear right here.
                </p>
              </div>

              <div className="apply-spline-layout">
                <ol className="apply-steps-col">
                  {JOIN_STEPS.map((step) => (
                    <li key={step.num} className="apply-step-item">
                      <span
                        className={`apply-step-marker is-${step.shape}`}
                        aria-hidden="true"
                      >
                        <span className="apply-step-num">{step.num}</span>
                      </span>
                      <div>
                        <h3 className="apply-step-title">{step.title}</h3>
                        <p className="apply-step-detail">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <svg
                  className="apply-spline-connectors"
                  viewBox="0 0 140 460"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 4 64 C 72 64, 68 48, 136 48"
                    stroke="#164db0"
                    strokeWidth="1.5"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M 4 64 C 72 64, 68 136, 136 136"
                    stroke="#164db0"
                    strokeWidth="1.5"
                    strokeOpacity="0.35"
                  />
                  <path
                    d="M 4 230 C 72 230, 68 230, 136 230"
                    stroke="#c99300"
                    strokeWidth="1.8"
                    strokeOpacity="0.65"
                  />
                  <path
                    d="M 4 230 C 72 230, 68 320, 136 320"
                    stroke="#c99300"
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                  />
                  <path
                    d="M 4 388 C 72 388, 68 412, 136 412"
                    stroke="#147c75"
                    strokeWidth="1.7"
                    strokeOpacity="0.6"
                  />
                </svg>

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
          </CurvedSection>
        )
      )}

      {/* Unified Curved Dark Return: Interactive UCSB Major Explorer */}
      <CurvedSection tone="dark">
        <div className="wrap block">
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
    </>
  );
}
