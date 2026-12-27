import { buildChatSystemPrompt } from '@/lib/chat-facts';
import { sharedLimit } from '@/lib/chat-limit';
import { sanitizeReplyLinks } from '@/lib/chat-knowledge';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Public chat endpoint. Every limit below exists to cap cost and abuse:
 *  - same-site requests only
 *  - short messages, short history, short replies
 *  - a per-visitor limit and a daily ceiling for the whole site
 * The counters live in server memory, so on Vercel each warm instance keeps its
 * own count. They stop casual abuse; the hard money cap is the monthly spend
 * limit set in the Anthropic console.
 */
const MODEL = process.env.CHAT_MODEL || 'claude-haiku-5-5';
const MAX_HISTORY = 10;
const MAX_USER_CHARS = 400;
const MAX_OUTPUT_TOKENS = 700; // thinking counts toward this, so keep headroom
const PER_VISITOR_LIMIT = 12; // questions
const PER_VISITOR_WINDOW_MS = 10 * 60 * 1000;
const DAILY_LIMIT = Number(process.env.CHAT_DAILY_LIMIT) || 300;

const visitors = new Map<string, number[]>();
let dayKey = '';
let dayCount = 0;

function allowed(ip: string): boolean {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== dayKey) {
    dayKey = today;
    dayCount = 0;
  }
  if (dayCount >= DAILY_LIMIT) return false;

  const recent = (visitors.get(ip) ?? []).filter((t) => now - t < PER_VISITOR_WINDOW_MS);
  if (recent.length >= PER_VISITOR_LIMIT) {
    visitors.set(ip, recent);
    return false;
  }
  recent.push(now);
  visitors.set(ip, recent);
  dayCount += 1;

  if (visitors.size > 5000) {
    for (const [key, times] of visitors) {
      if (times.every((t) => now - t >= PER_VISITOR_WINDOW_MS)) visitors.delete(key);
    }
  }
  return true;
}

function sameSite(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    const host = new URL(origin).hostname;
    const own = new URL(request.url).hostname;
    return host === own || host === 'localhost' || host === '127.0.0.1';
  } catch {
    return false;
  }
}

type ChatMessage = { role: 'user' | 'assistant'; content: string };

function parseMessages(body: unknown): ChatMessage[] | null {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_HISTORY) return null;
  const messages: ChatMessage[] = [];
  for (const item of raw) {
    const role = (item as ChatMessage)?.role;
    const content = (item as ChatMessage)?.content;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return null;
    const text = content.trim().slice(0, role === 'user' ? MAX_USER_CHARS : 1200);
    if (!text) return null;
    messages.push({ role, content: text });
  }
  if (messages[0].role !== 'user' || messages[messages.length - 1].role !== 'user') return null;
  for (let i = 1; i < messages.length; i += 1) {
    if (messages[i].role === messages[i - 1].role) return null;
  }
  return messages;
}

const FALLBACK = 'Sorry, I cannot answer right now. Please call or WhatsApp the shop on +977 9807391472.';

const GATEWAY_URL = process.env.AI_GATEWAY_BASE_URL || 'https://ai-gateway.vercel.sh';
// Free-tier gateway model. Replace with any model id from the gateway list via CHAT_MODEL.
const GATEWAY_MODEL = process.env.CHAT_MODEL || 'nvidia/nemotron-3.5-lightning-free';
const GATEWAY_MAX_TOKENS = 1800; // some free models think first, and thinking counts

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const GEMINI_BACKUP_MODEL = process.env.GEMINI_BACKUP_MODEL || 'gemini-3.1-flash-lite';
const GEMINI_BLOCKED_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
  'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
]);

type Provider = { url: string; altUrl?: string; init: RequestInit; read: (data: unknown) => { text: string; refused: boolean } };

/**
 * Picks where the question goes. A paid Anthropic key wins if present; otherwise
 * Vercel AI Gateway (free monthly credit), signed in with the deployment's own
 * token or an AI_GATEWAY_API_KEY. Returns null when neither is set up.
 */
