"use client";
// Runs in the browser to drive the scroll-linked curved dark dome takeover.

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useAnimationSettings } from "@/app/components/layout/AnimationSettings";
import { getSiteSettings } from "@/content/get-content";

interface JoinClubBannerProps {
  id?: string;
  sectionLabel?: string;
  heading?: string;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
  primaryArrow?: string;
  hideInstagram?: boolean;
  /**
   * "takeover" = Homepage centerpiece sticky pitch-black curved dome sweeping up on scroll
   * "standard" = Normal closing banner at the bottom of interior pages
   */
  mode?: "takeover" | "standard";
}

/**
 * ============================================================================
 * JOIN CLUB BANNER — Closing Call-to-Action Section
 * ============================================================================
 *
 * - Default headline, text, and button label come from `content/site-settings.ts`.
 * - On the Homepage (`mode="takeover"`), sweeps a pitch-black curved dome with
 *   a luminous eclipse horizon edge up over the navy Major Explorer section
 *   while "Join the club" rises into dead center.
 */
export function JoinClubBanner({
  id = "join",
  sectionLabel = "Get involved",
  heading,
  body,
  primaryHref,
  primaryLabel,
  primaryArrow = "→",
  hideInstagram = false,
  mode = "standard",
}: JoinClubBannerProps) {
  const settings = getSiteSettings();
  const { application } = settings;
  const { reducedMotion } = useAnimationSettings();

  // Refs for standard interior closing banner
  const outerRef = useRef<HTMLElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Refs for Homepage sticky pitch-black dome takeover
  const trackRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const takeoverContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    let rafId = 0;

    if (mode === "takeover") {
      const track = trackRef.current;
      const sheet = sheetRef.current;
      const content = takeoverContentRef.current;
      if (!track || !sheet || !content) return;

      const updateTakeover = () => {
        rafId = 0;
        if (reducedMotion || !desktopQuery.matches) {
          sheet.style.setProperty("--dark-wipe", "1");
          content.style.setProperty("--join-rise", "1");
          content.dataset.ready = "true";
          return;
        }

        const rect = track.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const travel = Math.max(1, track.offsetHeight - vh);

        // Waits until the section above clears, then sweeps the curved dome rapidly up
        const delay = travel * 0.22;
        const rawWipe = (-rect.top - delay) / (travel * 0.62);
        const tWipe = Math.max(0, Math.min(1, rawWipe));
        const darkWipe = tWipe * tWipe * (3 - 2 * tWipe);

        // Rises and fades "Join the club" into the center of the pitch-black dome
        const rawRise = (-rect.top - travel * 0.42) / (travel * 0.58);
        const tRise = Math.max(0, Math.min(1, rawRise));
        const joinRise = 1 - Math.pow(1 - tRise, 3);

        sheet.style.setProperty("--dark-wipe", darkWipe.toFixed(4));
        content.style.setProperty("--join-rise", joinRise.toFixed(4));
        content.dataset.ready = joinRise > 0.35 ? "true" : "false";
      };

      const onScroll = () => {
        if (!rafId) rafId = requestAnimationFrame(updateTakeover);
      };

      updateTakeover();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      desktopQuery.addEventListener("change", onScroll);

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        desktopQuery.removeEventListener("change", onScroll);
      };
    }

    const outer = outerRef.current;
    const surface = surfaceRef.current;
    const inner = innerRef.current;
    const glow = glowRef.current;
    if (!outer || !surface || !inner || !glow) return;

    const updateStandardBand = () => {
      rafId = 0;
      if (reducedMotion || !desktopQuery.matches) {
        surface.style.setProperty("--join-curve", "0.35");
        inner.style.opacity = "1";
        inner.style.transform = "none";
        glow.style.opacity = "1";
        glow.style.transform = "scale(1)";
        return;
      }

      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const raw = (vh - rect.top) / (vh * 0.85);
      const t = Math.max(0, Math.min(1, raw));
      const smooth = t * t * (3 - 2 * t);

      const curve = Math.max(0, 1 - smooth * 1.05);
      surface.style.setProperty("--join-curve", curve.toFixed(4));

      const revealRaw = Math.max(0, Math.min(1, (t - 0.12) / 0.58));
      const reveal = revealRaw * revealRaw * (3 - 2 * revealRaw);
      const liftPx = (1 - reveal) * 48;

      inner.style.opacity = reveal.toFixed(3);
      inner.style.transform = `translate3d(0, ${liftPx.toFixed(1)}px, 0)`;

      const glowScale = 0.9 + smooth * 0.13;
      const glowOpacity = 0.25 + smooth * 0.75;
      glow.style.opacity = glowOpacity.toFixed(3);
      glow.style.transform = `scale(${glowScale.toFixed(3)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateStandardBand);
    };

    updateStandardBand();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    desktopQuery.addEventListener("change", onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktopQuery.removeEventListener("change", onScroll);
    };
  }, [mode, reducedMotion]);

  const instagram = settings.socials.find(
    (social) => social.id === "instagram" && social.href
  );

  const isOpen =
    application.status === "open" &&
    (Boolean(application.formUrl) ||
      Boolean(application.forms?.some((form) => form.open && form.formUrl)));

  const resolvedHref = primaryHref ?? "/apply";
  const resolvedLabel =
    primaryLabel ??
    (isOpen ? application.openButtonLabel : application.fallbackButtonLabel);

  const bannerContent = (
    <>
      <p className="section-label">{sectionLabel}</p>
      <h2 className="join-band-heading">{heading ?? application.headline}</h2>
      <p className="join-band-body">{body ?? application.body}</p>

      <div className="join-band-actions">
        {resolvedHref.startsWith("#") ? (
          <a href={resolvedHref} className="slide-fill-button is-outlined">
            <span className="slide-fill-label">
              <span>{resolvedLabel}</span>
              <span className="arrow-glyph" aria-hidden="true">
                {primaryArrow}
              </span>
            </span>
          </a>
        ) : (
          <Link href={resolvedHref} className="slide-fill-button is-outlined">
            <span className="slide-fill-label">
              <span>{resolvedLabel}</span>
              <span className="arrow-glyph" aria-hidden="true">
                {primaryArrow}
              </span>
            </span>
          </Link>
        )}

        {!hideInstagram && instagram?.href && (
          <a
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-hover-link"
          >
            <span>Follow {instagram.handle}</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </>
  );

  if (mode === "takeover") {
    return (
      <div ref={trackRef} className="join-takeover-track">
        <span id={id} className="join-takeover-anchor" aria-hidden="true" />

        <div className="join-takeover-sticky">
          <div
            ref={sheetRef}
            data-nav-theme="dark"
            className="join-takeover-sheet"
          >
            <div className="join-band-glow" aria-hidden="true" />
          </div>

          <section
            aria-label={heading ?? application.headline}
            className="join-takeover-stage"
          >
            <div ref={takeoverContentRef} className="join-takeover-inner">
              {bannerContent}
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <section id={id} ref={outerRef} className="join-band-outer">
      <div ref={surfaceRef} data-nav-theme="dark" className="join-band-surface">
        <div ref={glowRef} className="join-band-glow" aria-hidden="true" />

        <div className="page-container join-band-wrap">
          <div ref={innerRef} className="join-band-inner">
            {bannerContent}
          </div>
        </div>
      </div>
    </section>
  );
}
