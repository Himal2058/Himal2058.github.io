import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Cracked Display Repair Itahari | Screen Replacement',
  description: 'Cracked display or dead touch? Phone screen and glass replacement in Itahari, usually 45–90 minutes, with original or aftermarket panels and a written touch warranty.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-repair/screen-replacement' }
};

export default function ScreenReplacementPage() {
  const service = getRepairBySlug('screen-replacement');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
