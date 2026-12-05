import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Phone Screen Repair Near Itahari | Himal Electronics',
  description: 'Ask about phone screen repair near Itahari for cracked displays, lines or unresponsive touch. Part options, estimate, timing and applicable warranty are confirmed first.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-repair/screen-replacement' }
};

export default function ScreenReplacementPage() {
  const service = getRepairBySlug('screen-replacement');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
