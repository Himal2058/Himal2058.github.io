import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

interface GoogleReview {
  author_name: string;
  author_photo?: string;
  rating: number;
  relative_time_description: string;
  text: string;
  date?: string;
}

interface GoogleReviewsProps {
  reviews: GoogleReview[];
  aggregate_rating?: number;
  aggregate_rating_count?: number;
  googleBusinessProfileUrl?: string;
  business_name?: string;
}

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.44a5.5 5.5 0 0 1-2.39 3.6v3h3.86c2.26-2.08 3.58-5.15 3.58-8.84z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

/**
 * Five stars with a fractional gold overlay. No SVG masks, no duplicate ids,
 * and it scales cleanly from 320px to desktop.
 */
function Stars({
  rating,
  size = 'md',
  className,
}: {
  rating: number;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const safeRating = Number.isFinite(rating) ? Math.max(0, Math.min(5, rating)) : 0;
  const percent = (safeRating / 5) * 100;
  const starClass = size === 'sm' ? 'size-3.5 shrink-0' : 'size-5 shrink-0';

  return (
    <span
      className={`relative inline-flex shrink-0 align-middle ${className ?? ''}`}
      role="img"
      aria-label={`${safeRating.toFixed(1)} out of 5 stars`}
    >
      <span className="flex gap-0.5 text-line-strong" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => (
          <Star key={index} className={`${starClass} fill-current`} strokeWidth={0} />
        ))}
      </span>
      <span
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${percent}%` }}
        aria-hidden="true"
      >
        <span className="flex w-max gap-0.5 text-yellow-400">
          {[0, 1, 2, 3, 4].map((index) => (
            <Star key={index} className={`${starClass} fill-current`} strokeWidth={0} />
          ))}
        </span>
      </span>
    </span>
  );
}

export function GoogleReviews({
  reviews,
  aggregate_rating,
  aggregate_rating_count,
  googleBusinessProfileUrl,
  business_name,
}: GoogleReviewsProps) {
  const computedAverage =
    reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
  const rating = aggregate_rating ?? computedAverage;
  const count = aggregate_rating_count ?? reviews.length;
  const hasRating = rating > 0 && count > 0;

  return (
    <section className="section border-y border-line bg-surface" aria-labelledby="google-reviews-heading">
      {/* Only emitted when real Google data is supplied, so no invented ratings. */}
      {aggregate_rating && aggregate_rating_count && business_name && googleBusinessProfileUrl && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://himalelectronics.vercel.app#localbusiness',
              name: business_name,
              image: 'https://himalelectronics.vercel.app/logo.jpg',
              url: 'https://himalelectronics.vercel.app',
              telephone: '+9779807391472',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Sundarharaincha-4',
                addressLocality: 'Morang',
                addressRegion: 'Koshi',
                addressCountry: 'NP',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: aggregate_rating.toString(),
                reviewCount: aggregate_rating_count.toString(),
                bestRating: '5',
                worstRating: '1',
              },
              sameAs: [googleBusinessProfileUrl],
              review: reviews.map((review) => ({
                '@type': 'Review',
                author: { '@type': 'Person', name: review.author_name },
                reviewRating: {
                  '@type': 'Rating',
                  ratingValue: review.rating,
                  bestRating: '5',
                  worstRating: '1',
                },
                reviewBody: review.text,
                datePublished: review.date ?? new Date().toISOString().split('T')[0],
              })),
            }),
          }}
        />
      )}

      <div className="container-page py-12 md:py-16">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <p className="eyebrow inline-flex items-center gap-2">
              <GoogleMark className="size-4" />
              Google reviews
            </p>
            <h2 id="google-reviews-heading" className="display-2 mt-2">
              What customers say after a repair or purchase
            </h2>

            {hasRating ? (
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-3xl font-semibold leading-none text-ink">
                  {rating.toFixed(1)}
                </span>
                <Stars rating={rating} />
                <span className="text-sm text-muted">
                  {count} review{count === 1 ? '' : 's'}
                </span>
              </div>
            ) : (
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                Every review is public on our Google Business Profile. Read them there, or leave
                your own after a repair or purchase.
              </p>
            )}
          </div>

          {googleBusinessProfileUrl && (
            <a
              href={googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline self-start lg:self-auto"
            >
              <GoogleMark className="size-4" />
              <span>Read reviews on Google</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Factual trust signals — no invented ratings or review counts. */}
        <ul className="mt-6 grid gap-3 border-t border-line pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4" aria-label="Why customers trust this shop">
          {[
            { title: 'MDMS-registered phones', copy: 'Every new handset is registered with the NTA and sold with a VAT bill.' },
            { title: 'Written warranty', copy: 'The warranty for the part and the repair is printed on your handover slip.' },
            { title: 'Free first check', copy: 'We inspect the fault and explain the price before any paid work starts.' },
            { title: 'Open since 2022', copy: 'A local repair bench and shop in Sundarharaincha, Morang.' }
          ].map(item => (
            <li key={item.title} className="rounded-card border border-line bg-white p-4">
              <p className="text-sm font-semibold text-ink">{item.title}</p>
              <p className="mt-1 text-xs leading-5 text-muted">{item.copy}</p>
            </li>
          ))}
        </ul>

        {reviews.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review, index) => (
              <article
                key={`${review.author_name}-${index}`}
                className="flex h-full flex-col rounded-card border border-line bg-white p-5"
              >
                <div className="flex items-start gap-3">
                  {review.author_photo ? (
                    /* Google-hosted 40px avatars: already sized, next/image optimization would not help. */
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={review.author_photo}
                      alt={`${review.author_name} Google profile photo`}
                      width={40}
                      height={40}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="size-10 shrink-0 rounded-full border border-line object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700"
                    >
                      {review.author_name.trim().charAt(0).toUpperCase() || 'G'}
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{review.author_name}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Stars rating={review.rating} size="sm" />
                      {review.relative_time_description && (
                        <span className="text-xs text-muted">
                          {review.relative_time_description}
                        </span>
                      )}
                    </div>
                  </div>

                  <GoogleMark className="mt-0.5 size-4 shrink-0" />
                </div>

                <p className="mt-3 whitespace-pre-line break-words text-sm leading-6 text-ink-soft">
                  {review.text}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-card border border-line bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white">
                  <GoogleMark className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Our reviews live on Google</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Read what customers say, or leave your own review after a repair or purchase.
                  </p>
                </div>
              </div>
              {googleBusinessProfileUrl && (
                <a
                  href={googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary shrink-0"
                >
                  <span>Open Google reviews</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default GoogleReviews;
