import { notFound } from 'next/navigation';
import { gadgetRepairServices, getGadgetRepairBySlug } from '@/data/gadgetRepairs';
import { GadgetRepairDetailView } from '@/components/GadgetRepairDetailView';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return gadgetRepairServices.map(service => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getGadgetRepairBySlug(slug);

  if (!service) return { title: 'Repair service not found' };

  const url = `https://himalelectronics.vercel.app/gadget-repair/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url,
      type: 'website',
      images: [{ url: service.image }]
    }
  };
}

export default async function GadgetRepairDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getGadgetRepairBySlug(slug);

  if (!service) notFound();

  return <GadgetRepairDetailView service={service} />;
}
