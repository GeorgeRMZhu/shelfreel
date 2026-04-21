# ShelfReel

> One product. Every channel. 90 seconds.

AI video for multi-platform e-commerce sellers. Upload a product once — receive
platform-native video variants for TikTok Shop, Shopify, Meta Reels, and
YouTube Shorts.

This repository contains both the **marketing landing page** (for Phase 0
validation) and the **clickable prototype** that will evolve into the real app
(Phase 1+). Both live in the same Next.js app; prototype uses mock data behind
feature flags so the UI can stay identical as real services come online.

## Status

Pre-validation. No public launch yet. The prototype is intentionally driven by
mocked data (`src/lib/mock/`) and fake timers — no real videos are rendered.

See:

- `[docs/PRD.md](docs/PRD.md)` — product requirements document (v0.2, the working contract)
- `[docs/DECISIONS.md](docs/DECISIONS.md)` — architecture decision records

## Getting started

```bash
# install deps (npm is currently the default — see note on pnpm below)
npm install

# run the dev server
npm run dev
# open http://localhost:3000
```

Pages:

- `[/](http://localhost:3000/)` — marketing landing page with waitlist form
- `[/prototype](http://localhost:3000/prototype)` — clickable product flow:
product info → template → platforms → generate → results

## Scripts


| Command             | What it does               |
| ------------------- | -------------------------- |
| `npm run dev`       | Next.js dev server         |
| `npm run build`     | Production build           |
| `npm run start`     | Serve the production build |
| `npm run lint`      | ESLint via `next lint`     |
| `npm run typecheck` | TypeScript check, no emit  |


## Project layout

```
shelfreel/
├── docs/
│   ├── PRD.md                 # product requirements
│   └── DECISIONS.md           # ADR log
├── src/
│   ├── app/
│   │   ├── layout.tsx         # root layout (fonts, globals)
│   │   ├── globals.css        # Tailwind layers + theme
│   │   ├── page.tsx           # landing page
│   │   ├── api/
│   │   │   └── waitlist/      # POST waitlist (mock or Supabase)
│   │   │       └── route.ts
│   │   └── prototype/         # clickable prototype
│   │       ├── layout.tsx
│   │       └── page.tsx
│   ├── components/
│   │   ├── ui/                # button, input, card, badge, checkbox, textarea
│   │   ├── marketing/         # landing-page-specific components
│   │   └── prototype/         # stage progress, claim panel, output card
│   └── lib/
│       ├── types.ts           # shared domain types
│       ├── templates.ts       # template metadata
│       ├── utils.ts           # cn, formatDuration, sleep
│       ├── feature-flags.ts   # mock vs live switch
│       ├── mock/              # fake implementations (prototype)
│       │   ├── generation.ts
│       │   └── waitlist.ts
│       ├── live/              # real services (Supabase, etc.)
│       │   └── waitlist.ts
│       └── api/               # real implementations (filled in during Phase 1)
│           └── generation.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.ts
├── tsconfig.json
├── package.json
└── .env.example
```

## Feature flags — mock vs live

The prototype and production app share the same UI code. Which backend runs
is decided per-feature in `src/lib/feature-flags.ts`.

```ts
// Global default
FEATURE_MODE=mock

// Per-feature overrides (inside feature-flags.ts)
const overrides = {
  render: "live",    // flip once Remotion Lambda is wired
  claimCheck: "live",
};
```

As each real service lands, flip its flag to `live` — no UI changes required.
See ADR-004 in `docs/DECISIONS.md` for rationale.

## Environment variables

Copy `.env.example` to `.env.local` and fill in values as services come online.
Only two sections matter for Phase 0:

1. Core runtime (`NEXT_PUBLIC_APP_URL`, `FEATURE_MODE`)
2. Optionally: `RESEND_API_KEY` (waitlist confirmation), Stripe test keys
  (deposit CTA)

Everything else is stubbed until Phase 1.

## Tech stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Styling:** Tailwind CSS v3 + shadcn-style primitives
- **Icons:** lucide-react
- **Planned backend:** Supabase (DB + Auth), Cloudflare R2 (object storage),
Upstash QStash + Redis (queue + cache), Remotion Lambda (render workers),
Stripe (billing), Resend (email). See `docs/PRD.md` §8.

## Roadmap


| Phase                | Duration | Exit criteria                                                        |
| -------------------- | -------- | -------------------------------------------------------------------- |
| **P0** Validation    | 3 wk     | landing live, prototype live, 200 waitlist, 5 concierge clients paid |
| **P1 M0** Skeleton   | 2 wk     | Auth + upload + 1 template rendered end-to-end for TikTok            |
| **P1 M1** Core       | 4 wk     | 4 templates × 4 platforms, image→video, claim checker, Stripe        |
| **P1 M2** Hardening  | 2 wk     | Moderation, error handling, observability                            |
| **P2** Closed beta   | 3 wk     | 30 invited sellers                                                   |
| **P3** Public launch | —        | Product Hunt + Shopify App Store + TikTok Shop App                   |


## Notes

- **npm vs pnpm:** The project is set up to work with any package manager.
`pnpm` is preferred in `docs/DECISIONS.md` ADR-002 but the initial scaffold
was done with `npm` for environmental reasons. To switch:
`rm -rf node_modules package-lock.json && pnpm install`.
- **CN platforms (Douyin / Taobao / 小红书) are intentionally out of scope**
through v2. See ADR-001.
- **AI content labels** will be burned into Free-tier output at launch; see
PRD §6 and §10.

## License

Proprietary — all rights reserved (for now).