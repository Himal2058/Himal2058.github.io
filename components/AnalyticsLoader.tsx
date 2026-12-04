'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const GTM_ID = 'GTM-TZ9NVH4P';
const EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;

/**
 * Loads Google Tag Manager only when a visitor interacts, or after a long idle
 * fallback. Keeping a 180 KiB third-party script off the first render removes
 * most of the mobile main-thread blocking while still tracking real visits.
 */
export function AnalyticsLoader() {
  useEffect(() => {
    let loaded = false;

    const load = () => {
      if (loaded) return;
      loaded = true;

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);

      EVENTS.forEach(event => window.removeEventListener(event, load));
      window.clearTimeout(timer);
    };

    const timer = window.setTimeout(load, 10000);
    EVENTS.forEach(event =>
      window.addEventListener(event, load, { once: true, passive: true })
    );

    return () => {
      window.clearTimeout(timer);
      EVENTS.forEach(event => window.removeEventListener(event, load));
    };
  }, []);

  return null;
}
