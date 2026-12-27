# AI chat assistant: setup

The chat is built but **switched off**. Nothing changes on the live site until both values below exist in Vercel.

## Turn it on (about 10 minutes, owner only)

1. Create an account at https://platform.claude.com, add a card, and add a small credit (for example US$5).
2. In the console, under Limits, set a **monthly spend limit** (US$5 is plenty). This is the hard cap on cost.
3. Create an API key (Settings, API keys).
4. In Vercel, open the project, Settings, Environment Variables, and add:
   - `ANTHROPIC_API_KEY` = the key from step 3 (Production)
   - `NEXT_PUBLIC_CHAT_ENABLED` = `true` (Production)
5. Redeploy. An "Ask" button appears in the bottom bar.

Never paste the key in chat or commit it. To switch the chat off, remove `NEXT_PUBLIC_CHAT_ENABLED` and redeploy.

## Optional settings

- `CHAT_DAILY_LIMIT` (default 300): questions per day the site will answer, per server instance.
- `CHAT_MODEL` (default `claude-haiku-5-5`).

## What it knows

`lib/chat-facts.ts` builds everything the assistant may say. Shop details come from `data/siteConfig.ts` and repair ranges from `data/repairs.ts`, so editing those pages updates the assistant too. It is told never to quote product prices or stock, never to promise a repair, deadline or refund, and to send anything else to Call or WhatsApp.

Before switching on, confirm the repair price ranges in `data/repairs.ts` are still current.

## Cost

Haiku 5.5 costs US$0.10 per million input tokens and US$0.50 per million output tokens. One question is roughly 2,500 input and 150 output tokens, so about US$0.0004 (a few paisa). 1,000 questions a month is under US$0.50.
