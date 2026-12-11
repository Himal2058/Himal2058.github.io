import React from 'react';
import Link from 'next/link';
import { MessageSquare, Phone, ArrowLeft, ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { GadgetRepairService, gadgetRepairServices } from '@/data/gadgetRepairs';
import { WinterRepairService, winterRepairServices } from '@/data/winterRepairs';
import { RelatedRepairs } from '@/components/RelatedRepairs';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd, getServiceSchema } from '@/components/JsonLd';
import { RelatedGuides } from '@/components/RelatedGuides';
import { FitImage } from '@/components/FitImage';
import { BenchMedia } from '@/components/BenchMedia';
import { guidesForPath } from '@/data/relatedGuides';

interface Props {
  service: GadgetRepairService | WinterRepairService;
  hubHref?: string;
  hubLabel?: string;
  eyebrow?: string;
}

export function GadgetRepairDetailView({
  service,
  hubHref = '/gadget-repair',
  hubLabel = 'Gadget and console repair',
  eyebrow = 'Gadget and console repair · Koshi Province'
}: Props) {
  const whatsappMessage = `Hello Himal Product & Services, I would like to ask about ${service.title}.
- My device: ___
- Fault: ___
- My town: ___
Please confirm whether you can assess it and the estimated cost.`;

  return (
    <div className="pb-12 md:pb-16">
      <JsonLd
        data={getServiceSchema({
          title: service.title,
          description: service.shortDescription,
          url: `${hubHref}/${service.slug}`,
          priceRange: service.estimatedPriceRange
        })}
      />

      <div className="container-page pt-6">
        <Breadcrumbs
          items={[
            { name: 'Electronics repair', url: '/electronics-repair' },
            { name: hubLabel, url: hubHref },
            { name: service.title, url: `${hubHref}/${service.slug}` }
          ]}
        />
      </div>

      {/* Hero image */}
      <section className="relative mt-6 aspect-[16/9] overflow-hidden rounded-card border border-line bg-ink">
        <FitImage src={service.image} alt={service.title} priority className="h-full w-full" aspect="" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      </section>

      {/* Intro */}
      <section className="container-page pt-8">
        <div className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-1 mt-2">{service.h1}</h1>
          <p className="lede mt-3">{service.shortDescription}</p>
          <p className="mt-3 text-sm leading-6 text-ink-soft">
            Message the model and fault on WhatsApp, then bring the device to our workshop in {siteConfig.address.street}, {siteConfig.address.district}.
            Paid work starts only after you approve the estimate. Estimate: {service.estimatedPriceRange}. Timing: {service.turnaroundTime}.
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-brand-700" aria-hidden="true" />
              Sundarharaincha-4, Morang (Itahari corridor)
            </span>
            <span>Enquiries from Morang, Sunsari, Itahari, Dharan and Biratnagar</span>
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <a href={getWhatsAppLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageSquare className="size-4" aria-hidden="true" />
              <span>Ask about this repair</span>
            </a>
            <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">
              <Phone className="size-4" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-ink-soft">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" />
            We give an estimate before paid work starts, and we test the device before you collect it.
          </p>
        </div>
      </section>

      <div className="container-page max-w-4xl">
        {/* About the service */}
        <section className="pt-8">
          <h2 className="heading-3">What we see and how we help</h2>
          <div className="prose-page mt-3">
            {service.fullDescription.split('\n\n').map(para => <p key={para.slice(0, 40)}>{para}</p>)}
          </div>
        </section>

        {/* Symptoms */}
        <section className="pt-8">
          <h2 className="heading-3">Common symptoms people report</h2>
          <ul className="mt-3 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
            {service.commonSymptoms.map(symptom => (
              <li key={symptom} className="flex gap-2 text-sm leading-6 text-ink-soft">
                <span className="text-muted">•</span>
                <span>{symptom}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Bench process */}
        <section className="pt-8">
          <h2 className="heading-3">What happens on the bench</h2>
          <ol className="mt-3 space-y-2">
            {service.diagnosticProcess.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-6 text-ink-soft">
                <span className="font-semibold tabular-nums text-muted">{index + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Devices + price */}
        <section className="pt-8">
          <div className="rounded-card border border-line bg-surface p-5">
            <div className="flex flex-wrap gap-x-10 gap-y-3 text-sm">
              <div>
                <p className="text-muted">Typical estimate</p>
                <p className="mt-0.5 font-semibold text-ink">{service.estimatedPriceRange}</p>
              </div>
              <div>
                <p className="text-muted">Timing</p>
                <p className="mt-0.5 font-semibold text-ink">{service.turnaroundTime}</p>
              </div>
            </div>
            <h3 className="mt-4 text-sm font-semibold text-ink">Devices we take enquiries for</h3>
            <p className="mt-1 text-sm leading-6 text-muted">{service.supportedModels.join(' · ')}.</p>
            <p className="mt-3 text-xs text-muted">{service.warrantyDetails}</p>
            <Link href="/repair-price" className="mt-3 inline-block text-sm text-brand-700 hover:underline hover:underline-offset-2">
              See general repair prices
            </Link>
          </div>
        </section>

        {/* Real workshop photos */}
        {service.gallery && service.gallery.length > 0 && (
          <section className="pt-8">
            <h2 className="heading-3">Photos of similar repair work</h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              Some pictures show work at our bench in Sundarharaincha; others are illustrative examples of the same kind of fault. Send your model and fault to confirm yours.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {service.gallery.map(photo => (
                <figure key={photo.src} className="overflow-hidden rounded-card border border-line bg-surface">
                  <FitImage src={photo.src} alt={photo.alt} aspect="aspect-[4/3]" sizes="(min-width: 640px) 50vw, 100vw" />
                  <figcaption className="p-3 text-xs leading-5 text-muted">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {"videos" in service && service.videos && service.videos.length > 0 && (
          <BenchMedia heading={`${service.title.split(' in ')[0]} on video`} videos={service.videos} />
        )}

        {/* FAQ */}
        {service.faqs.length > 0 && (
          <section className="pt-8">
            <h2 className="heading-3">Questions about {service.title.toLowerCase()}</h2>
            <div className="mt-3">
              <FAQAccordion faqs={service.faqs} />
            </div>
          </section>
        )}

        <RelatedRepairs
          services={(hubHref === '/winter-heating-repair' ? winterRepairServices : gadgetRepairServices)
            .filter(item => item.slug !== service.slug)
            .map(item => ({ href: `${hubHref}/${item.slug}`, label: item.title.split(' in ')[0] }))}
        />

        <RelatedGuides
          slugs={guidesForPath(`${hubHref}/${service.slug}`)}
          heading={`Guides about ${service.title.toLowerCase()}`}
        />

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <Link href={hubHref} className="inline-flex items-center gap-1.5 text-muted hover:text-brand-700 hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>All {hubLabel.toLowerCase()}</span>
          </Link>
          <Link href="/electronics-repair" className="inline-flex items-center gap-1.5 text-brand-700 hover:underline hover:underline-offset-2">
            <span>All electronics repair enquiries</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <CtaBand
          title="Not sure if your device can be fixed?"
          description="Send the device type, model and fault on WhatsApp. We give an honest answer before you travel."
          whatsappMessage="Hello Himal Product & Services, I want to ask whether my device can be repaired. Device: __. Model: __. Fault: __. My town: __."
        />
      </div>
    </div>
  );
}
