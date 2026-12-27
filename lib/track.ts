/**
 * Sends a GA4 event from the browser. Falls back to the dataLayer when gtag has
 * not loaded yet. Safe to call anywhere; it never throws.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  try {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
    if (typeof w.gtag === 'function') w.gtag('event', name, params);
    else (w.dataLayer = w.dataLayer || []).push(['event', name, params]);
  } catch {
    // Tracking must never break the customer flow.
  }
}
