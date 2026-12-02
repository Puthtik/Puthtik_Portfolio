"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { HoverBorderGradient } from "@/components/aceternity/hover-border-gradient";
import { SparklesCore } from "@/components/aceternity/sparkles";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroCodeCard } from "@/components/sections/HeroCodeCard";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const rotating = ["web applications", "microservices", "REST APIs", "AI-powered tools"];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % rotating.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative flex min-h-dvh items-center pt-28 pb-20 sm:pt-32">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div>
          {site.available && (
            <motion.div {...fadeUp(0.1)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-fg-muted backdrop-blur">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-success" />
                </span>
                Open to opportunities
              </span>
            </motion.div>
          )}

          <motion.p {...fadeUp(0.2)} className="mt-8 font-mono text-sm text-accent-soft">
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            {...fadeUp(0.3)}
            className="mt-3 text-5xl font-semibold tracking-tighter sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient animate-shine">{site.name}</span>
          </motion.h1>

          {/* Sparkles strip beneath the name */}
          <motion.div {...fadeUp(0.35)} aria-hidden className="relative mt-2 h-14 w-full max-w-md">
            <div className="absolute top-0 left-0 h-[2px] w-3/4 bg-gradient-to-r from-transparent via-accent to-transparent blur-sm" />
            <div className="absolute top-0 left-0 h-px w-3/4 bg-gradient-to-r from-transparent via-accent to-transparent" />
            <div className="absolute top-0 left-[15%] h-[5px] w-1/3 bg-gradient-to-r from-transparent via-accent-2 to-transparent blur-sm" />
            <div className="absolute top-0 left-[15%] h-px w-1/3 bg-gradient-to-r from-transparent via-accent-2 to-transparent" />
            <SparklesCore className="h-full w-full [mask-image:radial-gradient(55%_100%_at_35%_0%,white,transparent)]" />
          </motion.div>

          <motion.p
            {...fadeUp(0.4)}
            className="mt-1 text-2xl font-medium tracking-tight text-fg sm:text-3xl"
          >
            {site.title}
          </motion.p>

          <motion.p
            {...fadeUp(0.5)}
            className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-fg-muted sm:text-lg"
          >
            I enjoy building practical software end to end — from typed React and Next.js
            interfaces to Spring Boot and FastAPI services backed by solid relational data. Right
            now I&apos;m focused on{" "}
            <span className="sr-only">{rotating.join(", ")}</span>
            <span aria-hidden className="relative inline-flex h-[1.5em] overflow-hidden align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotating[i]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="font-medium whitespace-nowrap text-fg"
                >
                  {rotating[i]}
                </motion.span>
              </AnimatePresence>
            </span>
            .
          </motion.p>

          <motion.div {...fadeUp(0.6)} className="mt-10 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Button href="#projects" size="lg" className="px-5 sm:px-6">
              View My Projects
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Button>
            <HoverBorderGradient as="a" href="#contact" className="h-12 px-5 text-[0.95rem] sm:px-6">
              Contact Me
            </HoverBorderGradient>
          </motion.div>

          <motion.div
            {...fadeUp(0.7)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <SocialLinks include={["GitHub", "LinkedIn"]} />
            <span className="h-6 w-px bg-border" />
            <span className="flex items-center gap-1.5 text-sm text-fg-subtle">
              <MapPin className="size-4" /> {site.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          className="mx-auto w-full max-w-lg lg:max-w-none"
        >
          <HeroCodeCard />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.65rem] tracking-widest text-fg-subtle uppercase transition-colors hover:text-fg lg:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
