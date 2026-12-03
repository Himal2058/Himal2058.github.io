/**
 * Google reviews + photos for the location this site represents.
 *
 * Two sources, in order of preference:
 *
 * 1. Places API (New) — recommended. No approval process; needs a billing
 *    account (card) but has a monthly free allowance (1,000 Place Details
 *    Enterprise+Atmosphere calls and 1,000 photo requests). One daily refresh
 *    uses ~30 calls, so it stays free.
 *
 *      GOOGLE_PLACES_API_KEY
 *      GOOGLE_PLACE_ID          (optional; defaults to this shop's place ID)
 *
 * 2. Business Profile API — free with no card, but Google must approve access
 *    for the Cloud project (often rejected for single shops).
 *
 *      GOOGLE_CLIENT_ID
 *      GOOGLE_CLIENT_SECRET
 *      GOOGLE_REFRESH_TOKEN
 *      GOOGLE_BP_ACCOUNT_ID     (optional, auto-discovered)
 *      GOOGLE_BP_LOCATION_ID    (optional, auto-discovered)
 *
 * Every function fails soft: if neither source is configured or a request
 * fails, we return null and the site keeps its static fallback content.
 */

const PLACES_BASE = 'https://places.googleapis.com/v1';
const DEFAULT_PLACE_ID = 'ChIJm1mCvjNt7zkRX4tm--7CerY';
const REVIEWS_BASE = 'https://mybusiness.googleapis.com/v4';
const ACCOUNTS_BASE = 'https://mybusinessaccountmanagement.googleapis.com/v1';
const LOCATIONS_BASE = 'https://mybusinessbusinessinformation.googleapis.com/v1';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';

export interface GoogleBusinessReview {
  author_name: string;
  author_photo?: string;
  rating: number;
  text: string;
  relative_time_description: string;
  date?: string;
}

export interface GoogleBusinessPhoto {
  url: string;
  thumbnailUrl?: string;
  attribution?: string;
  attributionUrl?: string;
}

export interface GoogleBusinessData {
  averageRating: number;
  totalReviewCount: number;
  reviews: GoogleBusinessReview[];
  photos: GoogleBusinessPhoto[];
}

type Credentials = {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
};

function getCredentials(): Credentials | null {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) return null;
  return { clientId, clientSecret, refreshToken };
}

function getPlacesKey(): string | null {
  return process.env.GOOGLE_PLACES_API_KEY || null;
}

export function isPlacesConfigured(): boolean {
  return getPlacesKey() !== null;
}

export function isGoogleBusinessConfigured(): boolean {
  return getPlacesKey() !== null || getCredentials() !== null;
}

async function getAccessToken(credentials: Credentials): Promise<string | null> {
  try {
    const response = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: credentials.clientId,
        client_secret: credentials.clientSecret,
        refresh_token: credentials.refreshToken,
        grant_type: 'refresh_token',
      }),
      cache: 'no-store',
    });

    if (!response.ok) {
      console.error('Google Business Profile token refresh failed:', response.status);
      return null;
    }

    const data = (await response.json()) as { access_token?: string };
    return data.access_token ?? null;
  } catch (error) {
    console.error('Google Business Profile token refresh error:', error);
    return null;
  }
}

