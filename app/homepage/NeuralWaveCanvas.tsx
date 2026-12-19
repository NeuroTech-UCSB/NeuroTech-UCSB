"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/app/components/layout/MotionProvider";

/** 0 = Delta, 1 = Theta, 2 = Alpha, 3 = Beta, 4 = Gamma */
export type WaveBandIndex = 0 | 1 | 2 | 3 | 4;

interface NeuralWaveCanvasProps {
  /** 0 = Delta, 1 = Theta, 2 = Alpha, 3 = Beta, 4 = Gamma */
  band?: WaveBandIndex;
  /** "hero" = vivid multi-strand silk waves; "ambient" = quieter slow waves for Publishing */
  variant?: "hero" | "ambient";
  className?: string;
}

const BAND_PROFILES = [
  { freq: 3.4, speed: 0.24, amp: 0.21 }, // Delta (0.5–4 Hz)
  { freq: 5.4, speed: 0.36, amp: 0.19 }, // Theta (4–8 Hz)
  { freq: 7.6, speed: 0.5, amp: 0.17 }, // Alpha (8–13 Hz)
  { freq: 10.6, speed: 0.7, amp: 0.15 }, // Beta  (13–30 Hz)
  { freq: 14.2, speed: 0.96, amp: 0.13 }, // Gamma (30–100 Hz)
];

function sampleBandProfile(value: number) {
  const clamped = Math.max(0, Math.min(BAND_PROFILES.length - 1, value));
  const lo = Math.floor(clamped);
  const hi = Math.min(BAND_PROFILES.length - 1, lo + 1);
  const frac = clamped - lo;
  const a = BAND_PROFILES[lo];
  const b = BAND_PROFILES[hi];
  return {
    freq: a.freq + (b.freq - a.freq) * frac,
    speed: a.speed + (b.speed - a.speed) * frac,
    amp: a.amp + (b.amp - a.amp) * frac,
  };
}

/**
 * Ultra-lightweight 60fps Canvas 2D neural silk waves.
 *
 * Performance architecture:
 * - Only 3 batched `ctx.stroke()` calls per frame total (instead of 35+).
 * - Reads `band` via ref and smoothly interpolates between Delta/Theta/Alpha/Beta/Gamma
 *   without ever reallocating buffers or restarting observers.
 * - DPR capped at 1.25; automatically pauses when scrolled offscreen or tab is hidden.
 */
