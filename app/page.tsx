import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Wrench,
  Smartphone,
  Headphones,
  Lightbulb,
  BatteryCharging,
  Clock,
  MapPin,
  ArrowRight,
  AlertTriangle,
  ShieldCheck,
  Droplets,
  Cpu,
  Volume2,
  Flame,
  MessageSquare,
  Recycle,
  Star
} from 'lucide-react';
import { siteConfig, getWhatsAppLink, siteAsset } from '@/data/siteConfig';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { RepairEstimator } from '@/components/RepairEstimator';
import { FAQAccordion } from '@/components/FAQAccordion';
import { CtaBand } from '@/components/CtaBand';
import { RelatedGuides } from '@/components/RelatedGuides';
import { RepairQuickStart } from '@/components/RepairQuickStart';
import { GoogleReviews } from '@/components/GoogleReviews';
import { getGoogleBusinessData } from '@/lib/google-business-profile';
import { manualGoogleReviews, manualGoogleAggregate } from '@/data/google-reviews';
import { canonicalMetadata, canonicalUrl } from '@/lib/seo';
import { ScrollAutoplayVideo } from '@/components/ScrollAutoplayVideo';
import { SiteSearch } from '@/components/SiteSearch';
import { HeroVideo } from '@/components/HeroVideo';
import { JsonLd, getFAQSchema } from '@/components/JsonLd';
import { buildSearchIndex } from '@/data/search-builder';

export const revalidate = 86400;

export const metadata = {
  title: 'Himal Electronics | Phone Repair & Gadget Shop Near Itahari',
  description:
    'Himal Product & Services in Sundarharaincha, Morang offers phone and electronics repair, smartphones and gadgets. Ask about the fault, stock and price.',
  ...canonicalMetadata('/'),
  alternates: {
    canonical: canonicalUrl('/'),
    languages: { en: canonicalUrl('/'), ne: canonicalUrl('/ne'), 'x-default': canonicalUrl('/') }
  },
};

/* Workshop and repair photos used across the site. */
const benchPhotos = [
  { image: '/himal-workshop-repair-bench.webp', alt: 'Repair bench with microscope, meters and precision tools at Himal Electronics', caption: 'Repair bench and diagnostic tools', className: 'sm:col-span-2 sm:row-span-2' },
  { image: '/images/phone-board-microscope.webp', alt: 'Phone motherboard being worked on under a repair microscope', caption: 'Board-level inspection', className: '' },
  { image: '/images/screen-repair.webp', alt: 'Smartphone screen replacement in progress', caption: 'Screen replacement', className: '' },
  { image: '/images/playstation-bench-repair.webp', alt: 'PlayStation console repair on the workbench', caption: 'Console repair', className: 'sm:row-span-2' },
  { image: '/images/jbl-speaker-repair.webp', alt: 'JBL portable speakers with an opened unit showing the driver and board', caption: 'Speaker repair', className: 'sm:row-span-2' },
  { image: '/images/laptop-motherboard-repair.webp', alt: 'Laptop motherboard being inspected at the workbench', caption: 'Laptop board inspection', className: 'sm:row-span-2' },
  { image: '/images/tv-power-board-repair.webp', alt: 'TV power supply board being tested during repair', caption: 'TV power board testing', className: 'sm:col-span-2' },
  { image: '/images/marshall-speaker-repair.webp', alt: 'Marshall speaker opened to inspect the drivers and internal wiring', caption: 'Marshall speaker', className: '' },
  { image: '/images/power-bank-usb-board.webp', alt: 'Power bank USB output board during component work', caption: 'Power bank board', className: '' },
];

const tickerItems = [
  'Screen replacement', 'Battery replacement', 'Charging port repair', 'Water damage cleaning', 'PS4 & PS5 repair',
  'Xbox repair', 'JBL & Marshall speakers', 'Laptop & PC repair', 'TV repair', 'Geyser & heater repair',
  'Power bank repair', 'Toy & gadget repair', 'Smartphones with VAT bill', 'Smart home setup'
];

