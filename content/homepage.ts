/**
 * ============================================================================
 * HOMEPAGE CONTENT — EDIT ALL HOMEPAGE TEXT HERE (SANITY-READY)
 * ============================================================================
 *
 * Change any string below and save to update the homepage immediately.
 * Full individual project pages & card hooks live in `content/projects.ts`.
 */

import type { HomepageContent } from "./types";

export const homepageContent: HomepageContent = {
  hero: {
    brandPrimary: "NeuroTech",
    brandSecondary: "@UCSB",
    subLabel: "a student-led organization",
    tagline:
      "Student-built neural hardware, brain-computer interfaces, and research at UC Santa Barbara.",
    cyclingLines: [
      "UC Santa Barbara's biggest student neurotech organzation.",
      "Open to every major — no experience needed.",
    ],
    primaryCtaLabel: "Explore Projects",
    primaryCtaHref: "/projects",
    bottomLine: "UC Santa Barbara's Student Neurotechnology Organization",
  },

  whatWeDo: {
    tickerRowLeft: [
      "EEG HARDWARE",
      "SSVEP INTERFACES",
      "OPTICAL fNIRS",
      "PCB & CIRCUIT DESIGN",
      "EMBEDDED FIRMWARE",
      "SIGNAL PROCESSING",
      "MACHINE LEARNING",
      "3D PRINTING & CAD",
    ],
    tickerRowRight: [
      "BIOPSYCHOLOGY",
      "HUMAN SUBJECTS RESEARCH",
      "CLINICAL BIOFEEDBACK",
      "SEIZURE DETECTION",
      "NEUROTECH ARTICLES",
      "CLUB PODCAST",
      "SCIENCE COMMUNICATION",
      "CAMPUS OUTREACH",
    ],
    mottoShort: "B·M·I",
    mottoFull: "Build · Mentor · Impact",
    heading: "Real biosignals. Student-built hardware.",
    body:
      "NeuroTech@UCSB brings undergraduates from across UC Santa Barbara into the same room. Together we design neural hardware, run research studies with UCSB faculty, and share what we learn.",
    pillars: [
      {
        id: "build",
        code: "B",
        title: "Build",
        description:
          "Six student teams working on custom EEG circuits, wearable near-infrared sensors, SSVEP interfaces, drone control, seizure detection, and biofeedback research.",
      },
      {
        id: "mentor",
        code: "M",
        title: "Mentor",
        description:
          "Project leads and peer onboarding help members pick up circuits, Python signal processing, CAD, and research methods, no matter their major or starting point.",
      },
      {
        id: "impact",
        code: "I",
        title: "Impact",
        description:
          "From accessible open hardware and faculty-proposed studies to technical writeups, campus outreach, and statewide student conferences.",
      },
    ],
  },

  projectsSpotlight: {
    heading: "See what we're building",
    body:
      "Six student-led teams across custom hardware, brain-computer interfaces, machine learning, and faculty research. Click any project for the full technical breakdown.",
    viewAllLabel: "View all projects",
    viewAllHref: "/projects",
    projects: [],
  },

  disciplines: {
    heading: "Open to every UCSB major",
    body:
      "Any student can join any team regardless of major—no engineering or lab background required. Pick a focus area to see what we practice and where UCSB majors often overlap.",
    tracks: [
      {
        id: "hardware",
        label: "Hardware & Circuits",
        majors: "Hardware, PCBs & wearable enclosures",
        majorTags: [
          "Electrical Engineering",
          "Computer Engineering",
          "Mechanical Engineering",
          "Physics",
          "Chemical Engineering",
        ],
        description:
          "Work on low-noise biosignal PCBs, near-infrared optical emitter and detector boards, and 3D-printed wearable enclosures built by hand on campus.",
        skillsList: [
          "Circuit / PCB Design",
          "Optical Circuit Design",
          "3D Printing / CAD",
          "3D Modelling",
        ],
        projectIds: ["diy-eeg", "mini-fnirs", "psycopter"],
      },
      {
        id: "software-ml",
        label: "Signal Processing & ML",
        majors: "Python, filtering & neural decoders",
        majorTags: [
          "Computer Science",
          "Statistics & Data Science",
          "Mathematics",
          "Applied Mathematics",
          "Physics",
          "Electrical Engineering",
        ],
        description:
          "Filter microvolt EEG recordings in Python, extract frequency features for SSVEP and flight control, and train classifiers on clinical datasets.",
        skillsList: [
          "Signal Processing",
          "Machine Learning",
          "ML Implementation",
          "Python & Data Analysis",
        ],
        projectIds: [
          "adaptive-bci-room",
          "catching-seizures",
          "psycopter",
          "mini-fnirs",
          "chronic-pain-project",
        ],
      },
      {
        id: "embedded",
        label: "Embedded & Robotics",
        majors: "Firmware, sensors & live control",
        majorTags: [
          "Computer Engineering",
          "Mechanical Engineering",
          "Electrical Engineering",
          "Computer Science",
          "Physics",
        ],
        description:
          "Write microcontroller firmware to stream biosignal data cleanly and connect classified neural intent to physical switches or drone controls.",
        skillsList: [
          "Embedded Firmware",
          "Simulation & Testing",
          "Closed-Loop Control",
          "Hardware Integration",
        ],
        projectIds: ["adaptive-bci-room", "diy-eeg", "psycopter"],
      },
      {
        id: "neuro-research",
        label: "Biopsych & Research",
        majors: "Human studies, protocols & analysis",
        majorTags: [
          "Biopsychology",
          "Psychological & Brain Sciences",
          "Biological Sciences",
          "Physiology",
          "Pharmacology",
          "Biochemistry-Molecular Biology",
        ],
        description:
          "Plan human-subjects study protocols, review neuroscience literature, analyze pre- and post-session EEG recordings with UCSB faculty, and connect biology with engineering.",
        skillsList: [
          "Biopsychology & Neuro Research",
          "Human Subjects Research",
          "Literature Review & Study Design",
          "Data Analysis",
        ],
        projectIds: [
          "chronic-pain-project",
          "catching-seizures",
          "adaptive-bci-room",
        ],
      },
      {
        id: "publishing",
        label: "Publishing & Media",
        majors: "Articles, podcast & science writing",
        majorTags: [
          "Communication",
          "English",
          "Film & Media Studies",
          "Writing & Literature (CCS)",
          "Art",
          "Linguistics",
          "Biopsychology",
        ],
        description:
          "Explain neurotechnology clearly for students outside the lab. Write project breakdowns, record interviews with UCSB researchers for our podcast, and help run campus outreach.",
        skillsList: [
          "Article Writing & Editing",
          "Podcast Production & Interviews",
          "Science Communication",
          "Visual Storytelling",
        ],
        projectIds: [],
        teamHighlights: [
          {
            name: "Club Articles & Writeups",
            tag: "Publishing · Explainers & Project Recaps",
            href: "/publications/medium-blog",
          },
          {
            name: "NeuroTech@UCSB Podcast",
            tag: "Publishing · Faculty & Builder Interviews",
            href: "/publications/podcast",
          },
          {
            name: "Events & Campus Outreach",
            tag: "Explore · Conferences & Community",
            href: "/explore",
          },
        ],
      },
    ],
  },
};
