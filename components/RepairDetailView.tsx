import React from 'react';
import Link from 'next/link';
import { MessageSquare, Phone, ArrowLeft, ArrowRight } from 'lucide-react';
import { RepairService, repairServices } from '@/data/repairs';
import { RelatedRepairs } from '@/components/RelatedRepairs';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { JsonLd, getServiceSchema } from '@/components/JsonLd';
import { ScrollAutoplayVideo } from '@/components/ScrollAutoplayVideo';
import { RelatedGuides } from '@/components/RelatedGuides';
import { FitImage } from '@/components/FitImage';
import { BenchMedia } from '@/components/BenchMedia';
import { guidesForPath } from '@/data/relatedGuides';

interface Props {
  service: RepairService;
}

export function RepairDetailView({ service }: Props) {
  const whatsappBookingMessage = `Hello Himal Product & Services, I would like to book ${service.title} in Itahari.
- Estimated range: ${service.estimatedPriceRange}
- Turnaround: ${service.turnaroundTime}
When can I bring the phone in?`;

  return (
    <div className="pb-12 md:pb-16">
      <JsonLd
        data={getServiceSchema({
          title: service.h1,
          description: service.shortDescription,
          url: `/mobile-repair/${service.slug}`,
          priceRange: service.estimatedPriceRange
        })}
      />

      <div className="container-page pt-6">
        <Breadcrumbs
          items={[
            { name: 'Mobile repair', url: '/mobile-repair' },
            { name: service.title, url: `/mobile-repair/${service.slug}` }
          ]}
        />
      </div>

      {/* Intro */}
      <section className="border-b border-line bg-surface">
        <div className="container-page grid items-center gap-8 py-8 md:py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
          <h1 className="display-1">{service.h1}</h1>
          <p className="lede mt-3 max-w-2xl">{service.fullDescription}</p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft">
            We do {service.title.toLowerCase()} at our workshop in {siteConfig.address.street}, {siteConfig.address.district}, near Itahari.
            Send the phone model on WhatsApp for a price first; typical time is {service.turnaroundTime}.
          </p>

          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <div>
              <dt className="text-muted">Typical time</dt>
              <dd className="font-medium text-ink">{service.turnaroundTime}</dd>
            </div>
            <div>
              <dt className="text-muted">Warranty</dt>
              <dd className="font-medium text-ink">{service.warrantyDetails}</dd>
            </div>
            <div>
              <dt className="text-muted">Price range</dt>
              <dd className="font-medium text-ink">{service.estimatedPriceRange}</dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <a
              href={getWhatsAppLink(whatsappBookingMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              <span>Book this repair</span>
            </a>
            <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">
              <Phone className="size-4" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
          </div>
          <div className="overflow-hidden rounded-card border border-line">
            <FitImage src={service.image} alt={service.title} priority aspect="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <div className="container-page max-w-4xl">
        {/* Symptoms */}
        <section className="pt-8">
          <h2 className="heading-3">Signs the phone needs this</h2>
          <ul className="mt-3 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
            {service.commonSymptoms.map(symptom => (
              <li key={symptom} className="flex gap-2 text-sm leading-6 text-ink-soft">
                <span className="text-muted">•</span>
                <span>{symptom}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Process */}
        <section className="pt-8">
          <h2 className="heading-3">What we do on the bench</h2>
          <ol className="mt-3 space-y-2">
            {service.diagnosticProcess.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-6 text-ink-soft">
                <span className="font-semibold tabular-nums text-muted">{index + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {service.slug === 'screen-replacement' && (
          <section className="pt-8" aria-label="Phone screen repair demonstration">
            <p className="eyebrow">Screen repair in progress</p>
            <h2 className="heading-3 mb-3 mt-1">See how a phone screen repair works</h2>
            <ScrollAutoplayVideo
              src="/himal-cracked-screen-repair.mp4"
              poster="/images/himal-cracked-screen-repair-poster.webp"
              title="Illustrative video of a cracked phone screen being lifted"
              caption="Illustrative clip of a cracked display being lifted from a phone. Not footage filmed at our workshop."
            />
            <ScrollAutoplayVideo
              className="mt-4"
              src="/himal-technician-repairing-smartphone.mp4"
              poster="/himal-workshop-repair-bench.webp"
              title="Himal Electronics technician repairing a smartphone"
              caption="A short view of smartphone repair work at Himal Electronics."
            />
          </section>
        )}

        {service.media && (
          <BenchMedia
            heading="Repair photos"
            intro="Illustrative photos and clips of the kind of repair work we do at Himal Electronics in Sundarharaincha. They are examples, not shots of your device."
            photos={service.media.photos}
            videos={service.media.videos}
          />
        )}

        {/* Price note */}
        <section className="pt-8">
          <div className="rounded-card border border-line bg-surface p-5">
            <p className="text-sm text-muted">Estimated cost</p>
            <p className="mt-1 text-xl font-semibold text-ink">{service.estimatedPriceRange}</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              This covers the part and the labour. The final figure depends on your model and whether the
              screen is AMOLED or LCD. You get the exact number before any work starts.
            </p>
            <Link
              href="/repair-price"
              className="mt-3 inline-block text-sm text-brand-700 hover:underline hover:underline-offset-2"
            >
              Check prices for other models
            </Link>
          </div>
        </section>

        {/* Brands */}
        <section className="pt-8">
          <h2 className="heading-3">Brands we service</h2>
          <p className="mt-2 text-sm leading-6 text-ink-soft">{service.supportedBrands.join(', ')}.</p>
        </section>

        {/* FAQ */}
        {service.faqs && service.faqs.length > 0 && (
          <section className="pt-8">
            <h2 className="heading-3">Questions about this repair</h2>
            <div className="mt-3">
              <FAQAccordion faqs={service.faqs} />
            </div>
          </section>
        )}

        <RelatedRepairs
          services={repairServices
            .filter(item => item.slug !== service.slug)
            .map(item => ({ href: `/mobile-repair/${item.slug}`, label: item.title }))}
        />

        <RelatedGuides
          slugs={guidesForPath(`/mobile-repair/${service.slug}`)}
          heading={`Guides about ${service.title.toLowerCase()}`}
        />

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <Link href="/mobile-repair" className="inline-flex items-center gap-1.5 text-muted hover:text-brand-700 hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>All repair services</span>
          </Link>
          <Link href="/repair-price" className="inline-flex items-center gap-1.5 text-brand-700 hover:underline hover:underline-offset-2">
            <span>Repair price list</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
