/**
 * ============================================================================
 * HOMEPAGE CONTENT — EDIT ALL HOMEPAGE TEXT HERE
 * ============================================================================
 *
 * Change any string below and save to update the homepage immediately.
 * Full individual project pages live in `content/projects.ts`.
 */

import type { HomepageContent } from "./types";

export const homepageContent: HomepageContent = {
  hero: {
    brandPrimary: "NeuroTech",
    brandSecondary: "@UCSB",
    tagline:
      "UC Santa Barbara students building neural hardware and brain-computer interfaces, running clinical research, and sharing neurotech media.",
    primaryCtaLabel: "See What We're Building",
    primaryCtaHref: "#building",
    bottomLine: "UC Santa Barbara's #1 Student Neurotechnology Organization",
  },

  whatWeDo: {
    // Row 1 glides continuously left (Engineering, Hardware & Signal Processing)
    // Row 1 glides continuously left (Engineering, Hardware & Signal Processing)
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
    // Row 2 glides continuously right (Biopsych, Research & Publishing)
    tickerRowRight: [
      "BIOPSYCHOLOGY",
      "HUMAN SUBJECTS RESEARCH",
      "CLINICAL BIOFEEDBACK",
      "SEIZURE DETECTION",
      "NEUROTECH ARTICLES",
      "CLUB PODCAST",
      "SCIENCE COMMUNICATION",
      "CAMPUS WORKSHOPS",
    ],
    mottoShort: "B·M·I",
    mottoFull: "Build · Mentor · Impact",
    heading: "Real biosignals. Student-built hardware.",
    body:
      "NeuroTech@UCSB brings undergraduates from neuroscience, biopsychology, engineering, computer science, and writing into the same room. Together we design neural hardware, run research studies with UCSB faculty, and share what we learn.",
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
          "Project leads and beginner workshops help members pick up circuits, Python signal processing, CAD, and research methods, no matter their starting major.",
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
      "Six student-led teams across neural hardware, brain-computer interfaces, machine learning, and faculty-proposed research.",
    viewAllLabel: "View all projects",
    viewAllHref: "/projects",
    projects: [
      {
        id: "adaptive-bci-room",
        slug: "adaptive-bci-room",
        accentTone: "gold",
        waveStyle: "ssvep",
        title: "Adaptive BCI Room",
        shortTag: "SSVEP · Brain-Computer Interface",
        skills:
          "Embedded Firmware · Signal Processing · Machine Learning · Neuro Research",
        summary:
          "Exploring how EEG and frequency-tagged visual stimuli (SSVEP) can turn focused visual attention into hands-free control signals, with switching everyday room devices on or off as a motivating example application.",
        href: "/projects/adaptive-bci-room",
      },
      {
        id: "diy-eeg",
        slug: "diy-eeg",
        accentTone: "cyan",
        waveStyle: "analog",
        title: "DIY EEG",
        shortTag: "Open Hardware · Custom Headset",
        skills:
          "Circuit / PCB Design · Embedded Firmware · Signal Processing · 3D Printing / CAD",
        summary:
          "Commercial EEG headsets are expensive, so this team is designing and building NeuroTech@UCSB's own EEG headset from scratch: custom amplifier and filter circuits, 3D-printed framing, firmware, and live signal testing.",
        href: "/projects/diy-eeg",
      },
      {
        id: "psycopter",
        slug: "psycopter",
        accentTone: "gold",
        waveStyle: "flight",
        title: "PsyCopter",
        shortTag: "BCI / HCI · Drone Control",
        skills:
          "Embedded Firmware · ML Implementation · 3D Modelling · Simulation & Testing",
        summary:
          "Working on a brain- and human-computer interface pipeline that cleans EEG and muscle recordings, classifies user intent, and maps those outputs to simulated and live quadcopter controls.",
        href: "/projects/psycopter",
      },
      {
        id: "mini-fnirs",
        slug: "mini-fnirs",
        accentTone: "cyan",
        waveStyle: "optical",
        title: "Mini fNIRS",
        shortTag: "Optical Sensing · Wearable",
        skills:
          "Signal Processing · Optical Circuit Design · Circuit Design · Python",
        summary:
          "Developing a lower-cost, wearable functional near-infrared spectroscopy (fNIRS) sensor that uses near-infrared light to track relative changes in cortical oxygenation.",
        href: "/projects/mini-fnirs",
      },
      {
        id: "catching-seizures",
        slug: "catching-seizures",
        accentTone: "cobalt",
        waveStyle: "clinical",
        title: "Catching Seizures",
        shortTag: "Deep Learning · Clinical EEG",
        skills: "Machine Learning · Signal Processing · Conducting Research",
        summary:
          "Researching how early abnormal EEG activity can be identified using convolutional neural networks (CNNs) and signal-processing pipelines on clinical recordings.",
        href: "/projects/catching-seizures",
      },
      {
        id: "chronic-pain-project",
        slug: "chronic-pain",
        accentTone: "cobalt",
        waveStyle: "biofeedback",
        title: "Chronic Pain Project",
        shortTag: "Faculty Study · EEG Biofeedback",
        skills: "Data Analysis · Human Subjects Research · Signal Processing",
        summary:
          "Proposed by UCSB Physics Professor Emeritus Dr. Paul Hansma, this student team studies whether EEG brain-wave recordings show measurable changes before and after using his CalmWand biofeedback device.",
        href: "/projects/chronic-pain",
      },
    ],
  },

  disciplines: {
    heading: "Built across every major",
    body:
      "You don't need an engineering or lab background to contribute. Pick a focus area below to see the skills we practice and which teams use them.",
    tracks: [
      {
        id: "hardware",
        label: "Hardware & Circuits",
        majors: "Electrical Engineering · Computer Engineering · Physics · ME",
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
        majors: "Computer Science · Data Science · Statistics · Math",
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
        majors: "Computer Engineering · Mechanical Engineering · CS · EE",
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
        majors:
          "Biopsychology · Psychological & Brain Sciences · Biology · CogSci",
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
        majors: "Communication · Writing · Neuroscience · All Majors",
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
            name: "Workshops & Campus Outreach",
            tag: "Explore · Beginner-Friendly Education",
            href: "/explore",
          },
        ],
      },
    ],
  },
};
