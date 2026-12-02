"use client";

// Adapted from Aceternity UI — Glowing Stars Background Card.
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function GlowingStarsBackgroundCard({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const [mouseEnter, setMouseEnter] = useState(false);
  return (
    <div
      onMouseEnter={() => setMouseEnter(true)}
      onMouseLeave={() => setMouseEnter(false)}
      className={cn(
        "rounded-2xl border border-border bg-[linear-gradient(110deg,var(--card)_0.6%,var(--bg-elevated))] p-4 transition-colors duration-300 hover:border-border-strong",
        className,
      )}
    >
      <Illustration mouseEnter={mouseEnter} />
      <div className="px-2 pb-2">{children}</div>
    </div>
  );
}

const STARS = 108;
const COLUMNS = 18;

function Illustration({ mouseEnter }: { mouseEnter: boolean }) {
  const [glowing, setGlowing] = useState<number[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setGlowing(Array.from({ length: 5 }, () => Math.floor(Math.random() * STARS)));
    }, 3000);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div
      aria-hidden
      className="h-28 w-full p-1"
      style={{ display: "grid", gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`, gap: "1px" }}
    >
      {Array.from({ length: STARS }, (_, i) => {
        const isGlowing = glowing.includes(i);
        const delay = (i % 10) * 0.1;
        const staticDelay = i * 0.01;
        return (
          <div key={i} className="relative flex items-center justify-center">
            <Star isGlowing={mouseEnter || isGlowing} delay={mouseEnter ? staticDelay : delay} />
            {mouseEnter && <Glow delay={staticDelay} />}
            <AnimatePresence mode="wait">{isGlowing && <Glow delay={delay} />}</AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function Star({ isGlowing, delay }: { isGlowing: boolean; delay: number }) {
  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={{
        scale: isGlowing ? [1, 1.2, 2.5, 2.2, 1.5] : 1,
        background: isGlowing ? "#f0fdf4" : "#52525b",
      }}
      transition={{ duration: 2, ease: "easeInOut", delay }}
      className="relative z-20 h-px w-px rounded-full bg-zinc-600"
    />
  );
}

function Glow({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2, ease: "easeInOut", delay }}
      className="absolute left-1/2 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-accent shadow-2xl shadow-accent blur-[1px]"
    />
  );
}
