import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl, socialMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Phone Water Damage Repair Near Itahari',
  description: 'Phone water-damage assessment near Itahari. Switch it off, do not charge it, and ask Himal on WhatsApp whether workshop inspection is available for your model.',
  ...socialMetadata('/mobile-repair/water-damage', 'Phone Water Damage Repair Near Itahari', 'Phone water-damage assessment near Itahari. Switch it off, do not charge it, and ask Himal on WhatsApp whether workshop inspection is available for your model.'),
  alternates: { canonical: canonicalUrl('/mobile-repair/water-damage') }
};

export default function WaterDamagePage() {
  const service = getRepairBySlug('water-damage');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
