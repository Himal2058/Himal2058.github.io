import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl, socialMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Phone Battery Replacement Near Itahari',
  description: 'Phone battery replacement near Itahari for Samsung, Xiaomi, iPhone and others. Message Himal on WhatsApp; parts, price and warranty are confirmed first.',
  ...socialMetadata('/mobile-repair/battery-replacement', 'Phone Battery Replacement Near Itahari', 'Phone battery replacement near Itahari for Samsung, Xiaomi, iPhone and others. Message Himal on WhatsApp; parts, price and warranty are confirmed first.'),
  alternates: { canonical: canonicalUrl('/mobile-repair/battery-replacement') }
};

export default function BatteryReplacementPage() {
  const service = getRepairBySlug('battery-replacement');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
