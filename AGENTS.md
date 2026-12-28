<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

The two blocks above are rewritten by `next dev`; never edit their contents, keep them in commits.

## Commands

- `npm run dev` (Next dev server, :3000), `npm run build`, `npm start`, `npm run lint` (flat-config ESLint — not `next lint`).
- **No test framework or test script exists** — don't hunt for one. Typecheck with `npx tsc --noEmit`.
- Verify with `npm run lint && npx tsc --noEmit`. `npm run build` is the strictest gate: Cache Components prerender validation fails the build on uncached dynamic data.

## Architecture (two backends, easy to miss)

- **Auth runs inside this Next app**: better-auth + MongoDB adapter in `src/lib/auth.ts`, mounted at `src/app/api/auth/[...all]/route.ts`. Server-side session: `getServerSession()` from `@/lib/server-session`. Roles (`admin|seller|buyer`) are better-auth `additionalFields` defined there.
- **All other data** comes from a separate Express API at `NEXT_PUBLIC_API_URL` (default `http://localhost:5000`) via `API_BASE_URL` from `@/lib/api`, fetched with `fetch(url, { credentials: "include" })`. That server is the sibling repo `C:\projects\pixelmart\server` (Express/Mongoose/Stripe, `npm run dev` there) — not part of this repo, but data pages break without it. It validates sessions by calling back into this app's `/api/auth/get-session` (`BETTER_AUTH_URL`).
- Most pages are `"use client"` components that fetch in `useEffect` — that's the established pattern for data pages, not server-component fetching.

## Routing & auth gates

- Route groups: `(public)` (navbar/footer chrome), `(auth)` (login/register), `(protected)` (redirects to `/login`), `(dashboard)` → `/dashboard/[role]`.
- Dashboard gate in `src/app/(dashboard)/dashboard/[role]/layout.tsx`: the `[role]` URL segment must equal `session.user.role`, else redirect to the user's own role dashboard or `/unauthorized`. Role helpers: `isDashboardRole` / `sidebarConfig` in `src/components/dashboard/sidebar-config.ts`.
- Login redirects everything to `/dashboard`, which redirects to `/dashboard/{role}`.

## Next.js 16 specifics

- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`.
- Pages/layouts with per-request data exports `export const instant = false` (instant-navigation/static-shell validation opt-out). It's **server-only**: a `"use client"` page can't export it — split the client UI into its own file and keep `instant = false` in the server page (existing pattern across `(dashboard)` and `(public)` pages).
- Version-matched docs are bundled: grep `node_modules/next/dist/docs/llms.txt` for a topic before assuming an API from training data.

## Environment

- Copy `.env.example` → `.env` (gitignored; only `.env.example` is committed): `MONGODB_URI`, `BETTER_AUTH_SECRET`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`, optional `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`. The contact page also reads `SUPPORT_EMAIL` (missing from the example).
- MongoDB must be reachable for auth to work; the Express server must be running for data pages.

## UI stack

- Tailwind CSS **v4** (CSS-first — no `tailwind.config`; theme lives in `src/app/globals.css`).
- shadcn style **base-nova** built on `@base-ui/react` primitives — **not Radix**. Add components with `npx shadcn add <component>` (config in `components.json`).
- `cn` is the standalone `cn` npm package: `src/components/ui/*` import `from "cn"`; `src/lib/utils.ts` re-exports it as `@/lib/utils`.
