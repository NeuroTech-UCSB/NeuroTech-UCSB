import Link from "next/link";
import { ENABLE_SUBPAGE_LINKS } from "@/content/get-content";
import type { SiteSettings } from "@/content/types";
import { ScrollReveal } from "./ScrollReveal";
import { SignalDivider } from "./SignalDivider";

interface JoinSectionProps {
  settings: SiteSettings;
}

export default function JoinSection({ settings }: JoinSectionProps) {
  const { application, socials } = settings;
  const instagram = socials.find((s) => s.id === "instagram" && s.href);
  const isOpen = application.status === "open" && Boolean(application.formUrl);

  return (
    <section
      id="join"
      aria-labelledby="join-club-heading"
      className="join-section"
    >
      <div className="film-grain" aria-hidden="true" />

      <div className="section-container">
        <ScrollReveal direction="up">
          <SignalDivider className="join-divider" />

          <div className="join-inner">
            <div>
              <h2 id="join-club-heading" className="section-heading">
                {application.headline}
              </h2>

              <p className="section-intro">
                {application.status === "closed" && application.returnTiming
                  ? `Applications are currently closed. Check back in ${application.returnTiming} for our next recruitment cycle.`
                  : application.body}
              </p>

              {application.returnTiming && application.status !== "open" && (
                <p className="join-timing">
                  Typical recruitment window: {application.returnTiming}
                </p>
              )}
            </div>

            <div className="join-actions">
              {isOpen ? (
                <a
                  href={application.formUrl as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="join-primary-button"
                >
                  <span>{application.openButtonLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : ENABLE_SUBPAGE_LINKS ? (
                <Link href="/apply" className="join-primary-button">
                  <span>{application.fallbackButtonLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <span className="join-status-note">
                  Application form opens in early fall
                </span>
              )}

              {instagram?.href && (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="join-instagram-link"
                >
                  Follow {instagram.handle} for updates ↗
                </a>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
