# AI chat assistant: setup

The chat is built but **switched off**. Preview builds show the chat automatically. The live site shows it only after `NEXT_PUBLIC_CHAT_ENABLED=true` is set in Vercel (Production) and the site is redeployed.

## Option A: free, through Vercel AI Gateway (no Anthropic account)

Vercel gives every team a monthly free credit (US$5 at the time of writing) for "free tier" models, with lower rate limits. Once anyone buys credits the free credit stops.

1. In Vercel, open the project, Settings, Environment Variables, and add `NEXT_PUBLIC_CHAT_ENABLED` = `true`.
2. Redeploy. The chat first tries the deployment's own sign-in (no key needed). If it answers "not available" in the chat, create a key instead: Vercel dashboard, AI Gateway, API Keys, Create, then add it as `AI_GATEWAY_API_KEY` and redeploy.
3. The default model is `nvidia/nemotron-3.5-lightning-free`. Its Nepali quality is untested. Pick another model from https://vercel.com/ai-gateway/models?freeTier=true and set `CHAT_MODEL` to its id.

When the free credit or rate limit runs out, visitors see "please call or WhatsApp the shop".

## Option A2: free, Google Gemini (no billing account stated)

Create a key at aistudio.google.com (Get API key) and set `GEMINI_API_KEY`. Default model `gemini-3.5-flash-lite` (busy-time backup `gemini-3.1-flash-lite`, `GEMINI_BACKUP_MODEL`) (change with `GEMINI_MODEL`). If set, it is used before the gateway. Google's free-tier terms say prompts may be used to improve its products and read by reviewers, so the chat tells visitors not to share personal details and `/privacy-policy` has a chat section. Free tier may not serve visitors in the EEA, UK or Switzerland; the code skips Gemini for those countries and shows the call/WhatsApp message. Nepal is a listed region.

## Option B: paid, direct from Anthropic (best answers, under US$1 a month)

Add `ANTHROPIC_API_KEY` (from platform.claude.com, with a monthly spend limit set there). If present it is used instead of the gateway. Model defaults to `claude-haiku-5-5`.

Never paste keys in chat or commit them.

## Other settings

- `CHAT_DAILY_LIMIT` (default 300): questions per day per server instance.

## What it knows

`lib/chat-facts.ts` builds everything the assistant may say, from `data/siteConfig.ts` and `data/repairs.ts`. It never quotes product prices or stock and never promises a repair, deadline or refund. Confirm the repair ranges are current before switching on.

## Shared question limit (optional, recommended)

By default each Vercel server counts questions separately, so the per-visitor and daily limits are only approximate. To share the counter across servers, run `supabase/chat-limit.sql` once in the Supabase SQL Editor (the same project the reviews use). No new variables are needed: it uses `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Limits: 12 questions per visitor per 10 minutes and `CHAT_DAILY_LIMIT` (default 300) per day for the whole site. If the counter cannot be reached, the chat quietly falls back to the per-server count and keeps working.
