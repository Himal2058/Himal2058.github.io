import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'iPhone Repair Near Itahari | Screen & Battery Checks',
  description: 'Ask Himal about iPhone repair near Itahari, including screen, battery, charging and camera faults. Repair options, parts and timing are confirmed after inspection.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-repair/iphone-repair' }
};

export default function IPhoneRepairPage() {
  const service = getRepairBySlug('iphone-repair');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
