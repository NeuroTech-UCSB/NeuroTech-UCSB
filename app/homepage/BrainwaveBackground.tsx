"use client";
// Runs in the browser because it draws animated brainwaves on an HTML <canvas>.

import { useEffect, useRef } from "react";
import { useAnimationSettings } from "@/app/components/layout/AnimationSettings";

/** 0 = Delta, 1 = Theta, 2 = Alpha, 3 = Beta, 4 = Gamma */
export type BrainwaveBandIndex = 0 | 1 | 2 | 3 | 4;

interface BrainwaveBackgroundProps {
  /** Selects which EEG brainwave speed/frequency to draw (0 = Delta through 4 = Gamma) */
  band?: BrainwaveBandIndex;
  /** "banner" = bright waves on the homepage title screen; "ambient" = quieter waves on Publishing */
  variant?: "banner" | "ambient";
  className?: string;
}

// Speed, wave frequency, and wave height for each EEG brainwave band
const BAND_PROFILES = [
  { freq: 3.4, speed: 0.24, amp: 0.21 }, // Delta (0.5–4 Hz)
  { freq: 5.4, speed: 0.36, amp: 0.19 }, // Theta (4–8 Hz)
  { freq: 7.6, speed: 0.5, amp: 0.17 }, // Alpha (8–13 Hz)
  { freq: 10.6, speed: 0.7, amp: 0.15 }, // Beta  (13–30 Hz)
  { freq: 14.2, speed: 0.96, amp: 0.13 }, // Gamma (30–100 Hz)
];

// Smoothly blends between two wave speeds when the user clicks a different frequency button
function blendBandSettings(value: number) {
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
 * ============================================================================
 * BRAINWAVE BACKGROUND — Animated Flowing Wave Lines Behind the Title
 * ============================================================================
 *
 * Draws three color-grouped wave ribbons on an HTML `<canvas>` at 60fps.
 * Automatically pauses when scrolled offscreen, when the browser tab is hidden,
 * or when the visitor pauses animations.
 */
export function BrainwaveBackground({
  band = 2,
  variant = "banner",
  className = "",
}: BrainwaveBackgroundProps) {
  // Direct reference to the <canvas> tag (similar to document.querySelector in plain JS)
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useAnimationSettings();

  // Refs store numbers that update every animation frame without slowing down React
  const targetBandRef = useRef<number>(band);
  const smoothBandRef = useRef<number>(band);
  const reducedRef = useRef<boolean>(reducedMotion);
  const renderOnceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetBandRef.current = band;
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

    // Horizontal color gradients that fade smoothly to transparent at the left & right edges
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

    const drawWaveRibbon = (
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
      const profile = blendBandSettings(smoothBandRef.current);
      const step = width < 640 ? 18 : 14;
      const ampPx = height * profile.amp;

      if (variant === "ambient") {
        drawWaveRibbon(7, 0.58, height * 0.13, 5.8, 0.2, 42, blueGrad, 1.0, t, step);
        drawWaveRibbon(5, 0.63, height * 0.1, 7.1, 1.8, 30, cyanGrad, 0.9, t, step);
        drawWaveRibbon(2, 0.6, height * 0.11, 6.4, 0.9, 14, goldGrad, 1.15, t, step);
      } else {
        drawWaveRibbon(11, 0.54, ampPx, profile.freq * 0.92, 0.0, 56, blueGrad, 1.05, t, step);
        drawWaveRibbon(9, 0.59, ampPx * 0.88, profile.freq * 1.12, 1.65, 42, cyanGrad, 0.95, t, step);
        drawWaveRibbon(3, 0.56, ampPx * 0.94, profile.freq * 1.02, 0.72, 20, goldGrad, 1.25, t, step);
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
        (targetBandRef.current - smoothBandRef.current) * Math.min(1, dt * 8.5);
      const profile = blendBandSettings(smoothBandRef.current);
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
      className={`brainwave-canvas ${className}`}
      aria-hidden="true"
    />
  );
}
