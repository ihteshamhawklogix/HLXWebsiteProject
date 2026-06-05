# Sample Website (Next.js)

A simple multi-page sample website built to confirm the Next.js stack before the real project begins.

## Run & Operate

- The `web` app runs automatically via its workflow (`artifacts/web: web`) on the assigned `PORT`, served at `/`
- `pnpm --filter @workspace/web run dev` — run the Next.js dev server
- `pnpm --filter @workspace/web run build` — production build
- `pnpm --filter @workspace/web run start` — run the production server

## Stack

- Next.js 15 (App Router)
- JavaScript only (no TypeScript)
- Tailwind CSS v3
- `src/` directory layout
- pnpm workspaces

## Where things live

- `artifacts/web/src/app/` — App Router pages
  - `page.js` — Home (`/`)
  - `about/page.js` — About (`/about`)
  - `services/page.js` — Services (`/services`)
  - `contact/page.js` — Contact (`/contact`)
  - `not-found.js` — 404 Not Found page
  - `layout.js` — root layout (wraps every page with Navbar + Footer)
  - `globals.css` — global styles and Tailwind directives
- `artifacts/web/src/components/` — reusable components
  - `Navbar.js`, `Footer.js`, `Button.js`, `PageHeader.js`, `SectionHeader.js`, `CTASection.js`
- `artifacts/web/tailwind.config.js` — Tailwind theme (brand colors, fonts)
- `artifacts/web/next.config.mjs` — Next.js config (allows the proxied preview origin)

## Architecture decisions

- This `web` artifact was scaffolded via the standard tooling, then converted to a manual Next.js 15 app per user request (the platform's default web template is React + Vite).
- Next.js binds to the workflow-provided `PORT`; `next.config.mjs` whitelists the Replit preview domain via `allowedDevOrigins` so HMR works through the proxied iframe.
- A specific `next` version is pinned because the package firewall blocks some `next` releases (CVE-flagged).

## Product

A basic SaaS/company-style marketing site with Home, About, Services, and Contact pages plus a 404 page. All content is placeholder, structured to be easy to replace.

## User preferences

- Use Next.js (not React + Vite), JavaScript only (no TypeScript), App Router, Tailwind CSS, and a `src/` directory.

## Gotchas

- Some `next` versions return 403 from the package firewall. If install fails, pick a non-blocked patch version (test with a tarball `curl` against `package-firewall.replit.local`).

## Pointers

- See the `pnpm-workspace` skill for workspace structure and package details
