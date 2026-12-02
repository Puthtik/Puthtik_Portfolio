"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GlowingStarsBackgroundCard } from "@/components/aceternity/glowing-stars";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { site } from "@/lib/site";

const channels = [
  { label: "GitHub", value: "[github.com/username]", href: site.github, Icon: GithubIcon },
  { label: "LinkedIn", value: "[linkedin.com/in/username]", href: site.linkedin, Icon: LinkedinIcon },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <Section id="contact">
      <SectionHeading
        index="05"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something <span className="text-gradient">useful together.</span>
          </>
        }
        description="Have a project, a role or just a question? I'm happy to talk — reach out through the form or any of the channels below."
      />

      <div className="grid gap-5 lg:grid-cols-5">
        <Reveal className="space-y-5 lg:col-span-2">
          <GlowingStarsBackgroundCard>
            <div className="mt-2 flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent-soft">
                <Mail className="size-5" />
              </span>
              <PlaceholderTag />
            </div>
            <p className="mt-5 text-sm text-fg-muted">Email</p>
            <p className="mt-1 font-medium break-all">{site.email}</p>
            <div className="mt-5 flex gap-2">
              <Button href={`mailto:${site.email}`} size="sm">
                Send email
              </Button>
              <Button onClick={copyEmail} size="sm" variant="secondary" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "y" : "n"}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="flex items-center gap-1.5"
                  >
                    {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
                    {copied ? "Copied" : "Copy"}
                  </motion.span>
                </AnimatePresence>
              </Button>
            </div>
          </GlowingStarsBackgroundCard>

          {channels.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="focus-ring group flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
            >
              <span className="grid size-10 place-items-center rounded-xl border border-border bg-bg text-fg-muted transition-colors group-hover:text-fg">
                <Icon size={18} />
              </span>
              <span className="flex-1">
                <span className="block text-sm text-fg-muted">{label}</span>
                <span className="block font-medium">{value}</span>
              </span>
              <ArrowUpRight className="size-5 text-fg-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <SpotlightCard className="h-full p-6 sm:p-8">
            <ContactForm />
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
