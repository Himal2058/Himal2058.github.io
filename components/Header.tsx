'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MessageSquare,
  Menu,
  X,
  ChevronDown,
  Search,
  Wrench,
  Smartphone,
  Headphones,
  Lightbulb,
  BatteryCharging,
  ShoppingBag,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowRight,
  Info,
  LifeBuoy,
  Bot
} from 'lucide-react';
import { siteConfig, getWhatsAppLink, siteAsset } from '@/data/siteConfig';
import type { SearchItem } from '@/data/search-index';
import { TranslateToNepaliButton } from '@/components/LanguageTools';

const primaryNav = [
  { href: '/electronics-repair', label: 'Electronics repair', icon: Wrench, hideOnLg: false },
  { href: '/robotics-projects', label: 'Robotics', icon: Bot, hideOnLg: false },
  { href: '/products', label: 'Products', icon: ShoppingBag, hideOnLg: false },
  { href: '/mobile-phones', label: 'Smartphones', icon: Smartphone, hideOnLg: false },
  { href: '/gadgets-accessories', label: 'Accessories', icon: Headphones, hideOnLg: true },
  { href: '/smart-home', label: 'Smart home', icon: Lightbulb, hideOnLg: true },
  { href: '/power-banks', label: 'Power banks', icon: BatteryCharging, hideOnLg: true },
  { href: '/customer-service', label: 'Help Center', icon: LifeBuoy, hideOnLg: true }
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [repairsOpen, setRepairsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [matches, setMatches] = useState<SearchItem[]>([]);
  const [repairMenu, setRepairMenu] = useState<SearchItem[]>([]);

  const repairsRef = useRef<HTMLDivElement>(null);
  const repairsButtonRef = useRef<HTMLButtonElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  const visibleMatches = searchQuery.trim().length >= 2 ? matches : [];
  const filteredProducts = visibleMatches.filter(item => item.type === 'product').slice(0, 4);
  const filteredRepairs = visibleMatches.filter(item => item.type === 'repair').slice(0, 4);
  const filteredBlogs = visibleMatches.filter(item => item.type === 'blog').slice(0, 4);
  const filteredPages = visibleMatches.filter(item => item.type === 'page').slice(0, 3);
  const hasSearchResults = visibleMatches.length > 0;
  const repairItems = repairMenu;

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/search?type=repair', { signal: controller.signal })
      .then(response => response.json())
      .then(data => setRepairMenu(Array.isArray(data.results) ? data.results : []))
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const query = searchQuery.trim();
    if (query.length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal })
        .then(response => response.json())
        .then(data => setMatches(Array.isArray(data.results) ? data.results : []))
        .catch(() => undefined);
    }, 120);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  /* Close the repairs menu and search on outside click or Escape. */
  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (repairsRef.current && !repairsRef.current.contains(target)) setRepairsOpen(false);
      if (moreRef.current && !moreRef.current.contains(target)) setMoreOpen(false);
      if (searchRef.current && !searchRef.current.contains(target)) setSearchOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (repairsOpen) {
        setRepairsOpen(false);
        repairsButtonRef.current?.focus();
      }
      if (moreOpen) {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
      setSearchOpen(false);
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [repairsOpen, moreOpen]);

  /* Mobile drawer: lock scroll, move focus, trap tab, close on Escape. */
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    mobileCloseRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !mobilePanelRef.current) return;
      const focusables = mobilePanelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Utility bar. Scrolls away; the sticky header below stays compact. */}
      <div className="border-b border-white/10 bg-midnight text-white/70">
        <div className="container-page flex min-h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-2">
              <span className="pulse-dot" aria-hidden="true" />
              <MapPin className="size-3.5" aria-hidden="true" />
              <span>Sundarharaincha-4, Morang</span>
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Clock className="size-3.5" aria-hidden="true" />
              <span>{siteConfig.openingHours.days} · {siteConfig.openingHours.hours}</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-4">
            <TranslateToNepaliButton className="inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded px-1.5 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white" />
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-accent-300"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={getWhatsAppLink('Hello Himal Product & Services, I would like to ask about your services.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hidden items-center gap-1.5 hover:text-white sm:inline-flex"
            >
              <MessageSquare className="size-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header-glass sticky top-0 z-50 border-b border-line bg-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line" />
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <span className="relative size-11 overflow-hidden rounded-xl border border-line shadow-[var(--shadow-card)] ring-2 ring-white">
              <Image
                src={siteAsset('/logo.jpg')}
                alt={`${siteConfig.shortName} logo`}
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-ink">{siteConfig.shortName}</span>
              <span className="mt-1 hidden text-xs text-muted sm:block">
                Mobile repair and electronics, Itahari
              </span>
            </span>
          </Link>

          {/* Desktop search */}
          <div ref={searchRef} className="relative hidden w-full max-w-md lg:block">
            <label htmlFor="site-search" className="sr-only">
              Search products, repairs and guides
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="site-search"
                type="search"
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search phones, repairs, accessories"
                autoComplete="off"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={searchOpen && searchQuery.trim().length >= 2}
                aria-controls="site-search-results"
                className="h-11 w-full rounded-full border border-line bg-canvas pl-10 pr-10 text-sm text-ink placeholder:text-muted transition-shadow focus:border-brand-300 focus:bg-white focus:shadow-[0_0_0_4px_rgba(52,97,255,0.12)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted hover:bg-line/60 hover:text-ink"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {searchOpen && searchQuery.trim().length >= 2 && (
              <div
                id="site-search-results"
                className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-[26rem] overflow-y-auto rounded-card border border-line bg-white p-2 shadow-[var(--shadow-pop)]"
              >
                {!hasSearchResults ? (
                  <div className="flex items-start gap-2 p-3 text-sm text-muted">
                    <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <p>
                      No matches for &ldquo;{searchQuery}&rdquo;. Try a brand, model or repair name, or{' '}
                      <a
                        href={getWhatsAppLink(`Hello Himal Product & Services, I am looking for: ${searchQuery}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-700 underline underline-offset-2"
                      >
                        ask us on WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <SearchGroup label="Repairs">
                      {filteredRepairs.map(item => (
                        <SearchResult
                          key={item.href}
                          href={item.href}
                          onSelect={() => setSearchOpen(false)}
                          title={item.title}
                          meta={item.meta}
                        />
                      ))}
                    </SearchGroup>
                    <SearchGroup label="Products">
                      {filteredProducts.map(item => (
                        <SearchResult
                          key={item.href}
                          href={item.href}
                          onSelect={() => setSearchOpen(false)}
                          title={item.title}
                          meta={item.meta}
                        />
                      ))}
                    </SearchGroup>
                    <SearchGroup label="Guides">
                      {filteredBlogs.map(item => (
                        <SearchResult
                          key={item.href}
                          href={item.href}
                          onSelect={() => setSearchOpen(false)}
                          title={item.title}
                          meta={item.meta}
                        />
                      ))}
                    </SearchGroup>
                    <SearchGroup label="Pages">
                      {filteredPages.map(item => (
                        <SearchResult
                          key={item.href}
                          href={item.href}
                          onSelect={() => setSearchOpen(false)}
                          title={item.title}
                          meta={item.meta}
                        />
                      ))}
                    </SearchGroup>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a href={`tel:${siteConfig.phoneRaw}`} className="hidden flex-col text-right xl:flex">
              <span className="text-xs text-muted">Call us</span>
              <span className="text-sm font-medium text-ink hover:text-brand-700">{siteConfig.phone}</span>
            </a>
            <a
              href={getWhatsAppLink(
                'Namaste Himal Product and Services. I need an electronics repair. Device type: __. Brand/model: __. Fault: __. My town/district: __. Please confirm availability.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              <span className="whitespace-nowrap">Ask about a repair</span>
            </a>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="rounded-full border border-line p-2.5 text-ink hover:bg-canvas lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden border-t border-line lg:block">
          <div className="container-page flex h-12 items-center justify-between">
            <div className="flex items-center gap-1">
              <div
                ref={repairsRef}
                className="relative"
                onMouseEnter={() => setRepairsOpen(true)}
                onMouseLeave={() => setRepairsOpen(false)}
              >
                <button
                  ref={repairsButtonRef}
                  type="button"
                  onClick={() => setRepairsOpen(open => !open)}
                  aria-expanded={repairsOpen}
                  aria-controls="repairs-menu"
                  className={`inline-flex h-12 items-center gap-1.5 whitespace-nowrap border-b-2 px-2.5 text-sm font-medium ${
                    repairsOpen
                      ? 'border-ink text-ink'
                      : 'border-transparent text-ink-soft hover:text-ink'
                  }`}
                >
                  <Wrench className="size-4 text-muted" aria-hidden="true" />
                  <span>Phone repair</span>
                  <ChevronDown
                    className={`size-3.5 transition-transform ${repairsOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {repairsOpen && (
                  <div
                    id="repairs-menu"
                    className="absolute left-0 top-full z-50 w-[36rem] overflow-hidden rounded-b-card border border-t-0 border-line bg-white shadow-[var(--shadow-pop)]"
                  >
                    <div className="grid grid-cols-[1.35fr_1fr]">
                      <div className="p-4">
                        <p className="px-2 pb-2 text-xs text-muted">Phone repairs in Itahari</p>
                        <ul>
                          {repairItems.map(item => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={() => setRepairsOpen(false)}
                                className="flex items-center justify-between gap-3 rounded px-2 py-2 text-sm text-ink-soft hover:bg-canvas hover:text-ink"
                              >
                                <span>{item.title}</span>
                                <span className="shrink-0 text-xs text-muted">
                                  {item.meta}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col justify-between gap-4 border-l border-line bg-canvas p-4">
                        <div>
                          <ShieldCheck className="size-5 text-muted" aria-hidden="true" />
                          <p className="mt-2 text-sm font-medium text-ink">Not sure what is wrong?</p>
                          <p className="mt-1 text-xs leading-5 text-muted">
                            Walk in for a free bench check. You get a written estimate before any work
                            starts.
                          </p>
                        </div>
                        <div className="space-y-2">
                          <Link
                            href="/repair-price"
                            onClick={() => setRepairsOpen(false)}
                            className="btn-outline w-full"
                          >
                            <span>See repair prices</span>
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                          <Link
                            href="/mobile-repair"
                            onClick={() => setRepairsOpen(false)}
                            className="block text-sm text-brand-700 hover:underline hover:underline-offset-2"
                          >
                            All phone repair details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {primaryNav.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${item.hideOnLg ? 'hidden min-[1700px]:inline-flex' : 'inline-flex'} h-12 items-center gap-1.5 whitespace-nowrap border-b-2 border-transparent px-2.5 text-sm font-medium text-ink-soft hover:text-ink`}
                >
                  <item.icon className="size-4 text-muted" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              ))}

              {/* On 1024-1279px the full nav would overflow, so the last three
                  links move into this menu instead of disappearing. */}
              <div ref={moreRef} className="relative hidden lg:block min-[1700px]:hidden">
                <button
                  ref={moreButtonRef}
                  type="button"
                  onClick={() => setMoreOpen(open => !open)}
                  aria-expanded={moreOpen}
                  aria-controls="more-menu"
                  className={`inline-flex h-12 items-center gap-1 whitespace-nowrap border-b-2 px-2.5 text-sm font-medium ${
                    moreOpen
                      ? 'border-ink text-ink'
                      : 'border-transparent text-ink-soft hover:text-ink'
                  }`}
                >
                  <span>More</span>
                  <ChevronDown
                    className={`size-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {moreOpen && (
                  <div
                    id="more-menu"
                    className="absolute left-0 top-full z-50 w-56 overflow-hidden rounded-b-card border border-t-0 border-line bg-white py-1"
                  >
                    {primaryNav.filter(item => item.hideOnLg).map(item => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMoreOpen(false)}
                        className="flex min-h-11 items-center gap-2 px-4 text-sm text-ink-soft hover:bg-canvas hover:text-ink"
                      >
                        <item.icon className="size-4 text-muted" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-ink-soft">
              <Link href="/about-us" className="hover:text-ink hover:underline hover:underline-offset-2">
                About
              </Link>
              <Link href="/contact" className="hover:text-ink hover:underline hover:underline-offset-2">
                Contact
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobile}
            className="absolute inset-0 bg-ink/40"
          />
          <div
            id="mobile-navigation"
            ref={mobilePanelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="absolute right-0 top-0 flex h-[100dvh] w-[min(88vw,23rem)] flex-col overflow-y-auto border-l border-line bg-white"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="text-base font-semibold text-ink">Menu</span>
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={closeMobile}
                aria-label="Close navigation menu"
                className="rounded border border-line p-2 text-ink hover:bg-canvas"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 px-4 py-4">
              <div className="relative">
                <label htmlFor="mobile-search" className="sr-only">
                  Search products, repairs and guides
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="mobile-search"
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search phones, repairs, accessories"
                  className="h-10 w-full rounded border border-line bg-canvas pl-10 pr-3 text-sm focus:border-line-strong focus:bg-white focus:outline-none"
                />
              </div>

              {searchQuery.trim().length >= 2 && (
                <div className="rounded-card border border-line bg-white p-2">
                  {hasSearchResults ? (
                    <div className="space-y-1">
                      {filteredRepairs.map(item => (
                        <SearchResult
                          key={item.href}
                          href={item.href}
                          onSelect={closeMobile}
                          title={item.title}
                          meta={item.meta}
                        />
                      ))}
                      {filteredProducts.map(item => (
                        <SearchResult
                          key={item.href}
                          href={item.href}
                          onSelect={closeMobile}
                          title={item.title}
                          meta={item.meta}
                        />
                      ))}
                      {filteredBlogs.map(item => (
                        <SearchResult
                          key={item.href}
                          href={item.href}
                          onSelect={closeMobile}
                          title={item.title}
                          meta={item.meta}
                        />
                      ))}
                      {filteredPages.map(item => (
                        <SearchResult
                          key={item.href}
                          href={item.href}
                          onSelect={closeMobile}
                          title={item.title}
                          meta={item.meta}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="p-2 text-sm text-muted">No matches. Message us on WhatsApp for a custom search.</p>
                  )}
                </div>
              )}

              <div>
                <p className="mb-2 text-xs text-muted">Repair services</p>
                            <Link
                  href="/electronics-repair"
                  onClick={closeMobile}
                  className="flex min-h-11 items-center justify-between rounded border border-line bg-canvas px-3 text-sm font-medium text-ink"
                >
                  <span className="inline-flex items-center gap-2">
                    <Wrench className="size-4 text-muted" aria-hidden="true" />
                    Repairs for all electronics
                  </span>
                  <ArrowRight className="size-4 text-muted" aria-hidden="true" />
                </Link>
                <Link href="/mobile-repair" onClick={closeMobile} className="mt-2 block text-sm text-brand-700">Phone repair details and price estimate</Link>
                <ul className="mt-1 divide-y divide-line">
                  {repairItems.slice(0, 4).map(item => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMobile}
                        className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm text-ink-soft"
                      >
                        <span>{item.title}</span>
                        <span className="shrink-0 text-xs text-muted">{item.meta}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/repair-price"
                  onClick={closeMobile}
                  className="mt-2 inline-block text-sm text-brand-700 hover:underline hover:underline-offset-2"
                >
                  Repair price list
                </Link>
              </div>

              <nav aria-label="Mobile" className="border-t border-line pt-3">
                <ul className="divide-y divide-line">
                  {primaryNav.map(item => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMobile}
                        className="flex min-h-12 items-center gap-3 text-sm text-ink"
                      >
                        <item.icon className="size-4 text-muted" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/about-us"
                      onClick={closeMobile}
                      className="flex min-h-12 items-center gap-3 text-sm text-ink"
                    >
                      <Info className="size-4 text-muted" aria-hidden="true" />
                      <span>About us</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      onClick={closeMobile}
                      className="flex min-h-12 items-center gap-3 text-sm text-ink"
                    >
                      <MapPin className="size-4 text-muted" aria-hidden="true" />
                      <span>Contact and store location</span>
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="space-y-2 border-t border-line bg-canvas p-4">
              <a
                href={getWhatsAppLink(
                  'Namaste Himal Product and Services. I need an electronics repair. Device type: __. Brand/model: __. Fault: __. My town/district: __. Please confirm availability.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobile}
                className="btn-primary w-full"
              >
                <MessageSquare className="size-4" aria-hidden="true" />
              <span>Ask about a repair</span>
              </a>
              <a href={`tel:${siteConfig.phoneRaw}`} className="btn-outline w-full bg-white">
                <Phone className="size-4" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function SearchGroup({ label, children }: { label: string; children: React.ReactNode }) {
  const items = React.Children.toArray(children);
  if (items.length === 0) return null;
  return (
    <div role="group" aria-label={label}>
      <p className="px-2 py-1 text-xs text-muted">{label}</p>
      <ul>{items}</ul>
    </div>
  );
}

function SearchResult({
  href,
  title,
  meta,
  onSelect
}: {
  href: string;
  title: string;
  meta: string;
  onSelect: () => void;
}) {
  return (
    <li>
      <Link
        href={href}
        onClick={onSelect}
        className="flex min-h-11 items-center justify-between gap-3 rounded px-2 py-2 text-sm text-ink-soft hover:bg-canvas hover:text-ink"
      >
        <span className="line-clamp-1">{title}</span>
        <span className="shrink-0 text-xs font-medium text-muted">{meta}</span>
      </Link>
    </li>
  );
}
