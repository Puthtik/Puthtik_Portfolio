"use client";

// Adapted from Aceternity UI — Terminal (typing animation; sound removed).
import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type TokenType = "command" | "flag" | "string" | "path" | "default";

function tokenize(text: string): { type: TokenType; value: string }[] {
  let first = true;
  return text.split(/(\s+)/).map((word) => {
    if (/^\s+$/.test(word)) return { type: "default", value: word };
    if (first) {
      first = false;
      return { type: "command", value: word };
    }
    if (word.startsWith("-")) return { type: "flag", value: word };
    if (/^["'].*["']$/.test(word)) return { type: "string", value: word };
    if (word.includes("/") || word.startsWith(".") || word.startsWith("~"))
      return { type: "path", value: word };
    return { type: "default", value: word };
  });
}

const tokenColors: Record<TokenType, string> = {
  command: "text-green-300",
  flag: "text-teal-300",
  string: "text-amber-200",
  path: "text-emerald-300",
  default: "text-zinc-300",
};

function Highlighted({ text }: { text: string }) {
  return (
    <>
      {tokenize(text).map((t, i) => (
        <span key={i} className={tokenColors[t.type]}>
          {t.value}
        </span>
      ))}
    </>
  );
}

type Line = { type: "command" | "output"; content: string };
type Phase = "idle" | "typing" | "outputting" | "pausing" | "done";

export function Terminal({
  commands,
  outputs = {},
  username = "user@host",
  title,
  className,
  typingSpeed = 45,
  delayBetweenCommands = 700,
  initialDelay = 400,
}: {
  commands: string[];
  outputs?: Record<number, string[]>;
  username?: string;
  title?: string;
  className?: string;
  typingSpeed?: number;
  delayBetweenCommands?: number;
  initialDelay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();

  // Full transcript — shown at once for reduced motion and exposed to screen readers.
  const transcript = useMemo(
    () =>
      commands.flatMap<Line>((c, i) => [
        { type: "command", content: c },
        ...(outputs[i] ?? []).map((o) => ({ type: "output" as const, content: o })),
      ]),
    [commands, outputs],
  );

  const [lines, setLines] = useState<Line[]>([]);
  const [typed, setTyped] = useState("");
  const [cmd, setCmd] = useState(0);
  const [out, setOut] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");

  const current = commands[cmd] ?? "";
  const currentOutputs = useMemo(() => outputs[cmd] ?? [], [outputs, cmd]);
  const isLast = cmd === commands.length - 1;

  useEffect(() => {
    if (!inView || phase !== "idle" || reduce) return;
    const t = setTimeout(() => setPhase("typing"), initialDelay);
    return () => clearTimeout(t);
  }, [inView, phase, initialDelay, reduce]);

  useEffect(() => {
    if (phase !== "typing") return;
    if (typed.length < current.length) {
      const t = setTimeout(
        () => setTyped(current.slice(0, typed.length + 1)),
        typingSpeed + Math.random() * 30,
      );
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLines((l) => [...l, { type: "command", content: current }]);
      setTyped("");
      setOut(0);
      setPhase(currentOutputs.length ? "outputting" : isLast ? "done" : "pausing");
    }, 120);
    return () => clearTimeout(t);
  }, [phase, typed, current, typingSpeed, currentOutputs.length, isLast]);

  useEffect(() => {
    if (phase !== "outputting") return;
    if (out < currentOutputs.length) {
      const t = setTimeout(() => {
        setLines((l) => [...l, { type: "output", content: currentOutputs[out] }]);
        setOut((o) => o + 1);
      }, 140);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase(isLast ? "done" : "pausing"), 250);
    return () => clearTimeout(t);
  }, [phase, out, currentOutputs, isLast]);

  useEffect(() => {
    if (phase !== "pausing") return;
    const t = setTimeout(() => {
      setCmd((c) => c + 1);
      setPhase("typing");
    }, delayBetweenCommands);
    return () => clearTimeout(t);
  }, [phase, delayBetweenCommands]);

  useEffect(() => {
    const el = contentRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typed]);

  const shown = reduce ? transcript : lines;
  const prompt = (
    <span className="select-none">
      <span className="text-green-400">{username}</span>
      <span className="text-zinc-500">:</span>
      <span className="text-teal-300">~</span>
      <span className="text-zinc-500">$</span>{" "}
    </span>
  );
  const cursor = <span className="animate-blink ml-0.5 inline-block h-4 w-2 bg-accent-soft align-middle" />;

  return (
    <div ref={containerRef} className={cn("w-full font-mono text-xs sm:text-[0.8rem]", className)}>
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated/90 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-border/80 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]/80" />
          <span className="size-3 rounded-full bg-[#febc2e]/80" />
          <span className="size-3 rounded-full bg-[#28c840]/80" />
          <span className="flex-1 truncate text-center text-[0.7rem] text-fg-subtle">
            {title ?? `${username} — zsh`}
          </span>
          <span className="w-[52px]" />
        </div>

        {/* Screen readers get the whole transcript once instead of the typing effect. */}
        <div className="sr-only">
          {transcript.map((l, i) => (
            <p key={i}>{l.type === "command" ? `$ ${l.content}` : l.content}</p>
          ))}
        </div>

        <div
          ref={contentRef}
          aria-hidden
          className="min-h-72 flex-1 overflow-y-auto p-4 leading-relaxed [scrollbar-width:none]"
        >
          {shown.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {line.type === "command" ? (
                <>
                  {prompt}
                  <Highlighted text={line.content} />
                </>
              ) : (
                <span className="text-fg-muted">{line.content}</span>
              )}
            </div>
          ))}
          {phase === "typing" && (
            <div className="whitespace-pre-wrap">
              {prompt}
              <Highlighted text={typed} />
              {cursor}
            </div>
          )}
          {(phase === "idle" || phase === "outputting" || phase === "pausing" || phase === "done" || reduce) &&
            phase !== "typing" && (
              <div className="whitespace-pre-wrap">
                {prompt}
                {cursor}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
