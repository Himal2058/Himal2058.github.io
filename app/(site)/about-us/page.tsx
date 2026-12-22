import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { MapPin, ArrowRight, Video, MessageCircle, Camera } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaBand } from '@/components/CtaBand';
import { ScrollAutoplayVideo } from '@/components/ScrollAutoplayVideo';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'About Himal Product & Services: Itahari Repair Shop',
  description:
    'Independent repair workshop in Sundarharaincha-4, Morang since 2022, serving Itahari, Dharan and Biratnagar with MDMS phones and VAT bills. Ask on WhatsApp.',
  ...canonicalMetadata('/about-us'),
};

const credentials = [
  { label: 'Registered name', value: siteConfig.name },
  { label: 'Open since', value: '2022' },
  {
    label: 'Shop and workshop',
    value: `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.province}`
  },
  { label: 'We serve', value: 'Itahari, Sunsari, Morang and the rest of Koshi' },
  { label: 'Phone', value: siteConfig.phone },
  { label: 'Email', value: siteConfig.email }
];

const policies = [
  {
    href: '/warranty',
    title: 'Warranty',
    copy: 'How long parts and products are covered, and what the slip covers.'
  },
  {
    href: '/repair-policy',
    title: 'Repair policy',
    copy: 'What we do with your device, and what we will not do.'
  },
  {
    href: '/store-location',
    title: 'Find the shop',
    copy: 'Map, landmarks and directions from Itahari and Dharan.'
  }
];

