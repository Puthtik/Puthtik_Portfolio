import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "accent" | "warn";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] tracking-tight",
        tone === "default" && "border-border bg-white/[0.03] text-fg-muted",
        tone === "accent" && "border-accent/30 bg-accent/10 text-accent-soft",
        tone === "warn" && "border-amber-500/30 bg-amber-500/10 text-amber-300",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Small marker for content still awaiting real information. */
export function PlaceholderTag({ label = "placeholder" }: { label?: string }) {
  return <Badge tone="warn">{label}</Badge>;
}
