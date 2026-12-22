import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductCatalogue } from '@/components/ProductCatalogue';
import { CtaBand } from '@/components/CtaBand';
import { ScrollAutoplayVideo } from '@/components/ScrollAutoplayVideo';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';
import { canonicalMetadata } from '@/lib/seo';
import { JsonLd, getItemListSchema } from '@/components/JsonLd';
import { products } from '@/data/products';

export const metadata = {
  title: 'Electronics Shop Near Itahari: Phones and Chargers',
  description:
    'Shop electronics and mobile accessories near Itahari: smartphones, earbuds, chargers, smart-home devices and power banks. Confirm stock and price with Himal.',
  ...canonicalMetadata('/products')
};

const productCollections = [
  { title: 'Smartphones', copy: 'Phones for work, study, and everyday use.', href: '/mobile-phones', image: '/images/phone-lineup.jpg', alt: 'A selection of smartphones with different screen sizes and interfaces' },
  { title: 'Smart home', copy: 'App-connected switches and simple home controls.', href: '/smart-home/smart-plugs-switches', image: '/images/smart-wifi-switch.jpg', alt: 'Wi-Fi smart switch shown beside its phone app' },
  { title: 'Power banks', copy: 'Portable charging for phones and laptops.', href: '/power-banks', image: '/images/my-power-20000mah.jpg', alt: 'MY POWER 20,000mAh fast-charging power bank' }
];

export default function ProductsPage() {
  return (
    <div className="pb-12 md:pb-16">
      <JsonLd data={getItemListSchema('Electronics, phones and gadgets', products.map(p => ({ name: p.name, url: `/products/${p.slug}` })))} />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Products', url: '/products' }]} />
      </div>

      <section className="border-b border-line bg-surface">
        <div className="container-page py-8 md:py-10">
          <h1 className="display-1">Electronics, phones and gadgets in Itahari</h1>
          <p className="lede mt-3 max-w-2xl">
            Browse phones, audio, chargers, smart-home devices and power banks from our shop near Itahari. Ask us to confirm live availability, price, VAT bill and warranty before ordering.
          </p>
        </div>
      </section>

      {/* Decorative banner */}
      <section className="relative mx-auto mt-6 h-36 w-[calc(100%-2rem)] max-w-[75rem] sm:h-48 overflow-hidden rounded-card border border-line bg-ink">
        <Image
          src="/images/hero-chip-circuit.webp"
          alt="Glowing circuit board representing the electronics we stock"
          fill
          priority
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
      </section>

      {/* Services overview illustration */}
      <section className="container-page pt-7 md:pt-9">
        <figure className="overflow-hidden rounded-card border border-line bg-surface">
          <Image
            src="/images/himal-services-overview.webp"
            alt="Himal services: electronics repair, smartphones, accessories and power banks, and smart-home devices"
            width={1600}
            height={546}
            loading="lazy"
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="p-3 text-xs leading-5 text-muted">Illustrative image of the Himal workshop and shop services.</figcaption>
        </figure>
      </section>

      <section className="container-page pt-7 md:pt-9" aria-label="Shop product categories">
        <div className="grid gap-4 sm:grid-cols-3">
          {productCollections.map(collection => (
            <Link key={collection.title} href={collection.href} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-pop)]">
              <div className="relative aspect-[16/9] overflow-hidden bg-canvas">
                <Image src={collection.image} alt={collection.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <span><span className="block font-semibold text-ink">{collection.title}</span><span className="mt-1 block text-sm text-muted">{collection.copy}</span></span>
                <span aria-hidden="true" className="text-lg font-semibold text-brand-700">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Shop display video */}
      <section className="container-page pt-10">
        <p className="eyebrow">Inside the shop</p>
        <h2 className="heading-3 mt-1">See what is on the display counter</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Phones, audio gear and smartwatches on the counter in Sundarharaincha. Message us to confirm the
          exact model, price and warranty before you visit.
        </p>
        <ScrollAutoplayVideo
          className="mt-4 max-w-3xl"
          src="/himal-shop-display.mp4"
          poster="/himal-electronics-store.webp"
          title="Product display counter at Himal Electronics shop"
          caption="A look at the phones, speakers and smartwatches on display at our shop."
        />
      </section>

      <ProductCatalogue />

      <RelatedGuides slugs={guidesForPath('/products')} heading="Buying guides before you choose" />

      <div className="mt-6">
        <CtaBand
          title="Looking for a model that is not listed?"
          description="The site only shows regular stock. Send us the exact model and we can usually bring it in within a few days."
          whatsappMessage="Hello Himal Product & Services, I am looking for something not in your online list: "
        />
      </div>
    </div>
  );
}
