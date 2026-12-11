import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl, socialMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Phone Screen Repair Itahari: Cracked Display Fix',
  description: 'Cracked display, lines or dead touch? Send the model on WhatsApp for part options and a price first. Most screens done in 45–90 minutes near Itahari.',
  ...socialMetadata('/mobile-repair/screen-replacement', 'Phone Screen Repair Itahari: Cracked Display Fix', 'Cracked display, lines or dead touch? Send the model on WhatsApp for part options and a price first. Most screens done in 45–90 minutes near Itahari.'),
  alternates: { canonical: canonicalUrl('/mobile-repair/screen-replacement') }
};

export default function ScreenReplacementPage() {
  const service = getRepairBySlug('screen-replacement');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
