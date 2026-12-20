"use client";

import { useEffect, useState } from "react";

export interface ProgressSectionItem {
  id: string;
  label: string;
}

interface SectionProgressRailProps {
  sections: ProgressSectionItem[];
}

/**
 * Scroll Animation #4: Whisper-thin desktop Section Progress Rail.
 * Tracks the reader's active section on multi-section pages (/about, /explore),
 * adapts cleanly over light `.paper` bands, and hides automatically on narrow screens.
 */
export function SectionProgressRail({ sections }: SectionProgressRailProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [onPaper, setOnPaper] = useState(false);

  useEffect(() => {
    if (sections.length === 0) return;

    let rafId = 0;

    const updateState = () => {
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

      // Check if viewport midpoint is currently over a `.paper` light band or rising dome
      const midY = window.innerHeight * 0.5;
      let overLight = false;
      document
        .querySelectorAll<HTMLElement>('.paper, [data-nav-theme="light"]')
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
      setOnPaper((prev) => (prev === overLight ? prev : overLight));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateState);
    };

    updateState();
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
      className={`section-progress-rail ${onPaper ? "is-on-paper" : ""}`}
    >
      <ol className="section-progress-list">
        {sections.map((sec, index) => {
          const isActive = sec.id === activeId;
          return (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`section-progress-link ${isActive ? "is-active" : ""}`}
              >
                <span className="section-progress-label">
                  {String(index + 1).padStart(2, "0")} {sec.label}
                </span>
                <span className="section-progress-tick" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
