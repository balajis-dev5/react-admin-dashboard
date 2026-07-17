# React Admin Dashboard

> Production-grade admin template — the app shell, data-table, form, and chart patterns every internal tool needs, typed end to end. No chart library: the SVG charts are hand-rolled against a colorblind-validated palette.

**Live demo:** https://balajis-dev5.github.io/react-admin-dashboard/ — sign in with the "Fill demo credentials" button.

![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **App shell** — collapsible sidebar, breadcrumbs, command palette (Ctrl+K), dark/light theme with pre-paint restore (no flash)
- **Data tables** — one reusable `DataTable<T>`: search, dimension filters, sortable columns, pagination, CSV export — with **all state synced to the URL** (shareable filtered views, refresh-safe, back-button correct)
- **Charts, no library** — line (multi-series, crosshair + tooltip), bar (rounded data-ends, hover), donut (segment gaps, hover legend) in plain SVG; series colors come from a CVD-validated palette with separate light/dark steps
- **Forms** — controlled inputs with inline validation and accessible error states
- **Auth flow** — login page + route guard against local demo auth, swappable for a real API client
- **Status semantics** — badges always pair icon + label; status colors never impersonate series colors

## Stack

React 19 · TypeScript (strict) · Vite 7 · Tailwind v4 · React Router 7 · lucide-react — that's the whole list. Mock data is generated with a seeded PRNG, so every visit renders identical numbers.

## Quick start

```bash
npm install
npm run dev        # local mock data — no backend needed
npm run build      # tsc --noEmit && vite build
```

## Folder structure

```
src/
├── pages/          # dashboard, users, orders, settings, login
├── components/     # layout shell, data table, stat card, badge
│   └── charts/     # line, bar, donut — plain SVG
└── lib/            # mock data (seeded), auth, theme store, utils
```

## Interview questions this repo answers

- How do you sync table state (filters/sort/page) with the URL and why? (shareable links, refresh-safe, back-button correct — see `DataTable.tsx`)
- Component composition for a reusable DataTable without prop explosion (column defs + render slots)
- What does a chart library actually buy you? Here: nothing — 268 KB total bundle, tooltips and CVD-safe colors included
- Theme switching without a flash of the wrong mode (inline pre-paint script + `useSyncExternalStore`)

## Deployment

Pushed to `main` → GitHub Actions builds with `VITE_BASE=/react-admin-dashboard/` and deploys to GitHub Pages (`404.html` fallback for SPA deep links).

MIT License
