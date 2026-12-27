/**
 * ============================================================================
 * NAVIGATION & CONFERENCE LINKS — EDIT TOP MENUS & CONFERENCES HERE
 * ============================================================================
 *
 * - Add, rename, or reorder dropdown links inside `buildMainNavigation()`.
 * - Add future conference links (like CNTC '27) inside `conferenceLinks`.
 */

import type { ConferenceLink, NavigationMenuGroup } from "./types";

export const ENABLE_SUBPAGE_LINKS = true;

/**
 * Editable conference links list (shown on Explore -> Events & Conferences).
 * Add a new object here whenever the club adds a new conference year.
 */
export const conferenceLinks: ConferenceLink[] = [
  {
    id: "cntc-2026",
    label: "California NeuroTech Conference (CNTC)",
    href: "https://cntc2026.vercel.app/",
    note: "Statewide student neurotech conference connecting California chapters including UCSB, UC Berkeley, UCLA, USC, UCSC, UC Davis, and UCSD.",
    order: 1,
    visible: true,
    isExternal: true,
  },
];

/**
 * Main top navigation bar structure:
 * About | Projects | Explore | Publishing
 *
 * Clicking any top word opens its main page directly.
 * Hovering opens a slim, single-column menu of quick links.
 */
export function buildMainNavigation(): NavigationMenuGroup[] {
  return [
    {
      id: "about",
      label: "About",
      href: "/about",
      items: [
        { label: "Who We Are", href: "/about" },
        { label: "Why We Started", href: "/about#why" },
        { label: "NeuroTechX Chapter", href: "/about#neurotechx" },
      ],
    },
    {
      id: "projects",
      label: "Projects",
      href: "/projects",
      items: [
        { label: "All Projects", href: "/projects", isOverview: true },
        { label: "Adaptive BCI Room", href: "/projects/adaptive-bci-room" },
        { label: "DIY EEG", href: "/projects/diy-eeg" },
        { label: "PsyCopter", href: "/projects/psycopter" },
        { label: "Mini fNIRS", href: "/projects/mini-fnirs" },
        { label: "Catching Seizures", href: "/projects/catching-seizures" },
        { label: "Chronic Pain Project", href: "/projects/chronic-pain" },
      ],
    },
    {
      id: "explore",
      label: "Explore",
      href: "/explore",
      items: [
        { label: "Planned Workshops", href: "/explore#workshops" },
        { label: "Events & Conferences", href: "/explore#events" },
        { label: "FAQ", href: "/explore#faq" },
      ],
    },
    {
      id: "publishing",
      label: "Publishing",
      href: "/publications/podcast",
      items: [
        { label: "Podcast", href: "/publications/podcast" },
        { label: "Articles", href: "/publications/medium-blog" },
      ],
    },
  ];
}