const repairCategories = [
  { title: 'Phones & tablets', detail: 'Screens, batteries, charging, audio, software and board diagnosis.', icon: Smartphone },
  { title: 'Audio & speakers', detail: 'Bluetooth speakers, wired audio, earbuds and sound systems: power, charging, pairing or sound faults.', icon: Headphones },
  { title: 'Toys & small gadgets', detail: 'Battery-powered toys, handheld gadgets, controllers and small electronic devices.', icon: Cpu },
  { title: 'TV & home entertainment', detail: 'TVs, set-top boxes and related devices. Message the brand, model and fault first.', icon: Lightbulb },
  { title: 'Home & household electronics', detail: 'Small appliances and household electronics assessed by device and parts availability.', icon: Wrench },
  { title: 'Laptops & computer accessories', detail: 'Power, charging, connection and accessory problems. Send the model and symptoms to check availability.', icon: BatteryCharging }
];

const services = [
  { href: '/mobile-repair', icon: Wrench, title: 'Phone repair', copy: 'Screens, batteries, charging ports, water damage and software faults.' },
  { href: '/gadget-repair', icon: Cpu, title: 'Consoles & gadgets repair', copy: 'Xbox, PlayStation, speakers, power banks, toys and almost anything electronic.' },
  { href: '/winter-heating-repair', icon: Flame, title: 'Geyser & heater repair', copy: 'Winter service: geysers, room heaters and heating appliances. Ask for an online estimate.' },
  { href: '/mobile-phones', icon: Smartphone, title: 'Smartphones', copy: 'Samsung, Redmi, Apple and Vivo handsets with VAT bill and MDMS registration.' },
  { href: '/gadgets-accessories', icon: Headphones, title: 'Accessories', copy: 'Earbuds, smartwatches, chargers, cables and screen protectors.' },
  { href: '/smart-home', icon: Lightbulb, title: 'Smart home', copy: 'Wi-Fi bulbs, 16A plugs for geysers and ACs, and security cameras.' },
  { href: '/power-banks', icon: BatteryCharging, title: 'Power banks', copy: '10,000mAh to 65W laptop banks with warranty and delivery.' }
];

const productCategories = [
  { title: 'Mobile phones', href: '/mobile-phones', image: '/images/phone-lineup.jpg', alt: 'Selection of smartphones', note: 'Find a phone that fits your budget' },
  { title: 'Audio & accessories', href: '/gadgets-accessories', image: '/images/headphones-product.webp', alt: 'Headphones from the electronics range', note: 'Earbuds, audio and everyday add-ons' },
  { title: 'Smart home', href: '/smart-home', image: '/images/smart-wifi-switch.jpg', alt: 'Wi-Fi smart switch for home control', note: 'Simple connected home devices' },
  { title: 'Power banks', href: '/power-banks', image: '/images/my-power-20000mah.jpg', alt: 'MY POWER 20,000mAh fast charging power bank', note: 'Portable power for busy days' }
];

const steps = [
  { title: 'Tell us the fault', copy: 'Bring the device to the workshop or send its model and symptoms on WhatsApp.' },
  { title: 'We diagnose it', copy: 'We assess the fault and explain the available repair, price and timing.' },
  { title: 'You decide', copy: 'You approve or decline the estimate before paid work begins.' },
  { title: 'Repair and test', copy: 'We complete the agreed repair, test the affected function and explain any applicable warranty.' }
];

const homeFaqs = [
  {
    question: 'Where is the shop?',
    answer: `The workshop is at ${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.district}. Use the Google Maps link for the exact pin and directions.`
  },
  {
    question: 'Can you confirm repair time and price before I visit?',
    answer: 'Send the device brand, model and fault by WhatsApp. We can check likely parts and give an initial estimate; final price and timing are confirmed after inspection.'
  },
  {
    question: 'Are the phones MDMS registered?',
    answer: 'Product listings identify the phone models and warranty details. Message us to confirm current stock, MDMS status and VAT bill details for the exact model before ordering.'
  },
  {
    question: 'Do you deliver outside Itahari?',
    answer: siteConfig.policies.delivery
  },
  {
    question: 'Will you look at my photos or messages?',
    answer: 'Most hardware repairs do not require your passcode. Back up important data first, and do not share passwords or banking details with a repair shop.'
  }
];

