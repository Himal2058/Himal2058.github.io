import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { serviceLocations } from '@/data/locations';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaBand } from '@/components/CtaBand';
import { canonicalMetadata } from '@/lib/seo';
import { englishAlternates } from '@/lib/nepali-metadata';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';

export const metadata = {
  title: 'Phone Repair Near You: Itahari, Dharan, Biratnagar',
  description:
    'Phone and electronics repair for Itahari, Dharan, Biratnagar, Damak and more. Kathmandu and Janakpur by courier only. Visit our Sundarharaincha workshop. See your town.',
  ...canonicalMetadata('/service-areas'),
  alternates: englishAlternates('/service-areas', '/ne/service-areas'),
};

export default function ServiceAreasPage() {
  return (
    <div className="pb-12 md:pb-16">
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Service areas', url: '/service-areas' }]} />
      </div>

      {/* Header */}
      <section className="border-b border-line bg-surface">
        <div className="container-page py-8 md:py-10">
          <h1 className="display-1">Where we work</h1>
          <p className="lede mt-3 max-w-2xl">
            The shop is at Sundarharaincha, on the highway. Delivery runs to Itahari, Dharan and
            Biratnagar the same day, and courier covers the rest of Nepal.
          </p>
        </div>
      </section>

      {/* Hero image */}
      <section className="relative mx-auto mt-6 aspect-[16/9] w-[calc(100%-2rem)] max-w-[75rem] overflow-hidden rounded-card border border-line lg:aspect-[21/9] bg-white">
        <Image
          src="/images/electronics-board-diagnostics.jpg"
          alt="Workshop bench with electronics diagnostics tools"
          fill
          priority
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover"
        />
      </section>

      {/* Locations */}
      <section className="container-page pt-6">
        <div className="divide-y divide-line border-b border-line">
          {serviceLocations.map(location => (
            <article key={location.id} className="py-4">
              <h2 className="text-base font-semibold text-ink">
                <Link href={`/service-areas/${location.slug}`} className="hover:underline hover:underline-offset-2">
                  {location.heroTitle}
                </Link>
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                {location.district} district · {location.travelTime}
              </p>
              <p className="mt-1.5 text-sm leading-6 text-muted">{location.description}</p>

              <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                Covers {location.localLandmarks.slice(0, 3).join(', ')}.
              </p>

              <Link
                href={`/service-areas/${location.slug}`}
                className="mt-2 inline-flex items-center gap-1 text-sm text-brand-700 hover:underline hover:underline-offset-2"
              >
                <span>Details for {location.name}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Delivery promise */}
      <section className="container-page pt-8">
        <div className="grid gap-4 md:grid-cols-3 text-sm">
          <div className="p-3 rounded-card border border-line bg-surface">
            <p className="text-xs font-semibold text-ink">Same day</p>
            <p className="mt-1 text-muted leading-5">Orders confirmed before 1:00 PM leave the same afternoon.</p>
          </div>
          <div className="p-3 rounded-card border border-line bg-surface">
            <p className="text-xs font-semibold text-ink">Courier to Nepal</p>
            <p className="mt-1 text-muted leading-5">All seven provinces; timing confirmed before you book.</p>
          </div>
          <div className="p-3 rounded-card border border-line bg-surface">
            <p className="text-xs font-semibold text-ink">Price first</p>
            <p className="mt-1 text-muted leading-5">Estimate agreed before any part is ordered or repair starts.</p>
          </div>
        </div>
      </section>

      {/* Nationwide */}
      <section className="container-page pt-8">
        <div className="rounded-card border border-line bg-surface px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-base font-semibold text-ink">Outside Sunsari or Morang?</h2>
              <p className="mt-1 text-sm leading-6 text-muted">
                We send orders by courier to all seven provinces. Orders confirmed before 1:00 PM leave
                the same afternoon.
              </p>
            </div>
            <Link href="/delivery-pickup" className="btn-outline shrink-0">
              <span>Delivery details</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedGuides slugs={guidesForPath('/service-areas')} />

      <div className="mt-10">
        <CtaBand
          title="Not sure if we reach your area?"
          description="Send your ward or town on WhatsApp. We will confirm the timing and the nearest pickup point."
          whatsappMessage="Hello Himal Product & Services, I would like to confirm service and delivery in my area: "
        />
      </div>
    </div>
  );
}
