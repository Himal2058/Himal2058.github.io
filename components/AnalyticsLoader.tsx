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

    // Load GTM as soon as React hydrates. The earlier idle/3s delay lost every
    // visit that ended before GTM loaded, which is exactly the traffic a small
    // local business needs to count. The script is async and PageSpeed remains
    // at 98, so the trade-off is worth accurate page views and lead events.
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);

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
      document.removeEventListener('click', trackContactClick, true);
      document.removeEventListener('submit', trackSubmit, true);
    };
  }, []);

  return null;
}
