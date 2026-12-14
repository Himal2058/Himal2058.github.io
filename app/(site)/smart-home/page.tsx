import { Metadata } from 'next';
import SmartHomeClient from './_client';
import { pageMetadata } from '@/lib/seo';
import { JsonLd, getItemListSchema } from '@/components/JsonLd';
import { products } from '@/data/products';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';

export const metadata: Metadata = {
  title: 'Smart Home Devices Nepal',
  description: 'Buy smart home automation devices near Itahari, Nepal. Wi-Fi bulbs, 16A smart plugs, 2K security cameras with 1-year warranty. No hub required.',
  ...pageMetadata('/smart-home', 'Smart Home Devices Nepal', 'Buy smart home automation devices near Itahari, Nepal. Wi-Fi bulbs, 16A smart plugs, 2K security cameras with 1-year warranty. No hub required.'),
};

export default function SmartHomePage() {
  return (
    <>
      <JsonLd data={getItemListSchema('Smart home devices', products.filter(p => p.category === 'smart-home').map(p => ({ name: p.name, url: `/products/${p.slug}` })))} />
      <SmartHomeClient />
      <div className="container-page pb-12"><RelatedGuides slugs={guidesForPath('/smart-home')} heading="Guides before you buy" /></div>
    </>
  );
}
