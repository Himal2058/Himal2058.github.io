import { Metadata } from 'next';
import PowerBanksClient from './_client';
import { pageMetadata } from '@/lib/seo';
import { JsonLd, getItemListSchema } from '@/components/JsonLd';
import { products } from '@/data/products';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';

export const metadata: Metadata = {
  title: 'Power Bank Price in Nepal | 10,000mAh & 20,000mAh',
  description: 'Buy power banks near Itahari, Nepal. 10,000mAh and 20,000mAh fast charging power banks with 1-year warranty. Flight-safe capacity.',
  ...pageMetadata('/power-banks', 'Power Bank Price in Nepal | 10,000mAh & 20,000mAh', 'Buy power banks near Itahari, Nepal. 10,000mAh and 20,000mAh fast charging power banks with 1-year warranty. Flight-safe capacity.'),
};

export default function PowerBanksPage() {
  return (
    <>
      <JsonLd data={getItemListSchema('Power banks', products.filter(p => p.category === 'power-banks').map(p => ({ name: p.name, url: `/products/${p.slug}` })))} />
      <PowerBanksClient />
      <div className="container-page pb-12"><RelatedGuides slugs={guidesForPath('/power-banks')} heading="Guides before you buy" /></div>
    </>
  );
}
