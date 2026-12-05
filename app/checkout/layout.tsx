import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Checkout is an internal order form, not a search result. Query-string
// variants such as /checkout?product=... were appearing in GSC, so make the
// noindex explicit and let crawlers read it (a disallow would hide the tag).
export const metadata: Metadata = {
  title: 'Checkout | Himal Product and Services',
  robots: { index: false, follow: false }
};

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return children;
}
