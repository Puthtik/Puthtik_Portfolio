import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl sm:mb-16", className)}>
      <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-accent-soft uppercase">
        <span className="text-fg-subtle">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-pretty text-fg-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
