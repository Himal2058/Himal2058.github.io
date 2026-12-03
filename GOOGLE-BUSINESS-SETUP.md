# Live Google reviews + photos

The site can show your **real** Google rating, reviews and photos, refreshed daily.
There are two ways to get that data. **Use Option 1** — Option 2 was rejected and
is only kept here for reference.

Until either option is configured, the homepage shows a clean "Read reviews on
Google" panel and the local workshop photos, so nothing breaks and no reviews
are invented. You can also paste real reviews by hand into
`data/google-reviews.ts`.

---

# Option 1 — Places API (New) — recommended

No approval process. Needs a billing account (card) as an identity gate, but the
usage we need sits inside Google's **monthly free allowance**:

| SKU | Free per month | Our usage |
| --- | --- | --- |
| Place Details Enterprise + Atmosphere (`reviews`) | 1,000 calls | ~30 (one per day) |
| Place Details Photos | 1,000 requests | a few, cached at the edge |

At one refresh per day you pay **$0**. Google only returns the **5 most relevant
reviews** and up to **10 photos** this way.

## Steps

1. Open <https://console.cloud.google.com/> and create a project.
2. **APIs & Services → Library** → enable **Places API (New)**.
3. **Billing** → add a card. Then **Budgets & alerts** → create a budget of `$1`
   so you are emailed if anything is ever charged.
4. **APIs & Services → Credentials → Create credentials → API key**.
   - Edit the key → **API restrictions → Places API (New)**.
   - Keep it **server-side only** (never prefix it with `NEXT_PUBLIC_`).
5. In **Vercel → Project → Settings → Environment Variables**, add:

   | Name | Value |
   | --- | --- |
   | `GOOGLE_PLACES_API_KEY` | your API key |

   Optional (the correct default is already built in):

   | Name | Value |
   | --- | --- |
   | `GOOGLE_PLACE_ID` | `ChIJm1mCvjNt7zkRX4tm--7CerY` |

6. **Redeploy** the site.

That's it. The homepage now reads your live rating, reviews and photos.

## How it works

- `lib/google-business-profile.ts` calls Place Details with a field mask of
  `id,displayName,rating,userRatingCount,reviews,photos`.
- Photos are streamed through `/api/google/photo` so the API key never reaches
  the browser, and are cached for a day to stay inside the free photo quota.
- The homepage is ISR with `revalidate = 86400`, so it refreshes daily.
- If the key is missing or a request fails, the site falls back to the reviews in
  `data/google-reviews.ts` (empty by default) and the local workshop photos.
- When real data is present, the `AggregateRating` structured data uses the real
  rating and count.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `403 PERMISSION_DENIED` | Enable **Places API (New)** and check the key restriction. |
| `403` billing error | Billing account not attached to the project. |
| `400` field mask error | Do not add spaces to the field mask (the code already handles this). |
| No reviews shown | The place has no text reviews, or the Place ID is wrong. |
| Photos missing | The place has no public photos, or the photo quota is exhausted. |

---

# Option 2 — Business Profile API (rejected)

This path is free with no card, but Google **rejected** the access request. It is
aimed at agencies and software partners managing many profiles, so a single shop
often fails the criteria (Cloud Organization, business-domain email, custom
domain, 60+ day profile, partner use case).

Reapplying is unlikely to succeed unless you add:

- a **custom domain** (not `*.vercel.app`) listed on the profile,
- a **business email on that domain** (not Gmail),
- a **Google Cloud Organization** tied to the domain,
- a profile verified and active for **60+ days**.

The code for this path is still in the repo (`/api/google/auth`,
`/api/google/callback`, and the OAuth branch of
`lib/google-business-profile.ts`). It is only used when
`GOOGLE_REFRESH_TOKEN` is present and `GOOGLE_PLACES_API_KEY` is not.

If access is ever granted, follow the original steps:

1. Enable Google My Business API, My Business Account Management API and
   My Business Business Information API.
2. OAuth consent screen → External → scope
   `https://www.googleapis.com/auth/business.manage` → add yourself as a test user.
3. Create an OAuth client (Web application) with redirect URI
   `https://himalelectronics.vercel.app/api/google/callback`.
4. Add `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_SETUP_KEY` in Vercel,
   then redeploy.
5. Visit `/api/google/auth?key=YOUR_SETUP_KEY`, approve, and copy the refresh token.
6. Add `GOOGLE_REFRESH_TOKEN` in Vercel and redeploy.

> Refresh tokens from apps in **Testing** expire after 7 days. Switch the OAuth
> app to **In production** once it works.

---

# Option 3 — No card at all

If you cannot add a card, the only zero-cost auto-updating option is a
third-party widget such as Elfsight or Trustindex (free tier). It works in
minutes, but the content is injected by JavaScript and is **not crawlable by
Google**, so it gives no SEO benefit. Tell me if you want this instead.
