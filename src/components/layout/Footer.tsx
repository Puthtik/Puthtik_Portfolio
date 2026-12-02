import { BackToTop } from "@/components/ui/BackToTop";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navLinks } from "@/data/navigation";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-border/70 bg-bg-elevated/40">
      <div className="container-page flex flex-col gap-10 py-12 md:flex-row md:items-center md:justify-between">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-fg-muted">
            {site.title} building practical software, from database to interface.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </div>

      <div className="container-page flex items-center justify-between gap-4 border-t border-border/60 py-6 text-xs text-fg-subtle">
        <p>
          © {site.copyrightYear} {site.name}. All rights reserved.
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
