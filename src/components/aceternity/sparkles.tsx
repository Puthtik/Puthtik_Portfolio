"use client";

// Adapted from Aceternity UI — Sparkles (tsParticles, slim bundle).
import { useId, useState } from "react";
import type { Engine } from "@tsparticles/engine";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// Must be a stable reference: tsParticles v4 initialises the engine once per app.
const initEngine = (engine: Engine) => loadSlim(engine);

export function SparklesCore({
  className,
  minSize = 0.4,
  maxSize = 1.2,
  speed = 3,
  particleColor = "#86efac",
  particleDensity = 600,
}: {
  className?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
}) {
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  const id = useId();

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 1 }}
      className={cn("pointer-events-none", className)}
    >
      <ParticlesProvider init={initEngine}>
        <Particles
          id={id}
          className="h-full w-full"
          particlesLoaded={() => setReady(true)}
          options={{
            background: { color: { value: "transparent" } },
            fullScreen: { enable: false, zIndex: 1 },
            fpsLimit: 60,
            detectRetina: true,
            particles: {
              color: { value: particleColor },
              move: {
                enable: true,
                direction: "none",
                outModes: { default: "out" },
                speed: { min: 0.1, max: 1 },
              },
              number: { density: { enable: true, width: 400, height: 400 }, value: particleDensity },
              opacity: {
                value: { min: 0.1, max: 1 },
                animation: { enable: true, speed, sync: false, startValue: "random" },
              },
              shape: { type: "circle" },
              size: { value: { min: minSize, max: maxSize } },
            },
          }}
        />
      </ParticlesProvider>
    </motion.div>
  );
}
