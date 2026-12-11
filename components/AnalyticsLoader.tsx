'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const GTM_ID = 'GTM-TZ9NVH4P';

/**
 * Loads Google Tag Manager as soon as React hydrates. An earlier version waited
 * for the first pointer/scroll/key interaction (or 10 seconds), so visitors who
 * bounced quickly were never counted as page views and WhatsApp/call clicks
 * were missing from Analytics. Speed still matters, so Clarity and Vercel
 * Speed Insights stay independent and GTM is async.
 */
export function AnalyticsLoader() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

    // Load GTM once the page has finished loading and the browser is idle, so it
    // never competes with the first paint. A 3 second cap means quick bounces
    // are still counted.
    let loaded = false;
    const loadGtm = () => {
      if (loaded) return;
      loaded = true;
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
    };
    const schedule = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) ric(loadGtm, { timeout: 3000 });
      else window.setTimeout(loadGtm, 1500);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    function trackContactClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest('a');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const method = href.startsWith('tel:') ? 'phone' : href.startsWith('https://wa.me') ? 'whatsapp' : null;
      if (method) window.dataLayer?.push({ event: 'contact_click', contact_method: method });
    }

    function trackSubmit() {
      window.dataLayer?.push({ event: 'generate_lead' });
    }

    document.addEventListener('click', trackContactClick, true);
    document.addEventListener('submit', trackSubmit, true);

    return () => {
      window.removeEventListener('load', schedule);
      document.removeEventListener('click', trackContactClick, true);
      document.removeEventListener('submit', trackSubmit, true);
    };
  }, []);

  return null;
}
