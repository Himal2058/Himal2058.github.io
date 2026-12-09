import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Navigation, ArrowRight, Video } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { ScrollAutoplayVideo } from '@/components/ScrollAutoplayVideo';
import { canonicalUrl } from '@/lib/seo';

export const metadata = {
  title: 'Store Location | Sundarharaincha, Morang',
  description:
    'Find the shop at Sundarharaincha-4, Morang, ten minutes east of Itahari Chowk on the highway. Directions, hours and parking.',
  alternates: { canonical: canonicalUrl('/store-location') }
};

const directions = [
  {
    title: 'From Itahari Chowk',
    copy: 'Take the highway east towards Sundarharaincha and Gothgaon. About ten minutes on, we are on the main road in ward 4. Parking is in front of the shop.'
  },
  {
    title: 'From Biratnagar or Dharan',
    copy: 'From Biratnagar, head north on the Koshi Highway to Itahari Chowk (about 25 minutes), then ten minutes east. From Dharan, drive south past Itahari. Either way, stay on the highway and skip the inner market lanes.'
  },
  {
    title: 'From Inaruwa or Belbari',
    copy: 'Come onto the east-west highway and head for Sundarharaincha. The shop is on the highway itself, so you do not need to turn into the market. If a bus drops you at the ward 4 stop, the counter is a short walk away.'
  }
];

const bringItems = [
  'The phone, charger and cable you normally use, so a charging fault can be tested end to end.',
  'The device passcode, or a note of it, so the bench can test the screen, camera and battery.',
  'Any previous repair bill or warranty card if the device was bought or fixed elsewhere.',
  'A short note of what happens and when it started, such as "drops to 20% then shuts down".'
];

const landmarks = [
  'Look for the signboard with the shop name above the shutter, on the north side of the highway.',
  'The counter sits at road level, so there is no staircase to climb with a TV or a speaker.',
  'If you pass the ward 4 junction, you have gone a little too far. Turn back rather than guessing.'
];

const nearby = ['Itahari', 'Sundarharaincha', 'Dharan', 'Biratnagar', 'Inaruwa', 'Belbari'];

