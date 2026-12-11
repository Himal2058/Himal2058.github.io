import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flame, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaBand } from '@/components/CtaBand';
import { FAQAccordion } from '@/components/FAQAccordion';
import { RelatedRepairs } from '@/components/RelatedRepairs';
import { RelatedGuides } from '@/components/RelatedGuides';
import { canonicalMetadata } from '@/lib/seo';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { winterRepairServices } from '@/data/winterRepairs';
import { guidesForPath } from '@/data/relatedGuides';

export const metadata = {
  title: 'Geyser & Room Heater Repair Itahari | Winter Service',
  description: 'Geyser not heating? Room heater, blower or blanket not working? Inverter battery checks too. Send the model and fault on WhatsApp for an estimate before you travel. Itahari, Morang, Sunsari.',
  ...canonicalMetadata('/winter-heating-repair')
};

const winterFaqs = [
  {
    question: 'Which heating appliances can I ask about?',
    answer: 'Geysers and water heaters, room heaters, blower and fan heaters, immersion rods, kettles and heating pads. For inverters and UPS units we only do basic checks and battery testing.'
  },
  {
    question: 'Where do I bring a heater or geyser enquiry?',
    answer: `Our workshop is at ${siteConfig.address.street}, ${siteConfig.address.district}, near Itahari. Message the brand, model and fault on WhatsApp (${siteConfig.whatsapp}) before you travel.`
  },
  {
    question: 'Will I know the price before the repair?',
    answer: 'Yes. We check the appliance, explain the fault and the estimate, and start paid work only after you approve it.'
  }
];

export default function WinterHeatingRepairPage() {
  return (
    <div className="pb-12 md:pb-16">
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Winter heating repair', url: '/winter-heating-repair' }]} />
      </div>

      <section className="premium-hero border-b border-line">
        <div className="container-page grid items-center gap-8 py-10 md:py-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="hero-kicker"><span className="hero-kicker-dot" /> WINTER REPAIR SUPPORT · KOSHI PROVINCE</p>
            <h1 className="display-1 mt-4 max-w-4xl">Geyser and heater repair in Itahari</h1>
            <p className="lede mt-4 max-w-3xl">
              When winter arrives in Morang and Sunsari, geysers, room heaters and small heating appliances
              are used every day. Himal Electronics in Sundarharaincha takes repair enquiries for these
              appliances. Send the model and fault on WhatsApp for an online estimate before you travel.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={getWhatsAppLink('Namaste Himal Electronics, I need a winter heating appliance repair. Appliance: __. Brand/model: __. Fault: __. My town: __. Please confirm availability and estimate.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageSquare className="size-4" aria-hidden="true" />
                Ask about a heating repair
              </a>
              <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">Call {siteConfig.phone}</a>
            </div>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5"><MapPin className="size-4 text-brand-700" aria-hidden="true" />Workshop: {siteConfig.address.street}, Morang</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-4 text-brand-700" aria-hidden="true" />Price agreed before paid work starts</span>
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-ink">
            <Image
              src="/images/geyser-repair-himal.webp"
              alt="Electric geyser being inspected during repair at a service workshop"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">What we take enquiries for</p>
            <h2 className="display-2 mt-1">Winter heating services from our workshop</h2>
            <p className="lede mt-2">
              Each appliance is checked individually. Availability, parts and safety decide whether a repair
              is practical, and we explain the estimate before any work starts.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {winterRepairServices.map(service => (
              <article key={service.slug} className="card card-hover group overflow-hidden">
                <div className="relative aspect-[16/10] bg-canvas">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <Flame className="size-5 text-brand-700" aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-semibold text-ink">{service.h1}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{service.shortDescription}</p>
                  <p className="mt-3 border-t border-line pt-3 text-xs text-muted">{service.estimatedPriceRange} · {service.turnaroundTime}</p>
                  <Link href={`/winter-heating-repair/${service.slug}`} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
                    See repair details <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 max-w-3xl">
            <h2 className="heading-3">Winter repair questions</h2>
            <div className="mt-3">
              <FAQAccordion faqs={winterFaqs} />
            </div>
          </div>

          <RelatedRepairs />

          <RelatedGuides
            slugs={guidesForPath('/winter-heating-repair')}
            heading="Winter repair and safety guides"
            className="container-page"
          />
        </div>
      </section>

      <CtaBand
        title="Not sure whether your heating appliance can be repaired?"
        description="Send the appliance type, brand, model and fault on WhatsApp. We will tell you honestly whether we can assess it and what the likely cost is."
        whatsappMessage="Hello Himal Electronics, I want to ask about a winter heating repair. Appliance: __. Brand/model: __. Fault: __. Town: __."
      />
    </div>
  );
}
