'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { MessageCircle, Phone, Send, X } from 'lucide-react';
import { getWhatsAppLink, siteConfig } from '@/data/siteConfig';
import { trackEvent } from '@/lib/track';

type Msg = { role: 'user' | 'assistant'; content: string };

const COPY = {
  en: {
    title: 'Ask Himal',
    sub: 'Quick answers about repairs, hours and warranty',
    hello: 'Hi! I can help with repair prices, opening hours, location, warranty and delivery. What would you like to know?',
    placeholder: 'Type your question…',
    send: 'Send',
    thinking: 'Typing…',
    note: 'AI assistant. Prices are rough ranges; the shop confirms the exact price. For products and stock, call or WhatsApp. Please do not share passwords or personal details here: messages may be read by the AI provider.',
    chips: ['Screen repair price', 'Opening hours', 'Where is the shop?', 'Warranty'],
    call: 'Call',
    whatsapp: 'WhatsApp',
    close: 'Close chat',
    wa: 'Hello Himal Product & Services, I have a question from your website: ',
  },
  ne: {
    title: 'हिमललाई सोध्नुहोस्',
    sub: 'मर्मत, समय र ग्यारेन्टीबारे छिटो जवाफ',
    hello: 'नमस्ते! म मर्मत शुल्क, खुल्ने समय, स्थान, ग्यारेन्टी र डेलिभरीबारे मद्दत गर्न सक्छु। के जान्न चाहनुहुन्छ?',
    placeholder: 'आफ्नो प्रश्न लेख्नुहोस्…',
    send: 'पठाउनुहोस्',
    thinking: 'लेख्दै…',
    note: 'AI सहायक। मूल्य अनुमानित हो; सही मूल्य पसलले पुष्टि गर्छ। सामान र स्टकका लागि फोन वा WhatsApp गर्नुहोस्। कृपया यहाँ पासवर्ड वा व्यक्तिगत विवरण नलेख्नुहोस्; सन्देश AI प्रदायकले पढ्न सक्छ।',
    chips: ['स्क्रिन मर्मत शुल्क', 'खुल्ने समय', 'पसल कहाँ छ?', 'ग्यारेन्टी'],
    call: 'फोन',
    whatsapp: 'WhatsApp',
    close: 'च्याट बन्द गर्नुहोस्',
    wa: 'नमस्ते Himal Product & Services, वेबसाइटबाट मेरो प्रश्न: ',
  },
} as const;

/** Turns page paths like /repair-price in a reply into links (the server only lets real pages through). */
function withLinks(text: string, onNavigate: () => void): React.ReactNode[] {
  return text.split(/((?:^|(?<=[\s(]))\/[a-z0-9][a-z0-9\-/]*)/gi).map((part, i) =>
    /^\/[a-z0-9]/i.test(part) ? (
      <Link key={i} href={part} onClick={onNavigate} className="font-semibold text-brand-800 underline underline-offset-2">{part}</Link>
    ) : (
      part
    ),
  );
}

export default function ChatPanel({ ne, onClose }: { ne: boolean; onClose: () => void }) {
  const t = COPY[ne ? 'ne' : 'en'];
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, busy]);

  // The WhatsApp button carries a short summary of what the customer asked, so they do not retype it.
  const lastQuestion = messages.filter((m) => m.role === 'user').slice(-3).map((m) => m.content).join(' / ');

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const next: Msg[] = [...messages, { role: 'user', content: question }];
    setMessages(next);
    setInput('');
    setBusy(true);
    trackEvent('chat_question', { turn: next.filter((m) => m.role === 'user').length });
    try {
      // Only the last few turns are sent; the server also caps what it accepts.
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-9) }),
      });
      const data = (await response.json().catch(() => ({}))) as { reply?: string };
      setMessages([...next, { role: 'assistant', content: data.reply || t.note }]);
    } catch {
      setMessages([...next, { role: 'assistant', content: ne ? 'माफ गर्नुहोस्, अहिले जवाफ दिन सकिएन। कृपया पसलमा फोन वा WhatsApp गर्नुहोस्।' : 'Sorry, I cannot answer right now. Please call or WhatsApp the shop.' }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-label={t.title}
      className="support-glass mb-3 flex max-h-[min(34rem,calc(100dvh-9rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_80px_-24px_rgba(16,24,40,0.45)]"
    >
      <div className="flex items-start justify-between gap-3 bg-brand-950 p-4 text-white">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-white/10"><MessageCircle className="size-5" aria-hidden="true" /></span>
          <div><h2 className="text-sm font-semibold">{t.title}</h2><p className="text-xs text-white/75">{t.sub}</p></div>
        </div>
        <button type="button" onClick={onClose} aria-label={t.close} className="grid size-10 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"><X className="size-4" aria-hidden="true" /></button>
      </div>

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3" aria-live="polite">
        <p className="max-w-[88%] rounded-2xl rounded-bl-sm bg-brand-50 px-3 py-2 text-sm leading-6 text-ink">{t.hello}</p>
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {t.chips.map((chip) => (
              <button key={chip} type="button" onClick={() => ask(chip)} className="min-h-10 rounded-full border border-line px-3 text-sm font-medium text-ink-soft transition hover:border-brand-300 hover:bg-brand-50">{chip}</button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <p key={i} className={m.role === 'user' ? 'ml-auto max-w-[88%] whitespace-pre-line rounded-2xl rounded-br-sm bg-brand-700 px-3 py-2 text-sm leading-6 text-white' : 'max-w-[88%] whitespace-pre-line rounded-2xl rounded-bl-sm bg-brand-50 px-3 py-2 text-sm leading-6 text-ink'}>{m.role === 'user' ? m.content : withLinks(m.content, onClose)}</p>
        ))}
        {busy && <p className="max-w-[88%] rounded-2xl rounded-bl-sm bg-brand-50 px-3 py-2 text-sm text-muted">{t.thinking}</p>}
        <div ref={endRef} />
      </div>

      <div className="flex gap-2 border-t border-line px-3 pt-2">
        <a href={`tel:${siteConfig.phoneRaw}`} onClick={() => trackEvent('chat_handoff', { to: 'call' })} className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-brand-700 text-sm font-semibold text-white hover:bg-brand-800"><Phone className="size-4" aria-hidden="true" />{t.call}</a>
        <a href={getWhatsAppLink(t.wa + lastQuestion)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('chat_handoff', { to: 'whatsapp' })} className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-semibold text-white hover:brightness-110"><MessageCircle className="size-4" aria-hidden="true" />{t.whatsapp}</a>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2 p-3 pb-2">
        <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} maxLength={400} placeholder={t.placeholder} aria-label={t.placeholder} className="min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-canvas px-3 text-base text-ink placeholder:text-muted focus:border-brand-500 focus:bg-white focus:outline-none" />
        <button type="submit" disabled={busy || !input.trim()} aria-label={t.send} className="grid min-h-11 w-11 place-items-center rounded-xl bg-brand-700 text-white transition hover:bg-brand-800 disabled:opacity-50"><Send className="size-4" aria-hidden="true" /></button>
      </form>
      <p className="px-3 pb-3 text-xs leading-5 text-muted">{t.note}</p>
    </section>
  );
}
