import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MessageSquare, Phone, ArrowRight, ArrowLeft, MapPin } from 'lucide-react';
import { serviceLocations, getLocationBySlug } from '@/data/locations';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { FitImage } from '@/components/FitImage';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd, getBusinessReference } from '@/components/JsonLd';
import { canonicalUrl, socialMetadata, fitDescription } from '@/lib/seo';
import { repairHubLinks } from '@/data/repairLinks';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';

const cityImages: Record<string, string> = {
  itahari: '/images/shop-interior.webp',
  'sundarharaincha-morang': '/images/electronics-board-diagnostics.jpg',
  dharan: '/images/phone-lineup.jpg',
  biratnagar: '/images/phone-board-magnifier-inspection.webp',
  inaruwa: '/images/phone-screen-suction-cup-replacement.webp',
  duhabi: '/images/tv-power-board-repair.webp',
  urlabari: '/images/laptop-motherboard-repair.webp',
  damak: '/images/cracked-phones-screen-repair-tools.webp',
  birtamod: '/images/oscilloscope-motherboard-testing.webp',
  kathmandu: '/images/phone-screen-replacing.webp',
  janakpur: '/images/phone-lineup.jpg'
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return serviceLocations.map(location => ({ slug: location.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    return { title: 'Location not found' };
  }

  const title = location.seoTitle ?? location.heroTitle;
  const description = fitDescription(location.seoDescription ?? location.description);

  return {
    ...socialMetadata(`/service-areas/${slug}`, title, description),
    title: location.seoTitle ?? location.heroTitle,
    description,
    alternates: { canonical: canonicalUrl(`/service-areas/${slug}`) }
  };
}

export default async function ServiceLocationDetailPage({ params }: Props) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  const localSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Repair service for customers from ${location.name}`,
    description: location.description,
    url: canonicalUrl(`/service-areas/${location.slug}`),
    provider: getBusinessReference(),
    serviceType: 'Phone and electronics repair',
    areaServed: { '@type': 'City', name: location.name }
  };

  // Questions every area page can answer truthfully from site-wide policy
  // (free first check, price agreed before work) plus this area's own data.
  const courierOnly = location.travelTime.startsWith('Courier only');
  const areaFaqs = [
    ...location.localFaqs,
    {
      question: courierOnly ? `Can I get a repair price before I send a device from ${location.name}?` : `Can I get a repair price before I travel from ${location.name}?`,
      answer: `Yes. Send the brand, model and fault on WhatsApp or call ${siteConfig.phone}. We confirm whether the part is in stock and give an estimate first. The first bench check is free and no paid work starts until you agree to the price. ${location.travelTime}.`
    },
    {
      question: `Which repairs do you do for customers in ${location.name}?`,
      answer: `Screen, battery, charging port, water damage and software repair for phones, plus laptops, TVs, consoles, speakers, power banks and heaters. See the screen replacement, battery replacement and repair price pages for details.`
    }
  ];

  const whatsappMessage = `Hello Himal Product & Services, I am in ${location.name} and would like to ask about a repair or an order.`;
  const otherLocations = serviceLocations.filter(item => item.slug !== location.slug).slice(0, 2);
  const nearbyAreas = serviceLocations.filter(item => item.slug !== location.slug);
  const serviceLinks = [
    { href: '/mobile-repair/screen-replacement', label: `Phone screen replacement for ${location.name}` },
    { href: '/mobile-repair/battery-replacement', label: 'Phone battery replacement' },
    { href: '/mobile-repair/charging-port-repair', label: 'Charging port repair' },
    { href: '/mobile-repair/water-damage', label: 'Water damage repair' }
  ];

  return (
    <div className="pb-12 md:pb-16">
      <JsonLd data={localSchema} />

      <div className="container-page pt-6">
        <Breadcrumbs
          items={[
            { name: 'Service areas', url: '/service-areas' },
            { name: location.name, url: `/service-areas/${location.slug}` }
          ]}
        />
      </div>

      {/* Intro */}
      <section className="border-b border-line bg-surface">
        <div className="container-page py-8 md:py-10">
          <p className="inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4" aria-hidden="true" />
            {location.district} district · {location.distanceFromHub}
          </p>

          <h1 className="display-1 mt-2">{location.heroTitle}</h1>
          <p className="lede mt-3 max-w-2xl">{location.description}</p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft">
            {siteConfig.shortName} repairs phones, electronics, gadgets, consoles and heaters at its
            workshop in {siteConfig.address.street}, {siteConfig.address.district}, and takes enquiries from {location.name}.
            Send the model and fault on WhatsApp first; paid work starts only after you approve the estimate.
          </p>

          <p className="mt-3 text-sm text-muted">
            {location.travelTime} · {location.distanceFromHub}
          </p>

          {/* Hero image */}
          <section className="mt-6 overflow-hidden rounded-card border border-line">
            <FitImage src={cityImages[slug] ?? '/images/shop-interior.webp'} alt={`Himal workshop serving ${location.name}`} priority />
          </section>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <a
              href={getWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              <span>Ask from {location.name}</span>
            </a>
            <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">
              <Phone className="size-4" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services + delivery */}
      <section className="container-page pt-8">
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          <div>
            <h2 className="heading-3">What we can do for {location.name}</h2>
            <ul className="mt-2 border-t border-line">
              {location.servicesOffered.map(service => (
                <li key={service} className="border-b border-line py-2 text-sm leading-6 text-ink-soft">
                  {service}
                </li>
              ))}
            </ul>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
              {repairHubLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-brand-700 hover:underline hover:underline-offset-2">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="heading-3">Delivery and landmarks</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{location.deliveryCoverage}</p>

            <p className="mt-4 text-sm text-ink">Areas we cover</p>
            <p className="mt-1 text-sm leading-6 text-muted">{location.localLandmarks.join(', ')}.</p>

            <Link
              href="/delivery-pickup"
              className="mt-3 inline-block text-sm text-brand-700 hover:underline hover:underline-offset-2"
            >
              Delivery and pickup details
            </Link>
          </div>
        </div>
      </section>

      {/* Planning your visit or courier */}
      {courierOnly ? (
        <section className="container-page pt-10">
          <div className="rounded-card border border-line bg-surface p-5 sm:px-6">
            <h2 className="heading-3">Sending a device from {location.name}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Our only workshop is in {siteConfig.address.street}, {siteConfig.address.district}. We have no branch in {location.name}, so repairs from here are by courier, and only after we agree it on WhatsApp.
            </p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-6 text-muted">
              <li>Message the brand, model, the fault and a photo or short video.</li>
              <li>We reply with the likely cause and a price range, and say if courier repair suits your device.</li>
              <li>Agree the price, who pays transport and the return route before sending anything.</li>
              <li>Back up your data, remove the SIM and memory card, and pack the device with padding.</li>
              <li>We confirm arrival, check it, and no paid work starts until you approve the price.</li>
            </ol>
            <p className="mt-3 text-sm leading-6 text-muted">
              Read{' '}
              <Link href="/blog/send-phone-for-repair-courier-biratnagar-dharan-damak" className="text-brand-700 hover:underline">how to send a phone for repair by courier</Link>
              {' '}and our <Link href="/delivery-pickup" className="text-brand-700 hover:underline">delivery and pickup</Link> page. Compare costs on the{' '}
              <Link href="/repair-price" className="text-brand-700 hover:underline">repair price page</Link>.
            </p>
          </div>
        </section>
      ) : (
          <section className="container-page pt-10">
          <div className="rounded-card border border-line bg-surface p-5 sm:px-6">
            <h2 className="heading-3">Planning your visit from {location.name}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Send the device brand, model and fault on WhatsApp before you travel. The shop confirms
              whether the part is in stock and gives an estimated price range first. Most screen and
              battery jobs are finished in 45 to 90 minutes if the part is available, so you can wait
              or collect the same day.
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Bring the charger and cable you normally use, the device passcode if a screen or battery
              test is needed, and the VAT bill if you are claiming warranty. Do not share your passcode
              unless the technician explains why it is needed for a specific test.
            </p>
          </div>
        </section>
      )}

      {/* Quick paths */}
      <section className="container-page pt-10">
        <div className="divide-y divide-line border-y border-line">
          {[
            { href: '/repair-price', title: 'Repair prices', copy: 'Screen, battery and port ranges.' },
            { href: '/mobile-phones', title: 'Buy a phone', copy: 'Handsets with VAT bill and MDMS registration.' },
            { href: '/contact', title: 'Talk to us', copy: 'Phone, WhatsApp or the message form.' }
          ].map(item => (
            <Link key={item.href} href={item.href} className="flex items-center gap-4 py-3 hover:bg-white">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-ink">{item.title}</span>
                <span className="mt-0.5 block text-sm text-muted">{item.copy}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="container-page pt-10">
        <h2 className="heading-3">{location.name} repair questions</h2>
        <div className="mt-3 max-w-3xl">
          <FAQAccordion faqs={areaFaqs} />
        </div>
      </section>

      {/* Common repairs, linked with descriptive anchors */}
      <section className="container-page pt-10">
        <h2 className="heading-3">Popular repairs from {location.name}</h2>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {serviceLinks.map(link => (
            <li key={link.href}>
              <Link href={link.href} className="text-sm text-brand-700 hover:underline hover:underline-offset-2">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Other locations */}
      {otherLocations.length > 0 && (
        <section className="container-page pt-10">
          <h2 className="heading-3">Other areas</h2>
          <div className="mt-2 divide-y divide-line border-y border-line">
            {otherLocations.map(item => (
              <Link
                key={item.id}
                href={`/service-areas/${item.slug}`}
                className="flex items-center gap-4 py-3 hover:bg-white"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-ink">{item.heroTitle}</span>
                  <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{item.description}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <p className="mt-3 text-sm text-muted">
            Also serving:{' '}
            {nearbyAreas.map((item, index) => (
              <React.Fragment key={item.slug}>
                {index > 0 && ', '}
                <Link href={`/service-areas/${item.slug}`} className="text-brand-700 hover:underline hover:underline-offset-2">
                  Phone repair in {item.name}
                </Link>
              </React.Fragment>
            ))}
            .
          </p>

          <Link
            href="/service-areas"
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-brand-700 hover:underline hover:underline-offset-2"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>All service areas</span>
          </Link>
        </section>
      )}

      <section className="container-page pt-8">
        <p className="text-sm leading-6 text-muted">
          Student or maker in {location.name}? We help with Arduino and ESP projects, CNC making, 3D printing, robotics, automation and smart home projects.{' '}
          <Link href="/robotics-projects" className="text-brand-700 hover:underline">See project services</Link>.
        </p>
      </section>

      <RelatedGuides slugs={guidesForPath(`/service-areas/${location.slug}`)} />

      <div className="mt-10">
        <CtaBand
          title={`Need a repair in ${location.name}?`}
          description="Send the model and the fault. We will confirm the part, the price and whether pickup is available in your ward."
          whatsappMessage={whatsappMessage}
        />
      </div>
    </div>
  );
}
