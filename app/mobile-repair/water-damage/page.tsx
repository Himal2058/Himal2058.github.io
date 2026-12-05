import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Phone Water Damage Repair Near Itahari | Himal',
  description: 'Ask about phone water-damage assessment near Itahari. Turn the device off, do not charge it, and contact Himal to confirm whether workshop inspection is available.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-repair/water-damage' }
};

export default function WaterDamagePage() {
  const service = getRepairBySlug('water-damage');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
