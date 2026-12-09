import React from 'react';
import Link from 'next/link';
import { MessageSquare, Phone } from 'lucide-react';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';

interface CtaBandProps {
  title?: string;
  description?: string;
  whatsappMessage?: string;
}

export function CtaBand({
  title = 'Questions about a repair or a product?',
  description = 'Call the shop or send a message on WhatsApp. Someone at the counter will answer.',
  whatsappMessage = 'Hello Himal Product & Services, I am contacting you from your website for assistance.'
}: CtaBandProps) {
  return (
    <section className="container-page pb-12 md:pb-16">
      <div className="section-dark reveal rounded-[1.75rem] px-6 py-8 shadow-[var(--shadow-soft)] sm:px-10 sm:py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Talk to the workshop</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-white/75">{description}</p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:shrink-0">
            <a href={`tel:${siteConfig.phoneRaw}`} className="btn-accent">
              <Phone className="size-4" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={getWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="btn-on-dark"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BackToParent({ href, label }: { href: string; label: string }) {
  return (
    <div className="container-page pb-12">
      <Link href={href} className="text-sm text-muted hover:text-brand-700 hover:underline">
        ← {label}
      </Link>
    </div>
  );
}
