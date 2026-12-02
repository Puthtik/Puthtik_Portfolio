"use client";

// Adapted from Aceternity UI — Hover Border Gradient.
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Direction = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";
const ORDER: Direction[] = ["TOP", "LEFT", "BOTTOM", "RIGHT"];

const moving: Record<Direction, string> = {
  TOP: "radial-gradient(20.7% 50% at 50% 0%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  LEFT: "radial-gradient(16.6% 43.1% at 0% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  BOTTOM: "radial-gradient(20.7% 50% at 50% 100%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  RIGHT: "radial-gradient(16.2% 41.2% at 100% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
};
const highlight =
  "radial-gradient(75% 181.16% at 50% 50%, #4ade80 0%, rgba(255, 255, 255, 0) 100%)";

type Props<T extends React.ElementType> = {
  as?: T;
  containerClassName?: string;
  className?: string;
  duration?: number;
  clockwise?: boolean;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function HoverBorderGradient<T extends React.ElementType = "button">({
  as,
  children,
  containerClassName,
  className,
  duration = 1,
  clockwise = true,
  ...props
}: Props<T>) {
  const Tag = (as ?? "button") as React.ElementType;
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>("TOP");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (hovered || reduce) return;
    const id = setInterval(() => {
      setDirection((d) => {
        const i = ORDER.indexOf(d);
        return ORDER[clockwise ? (i - 1 + ORDER.length) % ORDER.length : (i + 1) % ORDER.length];
      });
    }, duration * 1000);
    return () => clearInterval(id);
  }, [hovered, reduce, duration, clockwise]);

  return (
    <Tag
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "focus-ring group/btn relative flex h-min w-fit flex-col flex-nowrap content-center items-center justify-center overflow-visible rounded-full border border-border bg-white/10 p-px decoration-clone transition duration-500 active:scale-[0.97]",
        containerClassName,
      )}
      {...props}
    >
      <span
        className={cn(
          "z-10 inline-flex w-auto items-center justify-center gap-2 rounded-[inherit] bg-bg px-5 font-medium whitespace-nowrap text-fg",
          className,
        )}
      >
        {children}
      </span>
      <motion.span
        aria-hidden
        className="absolute inset-0 z-0 flex-none overflow-hidden rounded-[inherit]"
        style={{ filter: "blur(2px)" }}
        initial={{ background: moving[direction] }}
        animate={{ background: hovered ? [moving[direction], highlight] : moving[direction] }}
        transition={{ ease: "linear", duration }}
      />
      <span aria-hidden className="absolute inset-[2px] z-[1] flex-none rounded-[100px] bg-bg" />
    </Tag>
  );
}
