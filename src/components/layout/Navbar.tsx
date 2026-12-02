"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { HoverBorderGradient } from "@/components/aceternity/hover-border-gradient";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { navLinks } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useScrolled } from "@/hooks/useScrolled";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((l) => l.href.slice(1));

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const close = useCallback(() => setOpen(false), []);
  // Trap focus across the whole header so the toggle button stays reachable.
  useFocusTrap(headerRef, open, close);

  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "transition-all duration-500",
          scrolled || open
            ? "border-b border-border/70 bg-bg/75 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-4">
          <Logo />

          <ul className="hidden items-center gap-1 rounded-full border border-border/60 bg-card/40 p-1 backdrop-blur lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Link
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "focus-ring relative block rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200",
                      isActive ? "text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <HoverBorderGradient
              as="a"
              href={site.cv}
              download
              containerClassName="hidden sm:flex"
              className="h-9 px-4 text-sm"
            >
              <Download className="size-4 transition-transform group-hover/btn:translate-y-0.5" />
              Download CV
            </HoverBorderGradient>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="focus-ring grid size-10 place-items-center rounded-full border border-border bg-card/60 text-fg lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 bottom-0 bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
              className="container-page flex flex-col gap-1 pt-6"
            >
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-baseline gap-4 rounded-xl px-3 py-3 text-2xl font-medium tracking-tight transition-colors",
                      active === link.href.slice(1) ? "text-fg" : "text-fg-muted",
                    )}
                  >
                    <span className="font-mono text-xs text-accent-soft">0{i + 1}</span>
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                className="mt-6 px-3"
              >
                <Button href={site.cv} download className="w-full" size="lg">
                  <Download className="size-4" /> Download CV
                </Button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
