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
  title: 'Motor Drivers, Stepper Drivers & Electronic Components, Itahari',
  description:
    'Motor drivers, stepper motor drivers, Arduino boards, sensors, motors and other electronic components for students and makers near Itahari. Ask for price.',
  ...canonicalMetadata('/robotics-parts'),
};

// Product families we supply. No prices or stock levels are published here:
// availability and price are confirmed by message before a visit.
const featured = [
  {
    name: 'Motor drivers',
    text: 'Driver modules that run DC motors from an Arduino or ESP board, such as L298N, L293D, TB6612 and BTS7960 type modules, from small robots to heavy-duty motors.',
    guide: { href: '/blog/how-to-choose-motor-driver-nepal', label: 'How to choose a motor driver' },
  },
  {
    name: 'Stepper motor drivers',
    text: 'Stepper drivers for 3D printers, CNC machines and camera sliders, such as A4988, DRV8825, TMC2209 and TB6600 type drivers, with stepper motors to match.',
    guide: { href: '/blog/stepper-motor-driver-guide-a4988-drv8825-tb6600-nepal', label: 'Stepper motor driver guide' },
  },
  {
    name: 'Boards and modules',
    text: 'Arduino-type boards, ESP8266 and ESP32 Wi-Fi boards, I2C displays, Bluetooth and relay modules, with USB cables.',
    guide: { href: '/blog/arduino-sda-scl-pins-uno-nano-mega-esp32', label: 'SDA and SCL pins by board' },
  },
];

// Parts with a photo. Shown price = Nepal shop price seen on 2026-12-26 plus 20%.
// A null price means no reliable Nepal price was found: the page says "ask for price".
const parts = [
  {
    name: 'Arduino Mega 2560 compatible board',
    image: '/images/robotics/arduino-mega-2560-board.webp',
    width: 447, height: 447,
    price: 3060,
    note: 'ATmega2560, 54 digital pins, for bigger robots, 3D printers and many-sensor projects.',
  },
  {
    name: '4-channel relay module (5V)',
    image: '/images/robotics/4-channel-relay-module.webp',
    width: 246, height: 201,
    price: null,
    note: 'Switches four lights or appliances from an Arduino or ESP board.',
  },
  {
    name: 'HC-SR04 ultrasonic distance sensor',
    image: '/images/robotics/hc-sr04-ultrasonic-sensor.webp',
    width: 200, height: 170,
    price: null,
    note: 'Measures distance for obstacle-avoiding robots and level meters.',
  },
  {
    name: 'SG90 micro servo motor',
    image: '/images/robotics/sg90-micro-servo.webp',
    width: 179, height: 180,
    price: 359,
    note: '9g servo with horns and screws, for robot arms, gates and pan-tilt mounts.',
  },
];

const wiring = [
  { src: '/images/robotics/arduino-uno-ultrasonic-wiring.webp', w: 554, h: 554, alt: 'HC-SR04 ultrasonic sensor wired to an Arduino Uno', href: '/blog/motor-driver-basics-arduino-nepal' },
  { src: '/images/robotics/arduino-uno-sg90-servo-wiring.webp', w: 547, h: 365, alt: 'SG90 servo wiring diagram with an Arduino Uno', href: '/robotics-projects' },
];

const categories = [
  { name: 'Controller boards', text: 'Arduino-type boards and Wi-Fi boards such as NodeMCU and ESP32, with USB cables.' },
  { name: 'Sensors', text: 'Distance (ultrasonic), infrared line and obstacle sensors, temperature, light, soil moisture and motion sensors.' },
  { name: 'Motors', text: 'DC gear motors, servo motors and stepper motors, with wheels and mounts.' },
  { name: 'Motor and stepper drivers', text: 'Driver modules to run DC, servo and stepper motors from a controller board.' },
  { name: 'Displays', text: 'Character LCDs with I2C backpacks and small OLED screens.' },
  { name: 'Relay modules', text: 'Relay boards for switching lights and appliances from a controller.' },
  { name: 'Power', text: 'Battery holders, chargers, power supplies and voltage regulator modules for small projects.' },
  { name: 'Wiring and prototyping', text: 'Jumper wires, breadboards, connectors and soldering supplies.' },
  { name: 'Basic components', text: 'Resistors, capacitors, diodes, LEDs, transistors, MOSFETs, switches, buzzers and common ICs.' },
  { name: 'Chassis and mounting', text: 'Robot chassis, wheels and mounting parts for simple robots.' },
];

