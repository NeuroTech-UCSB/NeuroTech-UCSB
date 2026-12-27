/**
 * ============================================================================
 * HOMEPAGE TEXT — EDIT EVERYTHING ON THE MAIN LANDING PAGE HERE
 * ============================================================================
 *
 * Change any text inside quotes below, save the file, and refresh the site.
 * Individual project pages and card hooks live in `content/projects.ts`.
 */

import type { HomepageContent } from "./types";

export const homepageContent: HomepageContent = {
  /** Top title screen visitors see first */
  topBanner: {
    brandPrimary: "NeuroTech",
    brandSecondary: "@UCSB",
    subLabel: "A student-led organization",
    tagline:
      "Student-built neural hardware, brain-computer interfaces, and research at UC Santa Barbara.",
    /** Short lines that type out at the bottom of the title screen (Sanity-ready) */
    cyclingLines: [
      "UC Santa Barbara's student neurotechnology club",
      "Open to every major, no prior experience needed",
    ],
    primaryButtonLabel: "Explore Projects",
    primaryButtonHref: "/projects",
    bottomLine: "UC Santa Barbara's Student Neurotechnology Club",
  },

  /** Build · Mentor · Impact glowing orbs section */
  whatWeDo: {
    mottoShort: "B·M·I",
    mottoFull: "Build · Mentor · Impact",
    heading: "Hardware, signals, and brain research on campus",
    body:
      "NeuroTech@UCSB puts students from neuroscience, engineering, computer science, and writing at the same workbench to build neural hardware and study brain signals together.",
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
          "Project leads and older members help newcomers pick up circuits, Python signal processing, CAD, and research methods, no matter their major or starting point.",
      },
      {
        id: "impact",
        code: "I",
        title: "Impact",
        description:
          "We share our builds and research through open hardware, faculty collaborations, campus outreach, technical writeups, and California student conferences.",
      },
    ],
  },

  /** Editorial chapter overview + interactive 3-tab visual card at the top of the light section */
  chapterOverview: {
    sectionLabel: "UC Santa Barbara Chapter",
    headlineBefore: "Undergraduates from every major working with ",
    underlinedPhrase: "real brain signals",
    headlineAfter: " and building custom hardware from scratch",
    supportingText:
      "We pair students studying neuroscience and biopsychology with engineers, programmers, and writers so everyone gets hands-on lab experience before graduation.",
    linkLabel: "Read our story",
    linkHref: "/about",
    secondaryLinkLabel: "Workshops & FAQ",
    secondaryLinkHref: "/explore",

    /** The 3 clickable rows at the bottom of the dark card */
    facts: [
      {
        number: "01",
        title: "How the club is organized",
        detail:
          "Members work on project teams, write and record for the publishing team, or help run the club as officers and interns. Plenty of people do more than one.",
      },
      {
        number: "02",
        title: "Every UCSB major welcome",
        detail:
          "No engineering or lab background required. Teams pair newer members with project leads so everyone learns together.",
      },
      {
        number: "03",
        title: "NeuroTechX student chapter",
        detail:
          "Part of the NeuroTechX student network and California NeuroTech Conference alongside sister chapters across the UCs and USC.",
      },
    ],

    /**
     * ALL TEXT INSIDE THE 3 VISUAL DIAGRAMS (top of the dark card).
     * Edit any label below to change the words drawn inside Visual 01, 02, or 03!
     */
    visuals: {
      /** Visual 01 — Club branches & multi-group membership */
      clubStructure: {
        topBadge: "HOW THE CLUB IS ORGANIZED",
        clubHeader: "NeuroTech@UCSB · Student-Run Chapter",
        groups: [
          {
            label: "BUILD",
            title: "Project Teams",
            roles: "Leads · Members",
          },
          {
            label: "SHARE",
            title: "Publishing",
            roles: "Writers · Podcast",
          },
          {
            label: "OPERATE",
            title: "Exec & Interns",
            roles: "Officers · Interns",
          },
        ],
        overlapNote:
          "Members can join one branch or combine roles across teams",
      },

      /** Visual 02 — General interest areas joining into shared project teams */
      openTeams: {
        topBadge: "OPEN RECRUITMENT · ALL UCSB MAJORS",
        interestPills: [
          "Hardware & Building",
          "Software & Data",
          "Research & Writing",
        ],
        sharedBoxLabel: "OPEN TO EVERYONE",
        sharedBoxTitle: "Shared Project Teams",
        sharedBoxLine1: "No prior experience needed",
        sharedBoxLine2: "Learn alongside project leads",
      },

      /** Visual 03 — Peer California chapters under NeuroTechX meeting at CNTC */
      chapterNetwork: {
        topBadge: "CHAPTER NETWORK · CALIFORNIA & GLOBAL",
        globalNetworkLabel: "NeuroTechX · Global Student Network",
        peerChaptersLeft: ["UC Berkeley", "UCD · UCSC"],
        ourChapterLabel: "UCSB",
        peerChaptersRight: ["UCLA · USC", "UC San Diego"],
        conferenceLabel: "California NeuroTech Conference (CNTC)",
      },
    },
  },

  /** Heading and intro above the six project cards */
  projectsSection: {
    heading: "See what we're building",
    body:
      "Six student teams working on custom hardware, brain-computer interfaces, machine learning, and faculty studies. Click any project to see how it works.",
    viewAllLabel: "Browse all projects",
    viewAllHref: "/projects",
  },

  /** Interactive UCSB Major Explorer section */
  majorExplorer: {
    heading: "Open to every UCSB major",
    body:
      "Anyone at UCSB can join any team, with or without an engineering or lab background. Pick a focus area to see what each group practices and which majors often overlap.",
    areas: [
      {
        id: "hardware",
        label: "Hardware & Circuits",
        subtitle: "PCBs, optical boards, and wearable housings",
        majorTags: [
          "Electrical Engineering",
          "Computer Engineering",
          "Mechanical Engineering",
          "Physics",
          "Chemical Engineering",
        ],
        description:
          "Design and solder low-noise biosignal PCBs, near-infrared optical boards, and 3D-printed wearable enclosures on campus.",
        skillsList: [
          "Circuit & PCB Design",
          "Optical Circuit Design",
          "3D Printing & CAD",
          "3D Modeling",
        ],
        projectIds: ["diy-eeg", "mini-fnirs", "psycopter"],
      },
      {
        id: "software-ml",
        label: "Signal Processing & ML",
        subtitle: "Python filtering and neural classifiers",
        majorTags: [
          "Computer Science",
          "Statistics & Data Science",
          "Mathematics",
          "Applied Mathematics",
          "Physics",
          "Electrical Engineering",
        ],
        description:
          "Clean noisy microvolt EEG recordings in Python, pull out frequency features for SSVEP and drone control, and train models on clinical datasets.",
        skillsList: [
          "Signal Processing",
          "Machine Learning",
          "Model Training & Evaluation",
          "Python Data Analysis",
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
        subtitle: "Firmware, sensors, and live hardware control",
        majorTags: [
          "Computer Engineering",
          "Mechanical Engineering",
          "Electrical Engineering",
          "Computer Science",
          "Physics",
        ],
        description:
          "Write microcontroller firmware to read sensor data reliably and send decoded commands to physical switches or drone controls.",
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
        subtitle: "Human studies, protocols, and data analysis",
        majorTags: [
          "Biopsychology",
          "Psychological & Brain Sciences",
          "Biological Sciences",
          "Physiology",
          "Pharmacology",
          "Biochemistry-Molecular Biology",
        ],
        description:
          "Plan human-subjects study protocols, review neuroscience papers, and analyze pre- and post-session EEG recordings alongside UCSB faculty.",
        skillsList: [
          "Biopsychology & Neuroscience",
          "Human-Subjects Protocols",
          "Literature Review & Study Design",
          "Statistical Analysis",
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
        subtitle: "Articles, podcast episodes, and outreach",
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
          "Explain neurotechnology clearly for students outside the lab. Write project articles, record interviews with UCSB researchers for our podcast, and help run campus outreach.",
        skillsList: [
          "Article Writing & Editing",
          "Podcast Production & Interviews",
          "Science Communication",
          "Visual Design",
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