const commonFaults = [
  { icon: AlertTriangle, title: 'Cracked glass or black display', copy: 'If touch, brightness, or the image has failed, we test the panel before recommending glass-only or full display replacement.', href: '/mobile-repair/screen-replacement' },
  { icon: BatteryCharging, title: 'Fast drain or swollen battery', copy: 'A battery that drops suddenly, heats up, or lifts the back cover needs inspection. Stop charging a visibly swollen phone.', href: '/mobile-repair/battery-replacement' },
  { icon: Volume2, title: 'Loose charging or weak sound', copy: 'Lint is common, but a loose port, quiet earpiece, or failed microphone can also point to a damaged flex or board connection.', href: '/mobile-repair/charging-port-repair' },
  { icon: Droplets, title: 'Water, rain, or moisture damage', copy: 'Power the phone off, do not charge it, and bring it in quickly. Early cleaning gives the board a better chance.', href: '/mobile-repair/water-damage' },
  { icon: Cpu, title: 'Stuck logo or repeated restart', copy: 'We separate software faults from failing storage, battery, or board power before suggesting a reset that could erase data.', href: '/mobile-repair/software-repair' },
  { icon: ShieldCheck, title: 'Privacy before repair', copy: 'Back up important files and use Android Maintenance Mode or iPhone backup. Most hardware repairs do not need access to your private apps.', href: '/repair-policy' }
];

