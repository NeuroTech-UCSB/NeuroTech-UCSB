import Link from "next/link";
import { ENABLE_SUBPAGE_LINKS } from "@/content/get-content";
import type { SiteSettings } from "@/content/types";
import { ScrollReveal } from "./ScrollReveal";
import { SignalDivider } from "./SignalDivider";

/**
 * Restrained ambient micro-nodes floating quietly in the dark closing expanse
 * (inspired by Open Project's serene dark closing return, adapted to NeuroTech
 * without any cartoon mascot; pauses cleanly in Motion: Off).
 */
const AMBIENT_NODES = [
  { left: "8%", top: "20%", size: 4, tone: "cyan", delay: "0s" },
  { left: "18%", top: "74%", size: 3, tone: "soft", delay: "1.4s" },
  { left: "31%", top: "16%", size: 3, tone: "gold", delay: "2.1s" },
  { left: "46%", top: "82%", size: 4, tone: "soft", delay: "0.8s" },
  { left: "62%", top: "24%", size: 3, tone: "cyan", delay: "2.8s" },
  { left: "74%", top: "68%", size: 4, tone: "gold", delay: "1.1s" },
  { left: "86%", top: "18%", size: 3, tone: "soft", delay: "0.4s" },
  { left: "92%", top: "54%", size: 4, tone: "cyan", delay: "2.3s" },
  { left: "24%", top: "48%", size: 3, tone: "soft", delay: "1.9s" },
  { left: "55%", top: "44%", size: 3, tone: "cyan", delay: "3.1s" },
];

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

      {/* Quiet drifting micro-nodes in the dark closing band */}
      <div className="join-nodes-field" aria-hidden="true">
        {AMBIENT_NODES.map((node, index) => (
          <span
            key={index}
            className={`join-micro-node join-node-${node.tone}`}
            style={{
              left: node.left,
              top: node.top,
              width: `${node.size}px`,
              height: `${node.size}px`,
              animationDelay: node.delay,
            }}
          />
        ))}
      </div>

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
                <p className="join-plain-status">
                  Recruitment opens in early fall quarter.
                </p>
              )}

              {instagram?.href && (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="join-instagram-link learn-more-hover"
                >
                  <span>Follow {instagram.handle} for updates</span>
                  <span className="learn-more-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
