# HLX Staffing (Next.js)

A multi-page marketing website for HLX Staffing — a global offshore/remote staffing company — recreating the content, branding, and structure of https://hlxstaffing.com/.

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

## Headless-WordPress-ready architecture

The site is built so a WordPress (or any headless CMS) backend can replace the static data with minimal change:

- **All content lives in data files** under `artifacts/web/src/data/` (siteData, services, industries, navigation, faqs, whyChoose, leadership, coreValues). Swapping these for CMS fetches is the only change needed to go headless.
- **Header/Footer are separate** from page sections. Layout chrome (`TopBar`, `Navbar`, `Footer`) lives in `src/components/layout/` and wraps every page via `layout.js`; page-specific content is composed from `src/components/sections/`.
- **Logo is styled markup** (no copied binary asset), so it is easy to swap for a CMS-served image.
- **Icons are inline SVG** via `Icon.js`, keyed by name; data files reference icons by name only.

## Where things live

- `artifacts/web/src/app/` — App Router pages
  - `page.js` — Home (`/`)
  - `about-us/page.js`, `contact-us/page.js`, `faq/page.js`, `careers/page.js`, `privacy-policy/page.js`
  - `services/page.js` + `services/[slug]/page.js` — services index + detail (uses `generateStaticParams` + `generateMetadata`)
  - `industries/page.js` + `industries/[slug]/page.js` — industries index + detail
  - `not-found.js` — 404 page
  - `sitemap.js`, `robots.js` — SEO
  - `layout.js` — root layout (Roboto font + global SEO metadata + TopBar/Navbar/Footer)
  - `globals.css` — global styles and Tailwind directives
- `artifacts/web/src/components/`
  - `ui/` — `Icon`, `Container`, `Button`, `SectionHeading`, `Card`, `Logo`
  - `layout/` — `TopBar`, `Navbar` (dropdowns + mobile menu, client component), `Footer`
  - `sections/` — `PageHero`, `HeroSection`, `ServicesSection`, `IndustriesSection`, `WhyChooseSection`, `CTASection`, `StatsSection`, `CertificationsSection`, `LeadershipSection`, `CoreValuesSection`, `FAQSection`, `ContactForm` (client)
- `artifacts/web/src/data/` — all site content
- `artifacts/web/tailwind.config.js` — brand theme (navy/brandred/gold palettes, navy-gradient, fade-up)
- `artifacts/web/next.config.mjs` — Next.js config (allows the proxied preview origin)

## Branding

- Colors: navy `#00256A`, red `#C1032B`, gold `#E8AB00`
- Font: Roboto
- Routes: services/industries use clean nested paths (`/services/[slug]`, `/industries/[slug]`) rather than top-level slugs.

## Architecture decisions

- This `web` artifact was scaffolded via the standard tooling, then converted to a manual Next.js 15 app (the platform's default web template is React + Vite).
- Next.js binds to the workflow-provided `PORT`; `next.config.mjs` whitelists the Replit preview domain via `allowedDevOrigins` so HMR works through the proxied iframe.
- A specific `next` version (15.5.19) is pinned because the package firewall blocks some `next` releases (CVE-flagged).
- Next.js 15 dynamic-route `params` is async — always `await params` in page components and `generateMetadata`.

## User preferences

- Use Next.js (not React + Vite), JavaScript only (no TypeScript), App Router, Tailwind CSS, and a `src/` directory.

## Gotchas

- Some `next` versions return 403 from the package firewall. If install fails, pick a non-blocked patch version (test with a tarball `curl` against `package-firewall.replit.local`).
- Don't run `next build` from bash while the dev workflow is running — both write to `.next` and the build can be killed. Verify routes via the running dev server (curl through `localhost:80`) instead.

## Pointers

- See the `pnpm-workspace` skill for workspace structure and package details
