import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Phone Battery Replacement Near Itahari | Himal',
  description: 'Ask about mobile phone battery replacement near Itahari for Samsung, Xiaomi, iPhone and other models. Battery availability, price and applicable warranty are confirmed first.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-repair/battery-replacement' }
};

export default function BatteryReplacementPage() {
  const service = getRepairBySlug('battery-replacement');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
