"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Boxes, Code2, Database, Layers, Server, Wrench } from "lucide-react";
import { InfiniteMovingIcons, type MovingItem } from "@/components/aceternity/infinite-moving-icons";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { skillCategories, specializations } from "@/data/skills";
import { techMeta } from "@/lib/tech";
import { cn } from "@/lib/utils";
import type { SkillCategory } from "@/types";

const icons: Record<SkillCategory["icon"], typeof Code2> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
};

const marquee: MovingItem[] = skillCategories.flatMap((c) =>
  c.skills.map((s) => ({ name: s.name, ...techMeta(s.name) })),
);
const half = Math.ceil(marquee.length / 2);

const filters = [{ id: "all", title: "All" }, ...skillCategories.map((c) => ({ id: c.id, title: c.title }))];

export function Skills() {
  const [filter, setFilter] = useState("all");

  return (
    <Section id="skills" className="bg-gradient-to-b from-transparent via-bg-elevated/50 to-transparent">
      <SectionHeading
        index="02"
        eyebrow="Technical skills"
        title="Full-stack, with a Spring Boot microservices core."
        description="Technologies I use across the frontend, backend, data layer and infrastructure."
      />

      <Stagger className="mb-12 grid gap-5 md:grid-cols-2">
        {specializations.map((sp) => {
          const Icon = sp.id === "microservices" ? Boxes : Layers;
          return (
            <StaggerItem key={sp.id}>
              <SpotlightCard className="h-full border-accent/25 p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.7rem] tracking-widest text-accent-soft uppercase">
                      Specialization
                    </p>
                    <h3 className="font-medium">{sp.title}</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-fg-muted">{sp.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${sp.title} technologies`}>
                  {sp.tech.map((t) => {
                    const m = techMeta(t);
                    return (
                      <li
                        key={t}
                        className="flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-2.5 py-1 text-xs text-fg-muted"
                      >
                        <m.Icon aria-hidden className="size-3.5" style={{ color: m.color }} />
                        {t}
                      </li>
                    );
                  })}
                </ul>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </Stagger>

      <Reveal className="relative -mx-5 mb-12 space-y-3 sm:-mx-8 sm:mb-14">
        <InfiniteMovingIcons items={marquee.slice(0, half)} direction="left" speed="normal" />
        <InfiniteMovingIcons items={marquee.slice(half)} direction="right" speed="normal" />
      </Reveal>

      <div role="group" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "focus-ring relative rounded-full border px-4 py-1.5 text-sm transition-colors duration-200",
              filter === f.id
                ? "border-transparent text-fg"
                : "border-border text-fg-muted hover:border-border-strong hover:text-fg",
            )}
          >
            {filter === f.id && (
              <motion.span
                layoutId="skill-filter"
                className="absolute inset-0 rounded-full border border-accent/40 bg-accent/15"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative">{f.title}</span>
          </button>
        ))}
      </div>

      <Stagger className="grid gap-5 md:grid-cols-2">
        {skillCategories.map((cat) => {
          const Icon = icons[cat.icon];
          const dimmed = filter !== "all" && filter !== cat.id;
          return (
            <StaggerItem key={cat.id}>
              <motion.div
                animate={{ opacity: dimmed ? 0.3 : 1, scale: dimmed ? 0.98 : 1 }}
                transition={{ duration: 0.35 }}
                className="h-full"
              >
                <SpotlightCard
                  className={cn("h-full p-6 sm:p-7", filter === cat.id && "border-accent/40")}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-xl border border-border bg-bg text-accent-soft">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-medium">{cat.title}</h3>
                        <p className="text-sm text-fg-muted">{cat.description}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-fg-subtle">
                      {String(cat.skills.length).padStart(2, "0")}
                    </span>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {cat.skills.map((s) => {
                      const m = techMeta(s.name);
                      return (
                        <li key={s.name}>
                          <span
                            style={{ "--tech": m.color } as React.CSSProperties}
                            className="group/tech flex cursor-default items-center gap-2.5 rounded-xl border border-border bg-bg/60 py-1.5 pr-3.5 pl-1.5 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--tech)_45%,transparent)] hover:shadow-[0_6px_24px_-8px_var(--tech)]"
                          >
                            <span className="grid size-7 place-items-center rounded-lg bg-[color-mix(in_oklab,var(--tech)_14%,transparent)] text-[var(--tech)] transition-transform duration-300 group-hover/tech:scale-110">
                              <m.Icon aria-hidden className="size-4" />
                            </span>
                            <span className="text-fg-muted transition-colors group-hover/tech:text-fg">
                              {s.name}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </SpotlightCard>
              </motion.div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
