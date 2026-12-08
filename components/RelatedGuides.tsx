import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { blogTopics } from '@/data/blogs';

interface Props {
  slugs: string[];
  heading?: string;
  className?: string;
}

/**
 * Contextual links from a money page to the guides that actually help with
 * that topic. Uses the same blog data as the guides hub, so titles stay in sync.
 */
export function RelatedGuides({ slugs, heading = 'Related guides', className = '' }: Props) {
  const guides = slugs
    .map(slug => blogTopics.find(post => post.slug === slug))
    .filter((post): post is (typeof blogTopics)[number] => Boolean(post));

  if (guides.length === 0) return null;

  return (
    <section className={`pt-8 ${className}`} aria-label="Related repair and buying guides">
      <p className="eyebrow">Read next</p>
      <h2 className="heading-3 mb-3 mt-1">{heading}</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map(post => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card card-hover group flex h-full flex-col p-4"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700">
              <BookOpen className="size-4" aria-hidden="true" />
              Guide · {post.readTime}
            </span>
            <span className="mt-2 block text-sm font-semibold leading-6 text-ink group-hover:text-brand-700 group-hover:underline">
              {post.title}
            </span>
            <span className="mt-1 line-clamp-2 text-xs leading-5 text-muted">{post.excerpt}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-brand-700">
              Read guide <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
