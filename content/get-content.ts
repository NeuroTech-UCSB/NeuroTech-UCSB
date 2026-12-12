/**
 * ============================================================================
 * CONTENT DATA-ACCESS BOUNDARY (FUTURE SANITY CMS PLUG-IN POINT)
 * ============================================================================
 */

import { homepageContent } from "./homepage";
import {
  buildMainNavigation,
  conferenceLinks,
  ENABLE_SUBPAGE_LINKS,
} from "./navigation";
import { siteSettings } from "./site-settings";
import type {
  ConferenceLink,
  HomepageContent,
  NavGroup,
  SiteSettings,
} from "./types";

export { ENABLE_SUBPAGE_LINKS };

export function getHomepageContent(): HomepageContent {
  return homepageContent;
}

export function getSiteSettings(): SiteSettings {
  return siteSettings;
}

export function getVisibleConferences(): ConferenceLink[] {
  return conferenceLinks
    .filter((conf) => conf.visible)
    .sort((a, b) => a.order - b.order);
}

export function getMainNavigation(): NavGroup[] {
  return buildMainNavigation();
}
