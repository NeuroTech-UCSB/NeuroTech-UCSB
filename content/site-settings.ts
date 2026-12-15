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

  contactEmail: "neurotech.ucsb@gmail.com",
  contactPendingNote: "Official club email pending verification",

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
      "We recruit undergraduates from every major across project teams, research, publishing, and club leadership. Applications typically open in early fall quarter. Follow our Instagram for current dates, or email us if you want to get involved.",
    openButtonLabel: "Open Application Form",
    fallbackButtonLabel: "How to Join",
  },
};
