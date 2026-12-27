/**
 * ============================================================================
 * PUBLISHING PAGE VIEW — Shared Coming Soon Layout for Podcast & Articles
 * ============================================================================
 *
 * To edit text on either the Podcast or Articles page, open `content/publishing.ts`.
 */

import { getSiteSettings } from "@/content/get-content";
import type { PublishingSectionContent } from "@/content/types";

interface PublishingViewProps {
  content: PublishingSectionContent;
}

export function PublishingView({ content }: PublishingViewProps) {
  const settings = getSiteSettings();
  const isPodcast = content.slug === "podcast";
  const instagram = settings.socials.find(
    (social) => social.id === "instagram" && social.href
  );
  const linkedin = settings.socials.find(
    (social) => social.id === "linkedin" && social.href
  );

  return (
    <div key={content.slug} className="publishing-content-swap">
      <header className="publishing-header-centered">
        <p className="section-label">{content.sectionLabel}</p>
        <h1 className="publishing-heading">
          {isPodcast ? "Podcast" : "Articles"}
        </h1>

        <p className="status-line-centered publishing-soon-status">
          In Production · Coming Soon
        </p>

        <p className="publishing-intro">{content.intro}</p>
        <p className="publishing-subnote">{content.availabilityNote}</p>

        <div className="publishing-inline-links">
          {instagram?.href && (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn-outline"
            >
              <span>Follow {instagram.handle}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {linkedin?.href && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn-outline"
            >
              <span>LinkedIn</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {settings.contactEmail && (
            <a
              href={`mailto:${settings.contactEmail}`}
              className="text-arrow-link publishing-email-link"
            >
              <span>{settings.contactEmail}</span>
            </a>
          )}
        </div>
      </header>

      <section
        aria-labelledby="publishing-topics-heading"
        className="publishing-topics-section"
      >
        <p
          id="publishing-topics-heading"
          className="section-label publishing-topics-heading"
        >
          {content.focusAreasHeading}
        </p>

        <ul className="publishing-topics-grid">
          {content.focusAreas.map((area, index) => (
            <li key={area.title} className="publishing-topic-item">
              <span className="publishing-topic-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="publishing-topic-title">{area.title}</h2>
              <p className="publishing-topic-detail">{area.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