const faqs = [
  { question: 'Do you supply motor drivers and stepper motor drivers?', answer: 'Yes. We supply motor drivers, stepper motor drivers and other electronic components for students and hobbyists. Message the driver type and the motor model or its current rating, and we confirm availability and price before you travel.' },
  { question: 'Which electronic components can I get from you?', answer: 'Boards, sensors, motors, motor and stepper drivers, displays, relay modules, power parts, wiring and basic components such as resistors, capacitors, diodes, transistors and LEDs. We keep some items in stock and source the rest on request, so message the exact parts you need.' },
  { question: 'What are the prices?', answer: 'Prices depend on the part and the brand, so we confirm them when you ask. Send a list on WhatsApp and we reply with availability and price before you travel.' },
  { question: 'How do I choose the right driver for my motor?', answer: 'Send the motor voltage and current from its label, or a photo of the label, and we suggest a driver that suits it. Our guides on choosing a motor driver and on stepper motor drivers explain the basics.' },
  { question: 'Can you recommend parts for my project?', answer: 'Yes. Tell us the project, for example a line-following robot or an LCD display project, and we suggest a parts list that works together.' },
  { question: 'Can I order parts for pickup or courier?', answer: 'Yes. Students and makers can order parts for pickup at the shop in Sundarharaincha or for courier to other towns. Message the parts list and your town first, and we confirm availability, price and how it will reach you.' },
];

export default function RoboticsPartsPage() {
  const message = 'Namaste Himal, I need electronic components for a project. Project: __. Parts needed (motor driver, stepper driver, board, sensors, motors, display, power): __. Quantity: __. Town: __.';
  const listSchema = getItemListSchema(
    'Electronic components and robotics parts supplied by Himal Electronics',
    [...featured.map(f => ({ name: f.name, url: f.guide.href })), ...categories.map(c => ({ name: c.name, url: '/robotics-parts' }))]
  );

  return (
    <div className="pb-16">
      <JsonLd data={listSchema} />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Robotics parts', url: '/robotics-parts' }]} />
      </div>
      <section className="container-page pt-6">
        <p className="eyebrow">Electronic components · Itahari</p>
        <h1 className="display-1 mt-3">Motor drivers, stepper motor drivers and electronic components near Itahari</h1>
        <p className="lede mt-4 max-w-2xl">We supply motor drivers, stepper motor drivers and other electronic components for students, hobbyists and small workshops. Message what your project needs and we confirm availability and price before you visit {siteConfig.address.street}.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MessageSquare className="size-4" aria-hidden="true" /> Ask for price on WhatsApp
          </a>
          <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">
            <Phone className="size-4" aria-hidden="true" /> Call {siteConfig.phone}
          </a>
          <Link href="/robotics-projects" className="btn-outline">Project help <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Motor drivers, stepper drivers and modules</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">The parts people ask for most. Models change with stock, so tell us the motor and we match a driver to it.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {featured.map(f => (
            <article key={f.name} className="card p-5">
              <h3 className="text-base font-semibold text-ink">{f.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{f.text}</p>
              <p className="mt-3 text-sm"><Link href={f.guide.href} className="text-brand-700 underline">{f.guide.label}</Link></p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Popular parts with prices</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Prices are in NPR and can change with the supplier. Message us to confirm stock before you visit.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map(p => (
            <article key={p.name} className="card p-5">
              <Image src={p.image} alt={p.name} width={p.width} height={p.height} className="h-40 w-full object-contain" />
              <h3 className="mt-3 text-base font-semibold text-ink">{p.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{p.note}</p>
              <p className="mt-3 text-sm font-semibold text-ink">{p.price ? `NPR ${p.price.toLocaleString('en-US')}` : 'Ask for price'}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {wiring.map(w => (
            <figure key={w.src} className="card p-4">
              <Image src={w.src} alt={w.alt} width={w.w} height={w.h} className="h-56 w-full object-contain" />
              <figcaption className="mt-2 text-sm text-muted">{w.alt}. <Link href={w.href} className="text-brand-700 underline">See the guides</Link></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">All electronic components by category</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">If a part is not listed, ask. We stock some items and source the rest from suppliers, so confirm before you travel.</p>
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
        <h2 className="display-2">How to order</h2>
        <ol className="mt-3 max-w-2xl list-decimal space-y-2 pl-5 text-sm leading-6 text-ink-soft">
          <li>Message the parts, quantity and your town on WhatsApp, or call us.</li>
          <li>For a motor driver, send the motor voltage and current, or a photo of its label.</li>
          <li>We reply with availability, price and how long sourcing takes.</li>
          <li>Pick up at {siteConfig.address.street}, {siteConfig.address.city}, or ask for courier.</li>
        </ol>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Not sure what to buy?</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft">Describe the project and we suggest parts that work together. Start with our <Link href="/blog/electronic-project-ideas-nepal-students" className="text-brand-700 underline">project ideas with parts lists</Link>, or read the guides for a <Link href="/blog/line-following-robot-parts-and-logic-nepal" className="text-brand-700 underline">line-following robot</Link>, <Link href="/blog/arduino-i2c-lcd-wiring-guide-nepal" className="text-brand-700 underline">Arduino LCD wiring</Link> and <Link href="/blog/motor-driver-basics-arduino-nepal" className="text-brand-700 underline">motor drivers</Link>.</p>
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
