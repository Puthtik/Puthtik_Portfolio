import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "GitHub", href: site.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
];

export function SocialLinks({
  className,
  include = ["GitHub", "LinkedIn", "Email"],
}: {
  className?: string;
  include?: string[];
}) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links
        .filter((l) => include.includes(l.label))
        .map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={href === "#" ? `${label} (placeholder link)` : label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="focus-ring grid size-10 place-items-center rounded-full border border-border bg-card/60 text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-fg hover:shadow-[0_0_20px_-4px_color-mix(in_oklab,var(--accent)_60%,transparent)]"
            >
              <Icon size={17} />
            </a>
          </li>
        ))}
    </ul>
  );
}
