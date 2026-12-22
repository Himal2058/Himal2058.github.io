import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MessageSquare,
  Phone,
  Clock
} from 'lucide-react';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { repairServices } from '@/data/repairs';
import { blogTopics } from '@/data/blogs';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { RepairEstimator } from '@/components/RepairEstimator';
import { FAQAccordion } from '@/components/FAQAccordion';
import { GuideCard } from '@/components/GuideCard';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd, getServiceSchema } from '@/components/JsonLd';
import { ScrollAutoplayVideo } from '@/components/ScrollAutoplayVideo';
import { HeroVideo } from '@/components/HeroVideo';
import { canonicalUrl, socialMetadata } from '@/lib/seo';
import { RelatedGuides } from '@/components/RelatedGuides';
import { RelatedRepairs } from '@/components/RelatedRepairs';

export const metadata = {
  title: 'Mobile Phone Repair Itahari: Screen, Battery, Same Day',
  description:
    'Cracked screen, weak battery or charging fault? Message the model on WhatsApp for a price first. Most screen and battery jobs take 45–90 minutes near Itahari.',
  ...socialMetadata('/mobile-repair', 'Mobile Phone Repair Itahari: Screen, Battery, Same Day', 'Cracked screen, weak battery or charging fault? Message the model on WhatsApp for a price first. Most screen and battery jobs take 45–90 minutes near Itahari.'),
  alternates: {
    canonical: canonicalUrl('/mobile-repair'),
    languages: { 'en-NP': canonicalUrl('/mobile-repair'), 'ne-NP': canonicalUrl('/ne/mobile-repair'), 'x-default': canonicalUrl('/mobile-repair') }
  }
};

const process = [
  'We test the phone on the bench before opening it: charging current, touch response, battery condition.',
  'You get a price for the part and the labour, and an honest note if the repair is not worth doing.',
  'Only after you agree do we open the phone and replace the part.',
  'We test again, clean the screen and hand over the phone with a warranty slip.'
];

