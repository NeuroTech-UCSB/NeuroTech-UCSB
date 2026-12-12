/**
 * ============================================================================
 * NAVIGATION & CONFERENCE LINKS — EDIT MENUS & CONFERENCES HERE
 * ============================================================================
 *
 * SUBPAGE LINK SWITCH:
 * Right now `ENABLE_SUBPAGE_LINKS` is `false` so clicking unfinished page
 * links (About, Projects, Explore, Publishing) does NOT jump away to old
 * pages while we finalize the homepage. Flip to `true` once subpages are ready.
 *
 * CONFERENCES LIST:
 * `conferenceLinks` feeds the "Events & Conferences" page (`/explore#events`)
 * cleanly (instead of cluttering the top navbar dropdown as separate items).
 */

import type { ConferenceLink, NavGroup } from "./types";

export const ENABLE_SUBPAGE_LINKS = false;

/**
 * Editable conference links list (displayed inside Events & Conferences).
 * Add a new object here whenever the club adds a new conference year.
 */
export const conferenceLinks: ConferenceLink[] = [
  {
    id: "cntc-2026",
    label: "CNTC '26",
    href: "https://cntc2026.vercel.app/",
    note: "California NeuroTech Conference (verify link before launch)",
    order: 1,
    visible: true,
    isExternal: true,
  },
];

/**
 * Main navigation structure matching the club's Figma Information Architecture:
 * About | Projects | Explore | Publishing
 */
export function buildMainNavigation(): NavGroup[] {
  return [
    {
      id: "about",
      label: "About",
      href: "/about",
      items: [
        {
          label: "Goals & Milestones",
          href: "/about#goals",
          description: "Club mission, direction, and key milestones",
        },
        {
          label: "Meet The Team",
          href: "/about#team",
          description: "Officers and project leads (roster pending)",
        },
      ],
    },
    {
      id: "projects",
      label: "Projects",
      href: "/projects",
      items: [
        {
          label: "Adaptive BCI Room",
          href: "/projects/adaptive-bci-room",
          description: "SSVEP EEG control of room devices",
        },
        {
          label: "DIY EEG",
          href: "/projects/diy-eeg",
          description: "Custom low-cost EEG headset from scratch",
        },
        {
          label: "PsyCopter",
          href: "/projects/psycopter",
          description: "Brain & muscle inputs to drone control",
        },
        {
          label: "Mini fNIRS",
          href: "/projects/mini-fnirs",
          description: "Wearable near-infrared optical brain sensor",
        },
        {
          label: "Catching Seizures",
          href: "/projects/catching-seizures",
          description: "Early abnormal EEG detection with CNNs",
        },
        {
          label: "Chronic Pain Project",
          href: "/projects/chronic-pain",
          description: "CalmWand biofeedback EEG study with Dr. Hansma",
        },
      ],
    },
    {
      id: "explore",
      label: "Explore",
      href: "/explore",
      items: [
        {
          label: "Workshops & Resources",
          href: "/explore#workshops",
          description: "Starter guides, tools, and club workshops",
        },
        {
          label: "Events & Conferences",
          href: "/explore#events",
          description: "Campus events & conferences (including CNTC '26)",
        },
        {
          label: "Frequently Asked Questions",
          href: "/explore#faq",
          description: "Common questions for prospective members",
        },
      ],
    },
    {
      id: "publishing",
      label: "Publishing",
      items: [
        {
          label: "Podcast",
          href: "/publications/podcast",
          description: "Conversations with researchers and builders",
        },
        {
          label: "Articles",
          href: "/publications/medium-blog",
          description: "Club writeups, recaps, and technical notes",
        },
      ],
    },
  ];
}
