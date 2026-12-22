import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl, socialMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Android Phone Repair Near Itahari | Samsung & Redmi',
  description: 'Android phone repair near Itahari for Samsung, Redmi, Xiaomi, Realme, Vivo and OnePlus. Screen, battery and charging faults. Parts and warranty confirmed first.',
  ...socialMetadata('/mobile-repair/android-repair', 'Android Phone Repair Near Itahari | Samsung & Redmi', 'Android phone repair near Itahari for Samsung, Redmi, Xiaomi, Realme, Vivo and OnePlus. Screen, battery and charging faults. Parts and warranty confirmed first.'),
  alternates: { canonical: canonicalUrl('/mobile-repair/android-repair') }
};

export default function AndroidRepairPage() {
  const service = getRepairBySlug('android-repair');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
