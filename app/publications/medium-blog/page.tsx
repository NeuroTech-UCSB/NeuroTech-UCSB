import type { Metadata } from "next";
import { getPublishingContent } from "@/content/get-content";
import { PublishingView } from "../PublishingView";

export const metadata: Metadata = {
  title: "Articles — NeuroTech @ UCSB",
  description:
    "Student-written explainers, project breakdowns, and technical writeups from NeuroTech @ UCSB.",
};

export default function ArticlesPage() {
  const content = getPublishingContent("articles");
  return <PublishingView content={content} />;
}
