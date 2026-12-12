/**
 * ============================================================================
 * SITE SETTINGS — APPLICATION STATUS, SOCIAL LINKS & CONTACT
 * ============================================================================
 */

import type { SiteSettings } from "./types";

export const siteSettings: SiteSettings = {
  clubName: "NeuroTech @ UCSB",
  shortName: "NeuroTech",
  university: "University of California, Santa Barbara",

  // Confirmed official club email (used by the embedded Contact form in the footer)
  contactEmail: "neurotech.ucsb@gmail.com",
  contactPendingNote: "Official club email pending verification",

  // No newsletter yet — leave null until the club launches one
  newsletterUrl: null,
  newsletterPendingNote: "No newsletter yet",

  socials: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@neurotech.ucsb",
      href: "https://www.instagram.com/neurotech.ucsb/",
      confirmed: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "NeuroTech @ UCSB",
      href: "https://www.linkedin.com/company/neurotech-ucsb/",
      confirmed: true,
    },
  ],

  application: {
    status: "unconfirmed",
    formUrl: null,
    returnTiming: "Early Fall Quarter",
    headline: "Join the club",
    body:
      "Applications for NeuroTech @ UCSB typically open in early fall quarter. Current application dates and the official form link are being finalized — check back soon or follow our Instagram for announcements.",
    openButtonLabel: "Open Application Form",
    fallbackButtonLabel: "View Application Info",
  },
};
