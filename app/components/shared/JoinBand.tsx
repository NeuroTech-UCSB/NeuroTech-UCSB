"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
 * Scroll Animation #6: Join Band Gentle Ambient Glow.
 * Smoothly blooms the deep cobalt radial ambient glow on GPU as the closing band
 * scrolls into view, paired with our boxless fill-swipe CTA & moving-underline link.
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
  const bandRef = useRef<HTMLElement>(null);
  const [bloomed, setBloomed] = useState(false);

  useEffect(() => {
    const el = bandRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBloomed(true);
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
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

  const isBloomed = reducedMotion || bloomed;

  return (
    <section
      id={id}
      ref={bandRef}
      className={`join-band block ${isBloomed ? "is-bloomed" : ""}`}
    >
      <div className="join-band-glow" aria-hidden="true" />

      <div className="wrap join-band-wrap">
        <div className="join-band-inner">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="join-band-heading">
            {heading ?? application.headline}
          </h2>
          <p className="join-band-body">{body ?? application.body}</p>

          <div className="join-band-actions">
            {resolvedHref.startsWith("#") ? (
              <a href={resolvedHref} className="fill-swipe-cta">
                <span className="fill-swipe-label">
                  <span>{resolvedLabel}</span>
                  <span className="arrow-glyph" aria-hidden="true">
                    {primaryArrow}
                  </span>
                </span>
              </a>
            ) : (
              <Link href={resolvedHref} className="fill-swipe-cta">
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
    </section>
  );
}
