import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/content/get-content";
import { SignalDivider } from "@/app/homepage/SignalDivider";

export const metadata: Metadata = {
  title: "Apply — NeuroTech @ UCSB",
  description:
    "How and when to join NeuroTech @ UCSB project teams and club activities.",
};

export default function ApplyPage() {
  const settings = getSiteSettings();
  const { application, socials } = settings;
  const instagram = socials.find((s) => s.id === "instagram" && s.href);
  const isOpen = application.status === "open" && Boolean(application.formUrl);

  return (
    <div className="relative min-h-screen bg-canvas-deep pt-32 pb-28">
      <div className="surface-grain pointer-events-none absolute inset-0 opacity-[0.035]" />

      <div className="relative z-10 mx-auto max-w-[920px] px-5 sm:px-8 lg:px-14">
        <div className="stage-surface rounded-3xl px-7 py-12 sm:px-12 sm:py-16">
          <SignalDivider className="mb-9 max-w-xs" />

          <h1 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            {application.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {application.status === "closed" && application.returnTiming
              ? `Applications are currently closed. Check back in ${application.returnTiming} when our next recruitment cycle opens.`
              : application.body}
          </p>

          {application.returnTiming && application.status !== "open" && (
            <p className="mt-5 font-mono text-xs text-signal">
              Typical recruitment window: {application.returnTiming}
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {isOpen ? (
              <a
                href={application.formUrl as string}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-mono text-sm font-medium text-dark-bg transition-colors duration-200 hover:bg-accent-strong"
              >
                <span>{application.openButtonLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              instagram?.href && (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-mono text-sm font-medium text-dark-bg transition-colors duration-200 hover:bg-accent-strong"
                >
                  <span>Follow {instagram.handle} for updates</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )
            )}

            <Link
              href="/#building"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 px-6 py-3.5 font-mono text-sm text-white transition-colors duration-200 hover:border-signal hover:text-accent"
            >
              See What We&apos;re Building
            </Link>
          </div>
        </div>

        <div className="mt-10">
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
