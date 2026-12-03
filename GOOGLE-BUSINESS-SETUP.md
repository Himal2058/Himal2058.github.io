# Free Google Business Profile sync (reviews + photos)

This site can read your **real** Google reviews and photos automatically using
Google's **Business Profile APIs**. The APIs are free — no billing account and no
credit card. The only cost is a one-time access request that Google reviews.

Until the setup below is finished, the homepage keeps its current static content,
so nothing breaks.

---

## What you need

- A Google Business Profile that has been **verified and active for 60+ days**.
- The business **website listed on the profile** (himalelectronics.vercel.app).
- You must be an **owner or manager** of the profile.
- A Google Cloud project.

---

## Step 1 — Create a Google Cloud project

1. Open <https://console.cloud.google.com/>.
2. Create a project (for example `Himal Electronics`).
3. Copy the **project number** from the project dashboard (not the project ID).
   You will paste it into Google's access form.

## Step 2 — Enable the Business Profile APIs

In **APIs & Services → Library**, enable:

- **Google My Business API** (this hosts Reviews and Media)
- **My Business Account Management API**
- **My Business Business Information API**

## Step 3 — Request API access (the only wait)

1. Open the Business Profile API access form:
   <https://support.google.com/business/workflow/16726127>
2. Choose **Application for Basic API Access**.
3. Sign in with the Google account that is an **owner/manager** of the profile.
4. Enter your project number, business name, website and a short use case
   ("display our own reviews and photos on our own website").
5. Submit. Google says requests are reviewed **within 14 days**.

Check approval in **APIs & Services → Quotas** for the Google My Business API:
**0 QPM means not approved yet; 300 QPM means approved.**

## Step 4 — Configure the OAuth consent screen

1. **APIs & Services → OAuth consent screen**.
2. User type: **External**.
3. Add the scope `https://www.googleapis.com/auth/business.manage`.
4. While the app is in **Testing**, add your own Google account as a **test user**.
5. **Important:** refresh tokens from apps in **Testing** expire after **7 days**.
   Once everything works, set **Publishing status → In production** so the token
   stays valid. You may see an "unverified app" warning during sign-in; that is
   fine for your own account. Full verification is only needed to remove the
   warning for other users.

## Step 5 — Create the OAuth client

1. **APIs & Services → Credentials → Create credentials → OAuth client ID**.
2. Application type: **Web application**.
3. Authorized redirect URI — add exactly:
   ```
   https://himalelectronics.vercel.app/api/google/callback
   ```
4. Copy the **Client ID** and **Client secret**.

## Step 6 — Add the first environment variables

In **Vercel → Project → Settings → Environment Variables**, add:

| Name | Value |
| --- | --- |
| `GOOGLE_CLIENT_ID` | your OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | your OAuth client secret |
| `GOOGLE_SETUP_KEY` | any long random string you choose |

Redeploy the site once (Vercel → Deployments → Redeploy).

## Step 7 — Get the refresh token (one click)

Open this URL in your browser, replacing the key with your `GOOGLE_SETUP_KEY`:

```
https://himalelectronics.vercel.app/api/google/auth?key=YOUR_SETUP_KEY
```

Sign in with the **owner/manager** account and approve access. Google redirects
you to a page that shows a **refresh token**. Copy it — it is shown only once.

## Step 8 — Add the refresh token and redeploy

Add to Vercel:

| Name | Value |
| --- | --- |
| `GOOGLE_REFRESH_TOKEN` | the token from Step 7 |

Optional, if auto-discovery does not find the right location:

| Name | Value |
| --- | --- |
| `GOOGLE_BP_ACCOUNT_ID` | e.g. `1234567890` |
| `GOOGLE_BP_LOCATION_ID` | e.g. `9876543210` |

Redeploy. The homepage will now show your live rating, your reviews and your
Google Business Profile photos.

---

## How it works

- `lib/google-business-profile.ts` exchanges the refresh token for an access
  token, finds your account/location (or uses the IDs above), then reads
  `reviews.list` and `media.list`.
- The homepage is ISR with `revalidate = 86400`, so content refreshes **daily**
  (Google's terms allow caching for up to 30 days).
- Every call fails soft: if the API is not configured, not approved, or returns
  an error, the site falls back to the current static reviews and local photos.
- Review and photo content is rendered **server-side**, so Google can crawl it.
- Customer photo attribution is displayed as required by Google's terms.

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| `403` / quota `0 QPM` | Access request not approved yet (Step 3). |
| `redirect_uri_mismatch` | The callback URL in Google Cloud does not exactly match Step 5. |
| `invalid_grant` | Refresh token was revoked or belongs to another client. Repeat Step 7. |
| No reviews shown | Check the account is an owner/manager and the location is verified. |
| Wrong location shown | Set `GOOGLE_BP_ACCOUNT_ID` and `GOOGLE_BP_LOCATION_ID`. |
| `No refresh token returned` | Remove the app from your Google Account permissions, then repeat Step 7. |
