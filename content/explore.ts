/**
 * ============================================================================
 * EXPLORE PAGE CONTENT — EDIT `/explore` COPY & FAQs HERE
 * ============================================================================
 *
 * Conference links (like CNTC) live in `content/navigation.ts` under
 * `conferenceLinks` so officers can add future years in one spot.
 */

import type { ExplorePageContent } from "./types";

export const explorePageContent: ExplorePageContent = {
  heading: "Explore",
  intro:
    "Planned workshops, statewide conferences, campus outreach, and straight answers about how NeuroTech@UCSB works.",
  workshopsHeading: "Workshops are in the works",
  workshopsIntro:
    "Because NeuroTech@UCSB is a newly founded chapter, we haven't hosted our workshop series yet. Over the coming quarters, we plan to launch beginner-friendly sessions covering the topics below so students from any major can pick up hands-on skills.",
  workshopAreas: [
    {
      title: "Biosignals & Neuroscience Basics",
      detail:
        "Planned intro to how scalp EEG and near-infrared optical sensors pick up brain activity, what artifacts look like, and how human-subjects experiments are structured.",
    },
    {
      title: "Circuits, PCBs & Wearable CAD",
      detail:
        "Planned hands-on sessions on analog amplification, filtering microvolt signals, board layout fundamentals, and 3D-printing wearable sensor housings.",
    },
    {
      title: "Python Signal Processing & ML",
      detail:
        "Planned coding walkthroughs on filtering time-series recordings, extracting frequency features, and evaluating classifiers cleanly on noisy data.",
    },
    {
      title: "Science Writing & Media",
      detail:
        "Planned publishing sessions on turning technical papers and hardware builds into readable articles, visual explainers, and podcast conversations.",
    },
  ],
  eventsHeading: "Events & conferences",
  eventsIntro:
    "Beyond weekly team builds, we connect with other California student neurotech chapters and share hands-on neuroscience activities on campus.",
  campusOutreachTitle: "Campus neuroscience outreach",
  campusOutreachBody:
    "NeuroTech@UCSB participates in campus events such as Brain Awareness Day at UCSB alongside other student organizations and neuroscience labs, introducing students and local visitors to how brain signals are measured and studied.",
  faqHeading: "Frequently asked questions",
  faqIntro:
    "Common questions from UCSB students looking to join and from faculty or sponsors curious about how the club operates.",
  faqs: [
    {
      question: "Do I need a specific major or prior experience to join?",
      answer:
        "No. Any UCSB major can join any team—whether you study Biopsychology, Psychological & Brain Sciences, Electrical or Computer Engineering, Computer Science, Physics, Statistics & Data Science, Communication, or something completely unrelated. Teams pair newer members with project leads so you can learn as you build.",
    },
    {
      question: "What are the project teams working on right now?",
      answer:
        "We have six teams spanning custom hardware, brain-computer interfaces, and research: Adaptive BCI Room, DIY EEG, PsyCopter, Mini fNIRS, Catching Seizures, and the Chronic Pain biofeedback study with Dr. Paul Hansma. Most projects are early in their build and research cycle this year.",
    },
    {
      question: "When do applications open?",
      answer:
        "Applications for this academic year have closed—recruitment will reopen next fall quarter across project teams, publishing, internships, and officer roles. Follow @neurotech.ucsb on Instagram or email neurotech.ucsb@gmail.com to stay posted on dates.",
    },
    {
      question: "Can I contribute if I'm more interested in research, writing, or media?",
      answer:
        "Yes. Students interested in research help design human-subjects studies and analyze EEG data, while our publishing team writes plain-language explainers, documents club builds, and produces interviews for the NeuroTech@UCSB podcast.",
    },
    {
      question: "How can a sponsor, professor, or campus lab collaborate with the club?",
      answer:
        "We welcome hardware and component sponsorships, funding for PCB fabrication and conference travel, guest speakers, and faculty-proposed student research projects. Email us anytime at neurotech.ucsb@gmail.com or use the contact form on our homepage or About page.",
    },
  ],
};
