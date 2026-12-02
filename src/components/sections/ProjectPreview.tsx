import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/**
 * Stylised UI mock used as a stand-in thumbnail until real screenshots exist.
 * Replace by setting `image` on the project.
 */
export function ProjectPreview({ project, className }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden rounded-xl border border-border bg-bg", className)}>
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-xl border border-border bg-bg",
        className,
      )}
    >
      <div className={cn("absolute inset-0 -z-10 bg-gradient-to-br", project.accent)} />
      <div className="bg-grid absolute inset-0 -z-10 opacity-60" />

      <div className="absolute inset-x-5 top-5 bottom-0 overflow-hidden rounded-t-lg border border-b-0 border-white/10 bg-bg-elevated/90 shadow-2xl shadow-black/60 transition-transform duration-700 ease-out group-hover/card:-translate-y-1.5 group-hover/card:scale-[1.015] sm:inset-x-8 sm:top-8">
        <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="ml-2 h-2 w-24 rounded-full bg-white/5" />
        </div>
        <div className="p-3">{mocks[project.preview]}</div>
      </div>

      <span className="absolute right-3 bottom-3 rounded-md border border-white/10 bg-bg/80 px-2 py-0.5 font-mono text-[0.6rem] text-fg-subtle backdrop-blur">
        preview placeholder
      </span>
    </div>
  );
}

const bar = "rounded bg-white/[0.06]";

const mocks: Record<Project["preview"], React.ReactNode> = {
  dashboard: (
    <div className="flex gap-3">
      <div className="hidden w-1/5 space-y-2 sm:block">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={cn(bar, "h-2", i === 1 && "bg-accent/40")} />
        ))}
      </div>
      <div className="flex-1 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {["bg-accent/25", "bg-accent-2/20", "bg-white/[0.06]"].map((c, i) => (
            <div key={i} className={cn("h-10 rounded-md", c)} />
          ))}
        </div>
        <div className="flex h-24 items-end gap-1.5 rounded-md bg-white/[0.03] p-2">
          {[40, 65, 50, 80, 60, 90, 70, 85, 55, 75].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-sm bg-gradient-to-t from-accent/30 to-accent-soft/70"
            />
          ))}
        </div>
        <div className="space-y-1.5">
          <div className={cn(bar, "h-2 w-full")} />
          <div className={cn(bar, "h-2 w-4/5")} />
        </div>
      </div>
    </div>
  ),
  chat: (
    <div className="space-y-2.5">
      <div className="ml-auto h-6 w-2/3 rounded-lg rounded-br-sm bg-accent-2/35" />
      <div className="w-4/5 space-y-1.5 rounded-lg rounded-bl-sm bg-white/[0.06] p-2.5">
        <div className={cn(bar, "h-1.5 w-full bg-white/10")} />
        <div className={cn(bar, "h-1.5 w-11/12 bg-white/10")} />
        <div className={cn(bar, "h-1.5 w-2/3 bg-white/10")} />
        <div className="flex gap-1.5 pt-1">
          <span className="h-3 w-12 rounded bg-teal-400/20" />
          <span className="h-3 w-10 rounded bg-teal-400/20" />
        </div>
      </div>
      <div className="ml-auto h-6 w-1/2 rounded-lg rounded-br-sm bg-accent-2/35" />
      <div className="mt-3 flex h-7 items-center rounded-lg border border-white/10 px-2">
        <div className={cn(bar, "h-1.5 w-1/3")} />
      </div>
    </div>
  ),
  store: (
    <div className="grid grid-cols-3 gap-2">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="space-y-1.5">
          <div
            className={cn(
              "aspect-square rounded-md",
              i % 3 === 0 ? "bg-lime-400/20" : i % 3 === 1 ? "bg-accent/20" : "bg-white/[0.06]",
            )}
          />
          <div className={cn(bar, "h-1.5 w-4/5")} />
          <div className={cn(bar, "h-1.5 w-1/3 bg-lime-300/30")} />
        </div>
      ))}
    </div>
  ),
  desktop: (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="h-5 w-16 rounded bg-teal-400/25" />
        <div className={cn(bar, "h-5 w-16")} />
        <div className={cn(bar, "h-5 w-16")} />
      </div>
      <div className="overflow-hidden rounded-md border border-white/5">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={cn("flex gap-2 px-2 py-1.5", i === 0 ? "bg-white/[0.06]" : i % 2 ? "bg-white/[0.02]" : "")}>
            <div className={cn(bar, "h-1.5 w-1/4", i === 0 && "bg-teal-300/30")} />
            <div className={cn(bar, "h-1.5 w-1/3")} />
            <div className={cn(bar, "h-1.5 w-1/5")} />
          </div>
        ))}
      </div>
    </div>
  ),
};