export default function AboutUsPage() {
  return (
    <div className="pb-12 md:pb-16">
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'About us', url: '/about-us' }]} />
      </div>

      {/* Header */}
      <section className="border-b border-line bg-surface">
        <div className="container-page py-8 md:py-10">
          <h1 className="display-1">About the shop</h1>
          <p className="lede mt-3 max-w-2xl">
            Himal Product and Services opened in 2022 at Sundarharaincha, on the highway between Itahari
            and Biratnagar. There is a repair bench at the back and a shop at the front.
          </p>
        </div>
      </section>

      {/* Hero image */}
      <section className="relative mx-auto mt-6 aspect-[16/9] w-[calc(100%-2rem)] max-w-[75rem] overflow-hidden rounded-card border border-line lg:aspect-[21/9] bg-white">
        <Image
          src="/images/shop-interior.webp"
          alt="Himal Product and Services repair workshop bench"
          fill
          priority
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="object-cover"
        />
      </section>

      {/* Story */}
      <section className="container-page pt-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <h2 className="heading-3">Why the shop exists</h2>

            <div className="prose-page mt-3">
              <p>
                People were being asked to leave a phone for three days to change a screen, and the price
                they were quoted at the counter was not the price they paid. That was the situation we
                opened into, and it is the thing we decided to do differently.
              </p>
              <p>
                We keep common parts in stock, so most screen and battery jobs are finished while you
                wait. If a part has to be ordered, you get the date before you leave the phone behind.
              </p>
              <p>
                The shop sells the same brands it repairs: Samsung, Redmi, Apple, Vivo, Realme and the
                accessories that go with them. Every handset comes with a VAT bill and MDMS registration.
              </p>
            </div>

            <h2 className="heading-3 mt-8">What you can expect</h2>
            <ul className="mt-3 space-y-1.5 text-sm leading-6 text-ink-soft">
              <li>Free first check, with a price before anything is opened.</li>
              <li>A written slip for every repair, with the warranty printed on it.</li>
              <li>Your passcode is not needed for screen, battery or port work.</li>
              <li>Delivery in Itahari, Dharan, Biratnagar and Sundarharaincha the same day.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="rounded-card border border-line bg-surface p-4">
              <h2 className="text-sm font-semibold text-ink">Shop details</h2>
              <dl className="mt-3 divide-y divide-line">
                {credentials.map((item, index) => (
                  <div key={item.label} className={`py-2 ${index === 0 ? 'pt-0' : ''}`}>
                    <dt className="text-xs text-muted">{item.label}</dt>
                    <dd className="mt-0.5 break-words text-sm text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <Link
              href="/store-location"
              className="flex items-start gap-3 rounded-card border border-line bg-surface p-4 hover:border-line-strong"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
              <span>
                <span className="block text-sm font-medium text-ink">Getting here</span>
                <span className="mt-0.5 block text-xs leading-5 text-muted">
                  {siteConfig.address.landmark}
                </span>
              </span>
              <ArrowRight className="ml-auto mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
            </Link>

            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch Himal Product and Services on YouTube"
              className="flex min-h-16 items-start gap-3 rounded-card border border-line bg-surface p-4 hover:border-line-strong"
            >
              <Video className="mt-0.5 size-5 shrink-0 text-brand-700" aria-hidden="true" />
              <span>
                <span className="block text-sm font-medium text-ink">See the workshop on YouTube</span>
                <span className="mt-0.5 block text-xs leading-5 text-muted">
                  Repair work, shop visits and customer questions from the team behind this site.
                </span>
              </span>
              <ArrowRight className="ml-auto mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.social.reddit}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Himal Product and Services on Reddit"
              className="flex min-h-16 items-start gap-3 rounded-card border border-line bg-surface p-4 hover:border-line-strong"
            >
              <MessageCircle className="mt-0.5 size-5 shrink-0 text-brand-700" aria-hidden="true" />
              <span>
                <span className="block text-sm font-medium text-ink">Find us on Reddit</span>
                <span className="mt-0.5 block text-xs leading-5 text-muted">
                  Our Reddit profile for questions, updates and customer conversations.
                </span>
              </span>
              <ArrowRight className="ml-auto mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Himal Product and Services on Instagram"
              className="flex min-h-16 items-start gap-3 rounded-card border border-line bg-surface p-4 hover:border-line-strong"
            >
              <Camera className="mt-0.5 size-5 shrink-0 text-brand-700" aria-hidden="true" />
              <span>
                <span className="block text-sm font-medium text-ink">Find us on Instagram</span>
                <span className="mt-0.5 block text-xs leading-5 text-muted">
                  Shop photos, new arrivals and short repair updates from the team.
                </span>
              </span>
              <ArrowRight className="ml-auto mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Shop services illustration */}
      <section className="container-page pt-10">
        <figure className="overflow-hidden rounded-card border border-line bg-surface">
          <Image
            src="/images/himal-shop-services-banner.webp"
            alt="Illustration of the Himal Product and Services shop: a technician repairing a phone, with cards for electronics repair, smartphones and accessories, power banks and smart-home devices"
            width={1920}
            height={1080}
            loading="lazy"
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="p-3 text-xs leading-5 text-muted">Illustrative image of the Himal workshop and shop services.</figcaption>
        </figure>
      </section>

      {/* Workshop tour video */}
      <section className="container-page pt-10">
        <p className="eyebrow">Inside the workshop</p>
        <h2 className="heading-3 mt-1">See where the repairs happen</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <ScrollAutoplayVideo
            src="/himal-itahari-workshop-tour.mp4"
            poster="/himal-workshop-repair-bench.webp"
            title="Tour of the Himal Electronics workshop in Itahari"
            caption="A short look at the repair bench and workspace at our Sundarharaincha workshop."
          />
          <ScrollAutoplayVideo
            src="/himal-shop-workbench.mp4"
            poster="/himal-workshop-repair-bench.webp"
            title="Technician at the Himal Electronics workbench"
            caption="Diagnostics tools, a microscope and a technician at the bench in our shop."
          />
        </div>
      </section>

      {/* Policies */}
      <section className="container-page pt-10">
        <h2 className="heading-3">Policies and practical details</h2>
        <div className="mt-3 divide-y divide-line border-y border-line">
          {policies.map(link => (
            <Link key={link.href} href={link.href} className="flex items-center gap-4 py-3 hover:bg-white">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-ink">{link.title}</span>
                <span className="mt-0.5 block text-sm text-muted">{link.copy}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-10">
        <CtaBand
          title="Questions about the shop?"
          description="Call the counter or send a message. You will reach the person who does the repairs."
          whatsappMessage="Hello Himal Product & Services, I would like to know more about your store and services."
        />
      </div>
    </div>
  );
}
