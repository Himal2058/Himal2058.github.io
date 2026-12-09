import Link from 'next/link';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { FitImage } from '@/components/FitImage';
import { JsonLd, getFAQSchema, getServiceSchema, getBreadcrumbSchema } from '@/components/JsonLd';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';
import { projectServices } from '@/data/projectServices';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Robotics, Arduino and Project Services in Itahari',
  description:
    'Arduino, ESP, CNC making, 3D printing, robotics, automation and smart home projects near Itahari, plus robotics parts. Share your project and get the scope first.',
  ...canonicalMetadata('/robotics-projects'),
};


const examples = [
  'Line-following and obstacle-avoiding robots',
  'Arduino projects with an LCD or OLED display',
  'Sensor projects: distance, temperature, light, motion',
  'Motor and servo control',
  'Relay and Wi-Fi switch projects',
  'Electronics science-fair and final-year prototypes',
];

const faqs = [
  { question: 'What project services do you offer?', answer: 'Arduino projects, ESP32 and ESP8266 projects, CNC making, 3D printing, robotics, automation and smart home projects, and more. We help with planning, wiring, testing and fault finding, and with the parts. Share your project goal, board, components and deadline, and we confirm what we can do before any work starts.' },
  { question: 'Do you supply robotics parts?', answer: 'We keep little in stock, but we can source robotics parts from other suppliers for students and hobbyists, for pickup at the shop or courier. See the robotics parts page for the categories, and message us the parts you need so we can confirm availability.' },
  { question: 'How is the price decided?', answer: 'We agree the scope, parts and estimate with you first. Work starts only after you accept the plan.' },
  { question: 'Can you help a student from Biratnagar, Dharan or another town?', answer: 'Ask first. Send the project details on WhatsApp and we will tell you what can be done in person, by courier or by message.' },
  { question: 'Will you do my assignment for me?', answer: 'We focus on helping you build and understand your project, so you can explain it. Agree the exact support with us before you start.' },
];

export default function RoboticsProjectsPage() {
  const message = 'Namaste Himal, I want help with a robotics or electronics project. Project: __. Board and parts I have: __. What works / what does not: __. Deadline: __. Town: __.';

  return (
    <div className="pb-16">
      <JsonLd data={getServiceSchema({ title: 'Robotics and electronics project help', description: metadata.description, url: '/robotics-projects' })} />
      <JsonLd data={getFAQSchema(faqs)} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Robotics projects', url: '/robotics-projects' }])} />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Robotics projects', url: '/robotics-projects' }]} />
      </div>
      <section className="premium-hero repair-hero mt-4 border-y border-line">
        <div className="container-page py-10 md:py-16">
          <div className="hero-content max-w-3xl">
            <p className="eyebrow">Robotics and projects · Itahari, Morang and Sunsari</p>
            <h1 className="display-1 mt-3">Robotics and electronics projects in Itahari</h1>
            <p className="lede mt-4">We take on Arduino and ESP projects, CNC making, 3D printing, robotics, automation and smart home projects, and can source robotics parts for students and hobbyists. Send your idea or your stuck build, and we agree the scope and estimate first.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className="btn-accent">
                <MessageSquare className="size-4" aria-hidden="true" /> Send your project
              </a>
              <Link href="/robotics-parts" className="btn-outline">Robotics parts <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
            <p className="mt-4 text-sm text-white/80">{siteConfig.address.street}, Morang · open every day 8 AM to 7 PM</p>
          </div>
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Project services</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Arduino, ESP, CNC making, 3D printing, robotics, automation and smart home projects, and more. Tell us your idea.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {projectServices.map(service => (
            <Link key={service.slug} href={`/robotics-projects/${service.slug}`} className="card p-5 transition-colors hover:border-brand-500">
              <h3 className="text-lg font-semibold text-ink">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{service.summary}</p>
              <span className="link-arrow mt-3 text-sm">Learn more <ArrowRight className="size-4" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pt-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="display-2">Projects students ask about</h2>
            <p className="mt-3 text-sm leading-6 text-ink-soft">These are typical topics, not a list of finished products. Tell us what you want to build.</p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-ink-soft">
              {examples.map(item => <li key={item} className="flex gap-2"><span aria-hidden="true">•</span><span>{item}</span></li>)}
            </ul>
          </div>
          <figure className="overflow-hidden rounded-card border border-line bg-surface">
            <FitImage src="/images/shop/himal-smart-home-controller.webp" alt="Himal Smart Home controller unit from our workshop" aspect="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" />
            <figcaption className="p-3 text-xs leading-5 text-muted">A Himal Smart Home controller from our workshop.</figcaption>
          </figure>
        </div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">How it works</h2>
        <ol className="mt-4 max-w-2xl space-y-3 text-sm leading-6 text-ink-soft">
          <li><strong>1. Send the details.</strong> Project goal, board, parts you have, what works, what does not, and your deadline. Do not send passwords or private accounts.</li>
          <li><strong>2. We confirm the plan.</strong> Scope, parts and estimate are agreed before work starts.</li>
          <li><strong>3. Build and test.</strong> We wire, code or fault-find with you, and test the result before you take it.</li>
        </ol>
        <p className="mt-4 text-sm text-muted">Need parts only? See <Link href="/robotics-parts" className="text-brand-700 underline">robotics parts</Link>. Laptop or PC problems? See <Link href="/computer-robotics-services" className="text-brand-700 underline">laptop and PC help</Link>.</p>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Common questions</h2>
        <div className="mt-4 max-w-3xl"><FAQAccordion faqs={faqs} /></div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Near you</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {[['Itahari', 'itahari'], ['Biratnagar', 'biratnagar'], ['Dharan', 'dharan'], ['Inaruwa', 'inaruwa'], ['Damak', 'damak'], ['Birtamod', 'birtamod']].map(([label, slug]) => (
            <Link key={slug} href={`/service-areas/${slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-brand-700 hover:border-brand-500">{label}</Link>
          ))}
        </div>
      </section>

      <div className="pt-10">
        <RelatedGuides slugs={guidesForPath('/robotics-projects')} heading="Project guides" className="container-page" />
      </div>
    </div>
  );
}
