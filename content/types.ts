/**
 * ============================================================================
 * DATA BLUEPRINTS (TypeScript Types)
 * ============================================================================
 *
 * Think of an `interface` as a checklist for JavaScript objects.
 * It tells VS Code what properties each piece of website content should have
 * (for example, every project must have a `title` and `skills`), so if you
 * misspell a field name while editing, VS Code underlines it before the site runs.
 */

export type ApplicationStatus = "unconfirmed" | "open" | "closed";

export type ProjectAccentColor = "cyan" | "gold" | "cobalt";

export type ProjectCategory = "hardware" | "bci" | "research";

export type ProjectDiagramType =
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

export interface MenuSubItem {
  label: string;
  href: string;
  isExternal?: boolean;
  /** Highlights a top overview item like "All Projects" with a divider below it */
  isOverview?: boolean;
}

export interface NavigationMenuGroup {
  id: "about" | "projects" | "explore" | "publishing";
  label: string;
  /** Page opened when clicking the top-level navigation word directly */
  href?: string;
  items: MenuSubItem[];
}

export interface ApplicationFormTrack {
  id: string;
  label: string;
  summary: string;
  /** Paste a full Google Form URL (`https://docs.google.com/forms/d/e/.../viewform`) */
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
  /** Multiple role-specific Google Forms shown as tabs on `/apply` when open */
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

export interface ClubPillar {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface MajorFocusArea {
  id: string;
  label: string;
  subtitle: string;
  /** Official UCSB majors shown as scannable tags */
  majorTags: string[];
  description: string;
  skillsList: string[];
  projectIds: string[];
  teamHighlights?: { name: string; tag: string; href?: string }[];
}

export interface ChapterFactItem {
  number: string;
  title: string;
  detail: string;
}

export interface ChapterClubGroupItem {
  /** Small top category tag on the card, e.g. "BUILD", "SHARE", "LEAD" */
  label: string;
  /** Main group name, e.g. "Project Teams" */
  title: string;
  /** Roles inside that group, e.g. "Leads · Members" */
  roles: string;
}

export interface ChapterOverviewVisuals {
  /** Visual 01 — How the club is organized (3 branches + multi-group membership) */
  clubStructure: {
    topBadge: string;
    clubHeader: string;
    groups: [
      ChapterClubGroupItem,
      ChapterClubGroupItem,
      ChapterClubGroupItem,
    ];
    overlapNote: string;
  };
  /** Visual 02 — General interest areas joining into shared project teams */
  openTeams: {
    topBadge: string;
    interestPills: [string, string, string];
    sharedBoxLabel: string;
    sharedBoxTitle: string;
    sharedBoxLine1: string;
    sharedBoxLine2: string;
  };
  /** Visual 03 — Peer California chapters under NeuroTechX meeting at CNTC */
  chapterNetwork: {
    topBadge: string;
    globalNetworkLabel: string;
    peerChaptersLeft: [string, string];
    ourChapterLabel: string;
    peerChaptersRight: [string, string];
    conferenceLabel: string;
  };
}

export interface HomepageContent {
  /** Top title screen visitors see first when opening the website */
  topBanner: {
    brandPrimary: string;
    brandSecondary: string;
    subLabel: string;
    tagline: string;
    /** Short lines that type out at the bottom of the title screen (Sanity-ready) */
    cyclingLines: string[];
    primaryButtonLabel: string;
    primaryButtonHref: string;
    bottomLine: string;
  };
  /** Build · Mentor · Impact glowing orbs section */
  whatWeDo: {
    mottoShort: string;
    mottoFull: string;
    heading: string;
    body: string;
    pillars: ClubPillar[];
  };
  /** Editorial overview block + interactive 3-tab diagram card at top of light section */
  chapterOverview: {
    sectionLabel: string;
    headlineBefore: string;
    underlinedPhrase: string;
    headlineAfter: string;
    supportingText: string;
    linkLabel: string;
    linkHref: string;
    secondaryLinkLabel: string;
    secondaryLinkHref: string;
    facts: ChapterFactItem[];
    /** Every label inside the 3 SVG diagrams on the right-hand dark card */
    visuals: ChapterOverviewVisuals;
  };
  /** Heading and intro above the six project cards */
  projectsSection: {
    heading: string;
    body: string;
    viewAllLabel: string;
    viewAllHref: string;
  };
  /** Interactive UCSB Major Explorer section */
  majorExplorer: {
    heading: string;
    body: string;
    areas: MajorFocusArea[];
  };
}

export interface ProjectFactItem {
  label: string;
  value: string;
}

export interface ProjectEntry {
  /** URL path segment, e.g. "diy-eeg" creates `/projects/diy-eeg` */
  slug: string;
  title: string;
  shortTag: string;
  category: ProjectCategory;
  categoryLabel: string;
  accentColor: ProjectAccentColor;
  diagramType: ProjectDiagramType;
  /** Short 1-sentence hook shown on project cards */
  shortSummary: string;
  /** Detailed paragraphs shown on the individual project page */
  overviewParagraphs: string[];
  howItWorksHeading: string;
  howItWorksBody: string[];
  /** Optional note separating an example application from built hardware */
  scopeNote?: string;
  skills: string[];
  contextItems: ProjectFactItem[];
  /** Optional real photo path inside `/public/images/` once ready */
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
  intro: string;
  missionHeading: string;
  missionBody: string;
  mottoShort: string;
  mottoFull: string;
  pillarsHeading: string;
  pillars: ClubPillar[];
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
  sectionLabel: string;
  heading: string;
  intro: string;
  bodyParagraphs: string[];
  focusAreasHeading: string;
  focusAreas: { title: string; detail: string }[];
  availabilityNote: string;
  contactNote: string;
}
