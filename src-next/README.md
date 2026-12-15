# PawFile — Static Demo Site

A pure-frontend, statically-exported demo of **PawFile**, a dog training journaling and community platform.

> Every Dog Has a Story. We Help You Tell It.

This site has **no database, no API routes, no auth** — every page is built at compile time from TypeScript mock data and exported to flat HTML.

## Stack

- **Next.js 14** (App Router, `output: 'export'`)
- **TypeScript**
- **Tailwind CSS**
- No external UI libraries — components built with Tailwind only.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page (hero, how it works, features, featured trainer, CTA) |
| `/community` | Grid of owner profile cards |
| `/owner/[name]` | Owner profile (journey, assessment, dogs) |
| `/dog/[name]` | **Main page** — Dog profile (training journey, commands, behavior tracker, routine, before/after, full report, gallery, trainer note) |
| `/trainer/[name]` | Trainer profile (bio, methodology, portfolio, programs, contact) |
| `/assessment` | Interactive 5-question dog handling quiz with score and badge |

The richest page is **`/dog/taco`** — that's where the design is most fully expressed.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build the static site

```bash
npm install
npm run build
```

This produces a fully static export in `./out/`.

## Deploy to Cloudflare Pages

The `out/` directory is the deploy target.

**Option 1 — Direct upload via dashboard:**

1. `npm install && npm run build`
2. In the Cloudflare dashboard: Workers & Pages → Create → Pages → Upload assets
3. Drag-and-drop the `out/` folder.

**Option 2 — Git integration:**

In Cloudflare Pages project settings, set:

- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Node version env var (`NODE_VERSION`):** `20` or higher

Cloudflare will build and serve `out/` on every push.

**Option 3 — Wrangler CLI:**

```bash
npm install
npm run build
npx wrangler pages deploy out --project-name=pawfile
```

## Project layout

```
src/
├── app/                # routes (App Router)
│   ├── page.tsx                # /
│   ├── community/page.tsx      # /community
│   ├── owner/[name]/page.tsx   # /owner/<slug>
│   ├── dog/[name]/page.tsx     # /dog/<slug>     <-- main page
│   ├── trainer/[name]/page.tsx # /trainer/<slug>
│   ├── assessment/page.tsx     # /assessment
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── globals.css
├── components/         # Nav, Footer, Reveal (scroll fade-in), Bar, Gallery
└── data/               # all mock data — owners, dogs, trainers, sessions, assessment
```

All slugs are lowercased, dash-separated. To add a new dog/owner/trainer, drop another entry in `src/data/*.ts` — `generateStaticParams()` picks it up automatically.

## Design tokens

Defined in `tailwind.config.ts`:

| Token | Value |
| --- | --- |
| `bg-cream` | `#FFF8F0` (page background) |
| `bg-sand` | `#F5F0EB` (cards) |
| `text-ink` | `#3D2B1F` (primary text) |
| `bg-brand` | `#E8773A` (accent) |
| `shadow-warm` | warm drop-shadow |
| `animate-fade-up` | scroll-reveal, also via `<Reveal>` component |

Mobile-first throughout. Emojis stand in for photography to keep the demo light.

## Notes

- All routes use `trailingSlash: true` so they work cleanly on static hosts.
- `next/image` is set to `unoptimized: true` (no image optimizer at runtime).
- The assessment page is the only client-side interactive route; everything else is server-rendered to static HTML.
