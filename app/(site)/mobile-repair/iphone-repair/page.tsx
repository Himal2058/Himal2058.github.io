import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl, socialMetadata } from '@/lib/seo';

export const metadata = {
  title: 'iPhone Repair Near Itahari | Screen & Battery Checks',
  description: 'iPhone repair near Itahari: screen, battery, charging and camera faults. Options, parts and timing confirmed after inspection at our Sundarharaincha workshop.',
  ...socialMetadata('/mobile-repair/iphone-repair', 'iPhone Repair Near Itahari | Screen & Battery Checks', 'iPhone repair near Itahari: screen, battery, charging and camera faults. Options, parts and timing confirmed after inspection at our Sundarharaincha workshop.'),
  alternates: { canonical: canonicalUrl('/mobile-repair/iphone-repair') }
};

export default function IPhoneRepairPage() {
  const service = getRepairBySlug('iphone-repair');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
