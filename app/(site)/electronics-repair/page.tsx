import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BatteryCharging, Headphones, Lightbulb, MapPin, MessageSquare, PackageCheck, Smartphone, Wrench, Cpu, Video } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaBand } from '@/components/CtaBand';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { canonicalMetadata, canonicalUrl } from '@/lib/seo';
import { ScrollAutoplayVideo } from '@/components/ScrollAutoplayVideo';
import { FAQAccordion } from '@/components/FAQAccordion';
import { RelatedRepairs } from '@/components/RelatedRepairs';

export const metadata = {
  title: 'Electronics Repair Near Itahari, Nepal',
  description: 'Looking for an electronics repair shop near Itahari? Ask Himal in Sundarharaincha, Morang about phone, speaker, TV, toy, gadget and laptop faults first.',
  ...canonicalMetadata('/electronics-repair'),
  alternates: {
    canonical: canonicalUrl('/electronics-repair'),
    languages: { 'en-NP': canonicalUrl('/electronics-repair'), 'ne-NP': canonicalUrl('/ne/electronics-repair'), 'x-default': canonicalUrl('/electronics-repair') }
  },
};

const groups = [
  { title: 'Mobile phones & tablets', icon: Smartphone, image: '/images/phone-board-microscope.webp', alt: 'Phone motherboard being worked on under a repair microscope', examples: 'Broken display, battery, charging port, microphone, speaker, water exposure, software and board faults.', note: 'Phone repair details and common service information are available online.' },
  { title: 'Speakers, audio & earbuds', icon: Headphones, image: '/images/headphones-product.webp', alt: 'Over-ear headphones', examples: 'Bluetooth pairing, no sound, distorted sound, battery or charging problems, loose ports and damaged cables.', note: 'For speaker systems, include a photo of the label and tell us if the device is portable or mains-powered.' },
  { title: 'Toys, controllers & small gadgets', icon: Cpu, image: '/images/electronics-learning-kit.webp', alt: 'Electronic learning kit with small components', examples: 'Battery contacts, charging, buttons, switches, motors, wiring and power faults in electronic toys and handheld devices.', note: 'Please include the age/model label and say whether the device uses replaceable cells or a rechargeable battery.' },
  { title: 'TV & home entertainment', icon: Lightbulb, image: '/images/tv-power-board-repair.webp', alt: 'TV power supply board being tested during repair', examples: 'Power, display, sound, remote, set-top box and connection problems.', note: 'Large screens need transport planning. Contact us with screen size, brand, model and symptoms before bringing one in.' },
  { title: 'Laptops & computer accessories', icon: BatteryCharging, image: '/images/keyboard-product.webp', alt: 'Computer keyboard from the product collection', examples: 'Charging and power symptoms, ports, cables, adapters, keyboards and accessory connection faults.', note: 'Share the exact model and charger details. Data recovery and board-level work are assessed case by case.' },
  { title: 'Household electronics & appliances', icon: Wrench, image: '/images/appliance-board-repair.webp', alt: 'Technician working on a household appliance control board', examples: 'Small appliances, power supplies, switches, fans, kitchen gadgets, smart devices and other electronic equipment.', note: 'For heavy or installed equipment such as refrigerators, washing machines or air conditioners, ask first. We confirm whether workshop or arranged service is available.' },
  { title: 'Geysers & winter heaters', icon: Wrench, image: '/images/geyser-repair-himal.webp', alt: 'Electric geyser being inspected during repair', examples: 'Geysers, water heaters, room heaters, immersion rods and other plug-in heating appliances.', note: 'Winter heating enquiries are handled on a separate page with repair details and safety guides.' }
];

const steps = [
  ['Send the details', 'Message us the device type, brand/model, what happened, your town, and one or two clear photos if useful.'],
  ['We check availability', 'We will tell you whether the device can be assessed here, whether you should bring it in, and whether parts or specialist service may be needed.'],
  ['Approve the estimate', 'After inspection, we explain the fault, price, expected time and repair terms. We do not begin paid work until you agree.'],
  ['Test and collect', 'We check the repaired function with you and explain any warranty on the specific work or replacement part.']
];

