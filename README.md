# Himal Electronics — Himal Product and Services

Website for **Himal Product and Services** (Himal Electronics), an electronics
shop and repair workshop in Sundarharaincha-4, Morang, near Itahari, Nepal.

The site sells and services mobile phones, gadgets/accessories, smart-home
devices and power banks, takes cash-on-delivery orders, collects customer
reviews, and publishes local repair guides (`/blog`).

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Supabase** (REST, server-side only) — orders, enquiries, customer reviews
- **Google Business Profile / Places API** — live reviews and workshop photos
  on the homepage, with local fallbacks when not configured
- **Vercel Analytics + Speed Insights**, Google Tag Manager, Microsoft Clarity

> This is Next.js 16 — APIs and conventions may differ from older versions.
> Check `node_modules/next/dist/docs/` before changing framework-level code
> (see `AGENTS.md`).

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use
`npm.cmd` instead (e.g. `npm.cmd run dev`).

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (`next build --webpack`) |
| `npm run lint` | ESLint (must pass — CI enforces it) |
| `npm run sitemaps` | Regenerate image/video sitemaps in `public/` |

## Environment variables

Copy the names below into `.env.local` locally and into the hosting
provider's environment settings in production. **Secret keys are
server-only — never prefix them with `NEXT_PUBLIC_`.**

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical site origin (defaults to `https://himalelectronics.vercel.app`) |
| `NEXT_PUBLIC_BASE_PATH` | Optional | Base path when hosted under a sub-path |
| `SUPABASE_URL` | For orders/reviews | Supabase project URL |
| `SUPABASE_SECRET_KEY` | For orders/reviews | Supabase secret/service key, server-side only |
| `SUPABASE_SERVICE_ROLE_KEY` | Legacy fallback | Older service-role key name |
| `SHOP_ADMIN_KEY` | For review approval | Shared secret required by `/admin/reviews` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional | Google Business Profile OAuth |
| `GOOGLE_REFRESH_TOKEN` | Optional | Google Business Profile refresh token |
| `GOOGLE_PLACES_API_KEY` | Optional | Places photo proxy (`/api/google/photo`) |
| `GOOGLE_PLACE_ID` | Optional | Place used for reviews/photos |
| `GOOGLE_BP_ACCOUNT_ID` / `GOOGLE_BP_LOCATION_ID` | Optional | Business Profile account/location |
| `GOOGLE_SETUP_KEY` | Optional | Guards the documented Google OAuth setup flow |
| `GITHUB_PAGES` | Optional | Set to `true` for a static export build |

Without Supabase variables the site still builds and browses normally;
order/review submissions return "not configured" and reviews fall back to
this browser only. See `supabase/SETUP.md` and `GOOGLE-BUSINESS-SETUP.md`.

## Deployment

- **Primary:** Vercel (server features — orders, reviews, enquiries,
  Google APIs — need the Node.js runtime).
- **Static export:** with `GITHUB_PAGES=true` the build becomes a fully
  static site (`output: "export"`). API routes do not run in that mode, so
  order/review submission and live Google data are unavailable there.

## Content

Products, blog posts, repair services and locations are data files in
`data/` (`products.ts`, `blogs.ts`, `repairs.ts`, `gadgetRepairs.ts`,
`locations.ts`). Adding an entry automatically creates its page, sitemap
entry and search-index record. Business details live in
`data/siteConfig.ts` — edit contact details, hours and social links there
only.
