"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { BookOpen, Code2, GraduationCap, Rocket } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Badge, PlaceholderTag } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timeline } from "@/data/experience";
import type { TimelineItem } from "@/types";

const kindMeta: Record<TimelineItem["kind"], { icon: typeof Code2; label: string }> = {
  project: { icon: Rocket, label: "Project" },
  training: { icon: Code2, label: "Training" },
  learning: { icon: BookOpen, label: "Learning" },
  education: { icon: GraduationCap, label: "Education" },
};

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section id="experience" className="bg-gradient-to-b from-transparent via-bg-elevated/50 to-transparent">
      <SectionHeading
        index="04"
        eyebrow="Experience & education"
        title="My journey so far."
        description="Education, training and the hands-on projects that shaped how I build software."
      />

      <ol ref={ref} className="relative ml-4 sm:ml-0">
        {/* track */}
        <div className="absolute top-2 bottom-2 left-0 w-px bg-border sm:left-1/2" />
        <motion.div
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-transparent sm:left-1/2"
        />

        {timeline.map((item, i) => {
          const { icon: Icon, label } = kindMeta[item.kind];
          const right = i % 2 === 1;
          return (
            <li key={item.id} className="relative pb-12 pl-10 last:pb-0 sm:grid sm:grid-cols-2 sm:gap-16 sm:pl-0">
              <span className="absolute top-1 left-0 z-10 grid size-9 -translate-x-1/2 place-items-center rounded-full border border-border bg-bg text-accent-soft shadow-[0_0_0_6px_var(--bg)] sm:left-1/2">
                <Icon className="size-4" />
              </span>

              <Reveal
                y={16}
                className={right ? "sm:col-start-2" : "sm:col-start-1 sm:text-right"}
              >
                <div className={`flex flex-wrap items-center gap-2 ${right ? "" : "sm:justify-end"}`}>
                  <span className="font-mono text-xs text-fg-subtle">{item.period}</span>
                  <Badge tone="accent">{label}</Badge>
                  {item.placeholder && <PlaceholderTag />}
                </div>
                <div className="group mt-3 rounded-2xl border border-border bg-card/60 p-5 text-left transition-colors duration-300 hover:border-border-strong sm:p-6">
                  <h3 className="font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-0.5 text-sm text-accent-soft/80">{item.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{item.description}</p>
                  {item.tags && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
