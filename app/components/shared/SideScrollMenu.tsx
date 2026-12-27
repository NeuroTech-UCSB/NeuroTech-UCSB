"use client";
// Runs in the browser to highlight which section on `/about` or `/explore` is in view.

import { useEffect, useState } from "react";

export interface SideScrollSectionItem {
  id: string;
  label: string;
}

interface SideScrollMenuProps {
  sections: SideScrollSectionItem[];
}

/**
 * ============================================================================
 * SIDE SCROLL MENU — Fixed Right-Edge Progress Ticks (Desktop Only)
 * ============================================================================
 *
 * Shows a subtle vertical jump menu on the right edge of `/about` and `/explore`.
 * Automatically flips to dark ink over `.light-surface` sections and hides on
 * narrower screens so it never overlaps text.
 */
export function SideScrollMenu({ sections }: SideScrollMenuProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [overLightSection, setOverLightSection] = useState(false);

  useEffect(() => {
    if (sections.length === 0) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const triggerY = Math.min(window.innerHeight * 0.42, 340);
      let current = sections[0].id;

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = sec.id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        current = sections[sections.length - 1].id;
      }

      setActiveId((prev) => (prev === current ? prev : current));

      const midY = window.innerHeight * 0.5;
      let overLight = false;
      document
        .querySelectorAll<HTMLElement>(
          '.light-surface, [data-nav-theme="light"]'
        )
        .forEach((band) => {
          const rect = band.getBoundingClientRect();
          if (rect.top <= midY && rect.bottom >= midY) {
            overLight = true;
          }
        });
      if (overLight) {
        document
          .querySelectorAll<HTMLElement>('[data-nav-theme="dark"]')
          .forEach((overlay) => {
            const rect = overlay.getBoundingClientRect();
            if (rect.top <= midY && rect.bottom >= midY) {
              overLight = false;
            }
          });
      }
      setOverLightSection((prev) => (prev === overLight ? prev : overLight));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  return (
    <aside
      aria-label="Page section progress"
      className={`side-scroll-menu ${overLightSection ? "is-on-light" : ""}`}
    >
      <ol className="side-scroll-menu-list">
        {sections.map((sec, index) => {
          const isActive = sec.id === activeId;
          return (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`side-scroll-menu-link ${
                  isActive ? "is-active" : ""
                }`}
              >
                <span className="side-scroll-menu-label">
                  {String(index + 1).padStart(2, "0")} {sec.label}
                </span>
                <span className="side-scroll-menu-tick" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
