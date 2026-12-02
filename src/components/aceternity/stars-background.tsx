"use client";

// Adapted from Aceternity UI — Stars Background.
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Star = { x: number; y: number; r: number; o: number; speed: number | null };

export function StarsBackground({
  starDensity = 0.00012,
  twinkleProbability = 0.7,
  minTwinkleSpeed = 0.5,
  maxTwinkleSpeed = 1.2,
  className,
}: {
  starDensity?: number;
  twinkleProbability?: number;
  minTwinkleSpeed?: number;
  maxTwinkleSpeed?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let stars: Star[] = [];
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const generate = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.floor(width * height * starDensity) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 0.4 + 0.5,
        o: Math.random() * 0.5 + 0.5,
        speed:
          Math.random() < twinkleProbability
            ? minTwinkleSpeed + Math.random() * (maxTwinkleSpeed - minTwinkleSpeed)
            : null,
      }));
    };

    const draw = () => {
      const now = Date.now() * 0.001;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        if (s.speed !== null && !reduce) s.o = 0.5 + Math.abs(Math.sin(now / s.speed) * 0.5);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 252, 231, ${s.o * 0.8})`;
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    generate();
    draw();

    const ro = new ResizeObserver(() => {
      generate();
      if (reduce) draw();
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [starDensity, twinkleProbability, minTwinkleSpeed, maxTwinkleSpeed, reduce]);

  return <canvas ref={canvasRef} aria-hidden className={cn("absolute inset-0 h-full w-full", className)} />;
}
