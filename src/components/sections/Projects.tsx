"use client";

import { useCallback, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Badge, PlaceholderTag } from "@/components/ui/Badge";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectDialog } from "@/components/sections/ProjectDialog";
import { ProjectPreview } from "@/components/sections/ProjectPreview";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

// At 2 columns, an odd number of regular cards leaves the last one alone — let it span.
const orphanAtMd = projects.filter((p) => !p.featured).length % 2 === 1;

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <Section id="projects">
      <SectionHeading
        index="03"
        eyebrow="Featured projects"
        title={
          <>
            Things I&apos;ve built, <span className="text-fg-muted">from microservices to desktop apps.</span>
          </>
        }
      />

      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
        {projects.map((p, idx) => (
          <StaggerItem
            key={p.slug}
            className={cn(
              p.featured && "col-span-full",
              idx === projects.length - 1 && orphanAtMd && "md:col-span-2 lg:col-span-1",
            )}
          >
            <ProjectCard
              project={p}
              wide={idx === projects.length - 1 && orphanAtMd}
              onOpen={() => setSelected(p)}
            />
          </StaggerItem>
        ))}
      </Stagger>

      <ProjectDialog project={selected} onClose={close} />
    </Section>
  );
}

function ProjectCard({
  project,
  wide,
  onOpen,
}: {
  project: Project;
  /** Spans two columns at tablet width — use a side-by-side layout there. */
  wide?: boolean;
  onOpen: () => void;
}) {
  const featured = project.featured;
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "group/card relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60 p-3 transition-colors duration-300 hover:border-border-strong",
        featured && "lg:grid lg:grid-cols-[1.25fr_1fr] lg:gap-2",
        wide && "md:grid md:grid-cols-2 md:gap-2 lg:flex",
      )}
    >
      {/* hover glow */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 [background:radial-gradient(600px_circle_at_50%_0%,color-mix(in_oklab,var(--accent)_12%,transparent),transparent_50%)]" />

      <button
        onClick={onOpen}
        aria-label={`View details for ${project.title}`}
        className="focus-ring block rounded-xl text-left"
      >
        <ProjectPreview
          project={project}
          className={cn(
            "aspect-[16/10]",
            featured && "lg:aspect-auto lg:h-full lg:min-h-80",
            wide && "md:aspect-auto md:h-full md:min-h-64 lg:aspect-[16/10] lg:h-auto lg:min-h-0",
          )}
        />
      </button>

      <div className={cn("relative flex flex-1 flex-col p-4 sm:p-5", featured && "lg:p-8")}>
        <div className="flex items-center gap-2">
          <p className="font-mono text-xs text-accent-soft">{project.tagline}</p>
          {featured && <Badge tone="accent">Featured</Badge>}
          {project.placeholder && <PlaceholderTag label="details needed" />}
        </div>

        <h3 className={cn("mt-2 font-semibold tracking-tight", featured ? "text-2xl sm:text-3xl" : "text-xl")}>
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted sm:text-[0.95rem]">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <button
            onClick={onOpen}
            className="focus-ring group/link inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-fg"
          >
            View details
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-1.5">
            <IconLink href={project.repoUrl} label="GitHub repository">
              <GithubIcon size={16} />
            </IconLink>
            <IconLink href={project.liveUrl} label="Live demo">
              <ExternalLink className="size-4" />
            </IconLink>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href?: string;
  label: string;
  children: React.ReactNode;
}) {
  const cls =
    "focus-ring grid size-9 place-items-center rounded-full border border-border text-fg-muted transition-all duration-300";
  if (!href) {
    return (
      <span
        role="img"
        title={`${label} — placeholder (not available yet)`}
        aria-label={`${label} not available yet`}
        className={cn(cls, "cursor-not-allowed border-dashed opacity-50")}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={cn(cls, "hover:border-accent/50 hover:text-fg")}>
      {children}
    </a>
  );
}
