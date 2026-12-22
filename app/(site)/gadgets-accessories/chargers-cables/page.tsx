import React from 'react';
import { products } from '@/data/products';
import { SubcategoryView } from '@/components/SubcategoryView';
import { canonicalUrl } from '@/lib/seo';
import { shareImage } from '@/lib/seo';

export const metadata = {
  title: 'Fast Chargers & Cables in Nepal | 65W GaN',
  description: 'Shop Gallium Nitride (GaN) fast wall adapters and durable braided USB-C cables in Itahari. 1-year replacement warranty at Himal Product and Services, Morang.',
  alternates: {
    canonical: canonicalUrl('/gadgets-accessories/chargers-cables')
  },
  openGraph: { images: [shareImage],
    title: 'Fast Chargers & Cables in Nepal | 65W GaN',
    description: 'GaN fast wall adapters and braided USB-C cables in Itahari with replacement warranty.',
    url: canonicalUrl('/gadgets-accessories/chargers-cables'),
    type: 'website'
  }
};

export default function ChargersCablesPage() {
  const items = products.filter(p => p.category === 'gadgets-accessories' && p.subcategory === 'chargers-cables');

  return (
    <>
    <SubcategoryView
      title="Fast Chargers & Cables"
      h1="Fast Wall Chargers & High-Power Cables in Itahari"
      description="Power laptops and smartphones at peak speeds with Gallium Nitride (GaN) wall adapters and reinforced nylon braided Type-C cables with smart E-Marker chips."
      parentName="Gadgets & Accessories"
      parentUrl="/gadgets-accessories"
      currentUrl="/gadgets-accessories/chargers-cables"
      products={items}
      highlights={[
        "65W GaN Compact Architecture",
        "100W Power Delivery E-Marker Cables",
        "1-Year Replacement Warranty",
        "Multi-Layer Electrical Surge Protection"
      ]}
      faqs={[
        {
          question: "Can I charge my USB-C laptop with a 65W GaN adapter?",
          answer: "Yes! A 65W GaN adapter delivers full Power Delivery speeds for MacBooks, Dell XPS, HP laptops, and rapidly charges your smartphone simultaneously."
        }
      ]}
    />
    </>
  );
}
