import { Metadata } from 'next';
import MobilePhonesClient from './_client';
import { pageMetadata } from '@/lib/seo';
import { JsonLd, getItemListSchema } from '@/components/JsonLd';
import { products } from '@/data/products';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';

export const metadata: Metadata = {
  title: 'Mobile Phones in Itahari | Samsung, Redmi, iPhone',
  description: 'Shop smartphones in Itahari: Android phones and iPhones from Himal Product and Services. Ask to confirm model, price, VAT bill, MDMS status, warranty and stock.',
  ...pageMetadata('/mobile-phones', 'Mobile Phones in Itahari | Samsung, Redmi, iPhone', 'Shop smartphones in Itahari: Android phones and iPhones from Himal Product and Services. Ask to confirm model, price, VAT bill, MDMS status, warranty and stock.'),
};

export default function MobilePhonesPage() {
  return (
    <>
      <JsonLd data={getItemListSchema('Mobile phones', products.filter(p => p.category === 'mobile-phones').map(p => ({ name: p.name, url: `/products/${p.slug}` })))} />
      <MobilePhonesClient />
      <div className="container-page pb-12"><RelatedGuides slugs={guidesForPath('/mobile-phones')} heading="Guides before you buy" /></div>
    </>
  );
}
