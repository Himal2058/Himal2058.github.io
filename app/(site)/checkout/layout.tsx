import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { canonicalMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Place a Cash on Delivery or store pickup order with Himal Product and Services in Sundarharaincha, Morang near Itahari.',
  ...canonicalMetadata('/checkout'),
  // Order forms add no search value; keep every /checkout?product=... URL out of results.
  robots: { index: false, follow: true }
};

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return children;
}
