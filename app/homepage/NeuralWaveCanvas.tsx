"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";

interface WaveChannel {
  baseYRatio: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phaseOffset: number;
  color: string;
  lineWidth: number;
}

const HERO_CHANNELS: WaveChannel[] = [
  {
    baseYRatio: 0.44,
    amplitude: 20,
    frequency: 0.0046,
    speed: 0.00065,
    phaseOffset: 0.2,
    color: "rgba(27, 94, 166, 0.34)",
    lineWidth: 1.5,
  },
  {
    baseYRatio: 0.51,
    amplitude: 28,
    frequency: 0.0056,
    speed: 0.0009,
    phaseOffset: 1.4,
    color: "rgba(76, 201, 192, 0.28)",
    lineWidth: 1.6,
  },
  {
    baseYRatio: 0.57,
    amplitude: 24,
    frequency: 0.0062,
    speed: 0.00105,
    phaseOffset: 2.7,
    color: "rgba(76, 201, 192, 0.46)",
    lineWidth: 2,
  },
  {
    baseYRatio: 0.64,
    amplitude: 18,
    frequency: 0.0072,
    speed: 0.0008,
    phaseOffset: 4.1,
    color: "rgba(252, 190, 95, 0.34)",
    lineWidth: 1.6,
  },
  {
    baseYRatio: 0.71,
    amplitude: 15,
    frequency: 0.0042,
    speed: 0.00055,
    phaseOffset: 5.3,
    color: "rgba(12, 60, 110, 0.48)",
    lineWidth: 1.4,
  },
];

const AMBIENT_CHANNELS: WaveChannel[] = [
  {
    baseYRatio: 0.24,
    amplitude: 18,
    frequency: 0.0038,
    speed: 0.00038,
    phaseOffset: 0.5,
    color: "rgba(27, 94, 166, 0.24)",
    lineWidth: 1.4,
  },
  {
    baseYRatio: 0.52,
    amplitude: 22,
    frequency: 0.0046,
    speed: 0.00048,
    phaseOffset: 2.1,
    color: "rgba(76, 201, 192, 0.17)",
    lineWidth: 1.5,
  },
  {
    baseYRatio: 0.78,
    amplitude: 16,
    frequency: 0.0052,
    speed: 0.00042,
    phaseOffset: 4.2,
    color: "rgba(252, 190, 95, 0.13)",
    lineWidth: 1.4,
  },
];

interface NeuralWaveCanvasProps {
  variant?: "hero" | "ambient";
}

export default function NeuralWaveCanvas({
  variant = "hero",
}: NeuralWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const channels = variant === "ambient" ? AMBIENT_CHANNELS : HERO_CHANNELS;
    const pointerAmplitude = variant === "ambient" ? 13 : 26;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: 0,
      targetActive: 0,
    };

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

      pointer.x += (pointer.targetX - pointer.x) * 0.1;
      pointer.y += (pointer.targetY - pointer.y) * 0.1;
      pointer.active += (pointer.targetActive - pointer.active) * 0.08;

      const step = width < 640 ? 12 : 8;

      for (const channel of channels) {
        ctx.beginPath();
        ctx.strokeStyle = channel.color;
        ctx.lineWidth = channel.lineWidth;

        const centerY = height * channel.baseYRatio;

        for (let x = 0; x <= width + step; x += step) {
          const primary =
            Math.sin(
              x * channel.frequency + timeMs * channel.speed + channel.phaseOffset
            ) * channel.amplitude;
          const harmonic =
            Math.sin(
              x * channel.frequency * 2.15 -
                timeMs * channel.speed * 1.4 +
                channel.phaseOffset
            ) *
            (channel.amplitude * 0.34);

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
                pointerAmplitude *
                falloff *
                pointer.active;
            }
          }

          const edgeRatio = x / width;
          const edgeEnvelope = Math.sin(
            Math.min(1, Math.max(0, edgeRatio)) * Math.PI
          );
          const y =
            centerY +
            (primary + harmonic + pointerBoost) * (0.28 + 0.72 * edgeEnvelope);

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
    observer.observe(canvas);

    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    if (isFinePointer && !reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [reducedMotion, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={
        variant === "ambient"
          ? "neural-wave-canvas neural-wave-ambient"
          : "neural-wave-canvas"
      }
    />
  );
}
