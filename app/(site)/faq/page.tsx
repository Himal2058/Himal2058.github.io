import { JsonLd, getBreadcrumbSchema, getFAQSchema } from '@/components/JsonLd';
import Link from 'next/link';
import { FAQAccordion } from '@/components/FAQAccordion';
import { siteConfig } from '@/data/siteConfig';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Repair FAQ: Price, Warranty and Turnaround Near Itahari',
  description:
    'Answers about repair price, warranty, turnaround time, data safety and sending a device from Biratnagar, Dharan or elsewhere in eastern Nepal. Ask Himal.',
  ...canonicalMetadata('/faq'),
};

const faqs = [
  {
    question: 'Where is Himal Electronics and when is it open?',
    answer: `We are at ${siteConfig.address.street}, Morang, on the main road in the Itahari corridor. Open ${siteConfig.openingHours.days}, ${siteConfig.openingHours.hours}.`,
  },
  {
    question: 'Do I get the price before the repair starts?',
    answer: 'Yes. Send the model and the problem on WhatsApp, or bring the device in. We give a price range, confirm it after diagnosis, and start work only after you agree.',
  },
  {
    question: 'How long does a repair take?',
    answer: 'Common screen and battery jobs are often done the same day when the part is in stock. Water damage and board-level faults take longer because the board must be cleaned, dried and tested. We tell you the expected time when we confirm the price.',
  },
  {
    question: 'Is there a warranty on repairs?',
    answer: siteConfig.policies.repairWarranty,
  },
  {
    question: 'Will I lose my data?',
    answer: 'Screen, battery and charging-port repairs normally leave data untouched. Back up first if you can, because a faulty device can fail during any repair.',
  },
  {
    question: 'Can I send a device from Biratnagar, Dharan or another town?',
    answer: 'Yes. Ask on WhatsApp first so we can confirm the part and price, then send the device by bus or courier. Customers from Biratnagar, Dharan, Inaruwa, Damak and Birtamod do this regularly.',
  },
  {
    question: 'What if the device is not worth repairing?',
    answer: 'We say so. If the repair would cost more than the device is worth, we tell you and suggest the alternatives.',
  },
  {
    question: 'Which devices do you repair?',
    answer: 'Phones, tablets, laptops, TVs, Bluetooth speakers, game consoles, power banks, geysers and room heaters, and small gadgets. Send the model number and we will confirm.',
  },
  {
    question: "How can I pay, and do I need an appointment?",
    answer: "No appointment is needed; walk in during opening hours. We accept cash, credit cards, cheques and NFC mobile payments.",
  },
  {
    question: "Is there parking and Wi-Fi at the shop?",
    answer: "Yes. There is free on-site parking and free Wi-Fi for customers.",
  },
  {
    question: "Do you take old electronics, bulbs and batteries for recycling?",
    answer: "Yes. We take electronics, light bulbs and batteries for recycling. Do not throw swollen or damaged batteries in the bin; bring them to us.",
  },
  {
    question: "What else do you sell besides repairs?",
    answer: "Smartphones, chargers, cables, adapters, electronic components, LED products, selected home appliances, and Himal Smart Home products with home automation solutions.",
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Repair FAQ', url: '/faq' }])} />
      <JsonLd data={getFAQSchema(faqs)} />
      <section className="container-page pt-8 md:pt-12">
        <p className="eyebrow">Common questions</p>
        <h1 className="display-1 mt-3">Repair questions, answered</h1>
        <p className="lede mt-4 max-w-2xl">Price, warranty, turnaround and sending a device from outside Itahari.</p>
        <div className="mt-8 max-w-3xl">
          <FAQAccordion faqs={faqs} />
        </div>
        <div className="mt-10 flex flex-wrap gap-2 pb-12">
          {[['/mobile-repair', 'Mobile repair'], ['/electronics-repair', 'Electronics repair'], ['/gadget-repair', 'Gadget repair'], ['/winter-heating-repair', 'Heater repair'], ['/repair-price', 'Repair prices'], ['/warranty', 'Warranty'], ['/repair-policy', 'Repair policy'], ['/service-areas', 'Areas we serve'], ['/contact', 'Contact'], ['/ne', 'नेपालीमा']].map(([href, label]) => (
            <Link key={href} href={href} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-brand-700 hover:border-brand-500">{label}</Link>
          ))}
        </div>
      </section>
    </>
  );
}
