import type { Metadata } from "next";
import { getPublishingContent } from "@/content/get-content";
import { PublishingView } from "../PublishingView";

export const metadata: Metadata = {
  title: "Podcast — NeuroTech @ UCSB",
  description:
    "Conversations with UCSB researchers, project leads, and students building across neurotechnology.",
};

export default function PodcastPage() {
  const content = getPublishingContent("podcast");
  return <PublishingView content={content} />;
}
