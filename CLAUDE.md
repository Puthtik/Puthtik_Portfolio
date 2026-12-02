@AGENTS.md

# Morm Puthtik — Developer Portfolio

Personal portfolio for Morm Puthtik (Full-Stack Developer). Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS v4, Motion (`motion/react`), Lucide icons. Single static page; no backend.

## Package manager: pnpm only

- **Never run `npm`, `npx`, `yarn` or `bun`.** A hook blocks `npm`/`npx`, and `package.json` has a `preinstall` guard.
- Use the pnpm equivalents:
  | Instead of | Use |
  | --- | --- |
  | `npm install` / `npm i` | `pnpm install` |
  | `npm install <pkg>` | `pnpm add <pkg>` (`-D` for dev deps) |
  | `npm uninstall <pkg>` | `pnpm remove <pkg>` |
  | `npm run <script>` | `pnpm <script>` |
  | `npx <bin>` | `pnpm exec <bin>` (local) or `pnpm dlx <pkg>` (one-off) |
- Never create or commit `package-lock.json` or `yarn.lock`. `pnpm-lock.yaml` is the only lockfile.
- Before adding a dependency, check whether the existing stack already covers it. Ask the owner before adding anything heavy.

## Validation rules (run before saying work is done)

1. **`pnpm check` must pass.** It runs typegen, `tsc --noEmit`, ESLint and `next build`. Report failures with the actual output; never claim success without running it.
   - For quick iteration, `pnpm typecheck` and `pnpm lint` can run separately.
   - `pnpm typecheck` runs `next typegen` first, because `LayoutProps`/`PageProps` are generated route types.
2. **The page must stay fully static.** The build output must show `○ /` (Static). Don't read the time, `Math.random()`, cookies or headers during render.
   - Example: `new Date()` in a component breaks prerendering under `cacheComponents`. That's why the copyright year lives in `src/lib/site.ts`.
3. **Check UI changes in the browser** (dev server: the `portfolio` entry in `../.claude/launch.json`):
   - **Widths:** check mobile 375px, tablet 768px and desktop. There must be no horizontal page scroll.
   - **Console:** no errors.
   - **Hidden pane:** if the browser pane is hidden, animations and `requestAnimationFrame` are paused. Check state through the DOM, and say what couldn't be checked visually.
4. **Accessibility must not regress:**
   - Text colours keep ≥ 4.5:1 contrast on `--bg`, `--bg-elevated` and `--card`.
   - Every interactive element is keyboard-reachable and has a visible `focus-ring`.
   - Dialogs and overlays use `useFocusTrap` (Escape closes, focus is restored).
   - Icon-only controls have an `aria-label`.
   - Animations respect reduced motion (`MotionProvider` sets `reducedMotion="user"`; CSS keyframes are disabled in `globals.css`).
5. **SEO metadata stays valid.** After touching `layout.tsx`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts` or `JsonLd.tsx`, load the page and confirm the `og:*` tags and JSON-LD render.

## Content rules: never invent personal information

- Don't make up achievements, employers, dates, metrics, URLs, testimonials or proficiency levels. Skills are a flat list with no levels.
- Unknown values stay as **visible placeholders**:
  - Text in `[brackets]` or prefixed `[PLACEHOLDER]`.
  - Links set to `"#"` (social links) or `undefined` (project links).
  - A `<PlaceholderTag />` in the UI.
- Content belongs in data/config, not hard-coded in components:
  - `src/lib/site.ts`: name, email, socials, CV path, location, availability.
  - `src/data/projects.ts`, `skills.ts`, `experience.ts`, `navigation.ts`.
  - Exception: the bio text lives in `src/components/sections/About.tsx`.
- When the owner supplies real content, replace the placeholder and remove its placeholder flag/tag in the same change.

## Design system rules

- The accent is light green (`#4ade80`, soft `#86efac`, secondary emerald `#34d399`). Use the tokens in `src/app/globals.css` (`bg`, `bg-elevated`, `card`, `border`, `fg`, `fg-muted`, `fg-subtle`, `accent`, `accent-2`, `accent-soft`, `success`) via Tailwind classes such as `bg-card` and `text-fg-muted`. Don't hard-code new hex colours in components.
  - Exceptions: brand colours in `src/lib/tech.ts` and the editor syntax colours.
- Reuse existing primitives before writing new ones:
  - `Button`, `Badge`/`PlaceholderTag`, `Section`, `SectionHeading`, `SpotlightCard`, `SocialLinks` in `components/ui`.
  - `Reveal`/`Stagger`/`StaggerItem` in `components/animations`.
- Keep motion subtle: transform and opacity only, with the shared easing `[0.22, 1, 0.36, 1]`. No new infinite animations without a reason.
- Lucide v1 has no brand icons.
  - GitHub/LinkedIn: `components/ui/BrandIcons.tsx`.
  - Tech logos: `react-icons`, mapped in `src/lib/tech.ts`.
- Aceternity UI effects live in `src/components/aceternity/` as adapted copies, not CLI installs:
  - Stars background and shooting stars (page backdrop).
  - Sparkles (hero).
  - Hover border gradient (CTAs).
  - Terminal (About).
  - Glowing stars (Contact).
  - Infinite moving icons (Skills).
- When adding another Aceternity component:
  - Read its source first.
  - Recolour it to the tokens.
  - Clean up timers and rAF.
  - Respect `useReducedMotion()`.
  - Keep `pnpm check` clean.
- `@tsparticles/engine`'s install script is denied in `pnpm-workspace.yaml`; it only prints messages.
- Don't make major visual or design changes without the owner's approval.

## Code conventions

- Server Components by default. Add `"use client"` only for state, effects, event handlers or `motion` components.
- Import with the `@/` alias. Shared types live in `src/types`. Use `cn()` from `@/lib/utils` to merge classes.
- Images go through `next/image`. Project screenshots go in `public/projects/` and are referenced via a project's `image` field.
- Environment variables are documented in `.env.example`:
  - `NEXT_PUBLIC_SITE_URL`
  - `NEXT_PUBLIC_FORMSPREE_FORM_ID`
- Never commit `.env*` files other than `.env.example`.
- The contact form posts to Formspree from the client (`src/lib/contact.ts`). Don't add a backend unless asked. Never send real test submissions to Formspree; mock `fetch` instead.

## Boundaries

- Don't deploy, push or publish anything without explicit approval.
- Don't commit unless asked.
- `AGENTS.md` is managed by `next dev`. Leave its marked block alone.
