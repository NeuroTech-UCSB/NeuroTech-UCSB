/**
 * ============================================================================
 * PROJECT ENGINEERING DIAGRAMS — Shared Across Homepage & Project Pages
 * ============================================================================
 *
 * Clean vector system diagrams tailored to each of NeuroTech@UCSB's six
 * student projects. Uses animated dashed `.schematic-flow-line` signals
 * that automatically pause when reduced motion is enabled.
 */

import type { ProjectDiagramType } from "@/content/types";

interface ProjectDiagramProps {
  waveStyle: ProjectDiagramType;
  label: string;
}

export const PROJECT_DIAGRAM_CAPTIONS: Record<ProjectDiagramType, string> = {
  ssvep: "Example SSVEP Concept (8–15 Hz)",
  analog: "Electrodes → Analog PCB → Firmware",
  flight: "EEG/EMG → ML Decode → Flight Control",
  optical: "NIR Source → Detectors → HbO / HbR",
  clinical: "Multi-Channel EEG → CNN Detection",
  biofeedback: "Pre-EEG → CalmWand → Post-EEG",
};

export function ProjectDiagram({ waveStyle, label }: ProjectDiagramProps) {
  return (
    <div
      role="img"
      aria-label={`${label} system diagram`}
      className="project-diagram-wrap"
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 1. Adaptive BCI Room (SSVEP Example Concept) */}
      {waveStyle === "ssvep" && (
        <svg
          viewBox="0 0 500 240"
          width="100%"
          height="100%"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="250"
            y1="118"
            x2="112"
            y2="54"
            stroke="#FCBE5F"
            strokeWidth="2"
            className="schematic-flow-line"
          />
          <line
            x1="250"
            y1="118"
            x2="388"
            y2="54"
            stroke="#4CC9C0"
            strokeWidth="2"
            className="schematic-flow-line"
          />
          <line
            x1="250"
            y1="118"
            x2="112"
            y2="182"
            stroke="#4CC9C0"
            strokeWidth="2"
            className="schematic-flow-line"
          />
          <line
            x1="250"
            y1="118"
            x2="388"
            y2="182"
            stroke="#FCBE5F"
            strokeWidth="2"
            className="schematic-flow-line"
          />

          <rect
            x="20"
            y="28"
            width="132"
            height="52"
            rx="6"
            fill="#0A2B52"
            stroke="#FCBE5F"
            strokeWidth="1.6"
          />
          <circle cx="36" cy="46" r="4" fill="#FCBE5F" />
          <text x="48" y="49" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            Room Lamp
          </text>
          <text x="32" y="67" fill="#FCBE5F" fontSize="9.5">
            8 Hz LED flicker tag
          </text>

          <rect
            x="348"
            y="28"
            width="132"
            height="52"
            rx="6"
            fill="#0A2B52"
            stroke="#4CC9C0"
            strokeWidth="1.6"
          />
          <circle cx="364" cy="46" r="4" fill="#4CC9C0" />
          <text x="376" y="49" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            Room Fan
          </text>
          <text x="360" y="67" fill="#4CC9C0" fontSize="9.5">
            10 Hz LED flicker tag
          </text>

          <rect
            x="20"
            y="156"
            width="132"
            height="52"
            rx="6"
            fill="#0A2B52"
            stroke="#4CC9C0"
            strokeWidth="1.6"
          />
          <circle cx="36" cy="174" r="4" fill="#4CC9C0" />
          <text x="48" y="177" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            Call Nurse
          </text>
          <text x="32" y="195" fill="#4CC9C0" fontSize="9.5">
            12 Hz alert trigger
          </text>

          <rect
            x="348"
            y="156"
            width="132"
            height="52"
            rx="6"
            fill="#0A2B52"
            stroke="#FCBE5F"
            strokeWidth="1.6"
          />
          <circle cx="364" cy="174" r="4" fill="#FCBE5F" />
          <text x="376" y="177" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            Speaker
          </text>
          <text x="360" y="195" fill="#FCBE5F" fontSize="9.5">
            15 Hz audio toggle
          </text>

          <circle
            cx="250"
            cy="118"
            r="50"
            fill="#041325"
            stroke="#4CC9C0"
            strokeWidth="2.2"
          />
          <circle
            cx="250"
            cy="118"
            r="42"
            stroke="rgba(76,201,192,0.28)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <text
            x="250"
            y="109"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
            textAnchor="middle"
          >
            EEG Input
          </text>
          <text
            x="250"
            y="124"
            fill="#4CC9C0"
            fontSize="9.5"
            textAnchor="middle"
          >
            SSVEP Decoder
          </text>
          <text
            x="250"
            y="138"
            fill="#93B4D4"
            fontSize="8.5"
            textAnchor="middle"
          >
            Matches Gaze Hz
          </text>
        </svg>
      )}

      {/* 2. DIY EEG */}
      {waveStyle === "analog" && (
        <svg
          viewBox="0 0 500 240"
          width="100%"
          height="100%"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="16"
            y="66"
            width="102"
            height="92"
            rx="6"
            fill="#0A2B52"
            stroke="#4CC9C0"
            strokeWidth="1.6"
          />
          <circle cx="67" cy="96" r="16" stroke="#4CC9C0" strokeWidth="1.4" />
          <circle cx="60" cy="92" r="2.5" fill="#FCBE5F" />
          <circle cx="74" cy="92" r="2.5" fill="#FCBE5F" />
          <circle cx="67" cy="102" r="2.5" fill="#4CC9C0" />
          <text
            x="67"
            y="131"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            textAnchor="middle"
          >
            Electrodes
          </text>
          <text
            x="67"
            y="146"
            fill="#93B4D4"
            fontSize="8.8"
            textAnchor="middle"
          >
            3D-Printed Frame
          </text>

          <rect
            x="148"
            y="54"
            width="154"
            height="116"
            rx="6"
            fill="#0A2B52"
            stroke="#FCBE5F"
            strokeWidth="1.8"
          />
          <text
            x="225"
            y="76"
            fill="#FCBE5F"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            CUSTOM ANALOG PCB
          </text>
          <rect
            x="164"
            y="88"
            width="122"
            height="24"
            rx="4"
            fill="#041325"
            stroke="rgba(255,255,255,0.18)"
          />
          <text
            x="225"
            y="104"
            fill="#FFFFFF"
            fontSize="9.5"
            textAnchor="middle"
          >
            Instrumentation Amp
          </text>
          <rect
            x="164"
            y="120"
            width="38"
            height="22"
            rx="4"
            fill="#041325"
            stroke="#4CC9C0"
            strokeWidth="1.2"
          />
          <text
            x="183"
            y="135"
            fill="#4CC9C0"
            fontSize="8.5"
            textAnchor="middle"
          >
            HPF
          </text>
          <rect
            x="206"
            y="120"
            width="38"
            height="22"
            rx="4"
            fill="#041325"
            stroke="#4CC9C0"
            strokeWidth="1.2"
          />
          <text
            x="225"
            y="135"
            fill="#4CC9C0"
            fontSize="8.5"
            textAnchor="middle"
          >
            LPF
          </text>
          <rect
            x="248"
            y="120"
            width="38"
            height="22"
            rx="4"
            fill="#041325"
            stroke="#FCBE5F"
            strokeWidth="1.2"
          />
          <text
            x="267"
            y="135"
            fill="#FCBE5F"
            fontSize="8.5"
            textAnchor="middle"
          >
            60Hz
          </text>
          <text
            x="225"
            y="160"
            fill="#93B4D4"
            fontSize="8.5"
            textAnchor="middle"
          >
            Microvolt Signal Conditioning
          </text>

          <rect
            x="332"
            y="66"
            width="152"
            height="92"
            rx="6"
            fill="#0A2B52"
            stroke="#4CC9C0"
            strokeWidth="1.6"
          />
          <text
            x="408"
            y="88"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            textAnchor="middle"
          >
            ADC + Firmware
          </text>
          <path
            d="M 348 118 Q 360 98 372 118 T 396 118 T 420 112 T 444 118 T 468 118"
            stroke="#4CC9C0"
            strokeWidth="2.2"
            className="schematic-flow-line"
          />
          <text
            x="408"
            y="146"
            fill="#93B4D4"
            fontSize="8.8"
            textAnchor="middle"
          >
            Real-Time EEG Stream
          </text>

          <line
            x1="118"
            y1="112"
            x2="148"
            y2="112"
            stroke="#4CC9C0"
            strokeWidth="2"
            className="schematic-flow-line"
          />
          <line
            x1="302"
            y1="112"
            x2="332"
            y2="112"
            stroke="#FCBE5F"
            strokeWidth="2"
            className="schematic-flow-line"
          />
        </svg>
      )}

      {/* 3. PsyCopter */}
      {waveStyle === "flight" && (
        <svg
          viewBox="0 0 500 240"
          width="100%"
          height="100%"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="20"
            y="34"
            width="104"
            height="44"
            rx="5"
            fill="#0A2B52"
            stroke="#4CC9C0"
            strokeWidth="1.5"
          />
          <text
            x="72"
            y="54"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            Signal Acq.
          </text>
          <text
            x="72"
            y="68"
            fill="#93B4D4"
            fontSize="8.5"
            textAnchor="middle"
          >
            EEG + Muscle
          </text>

          <rect
            x="148"
            y="34"
            width="104"
            height="44"
            rx="5"
            fill="#0A2B52"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.4"
          />
          <text
            x="200"
            y="54"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            Preprocess
          </text>
          <text
            x="200"
            y="68"
            fill="#93B4D4"
            fontSize="8.5"
            textAnchor="middle"
          >
            Filter &amp; Epoch
          </text>

          <rect
            x="276"
            y="34"
            width="104"
            height="44"
            rx="5"
            fill="#0A2B52"
            stroke="#4CC9C0"
            strokeWidth="1.5"
          />
          <text
            x="328"
            y="54"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            ML Classifier
          </text>
          <text
            x="328"
            y="68"
            fill="#4CC9C0"
            fontSize="8.5"
            textAnchor="middle"
          >
            Intent Decode
          </text>

          <rect
            x="404"
            y="34"
            width="76"
            height="44"
            rx="5"
            fill="#0A2B52"
            stroke="#FCBE5F"
            strokeWidth="1.6"
          />
          <text
            x="442"
            y="54"
            fill="#FCBE5F"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            Control
          </text>
          <text
            x="442"
            y="68"
            fill="#FFFFFF"
            fontSize="8.5"
            textAnchor="middle"
          >
            RF / Pitch
          </text>

          <line
            x1="124"
            y1="56"
            x2="148"
            y2="56"
            stroke="#4CC9C0"
            strokeWidth="1.8"
            className="schematic-flow-line"
          />
          <line
            x1="252"
            y1="56"
            x2="276"
            y2="56"
            stroke="#4CC9C0"
            strokeWidth="1.8"
            className="schematic-flow-line"
          />
          <line
            x1="380"
            y1="56"
            x2="404"
            y2="56"
            stroke="#FCBE5F"
            strokeWidth="1.8"
            className="schematic-flow-line"
          />

          <path
            d="M 442 78 L 442 146 L 342 146"
            stroke="#FCBE5F"
            strokeWidth="2"
            className="schematic-flow-line"
          />

          <g transform="translate(248 152)">
            <ellipse
              cx="-56"
              cy="-16"
              rx="34"
              ry="9"
              stroke="#4CC9C0"
              strokeWidth="2"
            />
            <ellipse
              cx="56"
              cy="-16"
              rx="34"
              ry="9"
              stroke="#4CC9C0"
              strokeWidth="2"
            />
            <line
              x1="-56"
              y1="-16"
              x2="56"
              y2="-16"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect
              x="-22"
              y="-26"
              width="44"
              height="22"
              rx="6"
              fill="#041325"
              stroke="#FCBE5F"
              strokeWidth="2"
            />
            <circle cx="0" cy="-15" r="4" fill="#FCBE5F" />
            <text
              x="0"
              y="20"
              fill="#93B4D4"
              fontSize="9.5"
              textAnchor="middle"
            >
              Simulated &amp; Live Quadcopter Output
            </text>
          </g>
        </svg>
      )}

      {/* 4. Mini fNIRS */}
      {waveStyle === "optical" && (
        <svg
          viewBox="0 0 500 240"
          width="100%"
          height="100%"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 40 94 Q 250 62 460 94"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
          />
          <path
            d="M 40 124 Q 250 92 460 124"
            stroke="rgba(147,180,212,0.25)"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
          <path
            d="M 40 156 Q 250 124 460 156"
            stroke="rgba(76,201,192,0.32)"
            strokeWidth="1.5"
          />

          <text x="48" y="86" fill="#93B4D4" fontSize="9">
            Scalp
          </text>
          <text x="48" y="148" fill="#4CC9C0" fontSize="9">
            Cortex
          </text>

          <path
            d="M 150 76 C 166 116 206 116 222 76"
            stroke="#FCBE5F"
            strokeWidth="2.4"
            className="schematic-flow-line"
          />
          <path
            d="M 150 76 C 182 184 328 184 360 76"
            stroke="#4CC9C0"
            strokeOpacity="0.28"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 150 76 C 182 184 328 184 360 76"
            stroke="#4CC9C0"
            strokeWidth="2.6"
            className="schematic-flow-line"
          />

          <rect
            x="132"
            y="52"
            width="36"
            height="24"
            rx="4"
            fill="#0A2B52"
            stroke="#FCBE5F"
            strokeWidth="2"
          />
          <text
            x="150"
            y="44"
            fill="#FCBE5F"
            fontSize="9.5"
            fontWeight="700"
            textAnchor="middle"
          >
            NIR Source
          </text>

          <rect
            x="206"
            y="54"
            width="32"
            height="22"
            rx="4"
            fill="#0A2B52"
            stroke="#93B4D4"
            strokeWidth="1.6"
          />
          <text x="222" y="44" fill="#93B4D4" fontSize="9" textAnchor="middle">
            Short (~1 cm)
          </text>

          <rect
            x="342"
            y="52"
            width="36"
            height="24"
            rx="4"
            fill="#0A2B52"
            stroke="#4CC9C0"
            strokeWidth="2"
          />
          <text
            x="360"
            y="44"
            fill="#4CC9C0"
            fontSize="9.5"
            fontWeight="700"
            textAnchor="middle"
          >
            Long (~3 cm)
          </text>

          <text
            x="256"
            y="182"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="600"
            textAnchor="middle"
          >
            Photon Path · Cortical Oxygenation (HbO / HbR)
          </text>
        </svg>
      )}

      {/* 5. Catching Seizures */}
      {waveStyle === "clinical" && (
        <svg
          viewBox="0 0 500 240"
          width="100%"
          height="100%"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="136"
            y="28"
            width="84"
            height="156"
            rx="4"
            fill="rgba(76,201,192,0.08)"
            stroke="#4CC9C0"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
          />
          <rect
            x="226"
            y="28"
            width="124"
            height="156"
            rx="4"
            fill="rgba(252,190,95,0.09)"
            stroke="#FCBE5F"
            strokeOpacity="0.6"
          />

          <text x="20" y="68" fill="#93B4D4" fontSize="9">
            Ch 1
          </text>
          <path
            d="M 52 66 L 136 64 L 160 58 L 182 72 L 204 56 L 234 40 L 252 88 L 270 36 L 288 90 L 306 42 L 324 84 L 350 66 L 472 66"
            stroke="#4CC9C0"
            strokeWidth="2"
          />

          <text x="20" y="114" fill="#93B4D4" fontSize="9">
            Ch 2
          </text>
          <path
            d="M 52 112 L 136 114 L 164 104 L 188 120 L 210 102 L 238 86 L 256 138 L 274 84 L 292 140 L 310 88 L 328 134 L 354 112 L 472 112"
            stroke="#FCBE5F"
            strokeWidth="2.1"
            className="schematic-flow-line"
          />

          <text x="20" y="160" fill="#93B4D4" fontSize="9">
            Ch 3
          </text>
          <path
            d="M 52 158 L 138 156 L 166 150 L 192 164 L 214 148 L 240 134 L 260 176 L 278 132 L 296 178 L 314 138 L 332 172 L 358 158 L 472 158"
            stroke="#93B4D4"
            strokeWidth="1.6"
          />

          <text
            x="178"
            y="204"
            fill="#4CC9C0"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            Preictal (Target)
          </text>
          <text
            x="288"
            y="204"
            fill="#FCBE5F"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            Ictal Onset (CNN)
          </text>
          <text
            x="412"
            y="204"
            fill="#93B4D4"
            fontSize="10"
            textAnchor="middle"
          >
            Postictal
          </text>
        </svg>
      )}

      {/* 6. Chronic Pain Project */}
      {waveStyle === "biofeedback" && (
        <svg
          viewBox="0 0 500 240"
          width="100%"
          height="100%"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="18"
            y="48"
            width="136"
            height="102"
            rx="6"
            fill="#0A2B52"
            stroke="#FCBE5F"
            strokeWidth="1.6"
          />
          <text
            x="86"
            y="70"
            fill="#FCBE5F"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            PRE-SESSION EEG
          </text>
          <path
            d="M 32 104 L 46 86 L 58 120 L 70 84 L 84 122 L 96 88 L 110 118 L 122 92 L 138 104"
            stroke="#FCBE5F"
            strokeWidth="2"
          />
          <text
            x="86"
            y="138"
            fill="#93B4D4"
            fontSize="8.8"
            textAnchor="middle"
          >
            Baseline Recording
          </text>

          <rect
            x="186"
            y="56"
            width="128"
            height="86"
            rx="6"
            fill="#041325"
            stroke="#4CC9C0"
            strokeWidth="2"
          />
          <text
            x="250"
            y="88"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
            textAnchor="middle"
          >
            CalmWand
          </text>
          <text
            x="250"
            y="106"
            fill="#4CC9C0"
            fontSize="9.5"
            textAnchor="middle"
          >
            Biofeedback Protocol
          </text>
          <text
            x="250"
            y="124"
            fill="#93B4D4"
            fontSize="8.5"
            textAnchor="middle"
          >
            Dr. Paul Hansma Lab
          </text>

          <rect
            x="346"
            y="48"
            width="136"
            height="102"
            rx="6"
            fill="#0A2B52"
            stroke="#4CC9C0"
            strokeWidth="1.6"
          />
          <text
            x="414"
            y="70"
            fill="#4CC9C0"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
          >
            POST-SESSION EEG
          </text>
          <path
            d="M 360 104 Q 382 82 404 104 T 448 104 T 470 104"
            stroke="#4CC9C0"
            strokeWidth="2.4"
            className="schematic-flow-line"
          />
          <text
            x="414"
            y="138"
            fill="#93B4D4"
            fontSize="8.8"
            textAnchor="middle"
          >
            Spectral Delta Test
          </text>

          <line
            x1="154"
            y1="99"
            x2="186"
            y2="99"
            stroke="#FCBE5F"
            strokeWidth="2"
            className="schematic-flow-line"
          />
          <line
            x1="314"
            y1="99"
            x2="346"
            y2="99"
            stroke="#4CC9C0"
            strokeWidth="2"
            className="schematic-flow-line"
          />

          <text
            x="250"
            y="188"
            fill="#93B4D4"
            fontSize="9.8"
            textAnchor="middle"
          >
            Research Question: Measurable EEG Change Before vs. After CalmWand
          </text>
        </svg>
      )}
    </div>
  );
}
