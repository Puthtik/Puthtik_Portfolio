"use client";

// Adapted from Aceternity UI — Shooting Stars.
import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type ShootingStar = {
  id: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
};

function randomStart() {
  const side = Math.floor(Math.random() * 4);
  const w = window.innerWidth;
  const h = window.innerHeight;
  switch (side) {
    case 0:
      return { x: Math.random() * w, y: 0, angle: 45 };
    case 1:
      return { x: w, y: Math.random() * h, angle: 135 };
    case 2:
      return { x: Math.random() * w, y: h, angle: 225 };
    default:
      return { x: 0, y: Math.random() * h, angle: 315 };
  }
}

export function ShootingStars({
  minSpeed = 10,
  maxSpeed = 28,
  minDelay = 1800,
  maxDelay = 5200,
  starColor = "#86efac",
  trailColor = "#34d399",
  starWidth = 10,
  starHeight = 1,
  className,
}: {
  minSpeed?: number;
  maxSpeed?: number;
  minDelay?: number;
  maxDelay?: number;
  starColor?: string;
  trailColor?: string;
  starWidth?: number;
  starHeight?: number;
  className?: string;
}) {
  const [star, setStar] = useState<ShootingStar | null>(null);
  const reduce = useReducedMotion();
  const gradientId = useId();
  const raf = useRef(0);

  // Spawn a new star on a random delay.
  useEffect(() => {
    if (reduce) return;
    let timeout: ReturnType<typeof setTimeout>;
    const spawn = () => {
      const { x, y, angle } = randomStart();
      setStar({
        id: Date.now(),
        x,
        y,
        angle,
        scale: 1,
        speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
        distance: 0,
      });
      timeout = setTimeout(spawn, Math.random() * (maxDelay - minDelay) + minDelay);
    };
    timeout = setTimeout(spawn, minDelay);
    return () => clearTimeout(timeout);
  }, [minSpeed, maxSpeed, minDelay, maxDelay, reduce]);

  // Move the current star each frame until it leaves the viewport.
  useEffect(() => {
    if (!star) return;
    raf.current = requestAnimationFrame(() => {
      setStar((s) => {
        if (!s) return null;
        const rad = (s.angle * Math.PI) / 180;
        const x = s.x + s.speed * Math.cos(rad);
        const y = s.y + s.speed * Math.sin(rad);
        if (x < -20 || x > window.innerWidth + 20 || y < -20 || y > window.innerHeight + 20) {
          return null;
        }
        const distance = s.distance + s.speed;
        return { ...s, x, y, distance, scale: 1 + distance / 100 };
      });
    });
    return () => cancelAnimationFrame(raf.current);
  }, [star]);

  return (
    <svg aria-hidden className={cn("absolute inset-0 h-full w-full", className)}>
      {star && (
        <rect
          key={star.id}
          x={star.x}
          y={star.y}
          width={starWidth * star.scale}
          height={starHeight}
          fill={`url(#${gradientId})`}
          transform={`rotate(${star.angle}, ${star.x + (starWidth * star.scale) / 2}, ${star.y + starHeight / 2})`}
        />
      )}
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: trailColor, stopOpacity: 0 }} />
          <stop offset="100%" style={{ stopColor: starColor, stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
}
