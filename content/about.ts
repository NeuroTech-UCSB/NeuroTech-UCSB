/**
 * ============================================================================
 * ABOUT PAGE CONTENT — EDIT `/about` COPY HERE
 * ============================================================================
 */

import type { AboutPageContent } from "./types";

export const aboutPageContent: AboutPageContent = {
  heading: "Who we are",
  lead:
    "NeuroTech @ UCSB is a student-run organization at UC Santa Barbara bringing undergraduates from neuroscience, biopsychology, engineering, computer science, and writing together to build hardware, explore brain-computer interfaces, and share what we learn.",
  missionHeading: "Our mission",
  missionBody:
    "Classes at UCSB cover strong neuroscience and strong engineering, mostly in separate buildings. We give students a shared place to work hands-on with biosignals, learn from peers and faculty, and build real technical projects before graduation.",
  mottoShort: "B·M·I",
  mottoFull: "Build · Mentor · Impact",
  pillarsHeading: "How the club works",
  pillars: [
    {
      id: "build",
      code: "B",
      title: "Build",
      description:
        "Six project teams spanning custom EEG circuits, optical fNIRS sensing, SSVEP interfaces, drone control, seizure detection, and faculty-proposed biofeedback research.",
    },
    {
      id: "mentor",
      code: "M",
      title: "Mentor",
      description:
        "Experienced project leads, workshops, and peer guidance help undergraduates from any major pick up hardware, Python signal processing, CAD, and research skills.",
    },
    {
      id: "impact",
      code: "I",
      title: "Impact",
      description:
        "We share what we learn through campus outreach, science communication, and statewide conferences so neurotechnology feels approachable to any student curious about the brain.",
    },
  ],
  whyHeading: "Why we started this club",
  whyIntro:
    "NeuroTech @ UCSB started because undergraduates curious about brain-computer interfaces wanted a place to build and test ideas together on campus.",
  reasons: [
    {
      title: "Bring separate majors into one room",
      body: "Biopsychology and engineering students rarely share lab benches as undergraduates. Our teams pair people studying brain physiology with people designing PCBs, firmware, and machine-learning models.",
    },
    {
      title: "Learn by building real things",
      body: "Reading papers teaches theory, while wiring an amplifier or cleaning a noisy EEG recording teaches what breaks in practice. Project teams give members room to test, debug, and iterate.",
    },
    {
      title: "Connect students with UCSB faculty and peers",
      body: "From faculty-proposed studies like the Chronic Pain biofeedback project to informal mentoring across class years, students learn alongside people doing active work in the field.",
    },
    {
      title: "Give students real work to show",
      body: "Whether a member heads toward graduate research, medical school, hardware engineering, or science media, they leave with concrete projects, code, circuits, or published writeups.",
    },
  ],
  networkHeading: "Part of the NeuroTechX student network",
  networkBody:
    "NeuroTech @ UCSB operates as a student chapter of NeuroTechX, an international non-profit dedicated to open neurotechnology education and community. In California, we also connect with sister student chapters across UC campuses and USC through the California NeuroTech Conference (CNTC).",
  networkUrl: "https://neurotechx.com/",
  networkHighlights: [
    {
      title: "Community",
      detail: "A welcoming campus group for anyone curious about brain science and hardware.",
    },
    {
      title: "Education",
      detail: "Beginner workshops, peer mentoring, articles, and a student-run podcast.",
    },
    {
      title: "Career & Research Prep",
      detail: "Hands-on hardware, software, and human-subjects experience beyond coursework.",
    },
  ],
  partnerHeading: "For sponsors, faculty, and campus labs",
  partnerBody:
    "Because our teams build physical circuits, optical sensors, and biosignal pipelines from scratch, outside support goes directly toward components, fabrication, lab equipment, and conference travel. If you're interested in sponsoring NeuroTech @ UCSB, advising a student team, or speaking at a workshop, reach out using the form below.",
};
