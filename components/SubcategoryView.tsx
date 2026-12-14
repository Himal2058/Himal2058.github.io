import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, CheckCircle2, Truck, ArrowRight } from 'lucide-react';
import { Product } from '@/data/products';
import { subcategoryContent } from '@/data/subcategoryContent';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductCard } from '@/components/ProductCard';
import { FAQAccordion, FAQItem } from '@/components/FAQAccordion';
import { JsonLd, getItemListSchema } from '@/components/JsonLd';
import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';

interface SubcategoryViewProps {
  title: string;
  h1: string;
  description: string;
  parentName: string;
  parentUrl: string;
  currentUrl: string;
  products: Product[];
  highlights: string[];
  faqs?: FAQItem[];
  heroImage?: { src: string; alt: string };
}

export function SubcategoryView({
  title,
  h1,
  description,
  parentName,
  parentUrl,
  currentUrl,
  products: items,
  highlights,
  faqs,
  heroImage
}: SubcategoryViewProps) {
  const content = subcategoryContent[currentUrl];

  // Page-level FAQs come first, then the longer set stored with the category
  // copy. Duplicate questions are dropped so the accordion and its schema stay
  // clean.
  const allFaqs: FAQItem[] = [];
  for (const faq of [...(faqs ?? []), ...(content?.faqs ?? [])]) {
    if (!allFaqs.some(existing => existing.question === faq.question)) {
      allFaqs.push(faq);
    }
  }

  return (
    <div className="pb-12 md:pb-16">
      <JsonLd data={getItemListSchema(title, items.map(item => ({ name: item.name, url: `/products/${item.slug}` })))} />
      <div className="container-page pt-6">
        <Breadcrumbs
          items={[
            { name: parentName, url: parentUrl },
            { name: title, url: currentUrl }
          ]}
        />
      </div>

      {/* Intro */}
      <section className="border-b border-line bg-surface">
        <div className={`container-page grid items-center gap-7 py-8 md:py-10 ${heroImage ? 'md:grid-cols-[1.1fr_0.9fr]' : ''}`}>
          <div>
            <h1 className="display-1">{h1}</h1>
            <p className="lede mt-3 max-w-2xl">{description}</p>

            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
              {highlights.map(highlight => (
                <li key={highlight} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-brand-600" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          {heroImage && <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-canvas shadow-[var(--shadow-soft)]"><Image src={heroImage.src} alt={heroImage.alt} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" /></div>}
        </div>
      </section>

      {/* Products */}
      <section className="container-page pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2">
          <h2 className="heading-3">{title}</h2>
          <p className="text-sm text-muted">
            {items.length} {items.length === 1 ? 'model' : 'models'}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mt-4 rounded-card border border-line bg-surface p-5">
            <p className="text-sm text-muted">
              Nothing in this category right now. Message us and we will tell you when stock arrives.
            </p>
            <Link href="/contact" className="btn-outline mt-3">
              Ask about stock
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Category explainer */}
      {content && content.intro.length > 0 && (
        <section className="container-page pt-10">
          <h2 className="heading-3">What to know about {title.toLowerCase()}</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-ink-soft">
            {content.intro.map(paragraph => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {/* How to choose */}
      {content && content.howToChoose.length > 0 && (
        <section className="container-page pt-10">
          <h2 className="heading-3">How to choose</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {content.howToChoose.map(item => (
              <div key={item.title} className="rounded-card border border-line bg-surface p-4">
                <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      {allFaqs.length > 0 && (
        <section className="container-page pt-10">
          <h2 className="heading-3">Questions</h2>
          <div className="mt-3 max-w-3xl">
            <FAQAccordion faqs={allFaqs} />
          </div>
        </section>
      )}

      {/* Related links */}
      {content && content.related.length > 0 && (
        <section className="container-page pt-10">
          <h2 className="heading-3">Related pages</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {content.related.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col rounded-card border border-line bg-surface p-4 transition hover:border-brand-300 hover:bg-brand-50/40"
                >
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-brand-700">
                    {link.label}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 text-sm leading-6 text-muted">{link.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="container-page flex flex-col gap-3 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <Link href={parentUrl} className="inline-flex items-center gap-1.5 text-muted hover:text-brand-700 hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Back to {parentName.toLowerCase()}</span>
        </Link>
        <p className="inline-flex items-center gap-1.5 text-muted">
          <Truck className="size-4" aria-hidden="true" />
          Delivery in Itahari, Dharan and Biratnagar
        </p>
      </div>
      <div className="container-page">
        <RelatedGuides slugs={guidesForPath(currentUrl)} heading="Guides before you buy" />
      </div>
    </div>
  );
}
