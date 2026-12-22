import { notFound } from 'next/navigation';
import { gadgetRepairServices, getGadgetRepairBySlug } from '@/data/gadgetRepairs';
import { GadgetRepairDetailView } from '@/components/GadgetRepairDetailView';
import { canonicalUrl, fitDescription } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return gadgetRepairServices.map(service => ({ slug: service.slug }));
}

export const dynamicParams = false;

import { englishAlternates } from '@/lib/nepali-metadata';

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getGadgetRepairBySlug(slug);

  if (!service) return { title: 'Repair service not found' };

  const url = canonicalUrl(`/gadget-repair/${service.slug}`);

  return {
    title: service.seoTitle,
    description: fitDescription(service.seoDescription),
    alternates: service.slug === 'playstation-repair'
      ? englishAlternates('/gadget-repair/playstation-repair', '/ne/playstation-xbox-repair')
      : { canonical: url },
    openGraph: {
      title: service.seoTitle,
      description: fitDescription(service.seoDescription),
      url,
      type: 'website',
      images: [{ url: service.image }]
    },
    twitter: {
      card: 'summary_large_image',
      title: service.seoTitle,
      description: fitDescription(service.seoDescription),
      images: [service.image]
    }
  };
}

export default async function GadgetRepairDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getGadgetRepairBySlug(slug);

  if (!service) notFound();

  return <GadgetRepairDetailView service={service} />;
}
