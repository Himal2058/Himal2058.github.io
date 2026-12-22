import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl, socialMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Mobile Display Crack Repair in Itahari',
  description: 'Cracked display, lines or dead touch? Screen replacement about रू 1,800 to 14,500, most done in 45–90 minutes near Itahari. Price confirmed first on WhatsApp.',
  ...socialMetadata('/mobile-repair/screen-replacement', 'Mobile Display Crack Repair in Itahari', 'Cracked display, lines or dead touch? Screen replacement about रू 1,800 to 14,500, most done in 45–90 minutes near Itahari. Price confirmed first on WhatsApp.'),
  alternates: { canonical: canonicalUrl('/mobile-repair/screen-replacement') }
};

export default function ScreenReplacementPage() {
  const service = getRepairBySlug('screen-replacement');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
