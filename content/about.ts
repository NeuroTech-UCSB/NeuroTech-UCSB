/**
 * ============================================================================
 * ABOUT PAGE TEXT — EDIT `/about` COPY HERE
 * ============================================================================
 */

import type { AboutPageContent } from "./types";

export const aboutPageContent: AboutPageContent = {
  heading: "Who we are",
  intro:
    "NeuroTech@UCSB is a student-run club at UC Santa Barbara. Undergraduates from neuroscience, engineering, computer science, and writing work together here to build hardware, test brain-computer interfaces, and share what we learn.",
  missionHeading: "Our mission",
  missionBody:
    "Students interested in neuroscience and engineering rarely get to work on the same projects as undergraduates. We started a shared campus space to learn from each other, record real biosignals, and build neurotechnology before graduation.",
  mottoShort: "B·M·I",
  mottoFull: "Build · Mentor · Impact",
  pillarsHeading: "How the club works",
  pillars: [
    {
      id: "build",
      code: "B",
      title: "Build",
      description:
        "Six student teams working on custom EEG circuits, optical fNIRS sensors, SSVEP interfaces, drone control, seizure detection, and faculty-proposed biofeedback research.",
    },
    {
      id: "mentor",
      code: "M",
      title: "Mentor",
      description:
        "Project leads and peer mentoring help students from any UCSB major pick up hardware design, Python signal processing, CAD, and research methods.",
    },
    {
      id: "impact",
      code: "I",
      title: "Impact",
      description:
        "We share our work through campus outreach, science writing, and California student conferences so anyone curious about the brain has a way in.",
    },
  ],
  whyHeading: "Why we started this club",
  whyIntro:
    "Undergraduates curious about brain-computer interfaces wanted a place at UCSB to build and test ideas together.",
  reasons: [
    {
      title: "Mix majors on the same team",
      body: "Biopsychology and engineering students rarely share lab benches as undergrads. Our teams pair students studying brain physiology with students designing PCBs, firmware, and machine-learning models.",
    },
    {
      title: "Learn what breaks in practice",
      body: "Classes and papers cover theory, while wiring an amplifier or cleaning a noisy EEG recording teaches you how hardware behaves in the real world. Teams give members room to test, debug, and rebuild.",
    },
    {
      title: "Work alongside UCSB faculty and peers",
      body: "From faculty-proposed studies like the Chronic Pain biofeedback project to mentoring across class years, students work with people actively researching the field.",
    },
    {
      title: "Leave with work you built",
      body: "Members walk away with circuits, code, study data, or published articles they made themselves, whether they head toward grad school, med school, hardware engineering, or science media.",
    },
  ],
  networkHeading: "Part of the NeuroTechX student network",
  networkBody:
    "NeuroTech@UCSB is a student chapter of NeuroTechX, an international non-profit focused on open neurotechnology education. In California, we also connect with student chapters across the UCs and USC at the California NeuroTech Conference (CNTC).",
  networkUrl: "https://neurotechx.com/",
  networkHighlights: [
    {
      title: "Community",
      detail:
        "A campus group open to anyone curious about brain science and neural hardware.",
    },
    {
      title: "Education",
      detail:
        "Peer mentoring, planned beginner workshops, student articles, and a club podcast.",
    },
    {
      title: "Research & career prep",
      detail:
        "Hands-on hardware, software, and human-subjects experience outside regular coursework.",
    },
  ],
  partnerHeading: "For sponsors, faculty, and campus labs",
  partnerBody:
    "Our teams build physical circuits, optical sensors, and biosignal software from scratch. Support goes straight to parts, PCB fabrication, lab gear, and conference travel. If you want to sponsor NeuroTech@UCSB, advise a student team, or speak at a session, reach out using the form below.",
};