export default async function Home() {
  const searchIndex = buildSearchIndex();
  const googleBusiness = await getGoogleBusinessData();
  const reviews = googleBusiness?.reviews.length ? googleBusiness.reviews : manualGoogleReviews;
  const googlePhotos = googleBusiness?.photos ?? [];
  const featuredProducts = products.slice(0, 4);
  const [featuredService, ...otherServices] = services;

  return (
    <div>
      <JsonLd data={getFAQSchema(homeFaqs)} />

      {/* Hero */}
      <section className="premium-hero home-hero">
        <Image src="/himal-electronics-store.webp" alt="Himal Electronics shop display with phones, speakers and smart devices" fill priority quality={75} fetchPriority="high" sizes="100vw" className="pointer-events-none object-cover object-[62%_center]" />
        <HeroVideo
          src="/himal-welcome-video.mp4"
          poster="/himal-electronics-store.webp"
          className="home-hero-video pointer-events-none absolute inset-0 size-full object-cover"
        />
        <div aria-hidden="true" className="home-hero-overlay pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-midnight/80 to-transparent" />
        <div className="container-page relative z-10 py-14 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div className="hero-content hero-stagger">
              <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-4 backdrop-blur-md">
                <Image
                  src={siteAsset('/logo.jpg')}
                  alt="Himal Product and Services logo"
                  width={36}
                  height={36}
                  className="size-8 rounded-full bg-white object-cover"
                />
                <span className="text-xs font-semibold tracking-wide text-white">Himal Product &amp; Services</span>
                <span className="hidden text-xs text-white/70 sm:inline">· Sundarharaincha, Morang</span>
              </div>
              <h1 className="display-1 max-w-2xl">
                Phone repair and electronics shop <span className="text-gradient">near Itahari</span>
              </h1>
              <p className="lede mt-5 max-w-xl text-[1.05rem]">
                Tell us what stopped working. Get an online estimate on WhatsApp before you visit. We confirm the price before work starts.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppLink('Namaste Himal, I would like an online repair estimate. Device: __. Model: __. Fault: __.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent min-h-12 px-6 text-base"
                >
                  <MessageSquare className="size-4" aria-hidden="true" />
                  <span>Get a free estimate</span>
                </a>
                <Link href="/products" className="btn-outline min-h-12 px-6 text-base">
                  <span>Browse products</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="hero-proof-row mt-7">
                <div className="hero-proof-item"><ShieldCheck className="size-4" aria-hidden="true" /><span>Estimate before work</span></div>
                <span className="hero-proof-separator" aria-hidden="true" />
                <div className="hero-proof-item"><Clock className="size-4" aria-hidden="true" /><span>Time confirmed after diagnosis</span></div>
                <span className="hero-proof-separator" aria-hidden="true" />
                <div className="hero-proof-item"><Star className="size-4" aria-hidden="true" /><span>Serving Morang &amp; Sunsari since {siteConfig.establishedYear}</span></div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/85">
                <MapPin className="size-4 text-accent-300" aria-hidden="true" />
                <span>{siteConfig.address.street}, {siteConfig.address.city}</span>
                <span className="text-white/40" aria-hidden="true">·</span>
                <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline-offset-4 hover:underline">Get directions</a>
                <span className="text-white/40" aria-hidden="true">·</span>
                <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex min-h-11 items-center font-semibold text-white underline-offset-4 hover:underline">Call {siteConfig.phone}</a>
              </div>
            </div>

            {/* Quick repair request + search, framed as a glass console */}
            <div className="hero-content hero-console rounded-[1.75rem] border border-white/15 bg-white/10 p-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-5">
              <p className="flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                <span className="pulse-dot" aria-hidden="true" /> Start a repair in 30 seconds
              </p>
              <RepairQuickStart />
              <div className="mt-4 rounded-card bg-white/95 p-3">
                <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">Or search the site</p>
                <SiteSearch index={searchIndex} />
              </div>
              <Link href="/electronics-repair" className="mt-3 inline-flex min-h-11 items-center gap-1 px-1 text-sm font-semibold text-white underline-offset-4 hover:underline">
                See Itahari repair services <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service ticker */}
      <div className="border-b border-white/10 bg-midnight py-4 text-white/80" aria-label="Repairs and products at Himal">
        <div className="marquee">
          {[0, 1].map(copy => (
            <ul key={copy} className="marquee-track" aria-hidden={copy === 1 ? true : undefined}>
              {tickerItems.map(item => (
                <li key={item} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-medium">
                  <span className="size-1.5 rounded-full bg-accent-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Quick facts */}
      <section className="border-b border-line bg-surface">
        <div className="container-page grid grid-cols-2 divide-line py-6 sm:grid-cols-4 sm:divide-x">
          {[
            { k: 'Before repair', v: 'Estimate explained first' },
            { k: siteConfig.openingHours.hours, v: siteConfig.openingHours.days },
            { k: 'Sundarharaincha', v: 'Workshop in Morang · serving Itahari area' },
            { k: 'WhatsApp ready', v: 'Send a photo and model' }
          ].map(item => (
            <div key={item.v} className="px-2 py-2 sm:px-6">
              <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-ink sm:text-xl">{item.k}</p>
              <p className="mt-1 text-xs text-muted">{item.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What the shop does: bento */}
      <section className="section bg-canvas">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">One local shop, help for everyday tech</p>
              <h2 className="display-2 mt-3">Our services</h2>
              <p className="lede mt-3">Himal offers electronics repair, smartphones, accessories, power banks and smart-home devices. Ask the shop to confirm current product stock and repair availability.</p>
            </div>
            <Link href="/contact" className="link-arrow">
              <span>Talk to our team</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3 lg:grid-rows-[auto_auto]">
            <Link href={featuredService.href} className="section-dark reveal group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.75rem] p-6 sm:p-8 md:row-span-2">
              <Image src="/images/phone-board-magnifier-inspection.webp" alt="Smartphone being opened for screen and battery repair" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10 object-cover opacity-45 transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />
              <span className="icon-tile size-12 bg-none bg-white/10 text-white ring-white/20"><featuredService.icon className="size-5" aria-hidden="true" /></span>
              <h3 className="mt-4 text-2xl font-bold">{featuredService.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-white/80">{featuredService.copy}</p>
              <span className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent-300">
                Explore phone repairs <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
            {otherServices.map(item => (
              <Link key={item.href} href={item.href} className="glow-card reveal group flex items-start gap-4 p-5">
                <span className="icon-tile size-11 shrink-0">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-semibold text-ink group-hover:text-brand-700">{item.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{item.copy}</span>
                  <span className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700">
                    Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Link href="/computer-robotics-services" className="glow-card reveal group p-5">
              <Cpu className="size-5 text-brand-700" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-ink group-hover:text-brand-700">PC, laptop &amp; project help</h3>
              <p className="mt-1 text-sm leading-6 text-muted">Computer setup and repair enquiries, plus coding and robotics project support in Morang and Sunsari.</p>
              <span className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700">Explore computer &amp; robotics services <ArrowRight className="size-4" aria-hidden="true" /></span>
            </Link>
            <Link href="/mobile-phone-comparison-nepal" className="glow-card reveal group p-5">
              <Smartphone className="size-5 text-brand-700" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-ink group-hover:text-brand-700">Compare phones for Nepal</h3>
              <p className="mt-1 text-sm leading-6 text-muted">Compare camera systems, battery, performance, connectivity and Nepal market prices.</p>
              <span className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700">Open comparison <ArrowRight className="size-4" aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* More than mobile repair */}
      <section className="section bg-surface">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">More than mobile repair</p>
            <h2 className="display-2 mt-3">Repairs beyond phones</h2>
            <p className="lede mt-3">Yes. Himal Product and Services accepts repair enquiries for everyday electronics. For larger devices or less common models, send a photo, brand, model and fault first so the shop can confirm whether assessment is available.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repairCategories.map(({ title, detail, icon: Icon }) => (
              <Link key={title} href="/electronics-repair" className="glow-card reveal group p-5">
                <span className="icon-tile"><Icon className="size-5" aria-hidden="true" /></span>
                <h3 className="mt-4 text-base font-semibold text-ink group-hover:text-brand-700">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{detail}</p>
                <span className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-700">See repair options <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-muted">Repair depends on the fault, parts, device condition and whether the model can be serviced. We confirm availability and any diagnostic charge before work begins.</p>
        </div>
      </section>

      {/* Common faults (dark) */}
      <section className="section-dark section">
        <div className="container-page py-4">
          <div className="max-w-2xl">
            <p className="eyebrow">Start with the symptom</p>
            <h2 className="display-2 mt-3">Common phone faults</h2>
            <p className="lede mt-3">The workshop assesses screen, battery, charging, audio, water exposure and software symptoms. Choose the closest description and share the model so the team can advise the next step.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commonFaults.map(fault => (
              <Link key={fault.href} href={fault.href} className="tile-dark reveal group p-5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-accent-300 ring-1 ring-white/15">
                  <fault.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{fault.title}</h3>
                <p className="mt-1 text-sm leading-6 text-white/70">{fault.copy}</p>
                <span className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-300">See repair details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Repair estimate */}
      <section id="repair-process" className="section bg-canvas">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Price guide</p>
            <h2 className="display-2 mt-3">Repair cost estimate</h2>
            <p className="lede mt-3">
              Pick your brand and the fault. The range covers the part and the labour. The exact price is
              confirmed after we look at the phone.
            </p>
          </div>
          <div className="reveal mt-8">
            <RepairEstimator />
          </div>
          <p className="mt-4 text-sm text-muted">
            Full list with warranty terms:{' '}
            <Link href="/repair-price" className="font-semibold text-brand-700 underline underline-offset-2">repair prices</Link>.
          </p>
        </div>
      </section>

      {/* Real bench photos */}
      <section className="section bg-surface">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">A real local workshop</p>
              <h2 className="display-2 mt-3">How we diagnose</h2>
              <p className="lede mt-3">These workshop and device photos help you understand the diagnosis and repair environment before you visit. Exact repair options depend on inspection and parts availability.</p>
            </div>
            <Link href="/about-us" className="link-arrow">
              <span>Meet the workshop</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:grid-cols-4 sm:gap-4">
            {benchPhotos.map(photo => (
              <figure key={photo.image} className={`mosaic-tile reveal bg-canvas ${photo.className}`}>
                <Image src={photo.image} alt={photo.alt} fill quality={75} sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* How a repair works + control */}
      <section className="section bg-canvas">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">The process</p>
            <h2 className="display-2 mt-3">How a repair works</h2>
            <ol className="step-rail mt-8 space-y-7">
              {steps.map(step => (
                <li key={step.title} className="reveal">
                  <p className="font-semibold text-ink">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.copy}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-6 text-muted">
              Repair time depends on the device, fault and parts availability. We explain the expected timing after diagnosis and before you approve the work.
            </p>
          </div>

          <div className="glow-card reveal self-start p-6 sm:p-8">
            <p className="eyebrow">Clear, careful, and on your terms</p>
            <h2 className="display-2 mt-3 ">You stay in control</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              We explain what we find, the likely cost, and the time needed before work starts. You can ask questions, take the estimate home, or say no.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink-soft">
              <li className="flex gap-3"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" /><span>No repair begins without your approval.</span></li>
              <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" /><span>We share a realistic turnaround before you leave the phone.</span></li>
              <li className="flex gap-3"><Wrench className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" /><span>After repair, we test the affected feature with you.</span></li>
            </ul>
            <Link href="/repair-policy" className="btn-outline mt-6">
              <span>Read our repair policy</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section bg-surface">
        <div className="container-page">
          <p className="eyebrow">Shop by what you need</p>
          <h2 className="display-2 mt-3">Shop electronics</h2>
          <p className="lede mt-3 max-w-2xl">Browse phones, audio accessories, smart-home devices and power banks. Contact the shop to confirm availability before ordering.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productCategories.map(category => (
              <Link key={category.title} href={category.href} className="glow-card reveal group overflow-hidden">
                <div className="relative aspect-[16/11] overflow-hidden rounded-t-[inherit] bg-canvas">
                  <Image src={category.image} alt={category.alt} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <span><span className="block text-sm font-semibold text-ink">{category.title}</span><span className="mt-1 block text-xs leading-5 text-muted">{category.note}</span></span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="display-2 ">Order from the shop</h2>
            <Link href="/products" className="link-arrow">
              <span>All products</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Battery repair and sustainability */}
      <section className="section-dark">
        <div className="container-page grid gap-8 py-14 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:py-20">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400/30 to-brand-500/20 text-emerald-300 ring-1 ring-white/15">
            <Recycle className="size-8" aria-hidden="true" />
          </span>
          <div className="max-w-3xl">
            <p className="eyebrow">Battery repair &amp; sustainable electronics</p>
            <h2 className="display-2 mt-3">Battery repair and recycling</h2>
            <p className="lede mt-4">
              A failing battery is one of the most common reasons phones slow down or shut off unexpectedly.
              Our workshop replaces swollen, degraded, and damaged batteries with tested cells that restore
              full-day endurance. We also accept old batteries for responsible recycling, helping reduce
              electronic waste in Sunsari and Morang.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Extending the life of your device through repair keeps working hardware in use longer: fewer new
              devices manufactured, fewer raw materials extracted, and less e-waste in landfills. Whether you need a battery
              replacement, screen repair, or board-level diagnosis, our bench helps your electronics last
              longer while protecting the environment.
            </p>
          </div>
        </div>
      </section>

      {/* Find the workshop */}
      <section className="section bg-surface">
        <div className="container-page grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="eyebrow">Visit us in person</p>
            <h2 className="display-2 mt-3">Find the workshop</h2>
            <p className="lede mt-3">
              The Himal workshop is at {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.province}. {siteConfig.address.landmark}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-canvas px-3 py-1.5 text-sm text-ink-soft ring-1 ring-line">
              <span className="pulse-dot" aria-hidden="true" /> {siteConfig.openingHours.days} · {siteConfig.openingHours.hours}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MapPin className="size-4" aria-hidden="true" />
                <span>Get directions</span>
              </a>
              <Link href="/store-location" className="btn-outline">More visit details</Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-brand-700 hover:underline">Google Business Profile</a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-brand-700 hover:underline">Facebook</a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-brand-700 hover:underline">Instagram</a>
              <a href={siteConfig.social.reddit} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-brand-700 hover:underline">Reddit</a>
              <a href={siteConfig.social.hamrobazaar} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-brand-700 hover:underline">Shop on Hamrobazaar</a>
            </div>
          </div>
          <div className="reveal overflow-hidden rounded-[1.75rem] border border-line shadow-[var(--shadow-soft)]">
            <iframe
              title="Map showing Himal Product and Services in Sundarharaichha"
              src={`https://maps.google.com/maps?q=${siteConfig.geo.latitude}%2C${siteConfig.geo.longitude}&ll=${siteConfig.geo.latitude}%2C${siteConfig.geo.longitude}&z=20&output=embed`}
              width="100%"
              height="380"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <GoogleReviews
        googleBusinessProfileUrl={siteConfig.social.googleBusinessProfile}
        business_name={siteConfig.name}
        reviews={reviews}
        aggregate_rating={googleBusiness && googleBusiness.totalReviewCount > 0 ? googleBusiness.averageRating : manualGoogleAggregate.rating}
        aggregate_rating_count={googleBusiness && googleBusiness.totalReviewCount > 0 ? googleBusiness.totalReviewCount : manualGoogleAggregate.count}
      />

      {/* Feedback */}
      <section className="section-tight">
        <div className="container-page">
          <div className="glow-card flex flex-col gap-5 bg-gradient-to-br from-brand-50 to-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <p className="eyebrow">Customer feedback</p>
              <h2 className="display-2 mt-3 ">Share feedback</h2>
              <p className="mt-2 text-sm leading-6 text-ink-soft">Post a service review or send private feedback to the shop through WhatsApp. Tell us what went well and what we could improve.</p>
            </div>
            <Link href="/feedback" className="btn-primary shrink-0">Leave feedback <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="display-2 mt-3">Common questions</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Something else?{' '}
              <a href={getWhatsAppLink('Hello Himal Product & Services, I have a question: ')} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline underline-offset-2">
                Send a message
              </a>
              .
            </p>
          </div>
          <FAQAccordion faqs={homeFaqs} />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <RelatedGuides
            className="pt-0"
            heading="Repair guides from the workshop"
            slugs={[
              'phone-wont-turn-on-causes-fixes-nepal',
              'phone-fell-in-water-what-to-do-nepal',
              'original-vs-aftermarket-phone-screen-nepal',
              'how-long-does-phone-repair-take-nepal',
              'laptop-slow-or-overheating-causes-fixes-nepal',
              'tv-no-picture-backlight-fault-nepal'
            ]}
          />
          <p className="mt-5 text-sm leading-6 text-muted">
            Serving customers in{' '}
            {[
              ['Itahari', 'itahari'],
              ['Biratnagar', 'biratnagar'],
              ['Dharan', 'dharan'],
              ['Inaruwa', 'inaruwa'],
              ['Duhabi', 'duhabi'],
              ['Urlabari', 'urlabari'],
              ['Damak', 'damak'],
              ['Birtamod', 'birtamod']
            ].map(([name, slug], index) => (
              <React.Fragment key={slug}>
                {index > 0 && ', '}
                <Link href={`/service-areas/${slug}`} className="text-brand-700 hover:underline hover:underline-offset-2">{name}</Link>
              </React.Fragment>
            ))}
            {' '}and the rest of eastern Nepal.{' '}
            <Link href="/blog" className="text-brand-700 hover:underline hover:underline-offset-2">Read all guides</Link>
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">
            Student or maker project? We take on Arduino and ESP projects, CNC making, 3D printing, robotics, automation and smart home projects.{' '}
            <Link href="/robotics-projects" className="text-brand-700 hover:underline hover:underline-offset-2">See project services</Link>{' '}or{' '}
            <Link href="/robotics-parts" className="text-brand-700 hover:underline hover:underline-offset-2">robotics parts</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Need help with an electronics fault?"
        description="Send the device type, model and symptoms. We will confirm assessment availability, the estimate and timing before paid work starts."
        whatsappMessage="Hello Himal Product & Services, I need help with an electronics repair. Device type: __. Brand/model: __. Fault: __. My town: __."
      />

      {/* Google Business Profile photos and video */}
      <section className="section bg-surface">
        <div className="container-page">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
            <div className="max-w-md">
              <p className="eyebrow">Our workshop on Google</p>
              <h2 className="display-2 mt-3">Our workshop on Google</h2>
              <p className="mt-3 text-sm leading-6 text-ink-soft">
                View our workshop photos, repair bench, and customer photos on Google Business Profile.
                Help us by leaving a photo review after your repair!
              </p>
              <a href={siteConfig.social.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5">
                <MapPin className="size-4" aria-hidden="true" />
                <span>View photos on Google</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="flex-1">
              {googlePhotos.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                    {googlePhotos.slice(0, 9).map((photo, idx) => (
                      <figure key={photo.url} className="mosaic-tile aspect-square bg-canvas">
                        {/* Google-hosted photos are already optimised; a plain img avoids a remote loader. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.url}
                          alt={photo.attribution ? `Workshop photo by ${photo.attribution}` : 'Photo from our Google Business Profile'}
                          loading="lazy"
                          fetchPriority={idx === 0 ? 'low' : 'auto'}
                          className="size-full object-cover"
                        />
                        {photo.attribution && (
                          <figcaption>
                            Photo by{' '}
                            {photo.attributionUrl ? (
                              <a href={photo.attributionUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{photo.attribution}</a>
                            ) : (
                              photo.attribution
                            )}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-muted">Photos load automatically from our Google Business Profile and refresh daily.</p>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                  {[
                    { image: '/himal-workshop-repair-bench.webp', alt: 'Electronics repair bench with diagnostic tools at Himal Product and Services' },
                    { image: '/himal-electronics-store-tour-poster.webp', alt: 'Himal Electronics storefront in Sundarharaincha with the shop sign and display windows' },
                    { image: '/images/himal-repair-bench-tools-poster.webp', alt: 'Phone and precision tools on a repair bench' },
                    { image: '/images/xbox-controller-repair.webp', alt: 'Xbox controller opened for button and stick repair' },
                    { image: '/images/power-bank-cell-testing.webp', alt: 'Power bank cells being tested with a multimeter' },
                    { image: '/images/jbl-earbuds-repair.webp', alt: 'JBL wireless earbuds opened for battery and driver repair at the shop' }
                  ].map(item => (
                    <figure key={item.image} className="mosaic-tile aspect-square bg-canvas">
                      <Image src={item.image} alt={item.alt} fill quality={75} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw" className="object-cover" />
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
          <ScrollAutoplayVideo
            className="mt-10"
            src="/himal-technician-repairing-smartphone.mp4"
            poster="/himal-workshop-repair-bench.webp"
            title="Himal Electronics technician repairing a smartphone"
            caption="Watch a short demonstration of smartphone repair work at our Sundarharaincha workshop."
          />
        </div>
      </section>

      <div className="container-page pb-10 text-center text-sm text-muted">
        Need practical advice?{' '}
        <Link href="/blog" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
          Browse repair and product guides
        </Link>
        .
      </div>
    </div>
  );
}
