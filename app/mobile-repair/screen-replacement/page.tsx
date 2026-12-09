import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl } from '@/lib/seo';

export const metadata = {
  title: 'Phone Screen Repair Near Itahari',
  description: 'Phone screen repair near Itahari for cracked displays, lines or dead touch. Part options, estimate, timing and warranty confirmed first.',
  alternates: { canonical: canonicalUrl('/mobile-repair/screen-replacement') }
};

export default function ScreenReplacementPage() {
  const service = getRepairBySlug('screen-replacement');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
