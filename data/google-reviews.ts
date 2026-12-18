import type { GoogleBusinessReview } from '@/lib/google-business-profile';

/**
 * Real Google reviews, pasted by hand.
 *
 * This file is the fallback used when neither GOOGLE_PLACES_API_KEY nor the
 * Business Profile API is configured. It is intentionally empty so the site
 * never shows invented reviews.
 *
 * To show real reviews without an API key:
 *   1. Open your Google Business Profile on Google Maps.
 *   2. Copy the reviewer's name, star rating, review text and the relative date
 *      ("2 weeks ago") exactly as they appear.
 *   3. Add one object per review below and redeploy.
 *
 * Only paste reviews that genuinely exist on your profile. Do not edit the
 * wording or add reviews that are not public on Google.
 *
 * Example:
 *   {
 *     author_name: 'Ramesh Karki',
 *     rating: 5,
 *     text: 'Screen replaced in under an hour and the price was as quoted.',
 *     relative_time_description: '2 weeks ago',
 *     date: '2026-11-18',
 *   },
 */
/** Pasted from the Google Business Profile dashboard on 2026-12-09. Wording is unchanged. */
export const manualGoogleReviews: GoogleBusinessReview[] = [
  {
    author_name: "Sypthic yt",
    rating: 5,
    text: "Got everything i wanted and great service",
    relative_time_description: "2 days ago",
  },
  {
    author_name: "Nikesh SW",
    rating: 5,
    text: "",
    relative_time_description: "2 weeks ago",
  },
  {
    author_name: "Yubaraj Bhujel",
    rating: 5,
    text: "",
    relative_time_description: "2 weeks ago",
  },
  {
    author_name: "tulasi bhattarai",
    rating: 5,
    text: "Best place to electronic repair service in itahari. Fast and relaiable and transparent service",
    relative_time_description: "3 weeks ago",
  },
  {
    author_name: "Smarika Kafle",
    rating: 5,
    text: "best service for electronic repair and high quality product",
    relative_time_description: "13 weeks ago",
  },
  {
    author_name: "udaya rajghimire",
    rating: 5,
    text: "ps4 repair in under 3 hours",
    relative_time_description: "2 weeks ago",
  },
  {
    author_name: "Saujan Dhakal",
    rating: 5,
    text: "Best electronic shop in itahari",
    relative_time_description: "3 weeks ago",
  },
  {
    author_name: "Suman “suman” Bhattarai",
    rating: 5,
    text: "Best place to repair electronics",
    relative_time_description: "3 weeks ago",
  },
];

/** Profile totals shown on Google on 2026-12-18 (9 reviews, 4.3 average). Update when it changes. */
export const manualGoogleAggregate = { rating: 4.3, count: 9 };
