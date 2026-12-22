import React from 'react';
import { getRepairBySlug } from '@/data/repairs';
import { RepairDetailView } from '@/components/RepairDetailView';
import { notFound } from 'next/navigation';
import { canonicalUrl, socialMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Phone Charging Port Repair Near Itahari',
  description: 'Charging-port repair near Itahari for loose USB-C or Lightning ports, charging faults and mic issues. Send the model on WhatsApp for price and timing first.',
  ...socialMetadata('/mobile-repair/charging-port-repair', 'Phone Charging Port Repair Near Itahari', 'Charging-port repair near Itahari for loose USB-C or Lightning ports, charging faults and mic issues. Send the model on WhatsApp for price and timing first.'),
  alternates: { canonical: canonicalUrl('/mobile-repair/charging-port-repair') }
};

export default function ChargingPortRepairPage() {
  const service = getRepairBySlug('charging-port-repair');
  if (!service) notFound();
  return <RepairDetailView service={service} />;
}
