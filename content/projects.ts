/**
 * ============================================================================
 * PROJECTS CONTENT — EDIT ALL SIX PROJECT PAGES HERE
 * ============================================================================
 *
 * This single file powers:
 *   1. The Homepage "See what we're building" cards and `/projects` directory
 *   2. All six individual project pages (`/projects/<slug>`)
 *
 * - `shortSummary` is the short 1-sentence hook shown on project cards.
 * - `overviewParagraphs` & `howItWorksBody` give the full technical breakdown
 *   once someone clicks into a project page.
 */

import type { ProjectsCatalogContent } from "./types";

export const projectsCatalogContent: ProjectsCatalogContent = {
  heading: "Projects",
  intro:
    "Six student teams at UC Santa Barbara working on custom brain-sensing hardware, hands-free interfaces, optical sensors, machine learning, and faculty research.",
  projects: [
    {
      slug: "adaptive-bci-room",
      title: "Adaptive BCI Room",
      shortTag: "SSVEP · Brain-Computer Interface",
      category: "bci",
      categoryLabel: "BCI & Control",
      accentColor: "gold",
      diagramType: "ssvep",
      shortSummary:
        "Exploring how looking at a flashing light could switch a lamp or fan on and off using only your brainwaves",
      overviewParagraphs: [
        "Adaptive BCI Room studies steady-state visual evoked potentials (SSVEP), a brain-computer interface method where someone wearing an EEG headset focuses on a light flashing at a fixed rate.",
        "As an example application, an SSVEP system could let a person turn a lamp, fan, or speaker on or off just by looking at a flashing light placed next to it. Right now, the team is focused on the EEG signal processing, embedded firmware, and classification methods behind that idea.",
      ],
      howItWorksHeading: "How the SSVEP concept works",
      howItWorksBody: [
        "When you look steadily at a light pulsing at a constant frequency, electrical activity in your visual cortex tends to oscillate at that same frequency. By filtering the incoming EEG stream and checking which frequency spikes, software can infer which target you are looking at.",
        "Making that reliable takes clean electrode contact, noise filtering, and firmware that maps classified outputs to a physical or simulated switch.",
      ],
      scopeNote:
        "Controlling room devices is an example application of SSVEP, not a finished hardware system or medical device built by the team.",
      skills: [
        "Embedded Firmware",
        "Signal Processing",
        "Machine Learning",
        "Neuro Research",
      ],
      contextItems: [
        { label: "Focus Area", value: "BCI & Control" },
        { label: "Core Method", value: "EEG & SSVEP frequency matching" },
        {
          label: "Who Can Join",
          value:
            "Open to all UCSB majors (common overlap: EE, CE, CS, Biopsychology, Psychological & Brain Sciences)",
        },
      ],
      imageSrc: null,
    },
    {
      slug: "diy-eeg",
      title: "DIY EEG",
      shortTag: "Open Hardware · Custom Headset",
      category: "hardware",
      categoryLabel: "Hardware & Sensing",
      accentColor: "cyan",
      diagramType: "analog",
      shortSummary:
        "Commercial EEG headsets cost thousands, so we're designing and building our own brain-sensing headset from scratch",
      overviewParagraphs: [
        "Research-grade EEG headsets often cost hundreds or thousands of dollars, which limits how many student teams can run hardware experiments at once. We started DIY EEG to build a lower-cost headset ourselves.",
        "The team works through the full hardware cycle: mechanical headset framing in CAD, custom analog amplification and filtering boards, embedded firmware for digital readout, and bench testing on real signals.",
      ],
      howItWorksHeading: "What goes into building an EEG from scratch",
      howItWorksBody: [
        "Scalp EEG signals sit in the microvolt range, far weaker than electrical noise from wall outlets and muscle movement. A working headset needs steady electrode contact, clean amplification, and filtering before digitizing the signal.",
        "Students split across circuit and PCB design, 3D printing and mechanical fit, embedded firmware, and signal analysis so each part can be tested together.",
      ],
      skills: [
        "Circuit & PCB Design",
        "Embedded Firmware",
        "Signal Processing",
        "3D Printing & CAD",
      ],
      contextItems: [
        { label: "Focus Area", value: "Hardware & Sensing" },
        {
          label: "Goal",
          value: "Affordable, student-built EEG hardware for club teams",
        },
        {
          label: "Who Can Join",
          value:
            "Open to all UCSB majors (common overlap: Electrical, Mechanical & Computer Engineering, Physics, CS)",
        },
      ],
      imageSrc: null,
    },
    {
      slug: "psycopter",
      title: "PsyCopter",
      shortTag: "BCI / HCI · Drone Control",
      category: "bci",
      categoryLabel: "BCI & Control",
      accentColor: "gold",
      diagramType: "flight",
      shortSummary:
        "Training a quadcopter to respond to brain and muscle signals instead of a handheld controller",
      overviewParagraphs: [
        "PsyCopter continues our club's brain- and human-computer interface drone project. The team translates neural and muscle recordings into predictable flight commands.",
        "Because flying hardware leaves little room for false triggers, the group combines biosignal acquisition, machine learning, 3D modeling, embedded firmware, and simulation testing before live flight trials.",
      ],
      howItWorksHeading: "From biosignals to flight commands",
      howItWorksBody: [
        "Raw EEG and muscle recordings are noisy and differ from person to person. On the software side, students clean incoming streams, extract repeatable features, and train classifiers to separate intentional commands from resting activity.",
        "On the control side, the team tests command mappings in simulation and supervised bench setups so flight behavior stays steady and safe.",
      ],
      skills: [
        "Embedded Firmware",
        "ML Implementation",
        "3D Modeling",
        "Simulation & Testing",
      ],
      contextItems: [
        { label: "Focus Area", value: "BCI & Control" },
        {
          label: "Core Pipeline",
          value: "Biosignal acquisition, ML classification, flight control",
        },
        {
          label: "Who Can Join",
          value:
            "Open to all UCSB majors (common overlap: Computer Science, Mechanical & Computer Engineering, Physics)",
        },
      ],
      imageSrc: null,
    },
    {
      slug: "mini-fnirs",
      title: "Mini fNIRS",
      shortTag: "Optical Sensing · Wearable",
      category: "hardware",
      categoryLabel: "Hardware & Sensing",
      accentColor: "cyan",
      diagramType: "optical",
      shortSummary:
        "Using near-infrared light to track brain blood-oxygen changes with a low-cost wearable sensor",
      overviewParagraphs: [
        "While EEG measures electrical activity across the scalp, functional near-infrared spectroscopy (fNIRS) uses near-infrared light to track relative blood-oxygenation changes tied to cortical activity. Mini fNIRS aims to build a compact, low-cost optical sensor for student experiments.",
        "The team combines optical circuit design, analog front-end boards, and Python signal processing to measure returning light intensity and separate shallow scalp signals from deeper cortical readings.",
      ],
      howItWorksHeading: "How optical brain sensing works",
      howItWorksBody: [
        "Near-infrared light passes through skin and skull tissue, where oxygenated and deoxygenated hemoglobin absorb different wavelengths at different rates. Measuring how much light reaches a nearby detector reveals relative blood-oxygen shifts over time.",
        "Students on Mini fNIRS work on emitter and detector spacing, low-noise circuit boards, and Python pipelines to read those optical measurements.",
      ],
      skills: [
        "Signal Processing",
        "Optical Circuit Design",
        "Circuit Design",
        "Python",
      ],
      contextItems: [
        { label: "Focus Area", value: "Hardware & Sensing" },
        {
          label: "Modality",
          value: "Functional Near-Infrared Spectroscopy (fNIRS)",
        },
        {
          label: "Who Can Join",
          value:
            "Open to all UCSB majors (common overlap: Electrical Engineering, Physics, Computer Science, Biopsychology)",
        },
      ],
      imageSrc: null,
    },
    {
      slug: "catching-seizures",
      title: "Catching Seizures",
      shortTag: "Deep Learning · Clinical EEG",
      category: "research",
      categoryLabel: "Clinical & Research",
      accentColor: "cobalt",
      diagramType: "clinical",
      shortSummary:
        "Training neural networks to spot abnormal brainwave patterns as early as possible on clinical EEG datasets",
      overviewParagraphs: [
        "Catching Seizures is a student research group studying how early machine learning and time-frequency signal analysis can detect abnormal EEG patterns.",
        "Members work primarily with clinical EEG datasets, published benchmarks, preprocessing pipelines, and convolutional neural networks (CNNs).",
      ],
      howItWorksHeading: "Research question & approach",
      howItWorksBody: [
        "The team asks how early abnormal EEG activity can be separated from normal baseline recordings using CNNs and signal-processing methods.",
        "Students clean multi-channel EEG recordings, review published seizure-detection papers, and test how different window sizes and model architectures perform on clinical data.",
      ],
      skills: ["Machine Learning", "Signal Processing", "Conducting Research"],
      contextItems: [
        { label: "Focus Area", value: "Clinical & Research" },
        {
          label: "Research Question",
          value: "Early detection of abnormal EEG activity with CNNs",
        },
        {
          label: "Who Can Join",
          value:
            "Open to all UCSB majors (common overlap: Statistics & Data Science, CS, Biopsychology, Applied Mathematics)",
        },
      ],
      imageSrc: null,
    },
    {
      slug: "chronic-pain",
      title: "Chronic Pain Project",
      shortTag: "Faculty Study · EEG Biofeedback",
      category: "research",
      categoryLabel: "Clinical & Research",
      accentColor: "cobalt",
      diagramType: "biofeedback",
      shortSummary:
        "Testing with UCSB Prof. Emeritus Dr. Paul Hansma whether a handheld biofeedback tool shifts EEG brainwaves",
      overviewParagraphs: [
        "Proposed by UCSB Physics Professor Emeritus Dr. Paul Hansma, this study involves student researchers in human-subjects biofeedback work around chronic pain.",
        "Dr. Hansma developed the CalmWand, a handheld biofeedback device aimed at helping users calm stress responses. Our student team is testing whether EEG recordings show measurable shifts before and after a CalmWand session.",
      ],
      howItWorksHeading: "What the student team studies",
      howItWorksBody: [
        "The study compares baseline EEG recordings taken before using the CalmWand with recordings taken afterward to look for measurable changes.",
        "Students practice human-subjects research methods, EEG data collection, spectral signal processing, and statistical analysis with faculty guidance.",
      ],
      skills: ["Data Analysis", "Human-Subjects Research", "Signal Processing"],
      contextItems: [
        { label: "Focus Area", value: "Clinical & Research" },
        {
          label: "Faculty Proposer",
          value: "Dr. Paul Hansma (Professor Emeritus of Physics, UCSB)",
        },
        {
          label: "Who Can Join",
          value:
            "Open to all UCSB majors (common overlap: Biopsychology, Psychological & Brain Sciences, Physiology, Statistics & Data Science, Physics)",
        },
      ],
      imageSrc: null,
    },
  ],
};
