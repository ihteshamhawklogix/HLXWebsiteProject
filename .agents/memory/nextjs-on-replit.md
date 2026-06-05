---
name: Next.js on Replit (manual setup)
description: How to run a manual Next.js app in this React+Vite-oriented monorepo, and the package-firewall gotcha
---

# Next.js in this workspace

The platform's web artifact template is React + Vite. There is no Next.js artifact type. To build Next.js, scaffold a `react-vite` artifact, then gut the Vite files and convert to Next.js manually.

## Wiring it to the preview/proxy
- Keep the artifact's assigned `localPort`; the dev/start scripts must bind to `$PORT` (e.g. `next dev -H 0.0.0.0 -p ${PORT:-3000}`).
- `next.config.mjs` must set `allowedDevOrigins` to the Replit preview domain(s) (`REPLIT_DEV_DOMAIN`, `REPLIT_DOMAINS`) so HMR works through the proxied iframe.
- Update `artifact.toml` production block to a server (build = `next build`, run = `next start`) instead of the default static serve. When editing the toml, you MUST preserve the `[[integratedSkills]]` block — `verifyAndReplaceArtifactToml` rejects changes that drop it.

## Package firewall blocks some `next` versions
**Why:** Replit's package firewall (`package-firewall.replit.local`) returns 403 for CVE-flagged `next` releases — the error reads "Forbidden 403 / No authorization header was set", which is misleading (it is a policy block, not an auth issue). Plain `pnpm install` then fails.

**How to apply:** Not all versions are blocked — it's per-version. Probe tarballs before pinning:
`curl -s -o /dev/null -w "%{http_code}\n" http://package-firewall.replit.local/npm/next/-/next-<version>.tgz` and pick one returning 200. (As of 2026-06: 15.2.8, 15.4.10, 15.5.19 were allowed; 15.0.7, 15.3.5, 15.4.x patch, 15.5.4, 14.2.15 were blocked.) The same firewall applies to any package, so use this probe technique whenever an install 403s.

## Stale dev-server manifest → CSS/JS 404 (unstyled page)
**Symptom:** After many hot reloads (lots of edits in a session), a route renders completely unstyled — a screenshot shows a giant unsized SVG icon — and the browser/curl 404s `/_next/static/css/app/layout.css` and `/_next/static/chunks/main-app.js`, *even though another route loading the same `layout.css` renders fine*. It is NOT a code bug. This can also surface to the user as a generic "the app crashed with a runtime error" (a client-side ChunkLoadError), with no corresponding error in the dev workflow logs.
**Triage when a "crash" can't be reproduced:** if dev serves every route 200, a real `next build` succeeds (build into a separate `distDir` via a `process.env.NEXT_DIST_DIR` shim so it won't collide with the running dev server's `.next`), `next start` serves all routes, and unknown `[slug]` routes 404 via `notFound()` — then there is no code bug; it's this stale-manifest quirk. Fix = restart the workflow, don't edit code.
**Why:** The Next dev server's in-memory build manifest goes stale and the HTML references chunk names it no longer serves.
**How to apply:** Don't chase it in code. `restart_workflow` the web app, then warm-compile the route (`curl` it once) before screenshotting; assets return 200 and styling loads. Also: `next build` from bash collides with the running dev workflow (both write `.next`) and gets killed — verify routes via the dev server (curl through `localhost:80`) instead of building.

## Next.js 15 async dynamic params
In Next 15, dynamic-route `params` is a Promise. `await params` in BOTH the page component and `generateMetadata` (make them `async`). Using `params.slug` synchronously logs an error and will break in a future major.
