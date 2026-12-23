import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageSquare, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { JsonLd, getItemListSchema } from '@/components/JsonLd';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Laptop & Computer Accessories in Itahari',
  description:
    'Laptop chargers, batteries, SSD and RAM, keyboards, mice, bags, printers, ink and routers near Itahari. Ask Himal for price and availability on WhatsApp.',
  ...canonicalMetadata('/laptop-computer-accessories'),
};

// No prices or stock levels are published here: both are confirmed by message.
// Photos are stock images (see public/images/accessories/CREDITS.md).
const items = [
  { name: 'Laptop chargers and adapters', image: 'laptop-charger-adapter', alt: 'Laptop power adapter with its cable', text: 'Replacement chargers matched by voltage, wattage and connector. Send a photo of your old adapter label.' },
  { name: 'Laptop batteries', image: 'laptop-internal-battery', alt: 'Opened laptop showing the internal battery and cooling fans', text: 'Batteries matched by laptop model and battery part number.' },
  { name: 'SSD and RAM', image: 'laptop-ram-modules', alt: 'Two laptop memory modules', text: 'SATA and NVMe solid state drives and laptop or desktop memory for upgrades.' },
  { name: 'Keyboards', image: 'computer-keyboard', alt: 'Black wired computer keyboard on a desk mat', text: 'Wired and wireless keyboards for study, office and gaming.' },
  { name: 'Mice', image: 'wired-computer-mouse', alt: 'Black wired computer mouse', text: 'Wired and wireless mice for laptops and desktops.' },
  { name: 'Cables', image: 'usb-charging-cables', alt: 'USB cables with different connectors', text: 'USB, USB-C, HDMI, VGA and power cables.' },
  { name: 'USB hubs and adapters', image: 'usb-hub', alt: 'Black USB hub with a switch for each port', text: 'Extra USB ports, card readers and display adapters.' },
  { name: 'Webcams', image: 'monitor-webcam', alt: 'Webcam mounted on top of a monitor', text: 'Webcams for online classes, meetings and calls.' },
  { name: 'Headsets', image: 'computer-headset-with-mic', alt: 'Over-ear headset with a microphone', text: 'Headphones and headsets with a microphone for calls and games.' },
  { name: 'Laptop bags', image: 'laptop-backpack', alt: 'Black backpack with a laptop and small accessories', text: 'Backpacks, sleeves and hand bags sized to your laptop screen.' },
  { name: 'Cooling pads and stands', image: 'laptop-stand', alt: 'Laptop raised on a folding stand on a desk', text: 'Cooling pads and stands that give a warm laptop more airflow.' },
  { name: 'Printers and ink', image: 'printer-ink-bottles', alt: 'Cyan, magenta, yellow and black ink bottles', text: 'Printers, ink bottles and cartridges. Tell us the printer model.' },
  { name: 'Networking', image: 'wifi-router-lan-cable', alt: 'White Wi-Fi router with a LAN cable connected', text: 'Wi-Fi routers, LAN cables, connectors and switches for home or office.' },
];

const faqs = [
  { question: 'What laptop and computer accessories can I get from you?', answer: 'Chargers, laptop batteries, SSD and RAM, keyboards, mice, cables, USB hubs, webcams, headsets, laptop bags, cooling pads, printers and ink, and networking items. Message the exact item and we confirm availability and price.' },
  { question: 'What are the prices?', answer: 'Prices depend on the brand and model, so we confirm them when you ask. Send your list on WhatsApp before you travel.' },
  { question: 'How do I find the right charger or battery?', answer: 'Send your laptop model and a photo of the label on the old charger or battery. The voltage, wattage, connector and part number decide which one fits.' },
  { question: 'Can you fit an SSD or RAM upgrade?', answer: 'Ask with your laptop model. Not every laptop can be upgraded, so we check what yours supports before you buy. Back up your files first.' },
  { question: 'Can I order for pickup or courier?', answer: 'Yes. Order for pickup at the shop in Sundarharaincha or ask about courier to your town.' },
];

export default function LaptopComputerAccessoriesPage() {
  const ask = (item: string) => getWhatsAppLink(`Namaste Himal, please share the price of: ${item}. My laptop or device model: __. Town: __.`);
  const listSchema = getItemListSchema(
    'Laptop and computer accessories at Himal Electronics',
    items.map(i => ({ name: i.name, url: '/laptop-computer-accessories' }))
  );

  return (
    <div className="pb-16">
      <JsonLd data={listSchema} />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Laptop and computer accessories', url: '/laptop-computer-accessories' }]} />
      </div>
      <section className="container-page pt-6">
        <p className="eyebrow">Computer accessories · Itahari</p>
        <h1 className="display-1 mt-3">Laptop and computer accessories near Itahari</h1>
        <p className="lede mt-4 max-w-2xl">Chargers, batteries, upgrades, keyboards, bags, printers, ink and networking. Send your model and we confirm availability and price before you visit {siteConfig.address.street}.</p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Himal Product &amp; Services is a laptop and electronics shop in Sundarharaincha near Itahari. We sell laptop chargers, batteries, SSDs, RAM, keyboards, mice, bags, printers and routers, and repair laptops.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={ask('__')} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MessageSquare className="size-4" aria-hidden="true" /> Ask for price on WhatsApp
          </a>
          <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">
            <Phone className="size-4" aria-hidden="true" /> Call {siteConfig.phone}
          </a>
          <Link href="/computer-robotics-services" className="btn-outline">Laptop repair <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Accessories by category</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Photos are illustrative. Brands and models change, so ask before you travel.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(i => (
            <article key={i.name} className="card flex flex-col overflow-hidden">
              <div className="relative aspect-[4/3] bg-canvas">
                <Image src={`/images/accessories/${i.image}.webp`} alt={i.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-ink">{i.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{i.text}</p>
                <a href={ask(i.name)} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm text-brand-700 underline">Ask for price<span className="sr-only"> of {i.name}</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Common questions</h2>
        <div className="mt-4 max-w-3xl"><FAQAccordion faqs={faqs} /></div>
      </section>

      <div className="pt-10">
        <RelatedGuides slugs={guidesForPath('/laptop-computer-accessories')} heading="Guides before you buy" className="container-page" />
      </div>
    </div>
  );
}