export function NeuralWaveCanvas({
  band = 2,
  variant = "hero",
  className = "",
}: NeuralWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useMotionPreference();

  const bandRef = useRef<number>(band);
  const smoothBandRef = useRef<number>(band);
  const reducedRef = useRef<boolean>(reducedMotion);
  const renderOnceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    bandRef.current = band;
    if (reducedRef.current) {
      smoothBandRef.current = band;
      renderOnceRef.current?.();
    }
  }, [band]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let lastTs = performance.now();
    let phaseTime = variant === "ambient" ? 3.2 : 1.4;

    let blueGrad: CanvasGradient | null = null;
    let cyanGrad: CanvasGradient | null = null;
    let goldGrad: CanvasGradient | null = null;

    const rebuildGradients = (w: number) => {
      const makeGrad = (stops: [number, string][]) => {
        const g = ctx.createLinearGradient(0, 0, w, 0);
        for (const [offset, color] of stops) g.addColorStop(offset, color);
        return g;
      };

      if (variant === "ambient") {
        blueGrad = makeGrad([
          [0, "rgba(42, 124, 240, 0)"],
          [0.18, "rgba(64, 157, 250, 0.22)"],
          [0.5, "rgba(76, 201, 192, 0.28)"],
          [0.82, "rgba(64, 157, 250, 0.20)"],
          [1, "rgba(42, 124, 240, 0)"],
        ]);
        cyanGrad = makeGrad([
          [0, "rgba(76, 201, 192, 0)"],
          [0.24, "rgba(116, 206, 255, 0.22)"],
          [0.76, "rgba(76, 201, 192, 0.18)"],
          [1, "rgba(76, 201, 192, 0)"],
        ]);
        goldGrad = makeGrad([
          [0, "rgba(255, 208, 68, 0)"],
          [0.35, "rgba(255, 208, 68, 0.24)"],
          [0.65, "rgba(255, 208, 68, 0.18)"],
          [1, "rgba(255, 208, 68, 0)"],
        ]);
      } else {
        blueGrad = makeGrad([
          [0, "rgba(28, 102, 232, 0)"],
          [0.14, "rgba(52, 140, 255, 0.36)"],
          [0.52, "rgba(92, 184, 255, 0.50)"],
          [0.86, "rgba(52, 140, 255, 0.32)"],
          [1, "rgba(28, 102, 232, 0)"],
        ]);
        cyanGrad = makeGrad([
          [0, "rgba(76, 201, 192, 0)"],
          [0.16, "rgba(104, 212, 255, 0.38)"],
          [0.5, "rgba(132, 228, 255, 0.52)"],
          [0.84, "rgba(76, 201, 192, 0.32)"],
          [1, "rgba(76, 201, 192, 0)"],
        ]);
        goldGrad = makeGrad([
          [0, "rgba(255, 208, 68, 0)"],
          [0.22, "rgba(255, 208, 68, 0.44)"],
          [0.54, "rgba(255, 224, 128, 0.62)"],
          [0.82, "rgba(255, 208, 68, 0.36)"],
          [1, "rgba(255, 208, 68, 0)"],
        ]);
      }
    };

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.25);

      if (nextW === width && nextH === height && nextDpr === dpr) return;

      width = nextW;
      height = nextH;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildGradients(width);
    };

    const drawBatchedRibbon = (
      strands: number,
      baseYRatio: number,
      ampPx: number,
      waveFreq: number,
      phaseShift: number,
      spread: number,
      stroke: CanvasGradient,
      lineWidth: number,
      t: number,
      step: number
    ) => {
      const baseY = height * baseYRatio;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();

      for (let i = 0; i < strands; i++) {
        const frac = strands === 1 ? 0 : i / (strands - 1) - 0.5;
        const fracPhase = frac * 0.58;
        const fracHarm = frac * 1.2;

        for (let x = 0; x <= width + step; x += step) {
          const u = x / width;
          const envelope = Math.sin(Math.min(1, u) * Math.PI);
          const phase = u * waveFreq + t + phaseShift + fracPhase;
          const primary = Math.sin(phase);
          const harmonic = 0.32 * Math.sin(phase * 1.8 - t * 0.55 + fracHarm);
          const pinch = 0.52 + 0.48 * Math.cos(u * 4.2 - t * 0.42 + phaseShift);

          const y =
            baseY +
            (primary + harmonic) * ampPx * (0.42 + 0.58 * envelope) +
            frac * spread * pinch;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    };

    const renderFrame = (t: number) => {
      if (width <= 1 || height <= 1 || !blueGrad || !cyanGrad || !goldGrad) {
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const profile = sampleBandProfile(smoothBandRef.current);
      const step = width < 640 ? 18 : 14;
      const ampPx = height * profile.amp;

      if (variant === "ambient") {
        drawBatchedRibbon(7, 0.58, height * 0.13, 5.8, 0.2, 42, blueGrad, 1.0, t, step);
        drawBatchedRibbon(5, 0.63, height * 0.1, 7.1, 1.8, 30, cyanGrad, 0.9, t, step);
        drawBatchedRibbon(2, 0.6, height * 0.11, 6.4, 0.9, 14, goldGrad, 1.15, t, step);
      } else {
        drawBatchedRibbon(11, 0.54, ampPx, profile.freq * 0.92, 0.0, 56, blueGrad, 1.05, t, step);
        drawBatchedRibbon(9, 0.59, ampPx * 0.88, profile.freq * 1.12, 1.65, 42, cyanGrad, 0.95, t, step);
        drawBatchedRibbon(3, 0.56, ampPx * 0.94, profile.freq * 1.02, 0.72, 20, goldGrad, 1.25, t, step);
      }
    };

    renderOnceRef.current = () => {
      syncSize();
      renderFrame(phaseTime);
    };

    const loop = (now: number) => {
      rafId = 0;
      if (!isVisible || document.hidden || reducedRef.current) return;

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      smoothBandRef.current +=
        (bandRef.current - smoothBandRef.current) * Math.min(1, dt * 8.5);
      const profile = sampleBandProfile(smoothBandRef.current);
      phaseTime += dt * (variant === "ambient" ? 0.32 : profile.speed * 1.25);

      renderFrame(phaseTime);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (rafId || reducedRef.current || !isVisible || document.hidden) return;
      lastTs = performance.now();
      rafId = requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    syncSize();
    renderFrame(phaseTime);

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      renderFrame(phaseTime);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (!reducedRef.current) {
      startLoop();
    }

    return () => {
      stopLoop();
      renderOnceRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [variant, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={`neural-wave-canvas ${className}`}
      aria-hidden="true"
    />
  );
}
