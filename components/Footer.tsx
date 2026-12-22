import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import { siteConfig, getWhatsAppLink, siteAsset } from '@/data/siteConfig';

const shopLinks = [
  { href: '/mobile-phones', label: 'Smartphones' },
  { href: '/gadgets-accessories', label: 'Gadgets and accessories' },
  { href: '/smart-home', label: 'Smart home' },
  { href: '/power-banks', label: 'Power banks' },
  { href: '/mobile-phone-comparison-nepal', label: 'Compare phones in Nepal' },
  { href: '/offers', label: 'Offers' },
  { href: '/products', label: 'All products' }
];

const repairLinks = [
  { href: '/electronics-repair', label: 'Electronics repair in Itahari' },
  { href: '/computer-robotics-services', label: 'PC and laptop support' },
  { href: '/robotics-projects', label: 'Robotics and projects' },
  { href: '/robotics-parts', label: 'Robotics parts' },
  { href: '/laptop-computer-accessories', label: 'Laptop accessories' },
  { href: '/mobile-repair', label: 'All repairs' },
  { href: '/mobile-repair/screen-replacement', label: 'Screen replacement' },
  { href: '/mobile-repair/battery-replacement', label: 'Battery replacement' },
  { href: '/mobile-repair/charging-port-repair', label: 'Charging port repair' },
  { href: '/repair-price', label: 'Repair prices' },
  { href: '/gadget-repair/playstation-repair', label: 'PlayStation and Xbox repair' },
  { href: '/warranty', label: 'Warranty' }
];

const companyLinks = [
  { href: '/about-us', label: 'About us' },
  { href: '/store-location', label: 'Store location' },
  { href: '/contact', label: 'Contact' },
  { href: '/feedback', label: 'Leave feedback' },
  { href: '/customer-service', label: 'Customer service' },
  { href: '/delivery-pickup', label: 'Delivery and pickup' },
  { href: '/repair-policy', label: 'Repair policy' },
  { href: '/blog', label: 'Guides' },
  { href: '/faq', label: 'Repair FAQ' },
  { href: '/sitemap', label: 'Sitemap' }
];

const areas = [
  { href: '/service-areas/itahari', label: 'Itahari' },
  { href: '/service-areas/sundarharaincha-morang', label: 'Sundarharaincha' },
  { href: '/service-areas/dharan', label: 'Dharan' },
  { href: '/service-areas/biratnagar', label: 'Biratnagar' },
  { href: '/service-areas/inaruwa', label: 'Inaruwa' },
  { href: '/service-areas/damak', label: 'Damak' },
  { href: '/service-areas/birtamod', label: 'Birtamod' },
  { href: '/service-areas/kathmandu', label: 'Kathmandu (courier)' },
  { href: '/service-areas/janakpur', label: 'Janakpur (courier)' }
];

export function Footer() {
  return (
    <footer className="section-dark">
      <div className="container-page py-12 md:py-16">
        <div className="mb-12 flex flex-col gap-6 rounded-[1.75rem] border border-white/10 bg-white/5 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Free online estimate</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">Something stopped working? Send us a photo.</p>
            <p className="mt-2 text-sm leading-6 text-white/70">Share the brand, model and fault on WhatsApp. We reply with the likely fix, price range and timing before you travel.</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row md:shrink-0">
            <a href={getWhatsAppLink('Namaste Himal, I would like an online repair estimate. Device: __. Model: __. Fault: __.')} target="_blank" rel="noopener noreferrer" className="btn-accent">
              <MessageSquare className="size-4" aria-hidden="true" />
              <span>Get an estimate</span>
            </a>
            <a href={`tel:${siteConfig.phoneRaw}`} className="btn-on-dark">
              <Phone className="size-4" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="relative size-11 overflow-hidden rounded-xl border border-white/10 ring-2 ring-white/10">
                <Image src={siteAsset('/logo.jpg')} alt={`${siteConfig.shortName} logo`} fill sizes="40px" className="object-cover" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">{siteConfig.shortName}</span>
                <span className="mt-1 text-xs text-white/65">{siteConfig.address.city}, {siteConfig.address.district}</span>
              </span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">
              Repair workshop and electronics shop. Serving Itahari, Dharan, Biratnagar and the
              Sunsari and Morang area since {siteConfig.establishedYear}.
            </p>

            <ul className="mt-4 space-y-2 text-sm text-white/65">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {siteConfig.address.street}, {siteConfig.address.city}
                  <br />
                  {siteConfig.address.province}, Nepal
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <a href={`tel:${siteConfig.phoneRaw}`} className="text-white hover:underline hover:underline-offset-2">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {siteConfig.openingHours.days}
                  <br />
                  {siteConfig.openingHours.hours}
                </span>
              </li>
            </ul>
          </div>

          <FooterColumn title="Shop" links={shopLinks} />
          <FooterColumn title="Repairs" links={repairLinks} />
          <FooterColumn title="Company" links={companyLinks} />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white/65">
            {areas.map((area, index) => (
              <React.Fragment key={area.href}>
                {index > 0 && (
                  <>
                    {' '}
                    <span className="px-1.5">·</span>{' '}
                  </>
                )}
                <Link href={area.href} className="hover:text-white hover:underline hover:underline-offset-2">
                  {area.label}
                </Link>
              </React.Fragment>
            ))}
            {' '}
            <span className="px-1.5">·</span>{' '}
            <Link href="/service-areas" className="hover:text-white hover:underline hover:underline-offset-2">
              All areas
            </Link>
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark"
            >
              Google Business Profile & directions
            </a>
            <a
              href={getWhatsAppLink('Hello Himal Product & Services, I found you on your website and have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-sm">
          <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-300 underline-offset-4 hover:underline">
            Find Himal Product and Services on Google
          </a>
          <span className="text-white/65">Customers can view the Google listing and leave an honest review there.</span>
          <a href={`https://wa.me/${siteConfig.whatsappRaw}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-emerald-300 underline-offset-4 hover:underline">
            WhatsApp {siteConfig.phone}
          </a>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/65 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:text-white hover:underline hover:underline-offset-2">
              Privacy
            </Link>
            <Link href="/terms-and-conditions" className="inline-flex min-h-11 items-center hover:text-white hover:underline hover:underline-offset-2">
              Terms
            </Link>
            <Link href="/warranty" className="inline-flex min-h-11 items-center hover:text-white hover:underline hover:underline-offset-2">
              Warranty
            </Link>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center hover:text-white hover:underline hover:underline-offset-2"
            >
              Facebook
            </a>
            <a
              href={siteConfig.social.hamrobazaar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center hover:text-white hover:underline hover:underline-offset-2"
            >
              Hamrobazaar
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center hover:text-white hover:underline hover:underline-offset-2"
            >
              YouTube
            </a>
            <a
              href={siteConfig.social.reddit}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center hover:text-white hover:underline hover:underline-offset-2"
            >
              Reddit
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center hover:text-white hover:underline hover:underline-offset-2"
            >
              Instagram
            </a>
          </div>
        </div>

        <p className="mt-4 text-xs text-white/65">
          Payment and cash-on-delivery options are confirmed for each order. Product courier availability and repair courier-in arrangements depend on the item and destination; contact us first.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-300">{title}</h2>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map(link => (
          <li key={link.href}>
            <Link href={link.href} className="text-white/65 hover:text-white hover:underline hover:underline-offset-2">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