export default function MobileRepairPage() {
  const repairBlogs = blogTopics.filter(b => b.cluster === 'mobile-repair').slice(0, 4);

  const clusterFaqs = [
    {
      question: 'Can I wait while the phone is repaired?',
      answer:
        'Yes. Most screen, battery and charging port jobs take 45 to 90 minutes. There are chairs and a charging point at the counter.'
    },
    {
      question: 'Which brands do you repair?',
      answer:
        'Samsung, Xiaomi, Redmi, Poco, Apple, Realme, OnePlus, Vivo, Oppo, Infinix and Tecno. If we cannot get the part for an older model, we will say so before you leave the phone.'
    },
    {
      question: 'What warranty comes with a repair?',
      answer:
        'Screens carry up to 90 days on touch and display faults. Batteries carry 6 months. Charging ports carry 30 to 90 days. The terms are printed on the slip you take home.'
    },
    {
      question: 'My phone fell in water. What should I do first?',
      answer:
        'Switch it off and do not plug it in. Do not put it in rice. Bring it in as soon as you can so we can clean the board before corrosion spreads.'
    },
    {
      question: 'Is there a charge if the phone cannot be repaired?',
      answer:
        'No. The first check is free. If the board damage is too deep to repair economically, we tell you and you pay nothing.'
    }
  ];

  return (
    <div className="pb-12 md:pb-16">
      <JsonLd
        data={getServiceSchema({
          title: 'Mobile Phone Repair Services in Itahari',
          description:
            'Smartphone diagnostics, screen replacement, battery repair and water damage recovery in Itahari, Nepal.',
          url: '/mobile-repair',
          priceRange: 'रू 700 - रू 14500'
        })}
      />

      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Mobile repair', url: '/mobile-repair' }]} />
      </div>

      {/* Intro */}
      <section className="border-b border-line bg-surface">
        <div className="container-page py-8 md:py-10">
          <h1 className="display-1">Mobile phone repair in Itahari and Morang</h1>
          <p className="lede mt-3 max-w-2xl">
            Looking for a mobile repair shop near you? Himal Product and Services assesses phone faults at its workshop in Sundarharaincha, Morang. Share
            the model and symptoms before visiting; customers outside eastern Nepal should confirm courier
            intake and return arrangements with the shop first.
          </p>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <a
              href={getWhatsAppLink(
                'Hello Himal Product & Services, I need a phone repair in Itahari. My device model is: '
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              <span>Message us about a repair</span>
            </a>
            <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">
              <Phone className="size-4" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>

          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" />
              45 to 90 minutes for common repairs
            </span>
            <span>Free first check</span>
            <span>Written warranty slip</span>
          </p>
        </div>
      </section>

      {/* Hero video: a real look at the shop, technicians and product display */}
      <section className="relative mx-auto mt-6 aspect-[16/9] w-[calc(100%-2rem)] max-w-[75rem] overflow-hidden rounded-card border border-line lg:aspect-[21/9] bg-ink">
        <HeroVideo
          src="/himal-electronics-store-tour.mp4"
          poster="/images/himal-electronics-store-tour-poster.webp"
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
      </section>

      <div className="container-page pt-6">
        <Link href="/electronics-repair" className="inline-flex min-h-11 items-center gap-2 rounded border border-line bg-surface px-3 text-sm font-medium text-brand-700 hover:bg-canvas">
          Looking for speaker, toy, TV, laptop or other electronics repair? See all repair enquiries <span aria-hidden="true">→</span>
        </Link>
        <Link href="/feedback" className="ml-2 inline-flex min-h-11 items-center gap-2 rounded border border-line bg-surface px-3 text-sm font-medium text-brand-700 hover:bg-canvas">Leave service feedback</Link>
      </div>

      {/* How it works */}
      <section className="container-page pt-8">
        <h2 className="heading-3">What happens during a mobile phone repair?</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">The technician checks the reported fault, explains the estimate and repair terms, and starts paid work only after you approve.</p>
        <ol className="mt-3 max-w-2xl space-y-2">
          {process.map((step, index) => (
            <li key={step} className="flex gap-3 text-sm leading-6 text-ink-soft">
              <span className="font-semibold tabular-nums text-muted">{index + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page pt-8" aria-label="Phone repair video">
        <div className="mb-3">
          <p className="eyebrow">A look at the repair bench</p>
          <h2 className="heading-3 mt-1">See a smartphone repair in progress</h2>
        </div>
        <ScrollAutoplayVideo
          className="max-w-3xl"
          src="/himal-technician-repairing-smartphone.mp4"
          poster="/himal-workshop-repair-bench.webp"
          title="Himal Electronics technician repairing a smartphone"
          caption="A short demonstration from the Himal electronics workshop."
        />
      </section>

      {/* Diagnostic imagery */}
      <section className="container-page pt-10">
        <div className="grid gap-6 rounded-2xl border border-line bg-surface p-4 sm:p-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow">Diagnosis before parts</p>
            <h2 className="display-2 mt-1">How does the workshop diagnose a phone fault?</h2>
            <p className="mt-3 text-sm leading-6 text-muted">The workshop checks the reported symptoms and relevant electrical functions to distinguish charging, power and board faults before recommending a part.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <figure className="overflow-hidden rounded-xl border border-line bg-canvas">
              <div className="relative aspect-[4/3]"><Image src="/images/electronics-board-diagnostics.jpg" alt="Technician checking electronic circuit points with test probes" fill sizes="(min-width: 1024px) 26vw, 48vw" className="object-cover" /></div>
              <figcaption className="p-2 text-xs leading-5 text-muted">Circuit checks help distinguish power and connection faults.</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-line bg-canvas">
              <div className="relative aspect-[4/3]"><Image src="/images/oscilloscope-board-testing.jpg" alt="Circuit board being tested with an oscilloscope" fill sizes="(min-width: 1024px) 26vw, 48vw" className="object-cover" /></div>
              <figcaption className="p-2 text-xs leading-5 text-muted">Measurements guide the next step before a repair is approved.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-page pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2">
          <h2 className="heading-3">Which mobile phone repairs can Himal assess?</h2>
          <Link href="/repair-price" className="text-sm text-brand-700 hover:underline hover:underline-offset-2">
            Full price list
          </Link>
        </div>

        <ul className="divide-y divide-line">
          {repairServices.map(service => (
            <li key={service.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink">
                  <Link
                    href={`/mobile-repair/${service.slug}`}
                    className="hover:underline hover:underline-offset-2"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted">{service.shortDescription}</p>
              </div>

              <div className="shrink-0 text-sm sm:text-right">
                <p className="font-semibold text-ink">
                  {service.estimatedPriceRange.split('(')[0].trim()}
                </p>
                <p className="mt-0.5 text-xs text-muted">{service.turnaroundTime}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Estimator */}
      <section className="container-page pt-10">
        <h2 className="heading-3">How can I estimate a mobile phone repair cost?</h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
          Choose a brand and the fault to see a range. The final price depends on the model and the part
          you choose.
        </p>
        <div className="mt-4">
          <RepairEstimator />
        </div>
      </section>

      {/* Data safety */}
      <section className="container-page pt-10">
        <div className="card p-5 sm:p-6">
          <h2 className="text-base font-semibold text-ink">Does a phone repair require access to my data?</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            Screen and battery work does not need your passcode, and we do not open photos, messages or
            banking apps. If you prefer, switch on Android Maintenance Mode or keep the phone locked while
            you hand it over.
          </p>
          <p className="mt-3 text-sm">
            <Link href="/repair-policy" className="text-brand-700 hover:underline hover:underline-offset-2">
              Repair policy and terms
            </Link>
            <span className="mx-2 text-line-strong">|</span>
            <Link href="/warranty" className="text-brand-700 hover:underline hover:underline-offset-2">
              Warranty details
            </Link>
          </p>
        </div>
      </section>

      <RelatedRepairs className="container-page pt-10" />

      {/* Guides */}
      <section className="container-page pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2">
          <h2 className="heading-3">Which phone repair guides can help?</h2>
          <Link href="/blog" className="text-sm text-brand-700 hover:underline hover:underline-offset-2">
            All guides
          </Link>
        </div>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {repairBlogs.map(blog => (
            <GuideCard key={blog.id} post={blog} />
          ))}
        </div>
      </section>

      <div className="container-page">
        <RelatedGuides
          heading="More phone fault guides"
          slugs={[
            'phone-touch-not-working-ghost-touch-fix-nepal',
            'phone-hanging-slow-lagging-causes-fixes-nepal',
            'sim-not-detected-no-network-signal-phone-fix-nepal',
            'phone-microphone-earpiece-not-working-calls-fix-nepal'
          ]}
        />
        <p className="mt-3 text-sm text-muted">
          See <Link href="/repair-price" className="text-brand-700 hover:underline hover:underline-offset-2">phone repair prices</Link>, or send a phone from
          {' '}<Link href="/service-areas/kathmandu" className="text-brand-700 hover:underline hover:underline-offset-2">Kathmandu</Link>
          {' '}or <Link href="/service-areas/janakpur" className="text-brand-700 hover:underline hover:underline-offset-2">Janakpur</Link> by courier.
        </p>
      </div>

      {/* FAQ */}
      <section className="container-page pt-10">
        <h2 className="heading-3">What do customers ask about mobile phone repair?</h2>
        <div className="mt-3 max-w-3xl">
          <FAQAccordion faqs={clusterFaqs} />
        </div>
      </section>

      <div className="mt-10">
        <CtaBand
          title="Want a price before you travel?"
          description="Send the phone model and a photo of the problem. We will confirm the part, the price and how long the repair takes."
          whatsappMessage="Hello Himal Product & Services, I would like to book a phone repair. My device model and fault are: "
        />
      </div>
    </div>
  );
}
