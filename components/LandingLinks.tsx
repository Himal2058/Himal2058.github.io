import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '@/data/blogs';
import { landingLinksFor } from '@/data/landingLinks';

/** Sends readers of a guide to the landing page that can act on it. */
export function LandingLinks({ post }: { post: BlogPost }) {
  const { heading, primary, more } = landingLinksFor(post);

  return (
    <section className="mt-10 rounded-card border border-line bg-surface p-5" aria-labelledby="landing-links-heading">
      <h2 id="landing-links-heading" className="text-base font-semibold text-ink">{heading}</h2>
      <Link href={primary.href} className="card card-hover group mt-3 flex items-center justify-between gap-4 p-4">
        <span>
          <span className="block text-sm font-semibold text-ink group-hover:text-brand-700">{primary.title}</span>
          <span className="mt-0.5 block text-sm leading-6 text-muted">{primary.text}</span>
        </span>
        <ArrowRight className="size-5 shrink-0 text-brand-700" aria-hidden="true" />
      </Link>
      <ul className="mt-3 grid gap-2 sm:grid-cols-3">
        {more.map(link => (
          <li key={link.href}>
            <Link href={link.href} className="block rounded-xl border border-line bg-white p-3 text-sm hover:border-brand-500">
              <span className="font-semibold text-ink">{link.title}</span>
              <span className="mt-0.5 block text-xs leading-5 text-muted">{link.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
