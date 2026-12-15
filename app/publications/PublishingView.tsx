import Link from "next/link";
import { getSiteSettings } from "@/content/get-content";
import type { PublishingSectionContent } from "@/content/types";
import { SignalWaveArt } from "@/app/components/projects/SignalWaveArt";
import "./publishing.css";

interface PublishingViewProps {
  content: PublishingSectionContent;
}

export function PublishingView({ content }: PublishingViewProps) {
  const settings = getSiteSettings();
  const isPodcast = content.slug === "podcast";

  return (
    <div className="publishing-page">
      <div className="film-grain" aria-hidden="true" />

      <div className="publishing-container">
        <nav aria-label="Publishing sections" className="publishing-switch-nav">
          <Link
            href="/publications/podcast"
            aria-current={isPodcast ? "page" : undefined}
            className={`publishing-switch-link ${isPodcast ? "is-active" : ""}`}
          >
            Podcast
          </Link>
          <Link
            href="/publications/medium-blog"
            aria-current={!isPodcast ? "page" : undefined}
            className={`publishing-switch-link ${!isPodcast ? "is-active" : ""}`}
          >
            Articles
          </Link>
        </nav>

        <header className={`publishing-hero ${isPodcast ? "is-gold" : ""}`}>
          <div className="publishing-hero-wave" aria-hidden="true">
            <SignalWaveArt
              waveStyle={isPodcast ? "biofeedback" : "analog"}
              accentTone={isPodcast ? "gold" : "cyan"}
            />
          </div>

          <div className="publishing-hero-inner">
            <p className="publishing-eyebrow">{content.eyebrow}</p>
            <h1 className="publishing-heading">{content.heading}</h1>
            <p className="publishing-intro">{content.intro}</p>
          </div>
        </header>

        <div className="publishing-grid">
          <div className="publishing-prose-col">
            {content.bodyParagraphs.map((paragraph, index) => (
              <p key={index} className="publishing-paragraph">
                {paragraph}
              </p>
            ))}

            <div className="publishing-status-box">
              <p className="publishing-status-text">
                {content.availabilityNote}
              </p>
              <p className="publishing-contact-note">{content.contactNote}</p>
            </div>

            <div className="publishing-links-row">
              {settings.socials
                .filter((social) => Boolean(social.href))
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.href as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="publishing-action-btn"
                  >
                    <span>{social.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              {settings.contactEmail && (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="publishing-action-btn"
                >
                  <span>{settings.contactEmail}</span>
                </a>
              )}
            </div>
          </div>

          <aside aria-label={content.focusAreasHeading}>
            <h2 className="publishing-topics-heading">
              {content.focusAreasHeading}
            </h2>
            <ul className="publishing-topics-list">
              {content.focusAreas.map((area) => (
                <li key={area.title} className="publishing-topic-item">
                  <h3 className="publishing-topic-title">{area.title}</h3>
                  <p className="publishing-topic-detail">{area.detail}</p>
                </li>
              ))}
            </ul>

            <Link href="/projects" className="publishing-projects-link">
              <span>See the six projects we cover</span>
              <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
