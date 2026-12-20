"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";
import { getSiteSettings } from "@/content/get-content";

interface JoinBandProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
  primaryArrow?: string;
  hideInstagram?: boolean;
}

/**
 * Rising Curved Dark Dome Closing Band (inspired by the beloved old Join section).
 *
 * Enters cleanly AFTER the preceding section finishes (never covering text above
 * early): the curved dark cosmic dome sweeps smoothly up while the Join heading,
 * description, and CTA rise and fade in RIGHT INSIDE the curved dome.
 */
export function JoinBand({
  id = "join",
  eyebrow = "Get involved",
  heading,
  body,
  primaryHref,
  primaryLabel,
  primaryArrow = "→",
  hideInstagram = false,
}: JoinBandProps) {
  const settings = getSiteSettings();
  const { application } = settings;
  const { reducedMotion } = useMotionPreference();

  const outerRef = useRef<HTMLElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const surface = surfaceRef.current;
    const inner = innerRef.current;
    const glow = glowRef.current;
    if (!outer || !surface || !inner || !glow) return;

    const mql = window.matchMedia("(min-width: 768px)");
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (reducedMotion || !mql.matches) {
        surface.style.setProperty("--join-curve", "0.35");
        inner.style.opacity = "1";
        inner.style.transform = "none";
        glow.style.opacity = "1";
        glow.style.transform = "scale(1)";
        return;
      }

      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Progress 0 when outer top enters bottom of viewport, 1 when top nears navbar
      const raw = (vh - rect.top) / (vh * 0.85);
      const t = Math.max(0, Math.min(1, raw));
      const smooth = t * t * (3 - 2 * t);

      // Curved dome flattens gently as it fills the viewport
      const curve = Math.max(0, 1 - smooth * 1.05);
      surface.style.setProperty("--join-curve", curve.toFixed(4));

      // Content rises and fades in WITH the curved dome
      const revealRaw = Math.max(0, Math.min(1, (t - 0.12) / 0.58));
      const reveal = revealRaw * revealRaw * (3 - 2 * revealRaw);
      const liftPx = (1 - reveal) * 48;

      inner.style.opacity = reveal.toFixed(3);
      inner.style.transform = `translate3d(0, ${liftPx.toFixed(1)}px, 0)`;

      // Ambient cobalt glow gently blooms inside the rising dome
      const glowScale = 0.9 + smooth * 0.13;
      const glowOpacity = 0.25 + smooth * 0.75;
      glow.style.opacity = glowOpacity.toFixed(3);
      glow.style.transform = `scale(${glowScale.toFixed(3)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mql.addEventListener("change", onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", onScroll);
    };
  }, [reducedMotion]);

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

  return (
    <section id={id} ref={outerRef} className="join-band-outer">
      <div ref={surfaceRef} data-nav-theme="dark" className="join-band-surface">
        <div ref={glowRef} className="join-band-glow" aria-hidden="true" />

        <div className="wrap join-band-wrap">
          <div ref={innerRef} className="join-band-inner">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="join-band-heading">
              {heading ?? application.headline}
            </h2>
            <p className="join-band-body">{body ?? application.body}</p>

            <div className="join-band-actions">
              {resolvedHref.startsWith("#") ? (
                <a href={resolvedHref} className="fill-swipe-cta is-outlined">
                  <span className="fill-swipe-label">
                    <span>{resolvedLabel}</span>
                    <span className="arrow-glyph" aria-hidden="true">
                      {primaryArrow}
                    </span>
                  </span>
                </a>
              ) : (
                <Link
                  href={resolvedHref}
                  className="fill-swipe-cta is-outlined"
                >
                  <span className="fill-swipe-label">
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
                  className="sweep-link"
                >
                  <span>Follow {instagram.handle}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
