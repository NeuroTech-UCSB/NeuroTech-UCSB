/**
 * ============================================================================
 * CONTENT HELPER FUNCTIONS — Single Swap Point for Future Sanity CMS
 * ============================================================================
 *
 * Every page asks these functions for its text and links instead of importing
 * raw files directly. Later, when you connect Sanity CMS, you only update
 * these functions (keeping the local `content/*.ts` files as built-in backups
 * if a box in Sanity is left blank or fails to load).
 */

import { aboutPageContent } from "./about";
import { explorePageContent } from "./explore";
import { homepageContent } from "./homepage";
import {
  buildMainNavigation,
  conferenceLinks,
  ENABLE_SUBPAGE_LINKS,
} from "./navigation";
import { projectsCatalogContent } from "./projects";
import { publishingContent } from "./publishing";
import { siteSettings } from "./site-settings";
import type {
  AboutPageContent,
  ConferenceLink,
  ExplorePageContent,
  HomepageContent,
  NavigationMenuGroup,
  ProjectEntry,
  ProjectsCatalogContent,
  PublishingSectionContent,
  SiteSettings,
} from "./types";

export { ENABLE_SUBPAGE_LINKS };

export function getHomepageContent(): HomepageContent {
  return homepageContent;
}

export function getSiteSettings(): SiteSettings {
  return siteSettings;
}

export function getMainNavigation(): NavigationMenuGroup[] {
  return buildMainNavigation();
}

export function getVisibleConferences(): ConferenceLink[] {
  return [...conferenceLinks]
    .filter((item) => item.visible)
    .sort((a, b) => a.order - b.order);
}

export function getProjectsCatalog(): ProjectsCatalogContent {
  return projectsCatalogContent;
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projectsCatalogContent.projects.find(
    (project) => project.slug === slug
  );
}

export function getAboutPageContent(): AboutPageContent {
  return aboutPageContent;
}

export function getExplorePageContent(): ExplorePageContent {
  return explorePageContent;
}

export function getPublishingContent(
  slug: "podcast" | "articles"
): PublishingSectionContent {
  return publishingContent[slug];
}
