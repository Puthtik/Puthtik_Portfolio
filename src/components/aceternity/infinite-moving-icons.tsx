"use client";

// Adapted from Aceternity UI — Infinite Moving Cards (rendered twice in React
// for a seamless loop instead of cloning DOM nodes).
import { cn } from "@/lib/utils";

export type MovingItem = { name: string; color: string; Icon: React.ComponentType<{ className?: string }> };

export function InfiniteMovingIcons({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: {
  items: MovingItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) {
  const duration = { fast: "25s", normal: "45s", slow: "80s" }[speed];

  const list = (copy: boolean) =>
    items.map(({ name, color, Icon }) => (
      <li
        key={`${copy ? "b" : "a"}-${name}`}
        aria-hidden={copy || undefined}
        style={{ "--tech": color } as React.CSSProperties}
        className="group/tech flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-[linear-gradient(180deg,var(--card),var(--bg-elevated))] py-3 pr-5 pl-3 transition-colors duration-300 hover:border-[color-mix(in_oklab,var(--tech)_45%,transparent)]"
      >
        <span className="grid size-9 place-items-center rounded-xl bg-white/[0.04] text-fg-muted transition-colors duration-300 group-hover/tech:bg-[color-mix(in_oklab,var(--tech)_14%,transparent)] group-hover/tech:text-[var(--tech)]">
          <Icon className="size-5" />
        </span>
        <span className="text-sm whitespace-nowrap text-fg-muted transition-colors group-hover/tech:text-fg">
          {name}
        </span>
      </li>
    ));

  return (
    <div
      className={cn(
        "relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]",
        className,
      )}
    >
      <ul
        style={
          {
            "--animation-duration": duration,
            "--animation-direction": direction === "left" ? "normal" : "reverse",
          } as React.CSSProperties
        }
        className={cn(
          "animate-scroll flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-2",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {list(false)}
        {list(true)}
      </ul>
    </div>
  );
}
