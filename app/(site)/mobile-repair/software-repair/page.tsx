import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl, socialMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Phone Software Repair in Itahari, Morang',
  description: 'Phone software repair near Itahari for boot loops, update failures and crashes. We discuss data-loss risk before any work starts. Back up your data first.',
  ...socialMetadata('/mobile-repair/software-repair', 'Phone Software Repair in Itahari, Morang', 'Phone software repair near Itahari for boot loops, update failures and crashes. We discuss data-loss risk before any work starts. Back up your data first.'),
  alternates: { canonical: canonicalUrl('/mobile-repair/software-repair') }
};

export default function SoftwareRepairPage() {
  const service = getRepairBySlug('software-repair');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
