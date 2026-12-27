import { getHomepageContent, getSiteSettings } from "@/content/get-content";
import "./homepage/homepage.css";
import { ScrollSignalRail } from "./homepage/ScrollReveal";
import HeroSection from "./homepage/HeroSection";
import MissionSection from "./homepage/MissionSection";
import PolarityCurtain from "./homepage/PolarityCurtain";
import LightShowcaseBand from "./homepage/LightShowcaseBand";
import JoinSection from "./homepage/JoinSection";

export default function HomePage() {
  const homepage = getHomepageContent();
  const settings = getSiteSettings();

  return (
    <>
      <ScrollSignalRail />
      <HeroSection hero={homepage.hero} />
      <MissionSection data={homepage.whatWeDo} />
      <PolarityCurtain />
      <LightShowcaseBand
        projectsSpotlight={homepage.projectsSpotlight}
        disciplines={homepage.disciplines}
      />
      <JoinSection settings={settings} />
    </>
  );
}
