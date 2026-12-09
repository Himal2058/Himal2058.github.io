import Link from 'next/link';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { JsonLd, getFAQSchema, getBreadcrumbSchema } from '@/components/JsonLd';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Robotics Parts and Electronics Components, Itahari',
  description:
    'Robotics parts for students and hobbyists near Itahari, sourced from suppliers on request: boards, sensors, motors, drivers, displays and wiring.',
  ...canonicalMetadata('/robotics-parts'),
};

const categories = [
  { name: 'Controller boards', text: 'Arduino-type boards and Wi-Fi boards such as NodeMCU, with USB cables.' },
  { name: 'Sensors', text: 'Distance (ultrasonic), infrared line and obstacle sensors, temperature, light and motion sensors.' },
  { name: 'Motors and motor drivers', text: 'DC gear motors, servo motors and driver modules to run them from a controller board.' },
  { name: 'Displays', text: 'Character LCDs with I2C backpacks and small OLED screens.' },
  { name: 'Relay modules', text: 'Relay boards for switching lights and appliances from a controller.' },
  { name: 'Power', text: 'Battery holders, chargers and power modules for small projects.' },
  { name: 'Wiring and prototyping', text: 'Jumper wires, breadboards, connectors and basic electronic components.' },
  { name: 'Chassis and mounting', text: 'Robot chassis, wheels and mounting parts for simple robots.' },
];

const faqs = [
  { question: 'Which robotics parts can I get from you?', answer: 'We keep only a few items in stock and can source the rest from other suppliers for students and hobbyists. The categories on this page show the usual range; message the exact parts you need and we confirm what we can get and how long it takes.' },
  { question: 'What are the prices?', answer: 'Prices depend on the part and the brand, so we confirm them when you ask. Send a list on WhatsApp and we reply with availability and price before you travel.' },
  { question: 'Can you recommend parts for my project?', answer: 'Yes. Tell us the project, for example a line-following robot or an LCD display project, and we suggest a parts list that works together.' },
  { question: 'Can I order parts for pickup or courier?', answer: 'Yes. Students and makers can order parts for pickup at the shop in Sundarharaincha or for courier to other towns. Message the parts list and your town first, and we confirm availability, price and how it will reach you.' },
];

export default function RoboticsPartsPage() {
  const message = 'Namaste Himal, I need robotics parts for a project. Project: __. Parts needed (board, sensors, motors, driver, display, power): __. Quantity: __. Town: __.';

  return (
    <div className="pb-16">
      <JsonLd data={getFAQSchema(faqs)} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Robotics parts', url: '/robotics-parts' }])} />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Robotics parts', url: '/robotics-parts' }]} />
      </div>
      <section className="container-page pt-6">
        <p className="eyebrow">Robotics materials · Itahari</p>
        <h1 className="display-1 mt-3">Robotics parts and electronics components near Itahari</h1>
        <p className="lede mt-4 max-w-2xl">We keep little in stock, but we can source robotics parts from other suppliers for students and hobbyists. Tell us what your project needs and we confirm availability, price and delivery time before you visit {siteConfig.address.street}.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MessageSquare className="size-4" aria-hidden="true" /> Ask us to source a part
          </a>
          <Link href="/robotics-projects" className="btn-outline">Project help <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Parts by category</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">These are the parts students and hobbyists usually ask for. We stock only a few items and order the rest from suppliers, so ask before you travel.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(c => (
            <article key={c.name} className="card p-5">
              <h3 className="text-base font-semibold text-ink">{c.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Not sure what to buy?</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft">Describe the project and we suggest parts that work together. Our guides explain the basics: <Link href="/blog/line-following-robot-parts-and-logic-nepal" className="text-brand-700 underline">line-following robot</Link>, <Link href="/blog/arduino-i2c-lcd-wiring-guide-nepal" className="text-brand-700 underline">Arduino LCD wiring</Link> and <Link href="/blog/motor-driver-basics-arduino-nepal" className="text-brand-700 underline">motor drivers</Link>.</p>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Common questions</h2>
        <div className="mt-4 max-w-3xl"><FAQAccordion faqs={faqs} /></div>
      </section>

      <div className="pt-10">
        <RelatedGuides slugs={guidesForPath('/robotics-parts')} heading="Guides for your build" className="container-page" />
      </div>
    </div>
  );
}
