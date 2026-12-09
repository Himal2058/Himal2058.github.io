import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, MessageSquare } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { FitImage } from '@/components/FitImage';
import { JsonLd, getFAQSchema, getServiceSchema, getBreadcrumbSchema } from '@/components/JsonLd';
import { RelatedGuides } from '@/components/RelatedGuides';
import { projectServices, getProjectServiceBySlug } from '@/data/projectServices';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { canonicalMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectServices.map(s => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getProjectServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.description,
    ...canonicalMetadata(`/robotics-projects/${service.slug}`),
  };
}

export default async function ProjectServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getProjectServiceBySlug(slug);
  if (!service) notFound();

  const path = `/robotics-projects/${service.slug}`;
  const message = `Namaste Himal, I want help with: ${service.title}. Project: __. Parts I have: __. Deadline: __. Town: __.`;
  const others = projectServices.filter(s => s.slug !== service.slug);

  return (
    <div className="pb-16">
      <JsonLd data={getServiceSchema({ title: service.title, description: service.description, url: path })} />
      <JsonLd data={getFAQSchema(service.faqs)} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Projects', url: '/robotics-projects' }, { name: service.title, url: path }])} />
      <div className="container-page pt-6">
        <Breadcrumbs items={[{ name: 'Projects', url: '/robotics-projects' }, { name: service.title, url: path }]} />
      </div>

      <section className="container-page pt-6">
        <p className="eyebrow">Projects · Itahari, Morang and Sunsari</p>
        <h1 className="display-1 mt-3">{service.h1}</h1>
        <p className="lede mt-4 max-w-2xl">{service.intro}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MessageSquare className="size-4" aria-hidden="true" /> Send your project
          </a>
          <Link href="/robotics-parts" className="btn-outline">Robotics parts <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <p className="mt-3 text-sm text-muted">{siteConfig.address.street}, Morang. Open every day, 8 AM to 7 PM. We agree the scope and estimate before work starts.</p>
      </section>

      <section className="container-page pt-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="display-2">What we help with</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-ink-soft">
              {service.helps.map(item => (
                <li key={item} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display-2">What to send</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-ink-soft">
              {service.send.map(item => (
                <li key={item} className="flex gap-2"><span aria-hidden="true">•</span><span>{item}</span></li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">Do not send passwords or private accounts.</p>
          </div>
        </div>
        {service.image && (
          <figure className="mt-8 max-w-xl overflow-hidden rounded-card border border-line bg-surface">
            <FitImage src={service.image.src} alt={service.image.alt} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" />
            <figcaption className="p-3 text-xs leading-5 text-muted">{service.image.caption}</figcaption>
          </figure>
        )}
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Common questions</h2>
        <div className="mt-4 max-w-3xl"><FAQAccordion faqs={service.faqs} /></div>
      </section>

      <section className="container-page pt-10">
        <h2 className="display-2">Other project services</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/robotics-projects" className="rounded-full border border-line bg-white px-4 py-2 text-sm text-brand-700 hover:border-brand-500">All project services</Link>
          {others.map(s => (
            <Link key={s.slug} href={`/robotics-projects/${s.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-brand-700 hover:border-brand-500">{s.title}</Link>
          ))}
        </div>
      </section>

      <div className="pt-10">
        <RelatedGuides slugs={service.guideSlugs} heading="Guides for this topic" className="container-page" />
      </div>
    </div>
  );
}
