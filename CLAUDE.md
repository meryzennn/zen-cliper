# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # dev server (localhost:3000)
npm run build    # production build
npm run lint     # eslint
```

No test runner configured.

## Stack

- **Next.js 16** + **React 19** + **TypeScript** — read `node_modules/next/dist/docs/` before writing Next.js code; APIs differ from prior versions
- **Tailwind CSS v4** — configured via `@import "tailwindcss"` in `app/globals.css`, not `tailwind.config.js`
- Path alias: `@/` → repo root

## Architecture

### Routing (`app/`)

App Router. Two layout zones:

| Route | Layout |
|---|---|
| `/` (marketing) | `app/layout.tsx` only |
| `/login` | `app/layout.tsx` only |
| `/dashboard/**` | `app/layout.tsx` → `app/dashboard/layout.tsx` → `AppShell` |

`AppShell` (`src/components/app-shell.tsx`) reads `pathname` to decide layout: `/dashboard/editor` and `/dashboard/success` get a blank shell; all other dashboard routes get `Sidebar` + `Topbar` + `<main>`.

### Components (`src/components/`)

- `ui/` — primitive components: `Button`, `Badge`, `Card`, `Input`, `Select`, `Toggle`
- Feature components: `AppShell`, `Sidebar`, `Topbar`, `MomentCard`, `VideoPreview`, `ProgressLog`, `SubtitleSettingsPanel`

`Button` accepts an optional `href` prop and renders as `<Link>` when provided.

### Design tokens

All colors are CSS variables defined in `app/globals.css`:

```
--background, --ink, --muted, --soft, --accent, --accent-strong,
--accent-ink, --accent-soft, --border, --outline, --surface-muted,
--surface-strong, --log
```

Use `var(--token)` in Tailwind classes, e.g. `text-[var(--muted)]`. Do not hardcode hex values.

### Data & types

- `src/lib/types.ts` — all shared types: `User`, `Video`, `Moment`, `Clip`, `JobLog`, `SubtitleStyle`, `OutputRatio`, `ClipStatus`
- `src/lib/mock-data.ts` — static mock data (unused, kept for reference)
- `src/lib/utils.ts` — `cn()` helper for class merging

No state management library. No backend/API routes yet — auth and data are mocked with TODOs.
