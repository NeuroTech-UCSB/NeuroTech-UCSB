/**
 * ============================================================================
 * HOMEPAGE CONTENT — EDIT ALL HOMEPAGE TEXT & PROJECTS HERE
 * ============================================================================
 *
 * Change any string below and save — your local page updates immediately.
 * Copy can be swapped by the club president at any time (and later via Sanity).
 */

import type { HomepageContent } from "./types";

export const homepageContent: HomepageContent = {
  hero: {
    brandPrimary: "NeuroTech",
    brandSecondary: "@ UCSB",
    tagline:
      "Undergraduates at UC Santa Barbara building custom EEG headsets, brain-computer interfaces, optical brain sensors, and clinical neuroscience tools.",
    primaryCtaLabel: "See What We're Building",
    primaryCtaHref: "#building",
    bottomLine: "UC Santa Barbara · Student Neurotechnology",
  },

  whatWeDo: {
    tickerItems: [
      "EEG HARDWARE",
      "SSVEP INTERFACES",
      "OPTICAL fNIRS",
      "EMBEDDED FIRMWARE",
      "SIGNAL PROCESSING",
      "SEIZURE DETECTION",
      "BIOFEEDBACK RESEARCH",
    ],
    mottoShort: "B·M·I",
    mottoFull: "Build · Mentor · Impact",
    heading: "Real biosignals. Student-built hardware.",
    body:
      "NeuroTech @ UCSB is a student-run engineering and neuroscience club where undergraduates design PCBs, train signal-decoding models, and partner with UCSB faculty on hands-on brain-computer interface projects.",
    pillars: [
      {
        id: "build",
        code: "B",
        title: "Build",
        description:
          "Six active student teams designing custom EEG circuits, wearable near-infrared sensors, SSVEP room controllers, and BCI flight pipelines.",
      },
      {
        id: "mentor",
        code: "M",
        title: "Mentor",
        description:
          "Project leads and workshops walk new members from zero hardware or signal-processing background into contributing directly on a team.",
      },
      {
        id: "impact",
        code: "I",
        title: "Impact",
        description:
          "Focusing on practical assistive technology, accessible open-source hardware, faculty-advised research, and statewide student conferences.",
      },
    ],
  },

  projectsSpotlight: {
    heading: "See what we're building",
    body:
      "Six active NeuroTech @ UCSB teams working across custom neural hardware, assistive brain-computer interfaces, machine learning, and clinical biofeedback.",
    viewAllLabel: "Project pages coming soon",
    viewAllHref: "/projects",
    projects: [
      {
        id: "adaptive-bci-room",
        imageSrc: null,
        imageAlt:
          "System diagram of Adaptive BCI Room showing an 8-channel EEG wearer connected to four frequency-tagged room devices",
        schematicVariant: "bci-room",
        title: "Adaptive BCI Room",
        shortTag: "SSVEP · Assistive BCI",
        skills: "Embedded Firmware · Signal Processing · Machine Learning · Neuro Research",
        summary:
          "Wearers use an 8-channel EEG headset to turn everyday room devices on or off — including a lamp (8 Hz), fan (10 Hz), call-nurse button (12 Hz), and speaker (15 Hz). Each object sits beside a light flickering at a distinct frequency; when the user focuses on it, their visual cortex brain waves entrain to that frequency (SSVEP) and trigger the matching device, supporting greater home independence for people with ALS and paralysis.",
        diagramFooter: "8-ch EEG · SSVEP Frequency Tagging (8–15 Hz)",
        href: "/projects/adaptive-bci-room",
      },
      {
        id: "diy-eeg",
        imageSrc: null,
        imageAlt:
          "Block schematic of the DIY EEG headset pipeline from scalp electrodes through amplifier and filter PCBs to digital capture",
        schematicVariant: "diy-eeg",
        title: "DIY EEG",
        shortTag: "Open Hardware · Custom PCB",
        skills: "Circuit / PCB Design · Embedded Firmware · Signal Processing · 3D Printing / CAD",
        summary:
          "Commercial EEG headsets are expensive, so we are designing, building, and testing NeuroTech @ UCSB's first EEG headset completely from scratch — from 3D-printed electrode frames and analog amplifier/filter PCBs to embedded firmware and live brain-signal testing.",
        diagramFooter: "Scalp Electrodes → Analog Front-End PCB → ADC + Firmware",
        href: "/projects/diy-eeg",
      },
      {
        id: "psycopter",
        imageSrc: null,
        imageAlt:
          "Closed-loop BCI/HCI pipeline diagram for PsyCopter translating EEG and muscle signals into quadcopter flight controls",
        schematicVariant: "drone",
        title: "PsyCopter",
        shortTag: "BCI / HCI · Drone Control",
        skills: "Embedded Firmware · ML Implementation · 3D Modelling · Simulation & Testing",
        summary:
          "Builds a full closed-loop BCI/HCI pipeline — from EEG and muscle signal acquisition, preprocessing, and feature extraction to real-time classification — translating human neural and muscular intent into controlled quadcopter flight commands.",
        diagramFooter: "EEG/EMG Acquisition → Feature Extraction → Flight Telemetry",
        href: "/projects/psycopter",
      },
      {
        id: "mini-fnirs",
        imageSrc: null,
        imageAlt:
          "Optical path diagram for Mini fNIRS showing near-infrared light traveling through short- and long-separation channels across cortex",
        schematicVariant: "optical",
        title: "Mini fNIRS",
        shortTag: "Optical Sensing · Wearable",
        skills: "Signal Processing · Optical Circuit Design · Circuit Design · Python",
        summary:
          "Develops a low-cost, wearable functional Near-Infrared Spectroscopy (fNIRS) optical sensor using short-separation (~1 cm) and long-separation (~3 cm) source-detector channels to measure relative changes in cortical brain oxygenation using near-infrared light.",
        diagramFooter: "Near-Infrared Emitter → 1 cm & 3 cm Channels → Cortex Oxygenation",
        href: "/projects/mini-fnirs",
      },
      {
        id: "catching-seizures",
        imageSrc: null,
        imageAlt:
          "EEG waveform analysis diagram for Catching Seizures comparing preictal, ictal, and postictal activity detected by CNN models",
        schematicVariant: "seizures",
        title: "Catching Seizures",
        shortTag: "Deep Learning · Clinical EEG",
        skills: "Machine Learning · Signal Processing · Conducting Research",
        summary:
          "Investigates how early abnormal preictal and ictal EEG activity can be detected using Convolutional Neural Networks (CNNs) and time-frequency signal processing across multi-channel clinical recordings.",
        diagramFooter: "Preictal Window → CNN Classifier → Early Seizure Detection",
        href: "/projects/catching-seizures",
      },
      {
        id: "chronic-pain-project",
        imageSrc: null,
        imageAlt:
          "Study flow diagram for the Chronic Pain Project comparing baseline and post-session EEG before and after CalmWand biofeedback",
        schematicVariant: "chronic-pain",
        title: "Chronic Pain Project",
        shortTag: "Faculty Study · Biofeedback",
        skills: "Data Analysis · Human Subjects Research · Signal Processing",
        summary:
          "Interdisciplinary biofeedback study proposed by UCSB Physics Professor Emeritus Dr. Paul Hansma, whose research explores nervous-system-calming biofeedback for chronic pain. The student team investigates whether EEG brain wave activity shows measurable changes before and after using his handheld CalmWand biofeedback device.",
        diagramFooter: "Baseline EEG → CalmWand Session → Pre/Post Spectral Analysis",
        href: "/projects/chronic-pain",
      },
    ],
  },

  disciplines: {
    heading: "Built across every major",
    body:
      "You don't need a lab background to start building neurotech. Select a discipline below to see the exact skills we practice and which active teams use them.",
    tracks: [
      {
        id: "hardware",
        label: "Hardware & Circuits",
        majors: "Electrical Engineering · Computer Engineering · Physics · ME",
        description:
          "Design custom low-noise biosignal PCBs, optical near-infrared emitter/detector boards, and 3D-printed wearable headset enclosures from scratch.",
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
          "Filter noisy microvolt brain waves in Python, extract frequency features for SSVEP and flight control, and train CNN classifiers on abnormal EEG recordings.",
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
          "Write real-time microcontroller firmware that streams biosignal packets reliably and translates decoded intent into physical room switches and drone actuation.",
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
        label: "Neuroscience & Research",
        majors: "Biopsychology · Neuroscience · Biology · Cognitive Science",
        description:
          "Design human-subjects testing protocols, analyze pre/post biofeedback EEG sessions with UCSB faculty, and bridge experimental neuroscience with engineering teams.",
        skillsList: [
          "Neuro Research",
          "Human Subjects Research",
          "Conducting Research",
          "Data Analysis",
        ],
        projectIds: [
          "chronic-pain-project",
          "catching-seizures",
          "adaptive-bci-room",
        ],
      },
    ],
  },
};
