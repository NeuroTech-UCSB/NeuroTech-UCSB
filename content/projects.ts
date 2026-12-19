/**
 * ============================================================================
 * PROJECTS CONTENT — EDIT ALL SIX PROJECT PAGES HERE
 * ============================================================================
 *
 * This single file powers:
 *   1. The Homepage "See what we're building" cards & `/projects` overview
 *   2. All six individual project pages (`/projects/<slug>`)
 *
 * - `shortSummary` is the short plain-English hook shown on project cards.
 * - `overviewParagraphs` & `howItWorksBody` give the full technical breakdown
 *   once someone clicks into the project page.
 */

import type { ProjectsCatalogContent } from "./types";

export const projectsCatalogContent: ProjectsCatalogContent = {
  heading: "Projects",
  intro:
    "Six student-led teams at UC Santa Barbara exploring custom brain-sensing hardware, hands-free interfaces, optical sensing, machine learning, and faculty-proposed research.",
  projects: [
    {
      slug: "adaptive-bci-room",
      title: "Adaptive BCI Room",
      shortTag: "SSVEP · Brain-Computer Interface",
      category: "bci",
      categoryLabel: "BCI & Control",
      accentTone: "gold",
      waveStyle: "ssvep",
      shortSummary:
        "Exploring how looking at a flashing light could turn a lamp or fan on and off using only your brainwaves.",
      overviewParagraphs: [
        "Adaptive BCI Room is investigating steady-state visual evoked potentials (SSVEP), a brain-computer interface approach where a person wearing an EEG headset focuses on a light pulsing at a specific frequency.",
        "For example, an SSVEP interface could let someone switch a lamp, fan, or speaker on or off by looking toward a flashing light placed next to it. Right now, the team is focusing on the EEG signal processing, embedded firmware, and classification methods behind that concept.",
      ],
      howItWorksHeading: "How the SSVEP concept works",
      howItWorksBody: [
        "When someone looks steadily at a visual stimulus flashing at a constant rate, electrical activity in the visual cortex tends to oscillate at that same frequency. By filtering incoming EEG signals and checking which frequency stands out, software can infer which target the user is attending to.",
        "Turning that principle into dependable control requires clean signal acquisition, artifact rejection, and firmware that maps classified outputs to a physical or simulated action.",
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
      accentTone: "cyan",
      waveStyle: "analog",
      shortSummary:
        "Commercial EEG headsets cost thousands—so we're designing and building our own brain-sensing headset from scratch.",
      overviewParagraphs: [
        "Research-grade commercial EEG headsets often cost hundreds or thousands of dollars, which limits how many student teams can run hardware experiments at once. DIY EEG exists to lower that barrier.",
        "The team is working through the full hardware cycle: mechanical headset framing in CAD, custom analog amplification and filtering circuits, embedded firmware for digital readout, and bench testing on real biosignals.",
      ],
      howItWorksHeading: "What goes into building an EEG from scratch",
      howItWorksBody: [
        "Scalp EEG signals live in the microvolt range, far smaller than ambient electrical noise from power lines and muscle movement. A usable headset has to place electrodes consistently, amplify faint voltage changes cleanly, and filter out interference before digitizing the signal.",
        "Students on this team split across circuit and PCB design, 3D printing and mechanical fit, embedded firmware, and signal analysis so each piece can be tested and iterated together.",
      ],
      skills: [
        "Circuit / PCB Design",
        "Embedded Firmware",
        "Signal Processing",
        "3D Printing / CAD",
      ],
      contextItems: [
        { label: "Focus Area", value: "Hardware & Sensing" },
        {
          label: "Goal",
          value: "Accessible, student-built EEG hardware for club teams",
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
      accentTone: "gold",
      waveStyle: "flight",
      shortSummary:
        "Teaching a quadcopter to respond to real brain and muscle signals instead of a handheld controller.",
      overviewParagraphs: [
        "PsyCopter continues our club's brain- and human-computer interface drone project. The team works on translating neural and muscular inputs into stable, intentional flight commands.",
        "Because safe drone control leaves very little margin for noisy predictions, the work brings together biosignal acquisition, machine learning, 3D modeling, embedded firmware, and simulation testing before live flight trials.",
      ],
      howItWorksHeading: "From biosignals to flight commands",
      howItWorksBody: [
        "Raw EEG and muscle recordings are noisy and vary from person to person. The software side focuses on cleaning incoming streams, extracting repeatable features, and training classifiers that separate intentional commands from baseline activity.",
        "On the control side, students test command mappings in simulation and hardware setups so flight behavior remains predictable and safely supervised.",
      ],
      skills: [
        "Embedded Firmware",
        "ML Implementation",
        "3D Modelling",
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
      accentTone: "cyan",
      waveStyle: "optical",
      shortSummary:
        "Using gentle near-infrared light to read brain activity through a low-cost wearable sensor.",
      overviewParagraphs: [
        "While EEG measures electrical activity across the scalp, functional near-infrared spectroscopy (fNIRS) uses near-infrared light to track relative blood-oxygenation changes linked to cortical activity. Mini fNIRS explores how to build a compact, affordable optical sensor for student experiments.",
        "The team combines optical circuit design, analog front-end hardware, and Python signal processing to measure returning light intensity and separate shallow scalp signals from deeper cortical readings.",
      ],
      howItWorksHeading: "How optical brain sensing works",
      howItWorksBody: [
        "Near-infrared light passes through skin and skull tissue, where oxygenated and deoxygenated hemoglobin absorb different wavelengths at different rates. Measuring how much light returns to a detector a short distance away reveals relative hemodynamic changes over time.",
        "Students on Mini fNIRS work on emitter and detector geometry, low-noise circuit boards, and Python analysis pipelines to interpret those optical signals.",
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
      accentTone: "cobalt",
      waveStyle: "clinical",
      shortSummary:
        "Training neural networks to spot abnormal brainwave patterns as early as possible on clinical EEG recordings.",
      overviewParagraphs: [
        "Catching Seizures is a student research group studying how early machine learning and time-frequency signal analysis can identify abnormal EEG patterns.",
        "This team works primarily with clinical EEG datasets, literature review, preprocessing pipelines, and model evaluation using convolutional neural networks (CNNs) and related methods.",
      ],
      howItWorksHeading: "Research question & approach",
      howItWorksBody: [
        "The central question guiding the team is straightforward: how early can abnormal EEG data be distinguished from normal baseline recordings using CNNs and signal-processing methods?",
        "Members practice cleaning multi-channel EEG recordings, reviewing published seizure-detection benchmarks, and testing how different windowing and classification architectures behave on real datasets.",
      ],
      skills: [
        "Machine Learning",
        "Signal Processing",
        "Conducting Research",
      ],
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
      accentTone: "cobalt",
      waveStyle: "biofeedback",
      shortSummary:
        "Testing with UCSB Prof. Emeritus Dr. Paul Hansma whether a handheld biofeedback device leaves a measurable shift in EEG brainwaves.",
      overviewParagraphs: [
        "Proposed by UCSB Physics Professor Emeritus Dr. Paul Hansma, this interdisciplinary project brings students into human-subjects biofeedback research around chronic pain.",
        "Dr. Hansma developed the CalmWand, a handheld biofeedback tool aimed at helping users calm nervous-system stress responses. The club's student team is studying whether EEG recordings capture measurable brain-wave changes before and after a CalmWand session.",
      ],
      howItWorksHeading: "What the student team studies",
      howItWorksBody: [
        "The team's core research question asks whether there is a measurable shift in EEG activity when comparing baseline recordings taken before using the CalmWand with recordings taken afterward.",
        "Students gain experience with human-subjects research methods, EEG data collection, spectral signal processing, and statistical analysis with faculty guidance.",
      ],
      skills: [
        "Data Analysis",
        "Human Subjects Research",
        "Signal Processing",
      ],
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
