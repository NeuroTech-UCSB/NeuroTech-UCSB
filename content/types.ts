/**
 * ============================================================================
 * CONTENT TYPES — Shared data shapes for NeuroTech@UCSB
 * ============================================================================
 */

export type ApplicationStatus = "unconfirmed" | "open" | "closed";

export type ProjectAccentTone = "cyan" | "gold" | "cobalt";

export type ProjectCategory = "hardware" | "bci" | "research";

export type ProjectWaveStyle =
  | "ssvep"
  | "analog"
  | "flight"
  | "optical"
  | "clinical"
  | "biofeedback";

export interface ConferenceLink {
  id: string;
  label: string;
  href: string;
  note?: string;
  order: number;
  visible: boolean;
  isExternal: boolean;
}

export interface NavChildItem {
  label: string;
  href: string;
  description?: string;
  isExternal?: boolean;
  /** Optional subtle highlight for an overview item like "All Projects" */
  isOverview?: boolean;
}

export interface NavGroup {
  id: "about" | "projects" | "explore" | "publishing";
  label: string;
  href?: string;
  /** True when this nav item navigates directly instead of opening a dropdown */
  isDirectLink?: boolean;
  items: NavChildItem[];
}

export interface ApplicationFormTrack {
  id: string;
  label: string;
  summary: string;
  /** Paste a Google Form link (standard `/viewform` or embedded `?embedded=true` URL) */
  formUrl: string | null;
  open: boolean;
}

export interface ApplicationSettings {
  status: ApplicationStatus;
  formUrl: string | null;
  returnTiming: string | null;
  headline: string;
  body: string;
  openButtonLabel: string;
  fallbackButtonLabel: string;
  /** Multiple role-specific Google Forms shown in tabs on `/apply` when recruitment is open */
  forms?: ApplicationFormTrack[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle?: string;
  href: string | null;
  confirmed: boolean;
  pendingNote?: string;
}

export interface SiteSettings {
  clubName: string;
  shortName: string;
  university: string;
  contactEmail: string | null;
  contactPendingNote: string;
  newsletterUrl: string | null;
  newsletterPendingNote: string;
  socials: SocialLink[];
  application: ApplicationSettings;
}

export interface FocusPillar {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface ProjectPreview {
  id: string;
  slug: string;
  accentTone: ProjectAccentTone;
  waveStyle: ProjectWaveStyle;
  title: string;
  shortTag: string;
  skills: string;
  summary: string;
  href: string;
}

export interface DisciplineTrack {
  id: string;
  label: string;
  majors: string;
  /** Verified UCSB majors rendered as crisp scannable tags */
  majorTags: string[];
  description: string;
  skillsList: string[];
  projectIds: string[];
  teamHighlights?: { name: string; tag: string; href?: string }[];
}

export interface HomepageContent {
  hero: {
    brandPrimary: string;
    brandSecondary: string;
    /** Compact mono subtitle tucked cleanly under the hero wordmark */
    subLabel: string;
    tagline: string;
    /** Short cycling lines shown at bottom-left/center of hero (Sanity-ready) */
    cyclingLines: string[];
    primaryCtaLabel: string;
    primaryCtaHref: string;
    bottomLine: string;
  };
  whatWeDo: {
    tickerRowLeft: string[];
    tickerRowRight: string[];
    mottoShort: string;
    mottoFull: string;
    heading: string;
    body: string;
    pillars: FocusPillar[];
  };
  projectsSpotlight: {
    heading: string;
    body: string;
    viewAllLabel: string;
    viewAllHref: string;
    projects: ProjectPreview[];
  };
  disciplines: {
    heading: string;
    body: string;
    tracks: DisciplineTrack[];
  };
}

/**
 * Data shape for `/projects` overview and each `/projects/[slug]` page.
 * Keeps only real, verifiable club information — no fake specs or milestones.
 */
export interface ProjectContextItem {
  label: string;
  value: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  shortTag: string;
  category: ProjectCategory;
  categoryLabel: string;
  accentTone: ProjectAccentTone;
  waveStyle: ProjectWaveStyle;
  /** Short 1-2 sentence overview for the Projects index & dropdown */
  shortSummary: string;
  /** Clear, grounded paragraphs explaining what the team is exploring */
  overviewParagraphs: string[];
  /** Plain-English explanation of the underlying concept or science */
  howItWorksHeading: string;
  howItWorksBody: string[];
  /** Optional explicit note distinguishing an example application from built hardware */
  scopeNote?: string;
  /** Real skills practiced on this team (from club slides) */
  skills: string[];
  /** Real sidebar metadata (only verified facts such as focus area or faculty proposer) */
  contextItems: ProjectContextItem[];
  /** Optional real club photo path inside `/public/images/` once available */
  imageSrc?: string | null;
  imageAlt?: string;
}

export interface ProjectsCatalogContent {
  heading: string;
  intro: string;
  projects: ProjectEntry[];
}

export interface AboutPageContent {
  heading: string;
  lead: string;
  missionHeading: string;
  missionBody: string;
  mottoShort: string;
  mottoFull: string;
  pillarsHeading: string;
  pillars: FocusPillar[];
  whyHeading: string;
  whyIntro: string;
  reasons: { title: string; body: string }[];
  networkHeading: string;
  networkBody: string;
  networkUrl: string;
  networkHighlights: { title: string; detail: string }[];
  partnerHeading: string;
  partnerBody: string;
}

export interface ExplorePageContent {
  heading: string;
  intro: string;
  workshopsHeading: string;
  workshopsIntro: string;
  workshopAreas: { title: string; detail: string }[];
  eventsHeading: string;
  eventsIntro: string;
  campusOutreachTitle: string;
  campusOutreachBody: string;
  faqHeading: string;
  faqIntro: string;
  faqs: { question: string; answer: string }[];
}

export interface PublishingSectionContent {
  slug: "podcast" | "articles";
  eyebrow: string;
  heading: string;
  intro: string;
  bodyParagraphs: string[];
  focusAreasHeading: string;
  focusAreas: { title: string; detail: string }[];
  availabilityNote: string;
  contactNote: string;
}
