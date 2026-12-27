/**
 * ============================================================================
 * PUBLISHING TEXT — EDIT PODCAST & ARTICLES PAGES HERE
 * ============================================================================
 */

import type { PublishingSectionContent } from "./types";

export const publishingContent: Record<
  "podcast" | "articles",
  PublishingSectionContent
> = {
  podcast: {
    slug: "podcast",
    sectionLabel: "Publishing",
    heading: "NeuroTech@UCSB Podcast",
    intro:
      "Conversations with UCSB neuroscience and engineering researchers, student project leads, and people working in neurotechnology.",
    bodyParagraphs: [
      "Our publishing team started the podcast to record the conversations happening around campus labs and student workbenches, keeping episodes clear for any curious student regardless of major.",
      "Our first episodes are in production now. Once recordings are ready, direct listening links will appear here and on Instagram and LinkedIn.",
    ],
    focusAreasHeading: "What the show covers",
    focusAreas: [
      {
        title: "UCSB Faculty & Lab Research",
        detail:
          "How professors and grad researchers study neuroscience, biofeedback, neural interfaces, and clinical data.",
      },
      {
        title: "Inside Student Project Builds",
        detail:
          "Walkthroughs from project leads on what worked, what broke on the bench, and what their teams are testing next.",
      },
      {
        title: "Paths into Neurotechnology",
        detail:
          "How students and researchers entered the field from biopsychology, computer science, electrical engineering, physics, or communication.",
      },
    ],
    availabilityNote:
      "Our first episodes are currently in production. Follow @neurotech.ucsb on Instagram or LinkedIn to hear when they go live.",
    contactNote:
      "Want to join the podcast team or be a guest researcher? Email neurotech.ucsb@gmail.com.",
  },

  articles: {
    slug: "articles",
    sectionLabel: "Publishing",
    heading: "Articles & Writeups",
    intro:
      "Student-written explainers, project breakdowns, and lab notes from the NeuroTech@UCSB publishing team.",
    bodyParagraphs: [
      "Our writers work alongside hardware and research teams to explain topics like EEG filtering, near-infrared optical sensing, and neural classification clearly.",
      "Our first articles are being drafted alongside this year's project teams. Links to published pieces will be posted here as soon as they go live.",
    ],
    focusAreasHeading: "What we write about",
    focusAreas: [
      {
        title: "Beginner Explainers",
        detail:
          "Clear guides to EEG, fNIRS, steady-state visual evoked potentials, and biosignal processing.",
      },
      {
        title: "Project & Build Notes",
        detail:
          "Updates from our six teams as they design circuits, train models, and test hardware.",
      },
      {
        title: "Conference & Event Recaps",
        detail:
          "Notes from the California NeuroTech Conference (CNTC) and campus neuroscience events.",
      },
    ],
    availabilityNote:
      "Our writers are drafting the club's first articles now. Follow @neurotech.ucsb on Instagram or LinkedIn for updates.",
    contactNote:
      "Want to pitch a topic or write with us? Reach out at neurotech.ucsb@gmail.com.",
  },
};
