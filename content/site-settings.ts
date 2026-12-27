/**
 * ============================================================================
 * SITE SETTINGS — EDIT EMAIL, SOCIAL LINKS & APPLICATIONS HERE
 * ============================================================================
 *
 * HOW TO OPEN FALL APPLICATIONS (supports multiple embedded Google Forms):
 * 1. Change `status` from `"closed"` to `"open"`.
 * 2. Inside `forms`, set `open: true` and paste each full Google Form URL
 *    (`https://docs.google.com/forms/d/e/.../viewform`, not shortened `forms.gle`).
 * 3. Save! Any open tracks automatically appear as tabs on `/apply`.
 */

import type { SiteSettings } from "./types";

export const siteSettings: SiteSettings = {
  clubName: "NeuroTech@UCSB",
  shortName: "NeuroTech",
  university: "University of California, Santa Barbara",
  contactEmail: "neurotech.ucsb@gmail.com",
  contactPendingNote: "",
  newsletterUrl: null,
  newsletterPendingNote: "",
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
      handle: "NeuroTech@UCSB",
      href: "https://www.linkedin.com/company/neurotech-ucsb/",
      confirmed: true,
    },
  ],
  application: {
    status: "closed",
    formUrl: null,
    returnTiming: "Next Fall Quarter",
    headline: "Join the club",
    body: "Applications for this year are closed. Check back next fall when spots open across our project teams, research groups, publishing team, and officer roles. Any UCSB major can apply, with no prior experience needed.",
    openButtonLabel: "Apply Now",
    fallbackButtonLabel: "How to Join",
    forms: [
      {
        id: "project-team",
        label: "Project Team",
        summary:
          "Join one of our six student teams in hardware, BCI, machine learning, or clinical research.",
        formUrl: null,
        open: false,
      },
      {
        id: "project-lead",
        label: "Project Lead",
        summary:
          "Lead a technical or research subteam, mentor newer members, and guide weekly milestones.",
        formUrl: null,
        open: false,
      },
      {
        id: "internships",
        label: "Club Internships",
        summary:
          "Shadow executive officers across web development, finance, outreach, or marketing.",
        formUrl: null,
        open: false,
      },
      {
        id: "executive",
        label: "Executive Board",
        summary:
          "Help run club operations, sponsorship outreach, finance, web, workshops, and events.",
        formUrl: null,
        open: false,
      },
      {
        id: "publishing",
        label: "Publishing Team",
        summary:
          "Write neurotech explainers, document student builds, or produce episodes for our podcast.",
        formUrl: null,
        open: false,
      },
    ],
  },
};
