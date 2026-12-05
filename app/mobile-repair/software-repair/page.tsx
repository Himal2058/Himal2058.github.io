import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Phone Software Repair Near Itahari | Boot & Update Help',
  description: 'Ask about phone software repair near Itahari for boot loops, update failures and repeated crashes. Back up your data when possible; data loss risk is discussed before work.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-repair/software-repair' }
};

export default function SoftwareRepairPage() {
  const service = getRepairBySlug('software-repair');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
