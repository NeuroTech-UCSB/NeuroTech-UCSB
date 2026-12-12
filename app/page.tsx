import { getHomepageContent, getSiteSettings } from "@/content/get-content";
import "./homepage/homepage.css";
import { ScrollSignalRail } from "./homepage/ScrollReveal";
import HeroSection from "./homepage/HeroSection";
import MissionSection from "./homepage/MissionSection";
import LightShowcaseBand from "./homepage/LightShowcaseBand";
import JoinSection from "./homepage/JoinSection";

/**
 * ============================================================================
 * HOMEPAGE ENTRY FILE (like `index.html`)
 * ============================================================================
 *
 * - Want to edit text or projects?  Open `content/homepage.ts`
 * - Want to edit colors or fonts?   Open `app/styles/theme.css`
 * - Want to edit homepage CSS?      Open `app/homepage/homepage.css`
 */

export default function HomePage() {
  const homepage = getHomepageContent();
  const settings = getSiteSettings();

  return (
    <>
      <ScrollSignalRail />
      <HeroSection hero={homepage.hero} />
      <MissionSection data={homepage.whatWeDo} />
      <LightShowcaseBand
        projectsSpotlight={homepage.projectsSpotlight}
        disciplines={homepage.disciplines}
      />
      <JoinSection settings={settings} />
    </>
  );
}
