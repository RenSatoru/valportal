# VALEX — Valorant Collection Explorer

Browse every Valorant agent, weapon, skin, map, spray, buddy, title and season — powered by [valorant-api.com](https://valorant-api.com).

## Stack

- **TanStack Start** (React 19 + Vite, SSR-ready)
- **TypeScript** (strict)
- **Tailwind CSS v4** with a neon-cyber design system
- **shadcn/ui** primitives
- **TanStack Query** for caching and background refresh
- **Lucide** icons

> Note: This Lovable project runs on TanStack Start, not Next.js — same capabilities (SSR, file-based routing, server functions), different framework.

## Features

- Home with category cards (image, item count, link)
- Listing pages for agents, weapons, skins, maps, player cards, sprays, buddies, titles, seasons
- Detail pages with hero, metadata, abilities, stats, chromas, related items
- Global search (`/search`) — debounced, multi-category, instant
- Per-page filters, sort, pagination, loading skeletons, error & empty states
- Favorites (localStorage)
- Compare agents / weapons side-by-side
- Recently viewed
- SEO: per-route meta + canonicals + OG tags, `/sitemap.xml`, `robots.txt`

## Architecture

```
src/
├── components/site/    # Navbar, footer, cards, grids, toolbars
├── components/ui/      # shadcn primitives
├── hooks/              # use-favorites, use-recently-viewed, use-collection, use-debounced
├── lib/api/            # client.ts, endpoints.ts, queries.ts, types.ts
├── routes/             # file-based routing
└── styles.css          # design tokens (oklch)
```

The API layer is a thin typed wrapper over `fetch` against
`https://valorant-api.com/v1`. Each query is exposed as a `queryOptions()`
factory in `src/lib/api/queries.ts`, primed in route loaders via
`ensureQueryData` and consumed in components via `useQuery`.

## Run locally

```bash
bun install   # or: npm install
bun dev       # or: npm run dev
```
