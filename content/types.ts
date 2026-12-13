/**
 * ============================================================================
 * CONTENT TYPES — Shared data shapes for NeuroTech @ UCSB
 * ============================================================================
 */

export type ApplicationStatus = "unconfirmed" | "open" | "closed";

export type ProjectSchematicVariant =
  | "bci-room"
  | "diy-eeg"
  | "drone"
  | "optical"
  | "seizures"
  | "chronic-pain";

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
}

export interface NavGroup {
  id: "about" | "projects" | "explore" | "publishing";
  label: string;
  href?: string;
  items: NavChildItem[];
}

export interface ApplicationSettings {
  status: ApplicationStatus;
  formUrl: string | null;
  returnTiming: string | null;
  headline: string;
  body: string;
  openButtonLabel: string;
  fallbackButtonLabel: string;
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
  imageSrc: string | null;
  imageAlt: string;
  schematicVariant: ProjectSchematicVariant;
  /** Subtle per-project accent from the club Figma palette */
  accentTone: "cyan" | "gold" | "cobalt";
  title: string;
  shortTag: string;
  skills: string;
  summary: string;
  diagramFooter: string;
  href: string;
}

export interface DisciplineTrack {
  id: string;
  label: string;
  majors: string;
  description: string;
  skillsList: string[];
  /** Active project IDs using this discipline (can be empty for non-project teams like Publishing) */
  projectIds: string[];
  /** Optional club team note shown when this discipline connects to a non-project wing */
  teamHighlights?: { name: string; tag: string }[];
}

export interface HomepageContent {
  hero: {
    brandPrimary: string;
    brandSecondary: string;
    tagline: string;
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
