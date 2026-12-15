/**
 * ============================================================================
 * PUBLISHING CONTENT — EDIT PODCAST & ARTICLES PAGES HERE
 * ============================================================================
 */

import type { PublishingSectionContent } from "./types";

export const publishingContent: Record<
  "podcast" | "articles",
  PublishingSectionContent
> = {
  podcast: {
    slug: "podcast",
    eyebrow: "Publishing",
    heading: "NeuroTech @ UCSB Podcast",
    intro:
      "Long-form conversations with UCSB neuroscience and engineering researchers, student project leads, and people building across neurotechnology.",
    bodyParagraphs: [
      "Our publishing team started the podcast to share conversations happening around campus labs and student workbenches, keeping episodes clear and engaging for any curious student regardless of major.",
      "Our first episodes are in production now. Once recordings go live, direct listening links will be posted here and shared on Instagram and LinkedIn.",
    ],
    focusAreasHeading: "What the show covers",
    focusAreas: [
      {
        title: "UCSB Faculty & Lab Research",
        detail:
          "How professors and graduate researchers approach neuroscience, biofeedback, neural interfaces, and clinical data.",
      },
      {
        title: "Inside Student Project Builds",
        detail:
          "Honest walkthroughs from project leads on what worked, what broke on the bench, and what their teams are testing next.",
      },
      {
        title: "Paths into Neurotechnology",
        detail:
          "Practical stories on entering the field from biopsychology, computer science, electrical engineering, physics, or communication.",
      },
    ],
    availabilityNote:
      "First episodes are currently in production. Follow @neurotech.ucsb on Instagram or LinkedIn for release announcements.",
    contactNote:
      "Interested in joining the podcast team or speaking as a guest researcher? Email neurotech.ucsb@gmail.com.",
  },

  articles: {
    slug: "articles",
    eyebrow: "Publishing",
    heading: "Articles & Writeups",
    intro:
      "Student-written explainers, project breakdowns, and technical notes from NeuroTech @ UCSB's publishing team.",
    bodyParagraphs: [
      "Our writers work alongside hardware and research teams to explain concepts like EEG filtering, near-infrared optical sensing, and neural classification in plain language.",
      "Our first articles are being drafted alongside this year's project launches. Published writeups will be linked here as soon as they go live.",
    ],
    focusAreasHeading: "What we write about",
    focusAreas: [
      {
        title: "Beginner-Friendly Explainers",
        detail:
          "Plain-language guides to EEG, fNIRS, steady-state visual evoked potentials, and biosignal processing.",
      },
      {
        title: "Project & Build Documentation",
        detail:
          "Behind-the-scenes updates from our six teams as they design circuits, train models, and test hardware.",
      },
      {
        title: "Conference & Event Recaps",
        detail:
          "Takeaways from the California NeuroTech Conference (CNTC) and campus neuroscience events.",
      },
    ],
    availabilityNote:
      "Inaugural articles are currently being drafted by our publishing team. Follow @neurotech.ucsb on Instagram or LinkedIn when the first pieces drop.",
    contactNote:
      "Want to pitch a topic or write with us? Reach out at neurotech.ucsb@gmail.com.",
  },
};