const faqs = [
  { question: 'Where is your electronics repair shop near Itahari?', answer: 'Himal Product & Services is at Sundarharaincha-4, Morang, serving Itahari, Sunsari, Morang, Dharan and Biratnagar. Open the map link for exact directions.' },
  { question: 'What electronic devices do you repair?', answer: 'We assess mobile phones, tablets, Bluetooth speakers, earbuds, headphones, TVs, toys, smartwatches, chargers, power banks, gadgets and other small household electronics.' },
  { question: 'Can I get an electronics repair estimate before visiting?', answer: 'Yes. Send the device brand, model, fault and a photo. We can give an initial range, then confirm the final price after inspection.' },
  { question: 'Do you provide service outside Itahari?', answer: 'We accept enquiries across Nepal. Local customers can visit the workshop; courier and delivery options are confirmed by phone or WhatsApp.' }
];

export default function ElectronicsRepairPage() {
  return (
    <div className="pb-12 md:pb-16">
      <div className="container-page pt-6"><Breadcrumbs items={[{ name: 'Electronics repair', url: '/electronics-repair' }]} /></div>

      <section className="premium-hero border-b border-line">
        <div className="container-page grid items-center gap-8 py-10 md:py-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
          <p className="hero-kicker"><span className="hero-kicker-dot" /> REPAIR SUPPORT FROM KOSHI PROVINCE</p>
          <h1 className="display-1 mt-4 max-w-4xl">Electronics repair near Itahari</h1>
          <p className="lede mt-4 max-w-3xl">Himal Product and Services is an electronics repair shop near Itahari, in Sundarharaincha-4, Morang. We accept enquiries for phones, speakers, toys, gadgets, TVs and household electronics. Ask for an <strong>online estimate</strong> on WhatsApp before you visit: send the model and fault and we will tell you what we can assess. Customers elsewhere in Nepal should confirm service and courier options first.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={getWhatsAppLink('Namaste Himal Product and Services. I need a repair assessment. Device type: __. Brand/model: __. Problem: __. My town/district: __. I can send a photo: yes/no. Please confirm availability and whether I should bring or courier it.')} target="_blank" rel="noopener noreferrer" className="btn-primary"><MessageSquare className="size-4" aria-hidden="true" />Ask about a repair</a>
            <Link href="/mobile-repair" className="btn-outline">Phone repair and estimate <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-4 text-brand-700" aria-hidden="true" />Workshop: {siteConfig.address.street}, Morang</span>
            <span className="inline-flex items-center gap-1.5"><PackageCheck className="size-4 text-brand-700" aria-hidden="true" />Courier-in only after we confirm arrangements</span>
          </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/80 bg-ink shadow-[var(--shadow-soft)]">
            <Image src="/images/hero-circuit-traces.webp" alt="Electronic circuit board with glowing diagnostic pathways" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 pt-16 text-white">
              <p className="text-sm font-semibold">Diagnosis before repair</p>
              <p className="mt-1 text-xs text-white/85">We confirm the fault, parts and estimate with you first.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="max-w-2xl"><p className="eyebrow">Device types and symptoms</p><h2 className="display-2 mt-1">What electronics repair enquiries can the workshop assess?</h2><p className="lede mt-2">The workshop assesses the device model and reported fault before confirming availability. A listed category is an invitation to ask; parts, safety, age and damage affect whether a repair is practical.</p><p className="mt-3 text-sm leading-6 text-muted">If you are searching for electronics repair near me in Itahari, Sundarharaincha, Dharan or Biratnagar, send the model and fault first. The workshop is on the highway at Sundarharaincha-4, Morang, and local customers can visit while courier-in is confirmed case by case.</p><p className="mt-3 text-sm leading-6 text-muted">For an electronics repair estimate, share the device name, brand, model, symptoms and your town. We will check whether the item can be assessed at our workshop and explain the next step.</p></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map(({ title, icon: Icon, image, alt, examples, note }) => <article key={title} className="card premium-card overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden bg-canvas">
                <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 hover:scale-[1.03]" />
              </div>
              <div className="p-5">
                <Icon className="size-5 text-brand-700" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{examples}</p>
                <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-muted">{note}</p>
              </div>
            </article>)}
          </div>
          {/* Real gadget display */}
          <figure className="mt-6 overflow-hidden rounded-card border border-line bg-surface">
            <div className="relative aspect-[16/9] bg-canvas">
              <Image
                src="/images/shop-gadgets-display.webp"
                alt="Fans, earbuds, speakers and other small gadgets on display at the shop"
                fill
                sizes="(min-width: 1024px) 70vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="p-3 text-xs text-muted">A sample of the small electronics and accessories we handle in the shop.</figcaption>
          </figure>

          {/* Highlighted console and gadget services */}
          <aside className="mt-6 overflow-hidden rounded-card border border-brand-200 bg-brand-50/60 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow">Popular enquiries from Morang &amp; Sunsari</p>
                <h3 className="mt-1 text-lg font-semibold text-ink">Xbox, PlayStation, speakers, power banks and kids&rsquo; toys</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-soft">
                  Customers have called us about <strong>Xbox and PS4 repair</strong> in Morang and Sunsari.
                  We also take enquiries for PS5 consoles, Bluetooth speakers, power banks, electronic toys
                  and almost any small electronic device. Bench check first, price agreed before work starts.
                </p>
              </div>
              <Link href="/gadget-repair" className="btn-outline shrink-0">
                See gadget and console repair <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {[
                { href: '/gadget-repair/xbox-repair', label: 'Xbox repair' },
                { href: '/gadget-repair/playstation-repair', label: 'PS4 / PS5 repair' },
                { href: '/gadget-repair/speaker-repair', label: 'Speaker repair' },
                { href: '/gadget-repair/power-bank-repair', label: 'Power bank repair' },
                { href: '/gadget-repair/toy-repair', label: 'Toy repair' },
                { href: '/gadget-repair/almost-anything-electronic-repair', label: 'Almost anything' }
              ].map(item => (
                <Link key={item.href} href={item.href} className="rounded-full border border-line bg-white px-3 py-1.5 font-medium text-brand-700 hover:border-brand-300">
                  {item.label}
                </Link>
              ))}
            </div>
          </aside>

          <aside className="mt-5 rounded-card border border-line bg-surface p-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h3 className="font-semibold text-ink">What should I send before visiting the workshop?</h3>
              <p className="mt-1 text-sm leading-6 text-muted">Send the device model, symptoms, your town and a clear photo if useful. The repair visit guide explains what to prepare and how to confirm availability.</p>
            </div>
            <Link href="/blog/electronic-device-repair-itahari-visit-guide" className="link-arrow mt-2 shrink-0 sm:mt-0">Read the repair visit guide <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </aside>
        </div>
      </section>

      <section className="section border-y border-line bg-surface">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Online estimates and approval</p>
            <h2 className="display-2 mt-1">Get an online estimate before you travel</h2>
            <p className="mt-3 text-sm leading-6 text-muted">Message the brand, model and fault on WhatsApp. We reply with a starting estimate and tell you whether the part is in stock. This is a genuine online estimate from the bench, not an automated quote. After inspection we explain the exact price and start paid work only after you approve it.</p>
            <p className="mt-2 text-sm leading-6 text-muted">If you are searching for an electronics repair shop near me in Itahari, Sundarharaincha, Morang or Sunsari, this is the fastest way to confirm availability and timing before you leave home.</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">{steps.map(([title, copy], i) => <li key={title} className="rounded-card border border-line bg-white p-4"><span className="text-xs font-semibold text-brand-700">STEP {i + 1}</span><h3 className="mt-1 font-semibold text-ink">{title}</h3><p className="mt-1 text-sm leading-6 text-muted">{copy}</p></li>)}</ol>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <article className="rounded-card border border-line bg-surface p-5"><h2 className="text-lg font-semibold text-ink">Where is the electronics repair workshop?</h2><p className="mt-2 text-sm leading-6 text-muted">The workshop is in Sundarharaincha-4, Morang. Contact the shop before travelling with a large or heavy device.</p><Link href="/service-areas" className="link-arrow mt-3">See eastern Nepal service areas <ArrowRight className="size-4" aria-hidden="true" /></Link></article>
          <article className="rounded-card border border-line bg-surface p-5"><h2 className="text-lg font-semibold text-ink">Can I send a device from another part of Nepal?</h2><p className="mt-2 text-sm leading-6 text-muted">Contact the shop first to confirm whether your device is suitable for courier-in repair and agree on packing, transport cost and return delivery before sending it.</p><a href={getWhatsAppLink('Namaste, I am in __ district and want to ask about sending my __ (brand/model) for repair. The fault is __. Please confirm if courier-in service is available and explain packing, transport cost and return delivery before I send it.')} target="_blank" rel="noopener noreferrer" className="link-arrow mt-3">Ask about courier-in service <ArrowRight className="size-4" aria-hidden="true" /></a></article>
          <article className="rounded-card border border-line bg-surface p-5">
            <Video className="size-5 text-brand-700" aria-hidden="true" />
            <h2 className="mt-2 text-lg font-semibold text-ink">See our repair work on YouTube</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Watch repair work, shop visits and customer questions from the team behind this website.</p>
            <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="link-arrow mt-3">
              Visit Himal Product and Services on YouTube <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      {/* Workshop video */}
      <section className="section">
        <div className="container-page">
          <p className="eyebrow">Inside the workshop</p>
          <h2 className="heading-3 mt-1">See the bench before you visit</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            A short look at the diagnostics bench where we check phones, audio gear, gadgets and other
            electronics before we quote any repair.
          </p>
          <ScrollAutoplayVideo
            className="mt-4 max-w-3xl"
            src="/himal-shop-workbench.mp4"
            poster="/himal-workshop-repair-bench.webp"
            title="Himal Electronics technician at the repair workbench"
            caption="Microscope, multimeter and tools on the bench at our Sundarharaincha workshop."
          />
          <ScrollAutoplayVideo
            className="mt-4 max-w-3xl"
            src="/himal-repair-bench-tools.mp4"
            poster="/images/himal-repair-bench-tools-poster.webp"
            title="Illustrative video of a phone opened on a repair bench"
            caption="Illustrative clip of tools and a phone on a repair bench. Not footage filmed at our workshop."
          />
        </div>
      </section>

      {/* FAQ (merged from the former /electronic-device-repair-itahari page) */}
      <section className="section border-t border-line bg-canvas">
        <div className="container-page">
          <div className="max-w-2xl"><p className="eyebrow">Questions from local customers</p><h2 className="display-2 mt-1">What do Itahari customers ask about electronics repair?</h2></div>
          <div className="mt-6 max-w-3xl"><FAQAccordion faqs={faqs} /></div>
        </div>
      </section>

      <RelatedRepairs className="container-page pb-10" />

      <div className="container-page -mb-4 flex justify-center"><Link href="/feedback" className="btn-outline">Already received a service? Leave feedback <ArrowRight className="size-4" aria-hidden="true" /></Link></div>
      <div className="pb-10"><RelatedGuides slugs={guidesForPath('/electronics-repair')} heading="Electronics repair guides from the workshop" className="container-page" /></div>
      <CtaBand title="Not sure where to start?" description="Send the device type, model, what happened, and your town. A photo of the label or fault can help us guide you." whatsappMessage="Namaste Himal Product and Services. I need help with an electronics repair. Device: __. Brand/model: __. Problem: __. Town/district: __. Please advise availability." />
    </div>
  );
}