async function resolveLocation(
  accessToken: string
): Promise<{ accountId: string; locationId: string } | null> {
  const configuredAccount = process.env.GOOGLE_BP_ACCOUNT_ID;
  const configuredLocation = process.env.GOOGLE_BP_LOCATION_ID;

  if (configuredAccount && configuredLocation) {
    return {
      accountId: configuredAccount.replace(/^accounts\//, ''),
      locationId: configuredLocation.replace(/^locations\//, ''),
    };
  }

  try {
    const accountsResponse = await fetch(`${ACCOUNTS_BASE}/accounts?pageSize=20`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      next: { revalidate: 86400 },
    });
    if (!accountsResponse.ok) {
      console.error('Google Business Profile accounts lookup failed:', accountsResponse.status);
      return null;
    }

    const accountsData = (await accountsResponse.json()) as {
      accounts?: Array<{ name?: string }>;
    };

    for (const account of accountsData.accounts ?? []) {
      if (!account.name) continue;

      const locationsResponse = await fetch(
        `${LOCATIONS_BASE}/${account.name}/locations?readMask=name,title&pageSize=100`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
          next: { revalidate: 86400 },
        }
      );
      if (!locationsResponse.ok) continue;

      const locationsData = (await locationsResponse.json()) as {
        locations?: Array<{ name?: string }>;
      };
      const location = locationsData.locations?.find((item) => item.name);
      if (!location?.name) continue;

      return {
        accountId: account.name.replace(/^accounts\//, ''),
        locationId: location.name.replace(/^locations\//, ''),
      };
    }
  } catch (error) {
    console.error('Google Business Profile location lookup error:', error);
  }

  return null;
}

const STAR_RATINGS: Record<string, number> = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

function relativeTime(isoDate?: string): string {
  if (!isoDate) return '';
  const then = new Date(isoDate).getTime();
  if (Number.isNaN(then)) return '';

  const seconds = Math.max(0, Math.floor((Date.now() - then) / 1000));
  const units: Array<[number, string]> = [
    [60, 'second'],
    [60, 'minute'],
    [24, 'hour'],
    [7, 'day'],
    [4.345, 'week'],
    [12, 'month'],
    [Number.POSITIVE_INFINITY, 'year'],
  ];

  let value = seconds;
  for (const [size, name] of units) {
    if (value < size) {
      const rounded = Math.max(1, Math.floor(value));
      return `${rounded} ${name}${rounded === 1 ? '' : 's'} ago`;
    }
    value = value / size;
  }
  return '';
}

async function fetchReviews(
  accessToken: string,
  accountId: string,
  locationId: string
): Promise<{ reviews: GoogleBusinessReview[]; averageRating: number; totalReviewCount: number } | null> {
  try {
    const reviews: GoogleBusinessReview[] = [];
    let averageRating = 0;
    let totalReviewCount = 0;
    let pageToken: string | undefined;

    do {
      const url = new URL(`${REVIEWS_BASE}/accounts/${accountId}/locations/${locationId}/reviews`);
      url.searchParams.set('pageSize', '50');
      url.searchParams.set('orderBy', 'updateTime desc');
      if (pageToken) url.searchParams.set('pageToken', pageToken);

      const response = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${accessToken}` },
        next: { revalidate: 86400 },
      });

      if (!response.ok) {
        console.error('Google Business Profile reviews lookup failed:', response.status);
        return null;
      }

      const data = (await response.json()) as {
        reviews?: Array<{
          reviewId?: string;
          reviewer?: { displayName?: string; profilePhotoUrl?: string };
          starRating?: string;
          comment?: string;
          createTime?: string;
          updateTime?: string;
        }>;
        averageRating?: number;
        totalReviewCount?: number;
        nextPageToken?: string;
      };

      averageRating = data.averageRating ?? averageRating;
      totalReviewCount = data.totalReviewCount ?? totalReviewCount;

      for (const review of data.reviews ?? []) {
        const comment = (review.comment ?? '').trim();
        if (!comment) continue;
        const date = review.createTime ?? review.updateTime;
        reviews.push({
          author_name: review.reviewer?.displayName?.trim() || 'Google user',
          author_photo: review.reviewer?.profilePhotoUrl,
          rating: STAR_RATINGS[review.starRating ?? ''] ?? 0,
          text: comment,
          relative_time_description: relativeTime(date),
          date: date?.split('T')[0],
        });
      }

      pageToken = data.nextPageToken;
    } while (pageToken);

    return { reviews, averageRating, totalReviewCount };
  } catch (error) {
    console.error('Google Business Profile reviews error:', error);
    return null;
  }
}

async function fetchPhotos(
  accessToken: string,
  accountId: string,
  locationId: string
): Promise<GoogleBusinessPhoto[]> {
  try {
    const response = await fetch(
      `${REVIEWS_BASE}/accounts/${accountId}/locations/${locationId}/media?pageSize=100`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      console.error('Google Business Profile media lookup failed:', response.status);
      return [];
    }

    const data = (await response.json()) as {
      mediaItems?: Array<{
        mediaFormat?: string;
        googleUrl?: string;
        thumbnailUrl?: string;
        attribution?: { profileName?: string; profileUrl?: string };
      }>;
    };

    return (data.mediaItems ?? [])
      .filter((item) => item.mediaFormat === 'PHOTO' && item.googleUrl)
      .map((item) => ({
        url: item.googleUrl as string,
        thumbnailUrl: item.thumbnailUrl,
        attribution: item.attribution?.profileName,
        attributionUrl: item.attribution?.profileUrl,
      }));
  } catch (error) {
    console.error('Google Business Profile media error:', error);
    return [];
  }
}

async function fetchFromPlaces(): Promise<GoogleBusinessData | null> {
  const key = getPlacesKey();
  if (!key) return null;

  const placeId = process.env.GOOGLE_PLACE_ID || DEFAULT_PLACE_ID;

  try {
    const response = await fetch(
      `${PLACES_BASE}/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,reviews,photos',
        },
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      console.error('Places API lookup failed:', response.status);
      return null;
    }

    const data = (await response.json()) as {
      rating?: number;
      userRatingCount?: number;
      reviews?: Array<{
        rating?: number;
        relativePublishTimeDescription?: string;
        text?: { text?: string };
        publishTime?: string;
        authorAttribution?: { displayName?: string; photoUri?: string; uri?: string };
      }>;
      photos?: Array<{
        name?: string;
        authorAttributions?: Array<{ displayName?: string; uri?: string }>;
      }>;
    };

    const reviews: GoogleBusinessReview[] = (data.reviews ?? [])
      .filter((review) => review.text?.text?.trim())
      .map((review) => ({
        author_name: review.authorAttribution?.displayName?.trim() || 'Google user',
        author_photo: review.authorAttribution?.photoUri,
        rating: review.rating ?? 0,
        text: (review.text?.text ?? '').trim(),
        relative_time_description: review.relativePublishTimeDescription ?? '',
        date: review.publishTime?.split('T')[0],
      }));

    const photos: GoogleBusinessPhoto[] = (data.photos ?? [])
      .filter((photo) => photo.name)
      .slice(0, 10)
      .map((photo) => ({
        // Proxy through our own route so the API key stays server-side.
        url: `/api/google/photo?name=${encodeURIComponent(photo.name as string)}`,
        attribution: photo.authorAttributions?.[0]?.displayName,
        attributionUrl: photo.authorAttributions?.[0]?.uri,
      }));

    return {
      averageRating: data.rating ?? 0,
      totalReviewCount: data.userRatingCount ?? 0,
      reviews,
      photos,
    };
  } catch (error) {
    console.error('Places API error:', error);
    return null;
  }
}

/**
 * Returns the location's live reviews and photos, or null when neither source
 * is configured / approved. Prefers Places API when its key is present.
 * The underlying fetches use Next's data cache with `revalidate: 86400`, and
 * the homepage is ISR, so this refreshes daily.
 */
export async function getGoogleBusinessData(): Promise<GoogleBusinessData | null> {
  if (getPlacesKey()) {
    return fetchFromPlaces();
  }

  const credentials = getCredentials();
  if (!credentials) return null;

  const accessToken = await getAccessToken(credentials);
  if (!accessToken) return null;

  const location = await resolveLocation(accessToken);
  if (!location) return null;

  const [reviewData, photos] = await Promise.all([
    fetchReviews(accessToken, location.accountId, location.locationId),
    fetchPhotos(accessToken, location.accountId, location.locationId),
  ]);

  if (!reviewData) return null;

  return {
    averageRating: reviewData.averageRating,
    totalReviewCount: reviewData.totalReviewCount,
    reviews: reviewData.reviews,
    photos,
  };
}
