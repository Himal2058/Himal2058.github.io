import Link from 'next/link';
import { MessageSquare, Phone, ArrowRight, Check } from 'lucide-react';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { FAQAccordion } from '@/components/FAQAccordion';
import { JsonLd, getFAQSchema } from '@/components/JsonLd';

export interface NepaliSection {
  heading: string;
  intro?: string;
  items?: string[];
  steps?: string[];
  links?: { href: string; label: string }[];
}

interface Props {
  eyebrow: string;
  h1: string;
  intro: string;
  sections: NepaliSection[];
  faqs: { question: string; answer: string }[];
  whatsappText: string;
  englishHref: string;
  englishLabel: string;
}

/**
 * Plain, fast Nepali landing page. Written as real Nepali text (not a
 * translation widget) so Google and AI assistants can read, index and quote it.
 */
export function NepaliLanding({ eyebrow, h1, intro, sections, faqs, whatsappText, englishHref, englishLabel }: Props) {
  return (
    <div lang="ne">
      <JsonLd data={getFAQSchema(faqs)} />
      <section className="premium-hero repair-hero mt-4 border-y border-line">
        <div className="container-page py-10 md:py-16">
          <div className="hero-content max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display-1 mt-3">{h1}</h1>
            <p className="lede mt-4">{intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={getWhatsAppLink(whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-accent">
                <MessageSquare className="size-4" aria-hidden="true" />
                <span>WhatsApp मा मूल्य सोध्नुहोस्</span>
              </a>
              <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline">
                <Phone className="size-4" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
            </div>
            <p className="mt-4 text-sm text-white/80">
              सुन्दरहरैंचा-४, मोरङ (इटहरी करिडोर) · आइतबारदेखि शुक्रबार बिहान ८:०० – साँझ ७:०० · पहिलो जाँच निःशुल्क
            </p>
          </div>
        </div>
      </section>

      <div className="container-page">
        {sections.map(section => (
          <section key={section.heading} className="pt-10">
            <h2 className="display-2">{section.heading}</h2>
            {section.intro && <p className="mt-3 max-w-3xl leading-7 text-ink-soft">{section.intro}</p>}
            {section.items && (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {section.items.map(item => (
                  <li key={item} className="card flex gap-3 p-4 text-sm leading-6 text-ink-soft">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {section.steps && (
              <ol className="mt-4 space-y-3">
                {section.steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-ink-soft">
                    <span className="font-semibold tabular-nums text-brand-700">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}
            {section.links && (
              <div className="mt-4 flex flex-wrap gap-2">
                {section.links.map(link => (
                  <Link key={link.href} href={link.href} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-brand-700 hover:border-brand-500">
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))}

        <section className="pt-10">
          <h2 className="display-2">बारम्बार सोधिने प्रश्न</h2>
          <div className="mt-4 max-w-3xl">
            <FAQAccordion faqs={faqs} />
          </div>
        </section>

        <section className="py-10">
          <Link href={englishHref} hrefLang="en" className="link-arrow">
            <span>{englishLabel}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
