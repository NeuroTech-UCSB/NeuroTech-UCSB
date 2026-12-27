"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ENABLE_SUBPAGE_LINKS } from "@/content/get-content";
import type { SiteSettings } from "@/content/types";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import { SignalDivider } from "./SignalDivider";

const AMBIENT_NODES = [
  { left: "8%", top: "20%", size: 5, tone: "cyan", delay: "0s", drift: "a" },
  { left: "17%", top: "74%", size: 3, tone: "soft", delay: "1.4s", drift: "b" },
  { left: "28%", top: "17%", size: 4, tone: "gold", delay: "2.1s", drift: "c" },
  { left: "43%", top: "84%", size: 6, tone: "soft", delay: "0.8s", drift: "a" },
  { left: "63%", top: "19%", size: 4, tone: "cyan", delay: "2.8s", drift: "b" },
  { left: "75%", top: "72%", size: 6, tone: "gold", delay: "1.1s", drift: "c" },
  { left: "86%", top: "22%", size: 3, tone: "soft", delay: "0.4s", drift: "a" },
  { left: "91%", top: "56%", size: 5, tone: "cyan", delay: "2.3s", drift: "b" },
  { left: "21%", top: "46%", size: 4, tone: "gold", delay: "1.9s", drift: "c" },
  { left: "79%", top: "44%", size: 5, tone: "cyan", delay: "3.1s", drift: "a" },
  { left: "12%", top: "36%", size: 3, tone: "soft", delay: "0.6s", drift: "b" },
  { left: "54%", top: "14%", size: 3, tone: "gold", delay: "1.7s", drift: "c" },
  { left: "67%", top: "86%", size: 4, tone: "cyan", delay: "2.5s", drift: "a" },
  { left: "34%", top: "68%", size: 7, tone: "soft", delay: "1.2s", drift: "b" },
];

interface JoinSectionProps {
  settings: SiteSettings;
}

/**
 * ============================================================================
 * JOIN SECTION — Accelerating Light -> Midnight Dark Overtake + Centered Stage
 * ============================================================================
 *
 * Uses a sticky 100vh stage where an oversized midnight-navy curved sheet
 * sweeps rapidly up over the light blueprint grid via quadratic ease-out
 * (~3x scroll speed), revealing an airy, centered closing callout before
 * flowing seamlessly into the dark Contact Footer.
 */
export default function JoinSection({ settings }: JoinSectionProps) {
  const { application, socials } = settings;
  const instagram = socials.find((s) => s.id === "instagram" && s.href);
  const isOpen = application.status === "open" && Boolean(application.formUrl);

  const trackRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    const track = trackRef.current;
    const sheet = sheetRef.current;
    const content = contentRef.current;
    if (!track || !sheet || !content) return;

    const mql = window.matchMedia("(min-width: 768px)");
    let rafId = 0;

    const update = () => {
      if (reducedMotion || !mql.matches) {
        sheet.style.setProperty("--dark-wipe", "1");
        content.style.setProperty("--join-rise", "1");
        content.dataset.ready = "true";
        return;
      }

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const travel = Math.max(1, track.offsetHeight - vh);

      // Wait briefly (~16vh) so the dark dome begins just a little later below
      // Disciplines, then sweep smoothly via cubic smoothstep over ~46vh
      const delay = travel * 0.22;
      const rawWipe = (-rect.top - delay) / (travel * 0.62);
      const tWipe = Math.max(0, Math.min(1, rawWipe));
      const darkWipe = tWipe * tWipe * (3 - 2 * tWipe);

      // Centered closing copy rises smoothly right behind the dark dome
      const rawRise = (-rect.top - travel * 0.42) / (travel * 0.58);
      const tRise = Math.max(0, Math.min(1, rawRise));
      const joinRise = 1 - Math.pow(1 - tRise, 3);

      sheet.style.setProperty("--dark-wipe", darkWipe.toFixed(4));
      content.style.setProperty("--join-rise", joinRise.toFixed(4));
      content.dataset.ready = joinRise > 0.35 ? "true" : "false";
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mql.addEventListener("change", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", onScroll);
    };
  }, [reducedMotion]);

  return (
    <div ref={trackRef} className="join-curtain-track">
      {/* Anchor positioned where the dark overtake is fully revealed */}
      <span id="join" className="join-anchor-target" aria-hidden="true" />

      <div className="join-sticky-stage">
        <div
          ref={sheetRef}
          data-nav-theme="dark"
          className="curtain-sheet-dark"
        >
          <div className="film-grain" aria-hidden="true" />

          <div className="join-nodes-field" aria-hidden="true">
            {AMBIENT_NODES.map((node, index) => (
              <span
                key={index}
                className={`join-micro-node join-node-${node.tone} star-drift-${node.drift}`}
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
        </div>

        <section
          aria-labelledby="join-club-heading"
          className="join-centered-stage"
        >
          <div ref={contentRef} className="join-centered-inner">
            <SignalDivider className="join-divider-centered" />

            <h2 id="join-club-heading" className="join-centered-heading">
              {application.headline}
            </h2>

            <p className="join-centered-body">
              {application.status === "closed" && application.returnTiming
                ? `Applications are currently closed. Check back in ${application.returnTiming} for our next recruitment cycle.`
                : application.body}
            </p>

            {application.returnTiming && application.status !== "open" && (
              <p className="join-timing">
                Typical recruitment window: {application.returnTiming}
              </p>
            )}

            <div className="join-centered-actions">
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
        </section>
      </div>
    </div>
  );
}
