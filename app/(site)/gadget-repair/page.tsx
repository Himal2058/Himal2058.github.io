import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Gamepad2, Speaker, BatteryCharging, Baby, Wrench, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import { gadgetRepairServices } from '@/data/gadgetRepairs';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { RelatedRepairs } from '@/components/RelatedRepairs';
import { CtaBand } from '@/components/CtaBand';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Gadget & Console Repair in Itahari | Xbox, PS4, PS5',
  description: 'Xbox, PS4 and PS5 repair, plus speaker, power bank, toy and gadget enquiries in Itahari, Morang and Sunsari. Ask Himal in Sundarharaincha before you travel.',
  ...canonicalMetadata('/gadget-repair')
};

const iconFor: Record<string, typeof Wrench> = {
  'xbox-repair': Gamepad2,
  'playstation-repair': Gamepad2,
  'speaker-repair': Speaker,
  'power-bank-repair': BatteryCharging,
  'toy-repair': Baby,
  'almost-anything-electronic-repair': Wrench
};

const hubFaqs = [
  {
    question: 'Do you really repair Xbox and PlayStation consoles?',
    answer: 'We take Xbox and PlayStation repair enquiries at our workshop in Sundarharaincha. Customers from Morang and Sunsari have contacted us about Xbox and PS4 faults. Send the model and symptom first so we can confirm what we can assess.'
  },
  {
    question: 'Which non-phone devices can you look at?',
    answer: 'Game consoles, Bluetooth speakers and audio gear, power banks, children\'s electronic toys, learning kits, smart home devices, keyboards and many other small electronics. If we cannot assess a device, we tell you honestly.'
  },
  {
    question: 'Can I bring a device from Itahari, Dharan or Biratnagar?',
    answer: 'Yes. Customers from Morang, Sunsari, Itahari, Dharan and Biratnagar contact us first. Message the model and fault on WhatsApp to confirm availability and whether courier-in is needed.'
  },
  {
    question: 'Will you give me a price before doing the repair?',
    answer: 'Yes. We check the device on the bench, explain the fault and give a price before any paid work starts. We test the device before handover and state the warranty on the slip.'
  }
];

