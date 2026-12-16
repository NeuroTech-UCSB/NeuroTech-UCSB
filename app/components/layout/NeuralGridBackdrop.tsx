"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "./MotionProvider";

/**
 * ============================================================================
 * NEURAL MATRIX BACKDROP — Subtle Interactive Electrode Lattice
 * ============================================================================
 *
 * Used across content-focused interior pages (/about, /projects, /explore)
 * so every page shares a distinct NeuroTech@UCSB visual signature WITHOUT
 * horizontal lines that clash with section dividers or reading text.
 *
 * - At rest: quiet, widely spaced 48px dot lattice (no lines, zero clutter).
 * - On pointer move (desktop): softly illuminates nearby electrode dots in
 *   teal/gold and draws whisper-thin synaptic links only within ~120px of the
 *   cursor.
 * - Reduced motion / touch: renders a calm static dot lattice once.
 */
export function NeuralGridBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const spacing = 48;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: 0,
      targetActive: 0,
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(147, 180, 212, 0.13)";
      const offsetX = (width % spacing) * 0.5;
      const offsetY = (height % spacing) * 0.5;

      for (let y = offsetY; y <= height; y += spacing) {
        for (let x = offsetX; x <= width; x += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      pointer.active += (pointer.targetActive - pointer.active) * 0.1;

      const offsetX = (width % spacing) * 0.5;
      const offsetY = (height % spacing) * 0.5;
      const radius = 148;
      const radiusSq = radius * radius;
      const activeNodes: { x: number; y: number; strength: number; isGold: boolean }[] = [];

      // Base lattice dots
      ctx.fillStyle = "rgba(147, 180, 212, 0.12)";
      for (let y = offsetY; y <= height; y += spacing) {
        for (let x = offsetX; x <= width; x += spacing) {
          if (pointer.active > 0.01) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq) {
              const dist = Math.sqrt(distSq);
              const strength = (1 - dist / radius) * pointer.active;
              const isGold =
                ((Math.round(x / spacing) + Math.round(y / spacing)) % 5) === 0;
              activeNodes.push({ x, y, strength, isGold });
              continue;
            }
          }
          ctx.beginPath();
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Whisper-thin local synaptic links only right around the cursor
      if (activeNodes.length > 1) {
        const linkMaxSq = (spacing * 1.48) ** 2;
        ctx.lineWidth = 1;
        for (let i = 0; i < activeNodes.length; i++) {
          const a = activeNodes[i];
          for (let j = i + 1; j < activeNodes.length; j++) {
            const b = activeNodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dSq = dx * dx + dy * dy;
            if (dSq <= linkMaxSq) {
              const alpha = Math.min(a.strength, b.strength) * 0.24;
              if (alpha > 0.015) {
                ctx.strokeStyle =
                  a.isGold || b.isGold
                    ? `rgba(252, 190, 95, ${alpha.toFixed(3)})`
                    : `rgba(76, 201, 192, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }
          }
        }

        // Illuminated active electrode nodes
        for (const node of activeNodes) {
          const r = 1.1 + node.strength * 1.5;
          const alpha = 0.16 + node.strength * 0.56;
          ctx.fillStyle = node.isGold
            ? `rgba(252, 190, 95, ${alpha.toFixed(3)})`
            : `rgba(76, 201, 192, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Stop animation loop once pointer has fully faded out to save CPU
      if (pointer.active > 0.008 || pointer.targetActive > 0) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const scheduleLoop = () => {
      if (!rafId && !reducedMotion && isFinePointer && !document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStatic();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.targetActive = 1;
      scheduleLoop();
    };

    const onPointerLeave = () => {
      pointer.targetActive = 0;
      scheduleLoop();
    };

    resize();
    window.addEventListener("resize", resize);

    if (!reducedMotion && isFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="neural-grid-canvas"
    />
  );
}
