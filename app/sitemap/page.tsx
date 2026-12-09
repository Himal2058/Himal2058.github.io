import React from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { blogTopics } from '@/data/blogs';
import { products } from '@/data/products';
import { repairServices } from '@/data/repairs';
import { serviceLocations } from '@/data/locations';
import { canonicalUrl } from '@/lib/seo';

export const metadata = {
  title: 'Site Index | All Pages, Products and Guides',
  description:
    'A complete list of repair services, products, guides, service areas and shop pages on the Himal Product and Services website.',
  alternates: { canonical: canonicalUrl('/sitemap') }
};

const shopPages = [
  { href: '/products', label: 'All products' },
  { href: '/mobile-phones', label: 'Smartphones' },
  { href: '/mobile-phones/iphone', label: 'Apple iPhone' },
  { href: '/mobile-phones/android', label: 'Android phones' },
  { href: '/gadgets-accessories', label: 'Gadgets and accessories' },
  { href: '/gadgets-accessories/chargers-cables', label: 'Chargers and cables' },
  { href: '/gadgets-accessories/earbuds-headphones', label: 'Earbuds and headphones' },
  { href: '/gadgets-accessories/smartwatches', label: 'Smartwatches' },
  { href: '/gadgets-accessories/bluetooth-speakers', label: 'Bluetooth speakers' },
  { href: '/smart-home', label: 'Smart home' },
  { href: '/smart-home/smart-bulbs', label: 'Smart bulbs' },
  { href: '/smart-home/smart-plugs-switches', label: 'Smart plugs and switches' },
  { href: '/smart-home/smart-security', label: 'Smart security cameras' },
  { href: '/power-banks', label: 'Power banks' }
];

const infoPages = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About us' },
  { href: '/contact', label: 'Contact' },
  { href: '/customer-service', label: 'Customer service' },
  { href: '/store-location', label: 'Store location' },
  { href: '/delivery-pickup', label: 'Delivery and pickup' },
  { href: '/feedback', label: 'Feedback' },
  { href: '/offers', label: 'Offers' },
  { href: '/repair-price', label: 'Repair prices' },
  { href: '/warranty', label: 'Warranty' },
  { href: '/repair-policy', label: 'Repair policy' },
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms-and-conditions', label: 'Terms and conditions' }
];

function LinkList({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
      {items.map(item => (
        <li key={item.href}>
          <Link href={item.href} className="text-ink-soft hover:text-brand-700 hover:underline hover:underline-offset-2">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-6">
      <h2 className="heading-3">{title}</h2>
      {children}
    </section>
  );
}

export default function HtmlSitemapPage() {
  return (
    <div className="pb-12 md:pb-16">
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Site index', url: '/sitemap' }]} />
      </div>

      <div className="container-page pt-6">
        <h1 className="display-1">Site index</h1>
        <p className="lede mt-3 max-w-2xl">
          Every page on this website in one place: repairs, products, buying guides, service areas and
          shop information.
        </p>

        <div className="mt-8 space-y-8">
          <Section title="Shop and information">
            <LinkList items={infoPages} />
          </Section>

          <Section title="Repairs">
            <LinkList
              items={[
                { href: '/mobile-repair', label: 'Phone repair' },
                { href: '/electronics-repair', label: 'Electronics repair' },
                { href: '/electronic-device-repair-itahari', label: 'Repair service in Itahari' },
                ...repairServices.map(service => ({
                  href: `/mobile-repair/${service.slug}`,
                  label: service.title
                }))
              ]}
            />
          </Section>

          <Section title="Product categories">
            <LinkList items={shopPages} />
          </Section>

          <Section title="Products">
            <LinkList
              items={products.map(product => ({
                href: `/products/${product.slug}`,
                label: product.name
              }))}
            />
          </Section>

          <Section title="Guides">
            <LinkList
              items={[
                { href: '/blog', label: 'All guides' },
                ...blogTopics.map(post => ({ href: `/blog/${post.slug}`, label: post.title }))
              ]}
            />
          </Section>

          <Section title="Service areas">
            <LinkList
              items={[
                { href: '/service-areas', label: 'All service areas' },
                ...serviceLocations.map(location => ({
                  href: `/service-areas/${location.slug}`,
                  label: location.name
                }))
              ]}
            />
          </Section>
        </div>

        <p className="mt-8 border-t border-line pt-5 text-sm text-muted">
          Machine-readable indexes:{' '}
          <a href="/sitemap.xml" className="text-brand-700 hover:underline hover:underline-offset-2">
            XML sitemap
          </a>
          {' · '}
          <a href="/sitemap-images.xml" className="text-brand-700 hover:underline hover:underline-offset-2">
            image sitemap
          </a>
          {' · '}
          <a href="/sitemap-videos.xml" className="text-brand-700 hover:underline hover:underline-offset-2">
            video sitemap
          </a>
          .
        </p>
      </div>
    </div>
  );
}
