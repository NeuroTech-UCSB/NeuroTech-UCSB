/**
 * ============================================================================
 * EXPLORE PAGE TEXT — EDIT `/explore` COPY & FAQs HERE
 * ============================================================================
 *
 * Conference links (such as CNTC) live in `content/navigation.ts` under
 * `conferenceLinks` so officers can add future years in one spot.
 */

import type { ExplorePageContent } from "./types";

export const explorePageContent: ExplorePageContent = {
  heading: "Explore",
  intro:
    "Planned beginner workshops, California student conferences, campus outreach, and answers to common questions.",
  workshopsHeading: "Planned workshops",
  workshopsIntro:
    "Because our chapter is still new, we haven't hosted a workshop series yet. Over the coming quarters, we plan to run beginner sessions on the topics below so students from any major can learn the basics.",
  workshopAreas: [
    {
      title: "Biosignals & Neuroscience Basics",
      detail:
        "Planned intro to how scalp EEG and near-infrared optical sensors record brain activity, what noise and artifacts look like, and how human-subjects experiments work.",
    },
    {
      title: "Circuits, PCBs & Wearable CAD",
      detail:
        "Planned lab sessions covering analog amplification, filtering microvolt signals, circuit board layout, and 3D-printing wearable housings.",
    },
    {
      title: "Python Signal Processing & ML",
      detail:
        "Planned coding walkthroughs on filtering time-series recordings, extracting frequency features, and testing classifiers on noisy data.",
    },
    {
      title: "Science Writing & Media",
      detail:
        "Planned publishing sessions on turning research papers and hardware builds into readable articles, diagrams, and podcast episodes.",
    },
  ],
  eventsHeading: "Events & conferences",
  eventsIntro:
    "Outside weekly project meetings, we connect with other California student neurotech chapters and run hands-on demos on campus.",
  campusOutreachTitle: "Campus neuroscience outreach",
  campusOutreachBody:
    "NeuroTech@UCSB joins campus events such as Brain Awareness Day at UCSB alongside other student groups and neuroscience labs, showing students and local visitors how brain signals are measured.",
  faqHeading: "Frequently asked questions",
  faqIntro:
    "Common questions from UCSB students interested in joining and from faculty or sponsors learning how the club works.",
  faqs: [
    {
      question: "Do I need a specific major or prior experience to join?",
      answer:
        "No. Any UCSB major can join any team, whether you study Biopsychology, Psychological & Brain Sciences, Electrical or Computer Engineering, Computer Science, Physics, Statistics & Data Science, Communication, or anything else. Teams pair newer members with project leads so you learn as you go.",
    },
    {
      question: "What are the project teams working on right now?",
      answer:
        "We have six teams across hardware, brain-computer interfaces, and research: Adaptive BCI Room, DIY EEG, PsyCopter, Mini fNIRS, Catching Seizures, and the Chronic Pain biofeedback study with Dr. Paul Hansma. Most teams are early in their build and research cycle this year.",
    },
    {
      question: "When do applications open?",
      answer:
        "Applications for this school year are closed. Recruitment reopens next fall quarter for project teams, publishing, internships, and officer roles. Follow @neurotech.ucsb on Instagram or email neurotech.ucsb@gmail.com for exact dates.",
    },
    {
      question:
        "Can I contribute if I'm more interested in research, writing, or media?",
      answer:
        "Yes. Research-focused students help design human-subjects studies and analyze EEG recordings, while our publishing team writes technical explainers, documents club builds, and records interviews for the NeuroTech@UCSB podcast.",
    },
    {
      question:
        "How can a sponsor, professor, or campus lab collaborate with the club?",
      answer:
        "We welcome parts and hardware sponsorships, funding for PCB fabrication and conference travel, guest speakers, and faculty-proposed student projects. Email neurotech.ucsb@gmail.com anytime or use the contact form at the bottom of the homepage or About page.",
    },
  ],
};
