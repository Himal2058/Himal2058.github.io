import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Android Phone Repair Near Itahari | Samsung & Redmi',
  description: 'Ask about Android phone repair near Itahari for Samsung, Redmi, Xiaomi, Realme, Vivo and OnePlus models. Parts, repair options and applicable warranty are confirmed first.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-repair/android-repair' }
};

export default function AndroidRepairPage() {
  const service = getRepairBySlug('android-repair');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
