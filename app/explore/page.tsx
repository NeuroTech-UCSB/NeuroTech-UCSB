import type { Metadata } from "next";
import Link from "next/link";
import { getVisibleConferences } from "@/content/get-content";
import { SignalDivider } from "@/app/homepage/SignalDivider";

export const metadata: Metadata = {
  title: "Explore — NeuroTech @ UCSB",
  description:
    "Workshops, resources, events, conferences, and frequently asked questions for NeuroTech @ UCSB.",
};

export default function ExplorePage() {
  const conferences = getVisibleConferences();


  return (
    <div className="relative min-h-screen bg-canvas-deep pt-32 pb-28">
      <div className="surface-grain pointer-events-none absolute inset-0 opacity-[0.035]" />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-14">
        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
            Explore
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-text-secondary">
            Workshops, resources, statewide conferences, and FAQs. This page is
            a working destination matching the Figma Information Architecture
            and will be expanded in full once the homepage direction is
            approved.
          </p>
        </div>

        <SignalDivider className="my-14" />

        <div className="space-y-16">
          {/* Workshops & Resources */}
          <section id="workshops" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Workshops &amp; Resources
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
              Placeholder section for beginner-friendly neurotech tutorials, EEG
              starter guides, workshop slides, and recommended reading curated
              by NeuroTech @ UCSB officers.
            </p>
          </section>

          {/* Events & Conferences (driven by editable conferenceLinks in /content/navigation.ts) */}
          <section
            id="events"
            className="scroll-mt-28 border-t border-white/[0.09] pt-14"
          >
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Events &amp; Conferences
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
              Conference links below are managed in one place (
              <code className="font-mono text-sm text-signal">
                content/navigation.ts
              </code>
              , and later Sanity CMS) so officers can add, reorder, or hide
              conferences without touching page layouts.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {conferences.map((conf) => (
                <a
                  key={conf.id}
                  href={conf.href}
                  target={conf.isExternal ? "_blank" : undefined}
                  rel={conf.isExternal ? "noopener noreferrer" : undefined}
                  className="stage-surface group flex items-start justify-between gap-4 rounded-2xl p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-signal/45"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-accent">
                      {conf.label}
                    </h3>
                    {conf.note && (
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">
                        {conf.note}
                      </p>
                    )}
                  </div>
                  <span
                    className="font-mono text-sm text-signal"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* Frequently Asked Questions */}
          <section
            id="faq"
            className="scroll-mt-28 border-t border-white/[0.09] pt-14"
          >
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
              Placeholder section for prospective-member questions (required
              experience, majors welcome, time commitment, and quarterly meeting
              logistics). Awaiting confirmed answers from officers.
            </p>
          </section>
        </div>

        <div className="mt-16 border-t border-white/[0.09] pt-8">
          <Link
            href="/"
            className="font-mono text-sm text-signal transition-colors duration-150 hover:text-accent"
          >
            ← Back to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
