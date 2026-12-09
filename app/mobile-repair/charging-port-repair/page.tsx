import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Phone Charging Port Repair Near Itahari | Himal',
  description: 'Charging-port repair near Itahari for loose USB-C or Lightning ports, charging faults and mic issues. Price and timing confirmed first.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-repair/charging-port-repair' }
};

export default function ChargingPortRepairPage() {
  const service = getRepairBySlug('charging-port-repair');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
