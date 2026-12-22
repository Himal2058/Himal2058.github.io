import { Metadata } from 'next';
import GadgetsAccessoriesClient from './_client';
import { pageMetadata } from '@/lib/seo';
import { JsonLd, getItemListSchema } from '@/components/JsonLd';
import { products } from '@/data/products';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';

export const metadata: Metadata = {
  title: 'Electronic Gadgets & Accessories in Itahari',
  description: 'Buy electronic accessories near Itahari, Nepal. ANC earbuds, GaN chargers, USB-C cables, smartwatches and Bluetooth speakers with 1-year warranty at Himal.',
  ...pageMetadata('/gadgets-accessories', 'Electronic Gadgets & Accessories in Itahari', 'Buy electronic accessories near Itahari, Nepal. ANC earbuds, GaN chargers, USB-C cables, smartwatches and Bluetooth speakers with 1-year warranty at Himal.'),
};

export default function GadgetsAccessoriesPage() {
  return (
    <>
      <JsonLd data={getItemListSchema('Gadgets and accessories', products.filter(p => p.category === 'gadgets-accessories').map(p => ({ name: p.name, url: `/products/${p.slug}` })))} />
      <GadgetsAccessoriesClient />
      <div className="container-page pb-12"><RelatedGuides slugs={guidesForPath('/gadgets-accessories')} heading="Guides before you buy" /></div>
    </>
  );
}
