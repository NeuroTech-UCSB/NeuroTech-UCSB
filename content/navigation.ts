/**
 * ============================================================================
 * NAVIGATION & CONFERENCE LINKS — EDIT MENUS & CONFERENCES HERE
 * ============================================================================
 *
 * - Add, rename, or reorder dropdown items inside `buildMainNavigation()`.
 * - Add future conference links (e.g. CNTC '27) inside `conferenceLinks`.
 */

import type { ConferenceLink, NavGroup } from "./types";

export const ENABLE_SUBPAGE_LINKS = true;

/**
 * Editable conference links list (displayed inside Explore -> Events & Conferences).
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
 * Main navigation structure:
 * About (dropdown) | Projects (dropdown) | Explore (dropdown) | Publishing (dropdown)
 */
export function buildMainNavigation(): NavGroup[] {
  return [
    {
      id: "about",
      label: "About",
      href: "/about",
      items: [
        {
          label: "Who We Are",
          href: "/about",
          description: "Mission, goals, and how the club works",
        },
        {
          label: "Why We Started",
          href: "/about#why",
          description: "What brought UCSB students together around neurotech",
        },
        {
          label: "NeuroTechX Chapter",
          href: "/about#neurotechx",
          description: "Our connection to the wider student neurotech network",
        },
      ],
    },
    {
      id: "projects",
      label: "Projects",
      href: "/projects",
      items: [
        {
          label: "All Projects",
          href: "/projects",
          description: "Browse all six student teams by focus area",
          isOverview: true,
        },
        {
          label: "Adaptive BCI Room",
          href: "/projects/adaptive-bci-room",
          description: "SSVEP brain-computer interface research",
        },
        {
          label: "DIY EEG",
          href: "/projects/diy-eeg",
          description: "Building an accessible EEG headset from scratch",
        },
        {
          label: "PsyCopter",
          href: "/projects/psycopter",
          description: "EEG and muscle signals to drone control",
        },
        {
          label: "Mini fNIRS",
          href: "/projects/mini-fnirs",
          description: "Low-cost wearable near-infrared brain sensing",
        },
        {
          label: "Catching Seizures",
          href: "/projects/catching-seizures",
          description: "Early abnormal EEG detection with deep learning",
        },
        {
          label: "Chronic Pain Project",
          href: "/projects/chronic-pain",
          description: "Faculty-proposed EEG biofeedback study at UCSB",
        },
      ],
    },
    {
      id: "explore",
      label: "Explore",
      href: "/explore",
      items: [
        {
          label: "Planned Workshops",
          href: "/explore#workshops",
          description: "Upcoming intro sessions on biosignals, circuits, and Python",
        },
        {
          label: "Events & Conferences",
          href: "/explore#events",
          description: "CNTC and campus neuroscience outreach",
        },
        {
          label: "FAQ",
          href: "/explore#faq",
          description: "Answers for prospective students, faculty, and sponsors",
        },
      ],
    },
    {
      id: "publishing",
      label: "Publishing",
      href: "/publications/podcast",
      items: [
        {
          label: "Podcast",
          href: "/publications/podcast",
          description: "Interviews with UCSB researchers and student builders",
        },
        {
          label: "Articles",
          href: "/publications/medium-blog",
          description: "Project writeups, explainers, and club recaps",
        },
      ],
    },
  ];
}