function pickProvider(request: Request, messages: ChatMessage[]): Provider | null {
  const system = buildChatSystemPrompt();
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  if (anthropicKey) {
    return {
      url: `${process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com'}/v1/messages`,
      init: {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': anthropicKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: MAX_OUTPUT_TOKENS,
          system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
          messages,
        }),
      },
      read: (raw) => {
        const data = raw as { content?: { type: string; text?: string }[]; stop_reason?: string };
        const text = (data.content ?? []).filter((b) => b.type === 'text' && b.text).map((b) => b.text).join('\n').trim();
        return { text, refused: data.stop_reason === 'refusal' };
      },
    };
  }
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    // Google's free tier may not serve end users in the EEA, UK or Switzerland.
    // Vercel tells us the visitor's country; locally the header is absent.
    const country = (request.headers.get('x-vercel-ip-country') || '').toUpperCase();
    if (GEMINI_BLOCKED_COUNTRIES.has(country)) return null;
    return {
      url: `${process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com'}/v1beta/models/${GEMINI_MODEL}:generateContent`,
      altUrl: `${process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com'}/v1beta/models/${GEMINI_BACKUP_MODEL}:generateContent`,
      init: {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': geminiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
          generationConfig: { maxOutputTokens: GATEWAY_MAX_TOKENS },
        }),
      },
      read: (raw) => {
        const data = raw as { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] }; finishReason?: string }[] };
        const cand = data.candidates?.[0];
        const text = (cand?.content?.parts ?? []).filter((p) => p.text && !p.thought).map((p) => p.text).join('\n').trim();
        return { text, refused: cand?.finishReason === 'SAFETY' };
      },
    };
  }
  const gatewayToken = process.env.AI_GATEWAY_API_KEY || request.headers.get('x-vercel-oidc-token');
  if (!gatewayToken) return null;
  return {
    url: `${GATEWAY_URL}/v1/chat/completions`,
    init: {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${gatewayToken}` },
      body: JSON.stringify({
        model: GATEWAY_MODEL,
        max_tokens: GATEWAY_MAX_TOKENS,
        messages: [{ role: 'system', content: system }, ...messages],
      }),
    },
    read: (raw) => {
      const data = raw as { choices?: { message?: { content?: string | null } }[] };
      return { text: (data.choices?.[0]?.message?.content ?? '').trim(), refused: false };
    },
  };
}

export async function POST(request: Request) {
  if (!sameSite(request)) return Response.json({ error: 'forbidden' }, { status: 403 });

  const body = await request.json().catch(() => null);
  const messages = parseMessages(body);
  if (!messages) return Response.json({ error: 'bad-request', reply: FALLBACK }, { status: 400 });

  const provider = pickProvider(request, messages);
  if (!provider) return Response.json({ error: 'not-configured', reply: FALLBACK }, { status: 503 });

  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  // Shared counter first (same numbers on every server); in-memory counter if it is unavailable.
  const shared = await sharedLimit(ip, { perVisitor: PER_VISITOR_LIMIT, windowSeconds: PER_VISITOR_WINDOW_MS / 1000, perDay: DAILY_LIMIT }).catch(() => null);
  const blocked = shared === null ? !allowed(ip) : shared !== 'ok';
  if (blocked) {
    return Response.json(
      { error: 'limit', reply: 'You have asked a lot of questions. Please call or WhatsApp the shop on +977 9807391472 and we will help.' },
      { status: 429 },
    );
  }

  try {
    // Busy free-tier models answer 503 now and then; retry, using the backup model if there is one.
    const urls = [provider.url, provider.altUrl ?? provider.url, provider.altUrl ?? provider.url];
    let upstream = await fetch(urls[0], { ...provider.init, signal: AbortSignal.timeout(12000) });
    for (let attempt = 1; attempt < urls.length && [429, 500, 503].includes(upstream.status); attempt += 1) {
      console.error('[chat] upstream busy', upstream.status, 'retry', attempt);
      await new Promise((resolve) => setTimeout(resolve, 600));
      upstream = await fetch(urls[attempt], { ...provider.init, signal: AbortSignal.timeout(12000) });
    }
    if (!upstream.ok) {
      // Includes a used-up free credit or a rate limit: the visitor is sent to the shop.
      console.error('[chat] upstream status', upstream.status);
      return Response.json({ error: 'upstream', reply: FALLBACK }, { status: 502 });
    }
    const { text, refused } = provider.read(await upstream.json());
    if (!text || refused) return Response.json({ reply: FALLBACK });
    return Response.json({ reply: sanitizeReplyLinks(text.replace(/[`*]/g, '').replace(/,{2,}/g, ',')).slice(0, 1500) });
  } catch (error) {
    console.error('[chat] request failed', error instanceof Error ? error.name : 'unknown');
    return Response.json({ error: 'upstream', reply: FALLBACK }, { status: 502 });
  }
}
