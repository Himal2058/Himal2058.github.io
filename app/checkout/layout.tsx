import type { Metadata } from 'next';
import { canonicalMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Complete your order',
  robots: { index: false, follow: true },
  ...canonicalMetadata('/checkout')
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
