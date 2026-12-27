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

  return (
    <div key={content.slug} className="publishing-content-swap">
      {/* Airy, centered Coming Soon hero over the ambient flowing waves */}
      <header className="publishing-hero-centered">
        <p className="publishing-eyebrow">{content.eyebrow}</p>
        <h1 className="publishing-heading">
          {isPodcast ? "Podcast" : "Articles"}
        </h1>

        <span className="coming-soon-pill publishing-soon-pill">
          <span className="coming-soon-dot" aria-hidden="true" />
          Coming Soon
        </span>

        <p className="publishing-intro">{content.intro}</p>
        <p className="publishing-subnote">{content.availabilityNote}</p>

        <div className="publishing-inline-links">
          {instagram?.href && (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="publishing-text-link"
            >
              <span>Follow {instagram.handle}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {settings.contactEmail && (
            <a
              href={`mailto:${settings.contactEmail}`}
              className="publishing-text-link"
            >
              <span>{settings.contactEmail}</span>
            </a>
          )}
        </div>
      </header>

      {/* Quiet, borderless preview of planned topics (no horizontal rule clashing with waves) */}
      <section
        aria-labelledby="publishing-topics-heading"
        className="publishing-topics-section"
      >
        <p id="publishing-topics-heading" className="publishing-topics-heading">
          {content.focusAreasHeading}
        </p>

        <ul className="publishing-topics-grid">
          {content.focusAreas.map((area) => (
            <li key={area.title} className="publishing-topic-item">
              <h2 className="publishing-topic-title">{area.title}</h2>
              <p className="publishing-topic-detail">{area.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
