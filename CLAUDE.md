# CLAUDE.md

Project instructions for Claude Code when working on hudwahab-site.

## Project Overview

hudwahab-site is the personal site for Hud Wahab: what he builds, proof that opens, and how to reach him. It is a Next.js 14 App Router site deployed on Vercel — inspired closely by the visual design of https://www.mohammadhameed.dev/.

The canonical domain is hudwahab.com.

## Design Reference

Source design: https://www.mohammadhameed.dev/ (Webflow — not replicable, but design tokens extracted)

Exact extracted design tokens:
- **Page background:** `#fafafa` (--neutral-50)
- **Card background:** `#ffffff`
- **Card shadow:** `0 1px 5px 3px rgba(0,0,0,0.05)` (Tailwind: `shadow-card`)
- **Card hover shadow:** `0 3px 15px 3px rgba(0,0,0,0.08)` (Tailwind: `shadow-card-hover`)
- **Border radius (cards):** `1rem` / `1.5rem` (Tailwind: `rounded-2xl` / `rounded-3xl`)
- **Border radius (pills):** `10rem` (Tailwind: `rounded-full`)
- **Accent (orange):** `#ff5f00` (--accent-1-500) — used for "Hello," heading and nav active state
- **Heading text:** `#171717` (--neutral-900)
- **Body text:** `#525252` (--neutral-600)
- **Secondary text:** `#737373` (--neutral-500)
- **Label/muted text:** `#a3a3a3` (--neutral-400)
- **Divider/border:** `#e5e5e5` (--neutral-200)
- **Body font:** Plus Jakarta Sans (Google Fonts, via `next/font/google`)
- **Brand/logo font:** **Wreath** Medium (500) — Adobe Fonts (Typekit). Loaded via `<link href="https://use.typekit.net/kia8fkx.css">` in `app/layout.tsx`; Tailwind `font-script` → `["wreath","cursive"]`. The reference uses "Kingsman" (demo, personal-use only) — Wreath is the licensed lookalike (covered by the active Creative Cloud subscription; keep CC active or the kit stops serving).

Reference screenshots saved at `/tmp/mohammadhameed_*.png` for visual comparison.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Fonts:** `next/font/google` — Plus Jakarta Sans + Dancing Script
- **Deployment:** Vercel (auto-deploys from `main` branch)
- **Node version:** managed by Vercel (LTS)

## Architecture

**One page** (the old /about-me redirects to `/#about`):

```
app/
  layout.tsx         — root layout, fonts (Jakarta + Wreath/Typekit), metadata (hudwahab.com, "Hud Wahab")
  page.tsx           — Hero → Work → Writing → About → CV on request → Contact → Footer
components/
  SiteNav.tsx, HeroSection.tsx, WorkSection.tsx (3 open projects), WritingSection.tsx (Zenodo + Scholar),
  AboutSection.tsx, CvSection.tsx ("CV on request" + email; no CV file is published),
  ContactSection.tsx (email + LinkedIn, one line linking multimodeai.com),
  SiteFooter.tsx, FadeIn.tsx (ONLY "use client" component)
public/token-burn/   — static Token Burn dashboard snapshot, no longer linked from the page;
                       refresh with `npm run refresh:burn` (source repo: ~/Developments/token-burn-dashboard)
```

**Photos: served from Cloudinary** (cloud `nmcore`), NOT committed to git (`/public/*.{png,jpg,jpeg}` is gitignored). `next.config.mjs` allows `res.cloudinary.com/nmcore/**` in `images.remotePatterns`.
- home hero  = `https://res.cloudinary.com/nmcore/image/upload/hud_rerofh`
- about photo = `https://res.cloudinary.com/nmcore/image/upload/hud-river_qg866f`

Use Next `<Image>` (never `<img>`). To add a new photo: upload to Cloudinary (`nmcore`) and reference its delivery URL — don't commit image files.

## Key Visual Pattern: Card-in-Card CTA

The service/contact/substack sections use this pattern:
```
┌─────────────────────────────────────────────────────┐  ← outer white card (rounded-3xl, shadow-card)
│                                       ┌─────────────┐│
│ LABEL (uppercase, n-400)              │  CTA text   ││  ← inner outlined card (border n-200, rounded-2xl)
│ Big description text (n-900)          │  ↗ arrow    ││
│                                       └─────────────┘│
└─────────────────────────────────────────────────────┘
```
Arrow SVG: `↗` (northeast arrow, 20×20, stroke-based)

## Tailwind Custom Tokens

```ts
colors: {
  accent: "#ff5f00",
  "n-50": "#fafafa",   // page bg
  "n-100": "#f5f5f5",
  "n-200": "#e5e5e5",  // borders
  "n-400": "#a3a3a3",  // labels/muted
  "n-500": "#737373",  // secondary text
  "n-600": "#525252",  // body text
  "n-900": "#171717",  // headings
}
boxShadow: {
  card: "0 1px 5px 3px rgba(0,0,0,0.05)",
  "card-hover": "0 3px 15px 3px rgba(0,0,0,0.08)",
}
fontFamily: {
  sans: ["var(--font-jakarta)", "Plus Jakarta Sans", ...],
  script: ["wreath", "cursive"],   // Adobe Fonts (Typekit kit kia8fkx)
}
```

## Service packages

The paid packages and Stripe checkout links are moving to multimodeai.com; do not add prices or checkout buttons to this site.

## Commands

```bash
npm run dev          # local dev server :3000
npm run build        # production build (must pass before deploy)
npm run lint         # ESLint check
npm run refresh:burn # rebuild Token Burn snapshot from local logs -> public/token-burn
```

## Git Commit Guidelines

- Conventional commits: `feat:`, `fix:`, `chore:`, `refactor:`
- No AI attribution in commits
- One feature per commit where possible

## Things NOT to Do

- Do not introduce dark mode (the reference design is light only)
- Do not add authentication, database, or CMS for v1
- Do not use a CSS framework other than Tailwind
- Do not add a `layout.tsx` inside any route directory — one root layout only
- Do not use `<img>` — use Next.js `<Image>` or CSS background for photos
- Do not add an "Other prompt kits" nav or cross-kit catalog anywhere
- Do not commit `.env` or `.env.local` — `.env` holds the LIVE `STRIPE_SECRET_KEY` (already gitignored; keep it that way)
- Do not run `npm run build` while `npm run dev` is running — the prod build overwrites `.next` and corrupts the dev server (MODULE_NOT_FOUND). Stop dev first, or just rely on dev's hot reload.
