import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/content/get-content";
import { SignalDivider } from "@/app/homepage/SignalDivider";
import "./apply.css";

export const metadata: Metadata = {
  title: "Join — NeuroTech@UCSB",
  description:
    "How and when UC Santa Barbara undergraduates can join NeuroTech@UCSB project teams and publishing groups.",
};

export default function ApplyPage() {
  const settings = getSiteSettings();
  const { application, socials } = settings;
  const instagram = socials.find((s) => s.id === "instagram" && s.href);
  const isOpen = application.status === "open" && Boolean(application.formUrl);

  return (
    <div className="apply-page">
      <div className="film-grain" aria-hidden="true" />

      <div className="apply-container">
        <section className="apply-card" aria-labelledby="apply-heading">
          <SignalDivider className="apply-divider" />

          {!isOpen && (
            <span className="coming-soon-pill apply-soon-pill">
              <span className="coming-soon-dot" aria-hidden="true" />
              Applications Coming Soon
            </span>
          )}

          <h1 id="apply-heading" className="apply-heading">
            {application.headline}
          </h1>

          <p className="apply-body">
            {application.status === "closed" && application.returnTiming
              ? `Applications are currently closed. Check back in ${application.returnTiming} for our next recruitment cycle.`
              : application.body}
          </p>

          {application.returnTiming && application.status !== "open" && (
            <p className="apply-timing">
              Typical recruitment window: {application.returnTiming}
            </p>
          )}

          <div className="apply-actions">
            {isOpen ? (
              <a
                href={application.formUrl as string}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-primary-btn"
              >
                <span>{application.openButtonLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              instagram?.href && (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apply-primary-btn"
                >
                  <span>Follow {instagram.handle} for updates</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )
            )}

            <Link href="/projects" className="apply-secondary-btn">
              <span>Explore our projects</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <div className="apply-back-row">
          <Link href="/" className="apply-back-link">
            ← Back to homepage
          </Link>
          <Link href="/explore#faq" className="apply-back-link">
            Read the FAQ →
          </Link>
        </div>
      </div>
    </div>
  );
}
