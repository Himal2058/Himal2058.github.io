import { Metadata } from 'next';
import GadgetsAccessoriesClient from './_client';
import { canonicalUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Electronic Gadgets & Accessories in Itahari',
  description: 'Buy electronic accessories in Itahari, Sunsari. ANC earbuds, GaN chargers, USB-C cables, smartwatches, Bluetooth speakers with 1-year warranty.',
  alternates: { canonical: canonicalUrl('/gadgets-accessories') },
};

export default function GadgetsAccessoriesPage() {
  return <GadgetsAccessoriesClient />;
}
