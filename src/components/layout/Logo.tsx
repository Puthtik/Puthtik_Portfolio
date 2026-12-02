import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="#home" className="focus-ring group flex items-center gap-2.5 rounded-lg">
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-xl border border-border bg-card font-mono text-sm font-semibold transition-colors group-hover:border-accent/60">
        <span className="absolute inset-0 bg-gradient-to-br from-accent/30 to-accent-2/10 opacity-60 transition-opacity group-hover:opacity-100" />
        <span className="relative">{site.shortName}</span>
      </span>
      <span className="hidden font-medium tracking-tight sm:block">
        {site.name}
        <span className="text-accent">.</span>
      </span>
    </Link>
  );
}
