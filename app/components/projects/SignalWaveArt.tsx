/**
 * ============================================================================
 * SIGNAL WAVE ART — Abstract Harmonic Biosignal Visuals (No Fake Schematics)
 * ============================================================================
 *
 * Purely visual harmonic waveforms used on the Homepage project showcase and
 * individual project page banners. Intentionally abstract — never pretends to
 * document unverified hardware layouts, frequencies, or clinical readouts.
 */

import type { ProjectAccentTone, ProjectWaveStyle } from "@/content/types";

interface SignalWaveArtProps {
  waveStyle: ProjectWaveStyle;
  accentTone: ProjectAccentTone;
  className?: string;
}

const ACCENT_HEX: Record<ProjectAccentTone, { primary: string; secondary: string }> = {
  gold: { primary: "#FCBE5F", secondary: "#4CC9C0" },
  cyan: { primary: "#4CC9C0", secondary: "#FCBE5F" },
  cobalt: { primary: "#6AA6EF", secondary: "#4CC9C0" },
};

export function SignalWaveArt({
  waveStyle,
  accentTone,
  className = "",
}: SignalWaveArtProps) {
  const colors = ACCENT_HEX[accentTone];

  return (
    <svg
      viewBox="0 0 560 210"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle horizontal reference baseline */}
      <line
        x1="0"
        y1="105"
        x2="560"
        y2="105"
        stroke="rgba(147, 180, 212, 0.14)"
        strokeWidth="1"
      />

      {waveStyle === "ssvep" && (
        <>
          {/* Steady periodic harmonics */}
          <path
            d="M 0 105 C 24 44, 46 44, 70 105 C 94 166, 116 166, 140 105 C 164 44, 186 44, 210 105 C 234 166, 256 166, 280 105 C 304 44, 326 44, 350 105 C 374 166, 396 166, 420 105 C 444 44, 466 44, 490 105 C 514 166, 536 166, 560 105"
            stroke={colors.primary}
            strokeWidth="2.2"
          />
          <path
            d="M 0 105 C 18 68, 34 68, 52 105 C 70 142, 86 142, 104 105 C 122 68, 138 68, 156 105 C 174 142, 190 142, 208 105 C 226 68, 242 68, 260 105 C 278 142, 294 142, 312 105 C 330 68, 346 68, 364 105 C 382 142, 398 142, 416 105 C 434 68, 450 68, 468 105 C 486 142, 502 142, 520 105 C 538 68, 550 68, 560 105"
            stroke={colors.secondary}
            strokeOpacity="0.65"
            strokeWidth="1.6"
            className="schematic-flow-line"
          />
          <path
            d="M 0 105 Q 140 150 280 105 T 560 105"
            stroke="rgba(212, 226, 241, 0.2)"
            strokeWidth="1.2"
          />
        </>
      )}

      {waveStyle === "analog" && (
        <>
          {/* Multi-channel layered analog traces */}
          <path
            d="M 0 66 Q 55 38 110 66 T 220 66 T 330 56 T 440 72 T 560 66"
            stroke={colors.primary}
            strokeWidth="2.1"
          />
          <path
            d="M 0 108 Q 48 84 96 108 T 192 108 T 288 94 T 384 116 T 480 102 T 560 108"
            stroke={colors.secondary}
            strokeOpacity="0.8"
            strokeWidth="1.9"
            className="schematic-flow-line"
          />
          <path
            d="M 0 150 Q 65 130 130 150 T 260 150 T 390 142 T 560 150"
            stroke="rgba(147, 180, 212, 0.34)"
            strokeWidth="1.3"
          />
        </>
      )}

      {waveStyle === "flight" && (
        <>
          {/* Smooth trajectory curves */}
          <path
            d="M 0 158 C 90 156, 136 52, 240 62 C 336 72, 392 142, 560 54"
            stroke={colors.primary}
            strokeWidth="2.3"
          />
          <path
            d="M 0 142 C 102 140, 152 72, 252 80 C 352 88, 404 150, 560 78"
            stroke={colors.secondary}
            strokeOpacity="0.65"
            strokeWidth="1.6"
            className="schematic-flow-line"
          />
          <path
            d="M 0 174 C 130 166, 200 102, 310 112 C 410 120, 466 156, 560 118"
            stroke="rgba(212, 226, 241, 0.22)"
            strokeWidth="1.2"
          />
        </>
      )}

      {waveStyle === "optical" && (
        <>
          {/* Soft optical light arcs */}
          <path
            d="M 76 58 C 142 184, 418 184, 484 58"
            stroke={colors.primary}
            strokeOpacity="0.22"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 76 58 C 142 184, 418 184, 484 58"
            stroke={colors.primary}
            strokeWidth="2.3"
          />
          <path
            d="M 134 58 C 186 134, 374 134, 426 58"
            stroke={colors.secondary}
            strokeWidth="1.9"
            className="schematic-flow-line"
          />
          <path
            d="M 0 72 Q 280 34 560 72"
            stroke="rgba(212, 226, 241, 0.22)"
            strokeWidth="1.2"
          />
        </>
      )}

      {waveStyle === "clinical" && (
        <>
          {/* Multi-band rhythmic wave with amplitude burst */}
          <path
            d="M 0 106 L 120 104 L 154 96 L 182 114 L 210 92 L 238 56 L 262 152 L 286 48 L 310 156 L 334 62 L 358 140 L 386 104 L 560 106"
            stroke={colors.primary}
            strokeWidth="2.1"
          />
          <path
            d="M 0 144 L 136 142 L 184 136 L 222 148 L 252 122 L 278 164 L 306 118 L 332 162 L 364 142 L 560 144"
            stroke={colors.secondary}
            strokeOpacity="0.6"
            strokeWidth="1.6"
            className="schematic-flow-line"
          />
          <path
            d="M 0 66 Q 140 58 280 66 T 560 66"
            stroke="rgba(212, 226, 241, 0.2)"
            strokeWidth="1.2"
          />
        </>
      )}

      {waveStyle === "biofeedback" && (
        <>
          {/* High-frequency cadence gradually calming into smooth low-frequency alpha wave */}
          <path
            d="M 0 105 L 22 72 L 42 136 L 62 74 L 82 134 L 104 78 L 126 128 L 150 86 L 176 122 C 206 122, 226 84, 260 84 C 296 84, 316 124, 358 124 C 400 124, 424 88, 470 88 C 512 88, 534 116, 560 105"
            stroke={colors.primary}
            strokeWidth="2.3"
          />
          <path
            d="M 0 105 C 120 132, 240 76, 360 105 C 440 124, 504 92, 560 105"
            stroke={colors.secondary}
            strokeOpacity="0.62"
            strokeWidth="1.6"
            className="schematic-flow-line"
          />
        </>
      )}
    </svg>
  );
}
