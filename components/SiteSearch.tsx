'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Wrench, Package, BookOpen, FileText, ArrowRight, MessageSquare } from 'lucide-react';
import type { SearchItem } from '@/data/search-index';
import { searchItems } from '@/data/search-index';
import { getWhatsAppLink } from '@/data/siteConfig';

const icons = {
  repair: Wrench,
  product: Package,
  blog: BookOpen,
  page: FileText
};

const labels = {
  repair: 'Repair service',
  product: 'Product',
  blog: 'Guide',
  page: 'Page'
};

/**
 * Prominent on-page search. Uses the same tiny server-built index as the header
 * search, so no product/blog data is duplicated into this client component.
 */
export function SiteSearch({ index }: { index: SearchItem[] }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const results = useMemo(() => searchItems(index, query).slice(0, 32), [query, index]);

  const grouped = (type: SearchItem['type']) => results.filter(item => item.type === type).slice(0, 6);

  return (
    <div className="relative w-full max-w-2xl" role="search">
      <label htmlFor="hero-search" className="sr-only">
        Search repairs, products and guides
      </label>
      <div className="flex items-center gap-2 rounded-card border border-line bg-white p-1.5 shadow-sm focus-within:border-brand-400">
        <Search className="ml-2 size-5 shrink-0 text-muted" aria-hidden="true" />
        <input
          id="hero-search"
          type="search"
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={e => {
            if (e.key === 'Escape') setOpen(false);
          }}
          placeholder="Search a fault, model, product or guide…"
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open && query.trim().length >= 2}
          aria-controls="hero-search-results"
          className="h-10 min-w-0 flex-1 bg-transparent px-1 text-sm text-ink placeholder:text-muted focus:outline-none"
        />
        <span className="hidden shrink-0 rounded bg-canvas px-2 py-1 text-xs text-muted sm:block">
          e.g. cracked screen
        </span>
      </div>

      {open && query.trim().length >= 2 && (
        <div
          id="hero-search-results"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-[28rem] overflow-y-auto rounded-card border border-line bg-white p-2 shadow-[var(--shadow-pop)]"
        >
          {results.length === 0 ? (
            <div className="p-3 text-sm leading-6 text-muted">
              No match for &ldquo;{query}&rdquo;.{' '}
              <a
                href={getWhatsAppLink(`Hello Himal Product & Services, I am looking for: ${query}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-700 hover:underline"
              >
                Ask us on WhatsApp <MessageSquare className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              {(['repair', 'product', 'blog', 'page'] as const).map(type => {
                const items = grouped(type);
                if (items.length === 0) return null;
                const Icon = icons[type];
                return (
                  <div key={type} className="mb-2 last:mb-0">
                    <p className="px-2 py-1 text-xs font-semibold text-muted">{labels[type]}s</p>
                    <ul>
                      {items.map(item => (
                        <li key={`${item.type}-${item.href}`}>
                          <Link
                            href={item.href}
                            onClick={() => {
                              setOpen(false);
                              setQuery('');
                            }}
                            className="flex items-center gap-3 rounded px-2 py-2 text-sm text-ink hover:bg-canvas"
                          >
                            <Icon className="size-4 shrink-0 text-muted" aria-hidden="true" />
                            <span className="min-w-0 flex-1 truncate">{item.title}</span>
                            <span className="shrink-0 text-xs text-muted">{item.meta}</span>
                            <ArrowRight className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
}
