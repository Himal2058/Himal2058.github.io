import { notFound } from 'next/navigation';
import { GadgetRepairDetailView } from '@/components/GadgetRepairDetailView';
import { winterRepairServices, getWinterRepairBySlug } from '@/data/winterRepairs';
import { canonicalUrl, fitDescription } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return winterRepairServices.map(service => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getWinterRepairBySlug(slug);

  if (!service) return { title: 'Heating repair service not found' };

  const url = canonicalUrl(`/winter-heating-repair/${service.slug}`);

  return {
    title: service.seoTitle,
    description: fitDescription(service.seoDescription),
    alternates: { canonical: url },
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

export default async function WinterRepairDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getWinterRepairBySlug(slug);

  if (!service) notFound();

  return (
    <GadgetRepairDetailView
      service={service}
      hubHref="/winter-heating-repair"
      hubLabel="Winter heating repair"
      eyebrow="Winter heating repair · Koshi Province"
    />
  );
}
