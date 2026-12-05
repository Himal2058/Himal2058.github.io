'use client';

import { useEffect, useState } from 'react';
import { Languages, Volume2, VolumeX } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export function TranslateToNepaliButton({ className = '' }: { className?: string }) {
  const [notice, setNotice] = useState('');

  function openTranslator() {
    if (typeof window === 'undefined') return;
    const localPreview = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    const unpublishedLocalPages = ['/computer-robotics-services', '/mobile-phone-comparison-nepal'];
    const pageIsLocalOnly = localPreview && unpublishedLocalPages.includes(window.location.pathname);
    const sourceUrl = localPreview
      ? pageIsLocalOnly
        ? `${siteConfig.siteUrl}/`
        : new URL(window.location.pathname, siteConfig.siteUrl).toString()
      : `${window.location.origin}${window.location.pathname}`;
    const translateUrl = new URL('https://translate.google.com/translate');
    translateUrl.searchParams.set('sl', 'en');
    translateUrl.searchParams.set('tl', 'ne');
    translateUrl.searchParams.set('u', sourceUrl);
    if (pageIsLocalOnly) {
      setNotice('This page is only in your local preview. I opened the public homepage in Nepali; publish this page to translate it online.');
    } else {
      setNotice('Opening the public page in Google Translate. Local-only edits will appear after publishing.');
    }
    window.open(translateUrl.toString(), '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <button type="button" onClick={openTranslator} className={className || 'btn-outline'} aria-label="Translate this page from English to Nepali with Google Translate">
        <Languages className="size-4" aria-hidden="true" />
        <span>नेपालीमा पढ्नुहोस्</span>
      </button>
      {notice && <span className="basis-full text-[11px] leading-4 text-muted" role="status" aria-live="polite">{notice}</span>}
    </div>
  );
}

export function ListenToGuide({ targetId, className = '' }: { targetId: string; className?: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  function toggleSpeech() {
    if (typeof window === 'undefined') return;
    if (!('speechSynthesis' in window)) {
      setUnsupported(true);
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const article = document.getElementById(targetId);
    const text = article?.innerText.trim();
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-NP';
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <button type="button" onClick={toggleSpeech} className={className || 'btn-outline'} aria-pressed={speaking}>
        {speaking ? <VolumeX className="size-4" aria-hidden="true" /> : <Volume2 className="size-4" aria-hidden="true" />}
        <span>{speaking ? 'Stop listening' : 'Listen to this guide'}</span>
      </button>
      {unsupported && <span className="text-xs text-muted" role="status">Audio playback is not supported in this browser.</span>}
    </div>
  );
}
