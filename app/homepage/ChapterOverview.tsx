"use client";
// Runs in the browser because visitors can click or hover the 3 chapter rows
// (`01`, `02`, `03`) to switch the visual diagram above.

import Link from "next/link";
import { useState } from "react";
import type {
  ChapterOverviewVisuals,
  HomepageContent,
} from "@/content/types";

/**
 * ============================================================================
 * CHAPTER OVERVIEW — Editorial Statement + Interactive Visual Showcase Card
 * ============================================================================
 *
 * WHERE TO EDIT ANY TEXT IN THIS SECTION OR INSIDE THE 3 DIAGRAMS:
 * -> Open `content/homepage.ts` and scroll to `chapterOverview`!
 *    - Left-column text & links: `chapterOverview`
 *    - The 3 clickable rows:     `chapterOverview.facts`
 *    - All labels inside the 3 visual diagrams: `chapterOverview.visuals`
 */

const ACCENT_TONES = ["gold", "cyan", "cobalt"] as const;

interface ChapterOverviewProps {
  overview: HomepageContent["chapterOverview"];
}

export function ChapterOverview({ overview }: ChapterOverviewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { visuals } = overview;

  const activeTone = ACCENT_TONES[activeIndex % ACCENT_TONES.length];
  const stageBadges = [
    visuals.clubStructure.topBadge,
    visuals.openTeams.topBadge,
    visuals.chapterNetwork.topBadge,
  ];
  const activeBadge = stageBadges[activeIndex] ?? stageBadges[0];

  return (
    <div className="page-container chapter-overview-block">
      <div className="chapter-overview-grid">
        {/* Left column: Editorial headline, human summary, and action links */}
        <div className="chapter-overview-copy">
          <p className="section-label">{overview.sectionLabel}</p>

          <h2 className="chapter-overview-headline">
            {overview.headlineBefore}
            <span className="eeg-underline-group">
              <span className="eeg-wave-underline">
                {overview.underlinedPhrase}
              </span>
            </span>
            {overview.headlineAfter}
          </h2>

          <p className="chapter-overview-summary">{overview.supportingText}</p>

          <div className="chapter-overview-actions">
            <Link
              href={overview.linkHref}
              className="slide-fill-button is-outlined"
            >
              <span className="slide-fill-label">
                <span>{overview.linkLabel}</span>
                <span className="arrow-glyph" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>

            <Link href={overview.secondaryLinkHref} className="text-arrow-link">
              <span>{overview.secondaryLinkLabel}</span>
              <span className="arrow-glyph" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Right column: High-contrast dark-navy interactive showcase card */}
        <div className={`chapter-showcase-card is-tone-${activeTone}`}>
          {/* Top visual stage */}
          <div className="chapter-signal-stage">
            <div className="chapter-signal-topbar">
              <span className="chapter-signal-badge">{activeBadge}</span>
              <div className="chapter-signal-dots" aria-hidden="true">
                {overview.facts.map((fact, index) => (
                  <span
                    key={fact.number}
                    className={`chapter-signal-dot ${
                      index === activeIndex ? "is-active" : ""
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="chapter-signal-viewport" aria-hidden="true">
              {activeIndex === 0 && (
                <ClubStructureSvg data={visuals.clubStructure} />
              )}
              {activeIndex === 1 && (
                <OpenTeamsConvergenceSvg data={visuals.openTeams} />
              )}
              {activeIndex >= 2 && (
                <ChapterNetworkHierarchySvg data={visuals.chapterNetwork} />
              )}
            </div>
          </div>

          {/* Bottom interactive 01 / 02 / 03 selector rows */}
          <div
            className="chapter-facts-tabs"
            role="tablist"
            aria-label="NeuroTech@UCSB chapter highlights"
          >
            {overview.facts.map((fact, index) => {
              const isSelected = index === activeIndex;
              const rowTone = ACCENT_TONES[index % ACCENT_TONES.length];

              return (
                <button
                  key={fact.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`chapter-fact-tab is-tone-${rowTone} ${
                    isSelected ? "is-active" : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <span className="chapter-fact-tab-num">{fact.number}</span>
                  <div className="chapter-fact-tab-body">
                    <span className="chapter-fact-tab-head">
                      <span className="chapter-fact-tab-title">
                        {fact.title}
                      </span>
                      <span
                        className="chapter-fact-tab-indicator"
                        aria-hidden="true"
                      >
                        {isSelected ? "Active" : "View"}
                      </span>
                    </span>
                    {isSelected && (
                      <span className="chapter-fact-tab-detail">
                        {fact.detail}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual 01 — Architectural 3-branch club diagram + cross-team membership bridge.
 * Text comes from `chapterOverview.visuals.clubStructure` in `content/homepage.ts`.
 */
function ClubStructureSvg({
  data,
}: {
  data: ChapterOverviewVisuals["clubStructure"];
}) {
  const cardConfigs = [
    {
      x: 20,
      cx: 92,
      stroke: "rgba(255, 208, 68, 0.52)",
      accent: "#ffd044",
      stepClass: "is-gold",
    },
    {
      x: 188,
      cx: 260,
      stroke: "rgba(76, 201, 192, 0.52)",
      accent: "#4cc9c0",
      stepClass: "is-cyan",
    },
    {
      x: 356,
      cx: 428,
      stroke: "rgba(110, 168, 255, 0.54)",
      accent: "#6ea8ff",
      stepClass: "is-cobalt",
    },
  ] as const;

  return (
    <svg
      viewBox="0 0 520 192"
      className="chapter-signal-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top tree lines from club header pill into the 3 branch cards */}
      <line x1="260" y1="36" x2="260" y2="46" stroke="rgba(188, 211, 255, 0.42)" strokeWidth="1.5" />
      <line x1="92" y1="46" x2="428" y2="46" stroke="rgba(188, 211, 255, 0.3)" strokeWidth="1.4" />
      <line x1="92" y1="46" x2="92" y2="56" stroke="rgba(255, 208, 68, 0.48)" strokeWidth="1.5" />
      <line x1="260" y1="46" x2="260" y2="56" stroke="rgba(76, 201, 192, 0.48)" strokeWidth="1.5" />
      <line x1="428" y1="46" x2="428" y2="56" stroke="rgba(110, 168, 255, 0.48)" strokeWidth="1.5" />

      {/* Two-way horizontal bridges between branches (showing cross-team overlap) */}
      <line x1="164" y1="95" x2="188" y2="95" stroke="rgba(255, 208, 68, 0.55)" strokeWidth="1.6" />
      <path d="M169 92L165 95L169 98" stroke="#ffd044" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M183 92L187 95L183 98" stroke="#4cc9c0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

      <line x1="332" y1="95" x2="356" y2="95" stroke="rgba(76, 201, 192, 0.55)" strokeWidth="1.6" />
      <path d="M337 92L333 95L337 98" stroke="#4cc9c0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M351 92L355 95L351 98" stroke="#6ea8ff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Bottom animated cross-membership lines feeding into the shared overlap bar */}
      <path
        d="M 92 134 C 92 146, 128 152, 168 154"
        stroke="#ffd044"
        strokeOpacity="0.65"
        strokeWidth="1.7"
        className="chapter-flow-dash"
      />
      <line
        x1="260"
        y1="134"
        x2="260"
        y2="154"
        stroke="#4cc9c0"
        strokeOpacity="0.7"
        strokeWidth="1.7"
        className="chapter-flow-dash"
      />
      <path
        d="M 428 134 C 428 146, 392 152, 352 154"
        stroke="#6ea8ff"
        strokeOpacity="0.7"
        strokeWidth="1.7"
        className="chapter-flow-dash"
      />

      {/* Top Root Pill: NeuroTech@UCSB Chapter */}
      <rect
        x="118"
        y="10"
        width="284"
        height="26"
        rx="13"
        fill="rgba(255, 255, 255, 0.06)"
        stroke="rgba(188, 211, 255, 0.34)"
      />
      <circle cx="138" cy="23" r="3.4" fill="#ffd044" className="chapter-node-pulse" />
      <text x="266" y="27" textAnchor="middle" className="chapter-svg-pill is-light">
        {data.clubHeader}
      </text>

      {/* Three Structured Club Branch Cards */}
      {cardConfigs.map((cfg, idx) => {
        const group = data.groups[idx];
        return (
          <g key={group.title}>
            <rect
              x={cfg.x}
              y="56"
              width="144"
              height="78"
              rx="13"
              fill="rgba(8, 24, 52, 0.9)"
              stroke={cfg.stroke}
              strokeWidth="1.4"
            />
            {/* Crisp colored top accent bar on each branch card */}
            <line
              x1={cfg.cx - 22}
              y1="56.7"
              x2={cfg.cx + 22}
              y2="56.7"
              stroke={cfg.accent}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <text
              x={cfg.cx}
              y="76"
              textAnchor="middle"
              className={`chapter-svg-step ${cfg.stepClass}`}
            >
              {group.label}
            </text>
            <text
              x={cfg.cx}
              y="98"
              textAnchor="middle"
              className="chapter-svg-stage-title"
            >
              {group.title}
            </text>
            <text
              x={cfg.cx}
              y="117"
              textAnchor="middle"
              className="chapter-svg-muted"
            >
              {group.roles}
            </text>
          </g>
        );
      })}

      {/* Bottom Shared Multi-Branch Membership Pill */}
      <rect
        x="42"
        y="154"
        width="436"
        height="26"
        rx="13"
        fill="rgba(8, 26, 56, 0.92)"
        stroke="rgba(188, 211, 255, 0.32)"
      />
      {/* Tri-color cluster dots symbolizing one student across multiple branches */}
      <circle cx="64" cy="167" r="3.4" fill="#ffd044" />
      <circle cx="72" cy="167" r="3.4" fill="#4cc9c0" />
      <circle cx="80" cy="167" r="3.4" fill="#6ea8ff" />
      <text x="272" y="171" textAnchor="middle" className="chapter-svg-sub">
        {data.overlapNote}
      </text>
    </svg>
  );
}

/**
 * Visual 02 — General interest areas converging into shared project teams.
 * Text comes from `chapterOverview.visuals.openTeams` in `content/homepage.ts`.
 */
function OpenTeamsConvergenceSvg({
  data,
}: {
  data: ChapterOverviewVisuals["openTeams"];
}) {
  return (
    <svg
      viewBox="0 0 520 192"
      className="chapter-signal-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left general interest area pills */}
      <rect
        x="16"
        y="24"
        width="172"
        height="30"
        rx="15"
        fill="rgba(76, 201, 192, 0.12)"
        stroke="rgba(76, 201, 192, 0.48)"
      />
      <text x="102" y="43" textAnchor="middle" className="chapter-svg-pill is-cyan">
        {data.interestPills[0]}
      </text>

      <rect
        x="16"
        y="81"
        width="172"
        height="30"
        rx="15"
        fill="rgba(255, 208, 68, 0.12)"
        stroke="rgba(255, 208, 68, 0.5)"
      />
      <text x="102" y="100" textAnchor="middle" className="chapter-svg-pill is-gold">
        {data.interestPills[1]}
      </text>

      <rect
        x="16"
        y="138"
        width="172"
        height="30"
        rx="15"
        fill="rgba(110, 168, 255, 0.13)"
        stroke="rgba(110, 168, 255, 0.5)"
      />
      <text x="102" y="157" textAnchor="middle" className="chapter-svg-pill is-cobalt">
        {data.interestPills[2]}
      </text>

      {/* Converging paths into the shared team card */}
      <path
        d="M 188 39 C 224 39, 232 96, 266 96"
        stroke="rgba(76, 201, 192, 0.3)"
        strokeWidth="1.7"
      />
      <path
        d="M 188 39 C 224 39, 232 96, 266 96"
        stroke="#4cc9c0"
        strokeWidth="2.1"
        className="chapter-flow-dash"
      />

      <path
        d="M 188 96 L 266 96"
        stroke="rgba(255, 208, 68, 0.3)"
        strokeWidth="1.7"
      />
      <path
        d="M 188 96 L 266 96"
        stroke="#ffd044"
        strokeWidth="2.1"
        className="chapter-flow-dash"
      />

      <path
        d="M 188 153 C 224 153, 232 96, 266 96"
        stroke="rgba(110, 168, 255, 0.3)"
        strokeWidth="1.7"
      />
      <path
        d="M 188 153 C 224 153, 232 96, 266 96"
        stroke="#6ea8ff"
        strokeWidth="2.1"
        className="chapter-flow-dash"
      />

      {/* Right destination card: Shared Project Teams (no experience needed) */}
      <rect
        x="266"
        y="46"
        width="238"
        height="100"
        rx="14"
        fill="rgba(8, 24, 52, 0.9)"
        stroke="rgba(76, 201, 192, 0.52)"
        strokeWidth="1.5"
      />
      <circle cx="266" cy="96" r="5" fill="#ffd044" className="chapter-node-pulse" />

      <text x="385" y="72" textAnchor="middle" className="chapter-svg-kicker is-gold">
        {data.sharedBoxLabel}
      </text>
      <text x="385" y="96" textAnchor="middle" className="chapter-svg-heading">
        {data.sharedBoxTitle}
      </text>
      <text x="385" y="116" textAnchor="middle" className="chapter-svg-sub">
        {data.sharedBoxLine1}
      </text>
      <text x="385" y="133" textAnchor="middle" className="chapter-svg-muted">
        {data.sharedBoxLine2}
      </text>
    </svg>
  );
}

/**
 * Visual 03 — Accurate peer-chapter tree under NeuroTechX meeting at CNTC.
 * Text comes from `chapterOverview.visuals.chapterNetwork` in `content/homepage.ts`.
 */
function ChapterNetworkHierarchySvg({
  data,
}: {
  data: ChapterOverviewVisuals["chapterNetwork"];
}) {
  return (
    <svg
      viewBox="0 0 520 192"
      className="chapter-signal-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top tree: NeuroTechX branches equally down to all 5 California sibling chapters */}
      <line x1="260" y1="40" x2="260" y2="58" stroke="rgba(110, 168, 255, 0.52)" strokeWidth="1.6" />
      <line x1="56" y1="58" x2="464" y2="58" stroke="rgba(110, 168, 255, 0.36)" strokeWidth="1.5" />
      <line x1="56" y1="58" x2="56" y2="80" stroke="rgba(110, 168, 255, 0.36)" strokeWidth="1.5" />
      <line x1="154" y1="58" x2="154" y2="80" stroke="rgba(110, 168, 255, 0.36)" strokeWidth="1.5" />
      <line x1="260" y1="58" x2="260" y2="80" stroke="#ffd044" strokeWidth="1.8" className="chapter-flow-dash" />
      <line x1="366" y1="58" x2="366" y2="80" stroke="rgba(110, 168, 255, 0.36)" strokeWidth="1.5" />
      <line x1="464" y1="58" x2="464" y2="80" stroke="rgba(110, 168, 255, 0.36)" strokeWidth="1.5" />

      {/* Bottom tree: All 5 California sibling chapters meet equally at CNTC */}
      <line x1="56" y1="112" x2="56" y2="134" stroke="rgba(76, 201, 192, 0.34)" strokeWidth="1.5" />
      <line x1="154" y1="112" x2="154" y2="134" stroke="rgba(76, 201, 192, 0.34)" strokeWidth="1.5" />
      <line x1="260" y1="112" x2="260" y2="134" stroke="#ffd044" strokeWidth="1.8" className="chapter-flow-dash" />
      <line x1="366" y1="112" x2="366" y2="134" stroke="rgba(76, 201, 192, 0.34)" strokeWidth="1.5" />
      <line x1="464" y1="112" x2="464" y2="134" stroke="rgba(76, 201, 192, 0.34)" strokeWidth="1.5" />
      <line x1="56" y1="134" x2="464" y2="134" stroke="rgba(76, 201, 192, 0.34)" strokeWidth="1.5" />
      <line x1="260" y1="134" x2="260" y2="152" stroke="rgba(76, 201, 192, 0.52)" strokeWidth="1.6" />

      {/* Top Umbrella Pill: NeuroTechX International Network */}
      <rect
        x="124"
        y="14"
        width="272"
        height="26"
        rx="13"
        fill="rgba(110, 168, 255, 0.14)"
        stroke="rgba(110, 168, 255, 0.54)"
      />
      <text x="260" y="31" textAnchor="middle" className="chapter-svg-pill is-cobalt">
        {data.globalNetworkLabel}
      </text>

      {/* Equal California Sibling Chapters Row */}
      <rect
        x="12"
        y="80"
        width="88"
        height="32"
        rx="10"
        fill="rgba(8, 24, 52, 0.85)"
        stroke="rgba(188, 211, 255, 0.24)"
      />
      <text x="56" y="100" textAnchor="middle" className="chapter-svg-peer">
        {data.peerChaptersLeft[0]}
      </text>

      <rect
        x="110"
        y="80"
        width="88"
        height="32"
        rx="10"
        fill="rgba(8, 24, 52, 0.85)"
        stroke="rgba(188, 211, 255, 0.24)"
      />
      <text x="154" y="100" textAnchor="middle" className="chapter-svg-peer">
        {data.peerChaptersLeft[1]}
      </text>

      {/* Our Chapter (Highlighted in Gold on the Same Peer Row) */}
      <rect
        x="208"
        y="78"
        width="104"
        height="36"
        rx="12"
        fill="rgba(255, 208, 68, 0.16)"
        stroke="#ffd044"
        strokeWidth="1.8"
      />
      <circle cx="228" cy="96" r="3.5" fill="#ffd044" className="chapter-node-pulse" />
      <text x="268" y="100" textAnchor="middle" className="chapter-svg-hub-title">
        {data.ourChapterLabel}
      </text>

      <rect
        x="322"
        y="80"
        width="88"
        height="32"
        rx="10"
        fill="rgba(8, 24, 52, 0.85)"
        stroke="rgba(188, 211, 255, 0.24)"
      />
      <text x="366" y="100" textAnchor="middle" className="chapter-svg-peer">
        {data.peerChaptersRight[0]}
      </text>

      <rect
        x="420"
        y="80"
        width="88"
        height="32"
        rx="10"
        fill="rgba(8, 24, 52, 0.85)"
        stroke="rgba(188, 211, 255, 0.24)"
      />
      <text x="464" y="100" textAnchor="middle" className="chapter-svg-peer">
        {data.peerChaptersRight[1]}
      </text>

      {/* Bottom Shared Gathering: Annual California NeuroTech Conference */}
      <rect
        x="114"
        y="152"
        width="292"
        height="26"
        rx="13"
        fill="rgba(76, 201, 192, 0.1)"
        stroke="rgba(76, 201, 192, 0.45)"
      />
      <text x="260" y="169" textAnchor="middle" className="chapter-svg-pill is-cyan">
        {data.conferenceLabel}
      </text>
    </svg>
  );
}
