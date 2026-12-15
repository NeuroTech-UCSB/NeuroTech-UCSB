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
    "Workshops, statewide conferences, campus outreach, and straight answers about how NeuroTech @ UCSB works.",
  workshopsHeading: "Workshops & learning tracks",
  workshopsIntro:
    "Most members join without having touched an EEG electrode or designed a circuit board before. Our workshops and onboarding sessions focus on practical foundations so students from any major can jump onto a team.",
  workshopAreas: [
    {
      title: "Biosignals & Neuroscience Basics",
      detail:
        "How scalp EEG and near-infrared optical sensors pick up brain activity, what artifacts look like, and how human-subjects experiments are structured.",
    },
    {
      title: "Circuits, PCBs & Wearable CAD",
      detail:
        "Analog amplification, filtering microvolt signals, board layout fundamentals, and 3D-printing comfortable electrode or optical sensor housings.",
    },
    {
      title: "Python Signal Processing & ML",
      detail:
        "Filtering time-series recordings, extracting frequency features, and evaluating classifiers cleanly without overfitting noisy data.",
    },
    {
      title: "Science Writing & Media",
      detail:
        "Turning dense papers and hardware builds into readable articles, visual explainers, and podcast conversations for campus audiences.",
    },
  ],
  eventsHeading: "Events & conferences",
  eventsIntro:
    "Beyond weekly team builds, we connect with other California student neurotech chapters and share hands-on neuroscience activities on campus.",
  campusOutreachTitle: "Campus neuroscience outreach",
  campusOutreachBody:
    "NeuroTech @ UCSB participates in campus events such as Brain Awareness Day at UCSB alongside other student organizations and neuroscience labs, introducing students and local visitors to how brain signals are measured and studied.",
  faqHeading: "Frequently asked questions",
  faqIntro:
    "Common questions from UCSB students looking to join and from faculty or sponsors curious about how the club operates.",
  faqs: [
    {
      question: "Do I need prior engineering or neuroscience experience to join?",
      answer:
        "No. Members come from biopsychology, electrical and computer engineering, computer science, physics, mechanical engineering, data science, and writing. Teams pair newer students with project leads and run hands-on onboarding so you can learn as you build.",
    },
    {
      question: "What are the project teams working on right now?",
      answer:
        "We have six teams spanning custom hardware, brain-computer interfaces, and research: Adaptive BCI Room, DIY EEG, PsyCopter, Mini fNIRS, Catching Seizures, and the Chronic Pain biofeedback study with Dr. Paul Hansma. Most projects are early in their build and research cycle this year.",
    },
    {
      question: "When do applications open?",
      answer:
        "Recruitment typically opens in early fall quarter across project teams, publishing, and officer or intern roles. Follow @neurotech.ucsb on Instagram or reach out to neurotech.ucsb@gmail.com for the latest application dates.",
    },
    {
      question: "Can I contribute if I'm more interested in research, writing, or media?",
      answer:
        "Yes. Biopsychology and neuroscience students help design human-subjects studies and analyze data, while our publishing team writes technical explainers, documents club builds, and produces interviews for the NeuroTech @ UCSB podcast.",
    },
    {
      question: "How can a sponsor, professor, or campus lab collaborate with the club?",
      answer:
        "We welcome hardware and component sponsorships, funding for PCB fabrication and conference travel, guest speakers, and faculty-proposed student research projects. Email us anytime at neurotech.ucsb@gmail.com or use the contact form on our homepage or About page.",
    },
  ],
};
