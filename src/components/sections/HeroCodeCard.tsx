"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

type Tok = [string, string]; // [className, text]

const k = "text-green-300"; // keyword
const p = "text-teal-200"; // property
const s = "text-amber-200"; // string
const pn = "text-fg-subtle"; // punctuation
const t = "text-lime-300"; // type
const c = "text-fg-subtle italic"; // comment

const lines: Tok[][] = [
  [[c, "// profile.ts"]],
  [[k, "const "], ["text-fg", "developer"], [pn, ": "], [t, "Developer"], [pn, " = {"]],
  [["", "  "], [p, "name"], [pn, ": "], [s, '"Morm Puthtik"'], [pn, ","]],
  [["", "  "], [p, "role"], [pn, ": "], [s, '"Full-Stack Developer"'], [pn, ","]],
  [["", "  "], [p, "frontend"], [pn, ": ["], [s, '"React"'], [pn, ", "], [s, '"Next.js"'], [pn, "],"]],
  [["", "  "], [p, "backend"], [pn, ": ["], [s, '"Spring Boot"'], [pn, ", "], [s, '"FastAPI"'], [pn, "],"]],
  [["", "  "], [p, "data"], [pn, ": ["], [s, '"PostgreSQL"'], [pn, "],"]],
  [["", "  "], [p, "focus"], [pn, ": "], [s, '"practical software"'], [pn, ","]],
  [[pn, "};"]],
  [],
  [[k, "export default "], ["text-fg", "developer"], [pn, ";"]],
];

export function HeroCodeCard() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  return (
    <div
      role="img"
      aria-label="Code editor showing a developer profile: Morm Puthtik, Full-Stack Developer, React and Next.js on the frontend, Spring Boot and FastAPI on the backend, PostgreSQL for data."
      className="relative [perspective:1200px]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {/* glow */}
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-accent/30 via-accent-2/10 to-transparent opacity-70 blur-3xl" />

      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        className="relative overflow-hidden rounded-2xl border border-border bg-bg-elevated/90 shadow-2xl shadow-black/50 backdrop-blur-xl [transform-style:preserve-3d]"
      >
        {/* title bar */}
        <div className="flex items-center gap-2 border-b border-border/80 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]/80" />
          <span className="size-3 rounded-full bg-[#febc2e]/80" />
          <span className="size-3 rounded-full bg-[#28c840]/80" />
          <div className="ml-3 flex gap-1 font-mono text-[0.7rem]">
            <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-fg">profile.ts</span>
            <span className="hidden px-2.5 py-1 text-fg-subtle sm:block">stack.json</span>
          </div>
        </div>

        {/* code */}
        <pre className="overflow-x-auto px-4 py-5 font-mono text-[0.72rem] leading-6 sm:px-5 sm:text-[0.8rem]">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
              className="flex"
            >
              <span className="mr-4 w-5 shrink-0 text-right text-fg-subtle/50 select-none">
                {i + 1}
              </span>
              <code>
                {line.map(([cls, txt], j) => (
                  <span key={j} className={cls}>
                    {txt}
                  </span>
                ))}
                {i === lines.length - 1 && (
                  <span className="animate-blink ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 bg-accent-soft" />
                )}
              </code>
            </motion.div>
          ))}
        </pre>

        {/* status bar */}
        <div className="flex items-center justify-between border-t border-border/80 bg-white/[0.02] px-4 py-2 font-mono text-[0.65rem] text-fg-subtle">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-success" /> main
          </span>
          <span>TypeScript · UTF-8</span>
        </div>
      </motion.div>

      {/* floating chips */}
      <FloatingChip className="-top-4 -right-2 sm:-right-6" delay={1.3}>
        <span className="size-1.5 rounded-full bg-success" /> Spring Boot · microservices
      </FloatingChip>
      <FloatingChip className="-bottom-5 -left-2 sm:-left-8" delay={1.5} float={-6}>
        <span className="text-accent-soft">{"</>"}</span> Next.js · TypeScript
      </FloatingChip>
    </div>
  );
}

function FloatingChip({
  children,
  className,
  delay,
  float = 6,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
  float?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, y: [0, float, 0] }}
      transition={{
        opacity: { delay, duration: 0.5 },
        scale: { delay, duration: 0.5 },
        y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`absolute z-10 flex items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 font-mono text-[0.68rem] text-fg-muted shadow-xl shadow-black/40 backdrop-blur ${className}`}
    >
      {children}
    </motion.div>
  );
}
