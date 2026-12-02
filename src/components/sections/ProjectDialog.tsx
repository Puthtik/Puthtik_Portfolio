"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, X } from "lucide-react";
import { Badge, PlaceholderTag } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectPreview } from "@/components/sections/ProjectPreview";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import type { Project } from "@/types";

export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, !!project, onClose);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div aria-hidden className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-border bg-bg-elevated shadow-2xl sm:rounded-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="focus-ring absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full border border-border bg-bg/80 text-fg-muted backdrop-blur transition-colors hover:text-fg"
            >
              <X className="size-4" />
            </button>

            <ProjectPreview project={project} className="aspect-[16/8] rounded-none border-0 border-b" />

            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs text-accent-soft">{project.tagline}</p>
              <h3 id="project-dialog-title" className="mt-2 text-2xl font-semibold tracking-tight">
                {project.title}
              </h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{project.description}</p>

              <h4 className="mt-8 font-mono text-xs tracking-widest text-fg-subtle uppercase">
                Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.details.map((d) => (
                  <li key={d} className="flex gap-3 text-sm text-fg-muted">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span className={d.startsWith("[PLACEHOLDER]") ? "text-amber-300/80" : ""}>
                      {d}
                    </span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-8 font-mono text-xs tracking-widest text-fg-subtle uppercase">
                Tech stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge key={t} tone="accent">
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                {project.repoUrl ? (
                  <Button href={project.repoUrl} target="_blank" rel="noreferrer" variant="secondary">
                    <GithubIcon size={16} /> Repository
                  </Button>
                ) : (
                  <Button variant="secondary" disabled>
                    <GithubIcon size={16} /> Repository
                  </Button>
                )}
                {project.liveUrl ? (
                  <Button href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live demo <ExternalLink className="size-4" />
                  </Button>
                ) : (
                  <Button disabled>
                    Live demo <ExternalLink className="size-4" />
                  </Button>
                )}
                {(!project.repoUrl || !project.liveUrl) && <PlaceholderTag label="links pending" />}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
