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
export const manualGoogleReviews: GoogleBusinessReview[] = [];
