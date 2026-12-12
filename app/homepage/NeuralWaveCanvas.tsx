"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";

/**
 * ============================================================================
 * NEURAL WAVE CANVAS — Original Interactive Multi-Channel Signal Background
 * ============================================================================
 *
 * Renders 5 layered harmonic waveforms inspired by EEG / optical biosignal
 * traces in NeuroTech @ UCSB's Figma palette (#0C3C6E, #4CC9C0, #FCBE5F):
 * - Gently oscillates at rest so the hero feels alive and scientific
 * - Subtly responds to mouse position with a smooth localized amplitude ripple
 * - Compresses downward gracefully as you scroll toward Section 2
 * - Renders a calm static trace (0% CPU) when Motion: Off or reduced-motion
 *   is enabled, or when scrolled offscreen / tab is hidden
 */

interface WaveChannel {
  baseYRatio: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phaseOffset: number;
  color: string;
  lineWidth: number;
}

const CHANNELS: WaveChannel[] = [
  {
    baseYRatio: 0.44,
    amplitude: 22,
    frequency: 0.0046,
    speed: 0.0007,
    phaseOffset: 0.2,
    color: "rgba(27, 94, 166, 0.34)",
    lineWidth: 1.5,
  },
  {
    baseYRatio: 0.51,
    amplitude: 30,
    frequency: 0.0058,
    speed: 0.00095,
    phaseOffset: 1.4,
    color: "rgba(76, 201, 192, 0.28)",
    lineWidth: 1.6,
  },
  {
    baseYRatio: 0.57,
    amplitude: 26,
    frequency: 0.0064,
    speed: 0.00115,
    phaseOffset: 2.7,
    color: "rgba(76, 201, 192, 0.48)",
    lineWidth: 2,
  },
  {
    baseYRatio: 0.64,
    amplitude: 18,
    frequency: 0.0074,
    speed: 0.00085,
    phaseOffset: 4.1,
    color: "rgba(252, 190, 95, 0.34)",
    lineWidth: 1.6,
  },
  {
    baseYRatio: 0.71,
    amplitude: 15,
    frequency: 0.0042,
    speed: 0.0006,
    phaseOffset: 5.3,
    color: "rgba(12, 60, 110, 0.48)",
    lineWidth: 1.4,
  },
];

export default function NeuralWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let scrollFactor = 0;

    // Smoothly tracked pointer state (desktop fine pointer only)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: 0, targetActive: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      // Ease pointer position for buttery response
      pointer.x += (pointer.targetX - pointer.x) * 0.1;
      pointer.y += (pointer.targetY - pointer.y) * 0.1;
      pointer.active += (pointer.targetActive - pointer.active) * 0.08;

      // As user scrolls away from hero, waves gently compress toward the bottom edge
      const compress = Math.min(1, scrollFactor);
      const step = width < 640 ? 12 : 8;

      for (const channel of CHANNELS) {
        ctx.beginPath();
        ctx.strokeStyle = channel.color;
        ctx.lineWidth = channel.lineWidth;

        // Blend channel vertical center toward the bottom horizon on scroll
        const restedY = height * channel.baseYRatio;
        const convergedY = height * 0.88;
        const centerY = restedY + (convergedY - restedY) * compress * 0.65;
        const ampScale = 1 - compress * 0.45;

        for (let x = 0; x <= width + step; x += step) {
          const primary =
            Math.sin(x * channel.frequency + timeMs * channel.speed + channel.phaseOffset) *
            channel.amplitude *
            ampScale;
          const harmonic =
            Math.sin(
              x * channel.frequency * 2.15 - timeMs * channel.speed * 1.4 + channel.phaseOffset
            ) *
            (channel.amplitude * 0.34) *
            ampScale;

          // Localized interactive deflection near cursor
          let pointerBoost = 0;
          if (pointer.active > 0.01) {
            const dx = x - pointer.x;
            const dy = centerY - pointer.y;
            const distSq = dx * dx + dy * dy;
            const influenceRadiusSq = 240 * 240;
            if (distSq < influenceRadiusSq) {
              const falloff = Math.exp(-distSq / (135 * 135));
              pointerBoost =
                Math.sin(dx * 0.032 - timeMs * 0.006) *
                28 *
                falloff *
                pointer.active;
            }
          }

          // Taper smoothly at the extreme left and right viewport edges
          const edgeRatio = x / width;
          const edgeEnvelope = Math.sin(Math.min(1, Math.max(0, edgeRatio)) * Math.PI);
          const y = centerY + (primary + harmonic + pointerBoost) * (0.28 + 0.72 * edgeEnvelope);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }
    };

    const tick = (timeMs: number) => {
      if (!isVisible || document.hidden) return;
      drawFrame(timeMs);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const heroH = Math.max(1, window.innerHeight);
      scrollFactor = Math.max(0, Math.min(1, window.scrollY / heroH));
      if (reducedMotion) {
        drawFrame(0);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!isFinePointer) return;
      const rect = canvas.getBoundingClientRect();
      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        pointer.targetX = event.clientX - rect.left;
        pointer.targetY = event.clientY - rect.top;
        pointer.targetActive = 1;
      } else {
        pointer.targetActive = 0;
      }
    };

    const onPointerLeave = () => {
      pointer.targetActive = 0;
    };

    // Pause animation loop whenever hero scrolls completely off screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !reducedMotion) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    onScroll();
    observer.observe(canvas);

    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (isFinePointer && !reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="neural-wave-canvas"
    />
  );
}
