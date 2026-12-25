# Harness_Memory.md — AssetBridge

> ### The Harness memory ritual (read this first)
>
> **To resume on any machine:** clone this repo, then tell your assistant:
> `Read Harness_Memory.md first, then resume where we left off.`
>
> **Before you stop working:** update this file's *Status*, *Where we left off*, and
> *Recent changes* sections, then `git add Harness_Memory.md && git commit && git push`.
> If this step is skipped, the next machine starts cold — this file is the whole point.
>
> Keep this file current and short (a few hundred lines). It is read before the rest
> of the codebase so a fresh assistant can orient without re-reading everything.

## What this project is

AssetBridge is a property listing + management platform with two sides:

- **Public marketing site** — featured properties, property detail, team, about, careers, contact, map, and PWA install.
- **Admin portal** — dashboard, properties + media upload, leads, users, team, analytics, settings, and an accounting module (overview, transactions, invoices, estimates, bills, projects, reports).

Stack: Vite + React 18 + TypeScript + shadcn/ui + Tailwind, Supabase backend, React Query + React Router.

## Status (last updated)

- **Updated:** 2026-12-25 (by assistant, reconstructed from repo state — no prior session context was carried over)
- **Repo:** https://github.com/baanuwasiu/assetbridge.git — branch `main`
- **Git state:** clean, fully pushed. Local `main` == `origin/main` at commit `f81ce6d`.
- **Auth:** DEMO MODE — `DEMO_AUTH = true` in `src/hooks/useAuth.tsx`. Any non-empty ID + password signs in as **admin**. Real Supabase auth code exists but is bypassed.

## Where we left off

Most recent commit is **"Free auth config."** — finalizing the demo auth setup (sign-in bypass + forgot-password UI).

The `.lovable/plan.md` work items appear **implemented**:
1. Admin font fix (DM Sans override for admin headings)
2. Centered collapsed sidebar icons
3. Property media upload (`src/components/admin/PropertyMediaUpload.tsx` exists)
4. Replace "Register" with Forgot Password (`src/pages/admin/AdminAuth.tsx` has login + forgot modes, no registration)

Likely next step when resuming: confirm/close out that plan, verify the admin accounting module, or pick up whatever the user requests next.

## Recent changes (git log)

```
f81ce6d Free auth config.
a032dd3 AssetBridge changes
c07be78 Harness changes
41e5246 Fixed header & Users UI
ea6c5ab Changes
de22edb Changes
a387f5b Added Team, Careers, & Map
...    (earlier: admin UI & auth work, layout changes)
```

## Key files / map

- `src/pages/` — public: `Index`, `Properties`, `PropertyDetail`, `Team`, `About`, `Contact`, `Careers`, `Install`; admin: `admin/AdminLayout`, `Dashboard`, `Properties`, `PropertyEdit`, `Leads`, `Users`, `AdminTeam`, `Analytics`, `Settings`, `AdminAuth`, `ResetPassword`, `AdminCareers`.
- `src/pages/admin/accounting/` — `AccountingOverview`, `Transactions`, `Invoices`, `Estimates`, `Bills`, `Projects`, `Reports`.
- `src/hooks/useAuth.tsx` — `DEMO_AUTH` toggle + roles (admin / moderator / user, from `user_roles` table).
- `src/integrations/supabase/client.ts` — Supabase client (auto-generated, do not hand-edit).
- `src/hooks/` — `useProperties`, `useLeads`, `useUsers`, `useTeamMembers`, `useJobOpenings`, `usePushNotifications`, `usePWAInstall`.
- `src/data/mockProperties.ts` — mock property data.
- `.lovable/plan.md` — last documented plan (fonts / sidebar / media upload / forgot password).

## Setup & commands

- **Package manager: Bun** (`bun.lock` + `bun.lockb` are present). The README says npm, but Bun is what this project uses. `bun install` is the reliable choice; `npm i` also works.
- Dev: `npm run dev` (Vite)
- Build: `npm run build` · `npm run build:dev` · Lint: `npm run lint` · Preview: `npm run preview`
- **Env:** `.env` is committed to the repo (Supabase URL + anon/publishable key). No setup needed after clone.

## Next actions

- [ ] Confirm all four `.lovable/plan.md` items are truly done; close out any remainder.
- [ ] (When ready for real users) flip `DEMO_AUTH` to `false` in `useAuth.tsx` and wire real Supabase auth + `user_roles`.
- [ ] Review / verify the admin accounting module end-to-end.

## Known issues / caveats

- `DEMO_AUTH = true` means anyone can enter the admin portal. Fine for the demo; must be disabled before production.
- `.env` (anon/publishable key) is committed — acceptable for the publishable key, but never put a Supabase service-role secret here.
- Uses Bun; if a fresh clone errors during install, run `bun install` rather than `npm i`.
