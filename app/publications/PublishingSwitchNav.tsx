"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PublishingSwitchNav() {
  const pathname = usePathname() ?? "";
  const isArticles = pathname.startsWith("/publications/medium-blog");

  return (
    <nav aria-label="Publishing sections" className="publishing-switch-nav">
      <Link
        href="/publications/podcast"
        aria-current={!isArticles ? "page" : undefined}
        className={`publishing-switch-link ${!isArticles ? "is-active" : ""}`}
      >
        Podcast
      </Link>
      <Link
        href="/publications/medium-blog"
        aria-current={isArticles ? "page" : undefined}
        className={`publishing-switch-link ${isArticles ? "is-active" : ""}`}
      >
        Articles
      </Link>
      <span
        className={`publishing-switch-indicator ${isArticles ? "is-right" : ""}`}
        aria-hidden="true"
      />
    </nav>
  );
}