export default function GadgetRepairHubPage() {
  const message = 'Namaste Himal Product & Services, I want to ask about a repair. Device: __. Brand/model: __. Fault: __. My town: __. Please confirm if you can assess it.';

  return (
    <div className="pb-12 md:pb-16">
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Gadget and console repair', url: '/gadget-repair' }]} />
      </div>

      {/* Hero */}
      <section className="premium-hero repair-hero mt-4 border-y border-line">
        <div className="container-page py-10 md:py-14">
          <div className="hero-content max-w-3xl rounded-3xl border border-white/15 bg-slate-950/85 p-6 shadow-2xl backdrop-blur-md sm:p-9">
            <p className="hero-kicker"><span className="hero-kicker-dot" /> GAMING · AUDIO · POWER · TOYS · MORANG & SUNSARI</p>
            <h1 className="display-1 mt-4">Gadget and console repair in Itahari</h1>
            <p className="lede mt-4">
              Himal Product &amp; Services in Sundarharaincha takes repair enquiries for far more than phones.
              Customers from Morang and Sunsari have called about <strong>Xbox and PS4 repair</strong>; we also
              look at PS5 consoles, speakers, power banks and children&rsquo;s electronic toys. Send the model and
              fault first, get an honest answer, then bring the device in.
            </p>
            <p className="mt-3 text-sm text-white/80" lang="ne">गेम कन्सोल, स्पिकर, पावर बैंक र बच्चाको खेलौनाको मर्मतका लागि सन्देश पठाउनुहोस्।</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageSquare className="size-4" aria-hidden="true" /> Ask about a repair
              </a>
              <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MapPin className="size-4" aria-hidden="true" /> Shop directions
              </a>
            </div>
            <p className="mt-4 flex items-start gap-2 text-sm text-white/80">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-cyan-200" aria-hidden="true" />
              Estimate before paid work. Tested before handover. Honest if a device is not worth fixing.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-page pt-10">
        <div className="max-w-2xl">
          <p className="eyebrow">What we take enquiries for</p>
          <h2 className="heading-3 mt-1">Six repair services beyond phones</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Choose a device below for the faults we see, what we do on the bench, typical timing and answers
            to common questions. Your other services and products are unchanged — these are added.
          </p>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {gadgetRepairServices.map(service => {
            const Icon = iconFor[service.slug] ?? Wrench;
            return (
              <Link
                key={service.slug}
                href={`/gadget-repair/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition hover:border-brand-300 hover:shadow-[var(--shadow-soft)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-canvas">
                  <Image src={service.image} alt={service.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <Icon className="size-5 text-brand-700" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{service.shortDescription}</p>
                  <p className="mt-auto pt-4 text-xs text-muted">Estimate: {service.estimatedPriceRange}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-700 group-hover:underline">
                    Read the repair guide <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trust / coverage */}
      <section className="container-page pt-10">
        <div className="grid gap-4 md:grid-cols-3 text-sm">
          <div className="rounded-card border border-line bg-surface p-5">
            <p className="text-xs font-semibold text-brand-700">Local calls answered</p>
            <p className="mt-1 leading-6 text-muted">We have taken Xbox and PS4 repair enquiries from customers in Morang and Sunsari, and we serve Itahari, Dharan and Biratnagar too.</p>
          </div>
          <div className="rounded-card border border-line bg-surface p-5">
            <p className="text-xs font-semibold text-brand-700">Coffee-shop honesty</p>
            <p className="mt-1 leading-6 text-muted">If a device cannot be fixed or is not worth the parts, we say so. That is why people bring us devices other shops turned away.</p>
          </div>
          <div className="rounded-card border border-line bg-surface p-5">
            <p className="text-xs font-semibold text-brand-700">Bench before payment</p>
            <p className="mt-1 leading-6 text-muted">We check the fault, quote the price and wait for your approval before any paid work begins. Every repair is tested before handover.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page pt-10">
        <h2 className="heading-3">Gadget repair questions</h2>
        <div className="mt-3 max-w-3xl">
          <FAQAccordion faqs={hubFaqs} />
        </div>
      </section>

      <RelatedRepairs className="container-page pt-10" />

      {/* Related */}
      <section className="container-page pt-10">
        <div className="divide-y divide-line border-y border-line">
          <Link href="/electronics-repair" className="flex items-center gap-4 py-3 hover:bg-white">
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-ink">All electronics repair enquiries</span>
              <span className="mt-0.5 block text-sm text-muted">Phones, TVs, laptops, home electronics and more.</span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
          </Link>
          <Link href="/mobile-repair" className="flex items-center gap-4 py-3 hover:bg-white">
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-ink">Phone repair</span>
              <span className="mt-0.5 block text-sm text-muted">Screen, battery, charging port, water damage and software.</span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
          </Link>
          <Link href="/service-areas" className="flex items-center gap-4 py-3 hover:bg-white">
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-ink">Service areas</span>
              <span className="mt-0.5 block text-sm text-muted">Itahari, Sundarharaincha, Dharan, Biratnagar and courier across Nepal.</span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className="mt-10">
        <div className="pb-10"><RelatedGuides slugs={guidesForPath('/gadget-repair')} heading="Console, speaker and gadget repair guides" className="container-page" /></div>
      <CtaBand
          title="Have a device we have not listed?"
          description="Send what it is and what is wrong. We assess almost any small electronic device and tell you honestly whether repair is practical."
          whatsappMessage="Hello Himal Product & Services, I have a device that is not listed. Device: __. Fault: __. My town: __. Can you assess it?"
        />
      </div>
    </div>
  );
}