export default function StoreLocationPage() {
  const storeSchema = {
    '@context': 'https://schema.org',
    '@type': 'ElectronicsStore',
    name: siteConfig.name,
    hasMap: siteConfig.googleMapsUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.province,
      postalCode: siteConfig.address.postalCode,
      addressCountry: 'NP'
    },
    telephone: siteConfig.phone
  };

  return (
    <div className="pb-12 md:pb-16">
      <JsonLd data={storeSchema} />

      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Store location', url: '/store-location' }]} />
      </div>

      {/* Header */}
      <section className="border-b border-line bg-surface">
        <div className="container-page py-8 md:py-10">
          <h1 className="display-1">Store location</h1>
          <p className="lede mt-3 max-w-2xl">
            {siteConfig.address.street}, {siteConfig.address.city}. On the highway between Itahari and
            Biratnagar.
          </p>
          <p className="mt-2 text-sm text-muted">{siteConfig.address.landmark}</p>
        </div>
      </section>

      {/* Map */}
      <section className="container-page pt-6">
        <div className="overflow-hidden rounded-card border border-line bg-surface">
          <iframe
            title="Himal Product and Services workshop location"
            src={`https://maps.google.com/maps?q=${siteConfig.geo.latitude}%2C${siteConfig.geo.longitude}&ll=${siteConfig.geo.latitude}%2C${siteConfig.geo.longitude}&z=20&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full sm:h-96"
          />

          <div className="flex flex-col gap-3 border-t border-line p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              {siteConfig.geo.latitude}, {siteConfig.geo.longitude}
            </p>
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Navigation className="size-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </section>

      {/* Inside the shop */}
      <section className="container-page pt-8">
        <p className="eyebrow flex items-center gap-2"><Video className="size-4" aria-hidden="true" /> Inside the shop</p>
        <h2 className="heading-3 mt-1">See the counter before you arrive</h2>
        <ScrollAutoplayVideo
          className="mt-4 max-w-3xl"
          src="/himal-shop-display.mp4"
          poster="/himal-electronics-store.webp"
          title="Product display counter at Himal Electronics shop in Sundarharaincha"
          caption="Phones, speakers and smartwatches on display at our shop on the Itahari highway."
        />
      </section>

      {/* Directions + details */}
      <section className="container-page pt-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <h2 className="heading-3">Getting here</h2>

            <div className="mt-2 divide-y divide-line border-y border-line">
              {directions.map(item => (
                <div key={item.title} className="py-3">
                  <h3 className="text-sm font-medium text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.copy}</p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-sm leading-6 text-muted">
              Most customers come from {nearby.join(', ')}. The road is paved the whole way, so a
              scooter, a microbus or a car all work. Weekday mornings are usually the quietest time to
              bring a device in, and Saturday is the busiest because the shop is open while most people
              are off work.
            </p>

            <h2 className="heading-3 mt-8">Finding the shop</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
              {landmarks.map(item => (
                <li key={item} className="flex gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-6 text-muted">
              If you are unsure, call from the highway and we will guide you the last few hundred metres.
              Several customers do this on their first visit, and it is faster than circling the market.
            </p>

            <h2 className="heading-3 mt-8">What to bring</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
              {bringItems.map(item => (
                <li key={item} className="flex gap-2">
                  <ArrowRight className="mt-1 size-3.5 shrink-0 text-muted" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-6 text-muted">
              You do not need the original box for a repair. Bring the box only if you are claiming a
              product warranty, since the serial number and bill are checked against the unit.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-card border border-line bg-surface p-4">
              <h2 className="text-sm font-semibold text-ink">Address</h2>
              <address className="mt-2 text-sm not-italic leading-6 text-ink-soft">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}
                <br />
                {siteConfig.address.district}, {siteConfig.address.province}, Nepal
              </address>

              <div className="mt-3 border-t border-line pt-3">
                <p className="text-xs text-muted">Opening hours</p>
                <p className="mt-0.5 text-sm text-ink-soft">{siteConfig.openingHours.days}</p>
                <p className="text-sm text-ink-soft">{siteConfig.openingHours.hours}</p>
              </div>
            </div>

            <div className="rounded-card border border-line bg-surface p-4">
              <h2 className="text-sm font-semibold text-ink">Cannot come to the shop?</h2>
              <p className="mt-1 text-sm leading-6 text-muted">
                Same-day delivery in Itahari, Dharan, Biratnagar and Sundarharaincha. Courier to the rest of
                Nepal.
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline flex-1">
                  <Phone className="size-4" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <Link href="/delivery-pickup" className="btn-outline flex-1">
                  <span>Delivery</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <Link
              href="/contact"
              className="flex items-center gap-3 rounded-card border border-line bg-surface p-4 hover:border-line-strong"
            >
              <MapPin className="size-4 shrink-0 text-muted" aria-hidden="true" />
              <span className="text-sm text-ink">Send a message instead</span>
              <ArrowRight className="ml-auto size-4 shrink-0 text-muted" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* What the shop handles */}
      <section className="container-page pt-10">
        <h2 className="heading-3">What you can get done in one visit</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          The counter and the repair bench are in the same building, so a screen, battery or charging
          fault can often be assessed while you wait. Larger jobs such as board-level diagnosis may need
          the device to stay overnight. Call or message first with the model and fault if you are
          travelling from outside Sundarharaincha, and we will confirm whether the part is in stock
          before you set out.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: '/mobile-repair', label: 'Phone repair and screen replacement' },
            { href: '/electronics-repair', label: 'Electronics and gadget repair' },
            { href: '/repair-price', label: 'Repair price list' },
            { href: '/mobile-phones', label: 'Buy a smartphone' },
            { href: '/gadgets-accessories', label: 'Chargers, cables and earbuds' },
            { href: '/warranty', label: 'Warranty and returns' }
          ].map(item => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex items-center justify-between gap-3 rounded-card border border-line bg-surface p-4 transition hover:border-brand-300 hover:bg-brand-50/40"
              >
                <span className="text-sm font-medium text-ink group-hover:text-brand-700">{item.label}</span>
                <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <CtaBand
          title="Planning to drop a device off?"
          description="Message first with the model and fault. We will say whether the part is in stock and how long the bench needs it."
          whatsappMessage="Hello Himal Product & Services, I am planning to visit the store. My device and fault are: "
        />
      </div>
    </div>
  );
}
