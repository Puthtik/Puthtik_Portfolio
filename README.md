# Morm Puthtik — Developer Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion** and **Lucide**.

## Run locally

This project uses **pnpm** — `npm install` is blocked by a `preinstall` guard.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # typecheck + lint + production build
```

## Where content lives

| What | File |
| --- | --- |
| Name, email, social links, CV path, location | `src/lib/site.ts` |
| Navigation | `src/data/navigation.ts` |
| Skills | `src/data/skills.ts` |
| Projects (links, descriptions, details) | `src/data/projects.ts` |
| Timeline (education / training / projects) | `src/data/experience.ts` |
| Bio text | `src/components/sections/About.tsx` |
| CV PDF | `public/resume/Morm-Puthtik-CV.pdf` |
| Project screenshots | `public/projects/` (then set `image` on the project) |

Project screenshots: put them in `public/projects/` and set `image: "/projects/<file>.png"` on the project — they're served through `next/image` (AVIF/WebP, responsive sizes).

Anything in `[brackets]`, marked `PLACEHOLDER`, or linked to `#` is placeholder content.

## Structure

```
src/
├── app/                 layout, page, global design tokens
├── components/
│   ├── animations/      Reveal / Stagger, ambient background, motion config
│   ├── layout/          Navbar, Footer, Logo
│   ├── sections/        Hero, About, Skills, Projects, Experience, Contact
│   └── ui/              Button, Badge, Section, SectionHeading, SpotlightCard, icons
├── data/                content as typed data
├── hooks/               useActiveSection, useScrolled
├── lib/                 site config, utils, tech metadata
└── types/
```

## SEO

- Metadata, Open Graph and Twitter cards: `src/app/layout.tsx`
- Generated social image: `src/app/opengraph-image.tsx`
- Favicon: `src/app/icon.svg` · Apple touch icon: `src/app/apple-icon.tsx`
- `sitemap.xml`, `robots.txt`, web manifest: `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`
- schema.org `Person` structured data: `src/components/seo/JsonLd.tsx`

## Contact form

The form posts to [Formspree](https://formspree.io) straight from the browser (no backend code).

1. Create a free Formspree account and a new form; set it to deliver to your email.
2. Copy the form ID from its endpoint `https://formspree.io/f/<FORM_ID>`.
3. Set `NEXT_PUBLIC_FORMSPREE_FORM_ID=<FORM_ID>` in `.env.local` locally and in your host's environment variables.
4. Restart `pnpm dev` / redeploy (the value is inlined at build time).

Includes client-side validation, a honeypot spam trap, loading / success / error states, and an "email me instead" fallback. Without a form ID the button opens the visitor's email app with the message pre-filled.

## Deployment

1. Copy `.env.example` to `.env.local` (or set it in your host's dashboard) and set `NEXT_PUBLIC_SITE_URL` to the real domain.
2. Set `NEXT_PUBLIC_FORMSPREE_FORM_ID` (see Contact form).
3. `pnpm check` must pass.
4. Deploy to any Next.js host (Vercel, Netlify, a Node server with `pnpm start`, or Docker).

Before going live, check that every placeholder above has been replaced and that `public/resume/Morm-Puthtik-CV.pdf` exists.
