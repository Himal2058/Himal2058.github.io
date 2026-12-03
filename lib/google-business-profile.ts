/**
 * Google Business Profile API (free) — reads the reviews and photos of the
 * location this site represents.
 *
 * Setup (all free, no billing account needed):
 *   1. Google Cloud project with the Business Profile APIs enabled.
 *   2. "Application for Basic API Access" approved for that project.
 *   3. OAuth client + refresh token (see /api/google/auth).
 *
 * Required env vars:
 *   GOOGLE_CLIENT_ID
 *   GOOGLE_CLIENT_SECRET
 *   GOOGLE_REFRESH_TOKEN
 *
 * Optional (auto-discovered when omitted):
 *   GOOGLE_BP_ACCOUNT_ID   e.g. 1234567890
 *   GOOGLE_BP_LOCATION_ID  e.g. 9876543210
 *
 * Every function fails soft: if the API is not configured or the request
 * fails, we return null and the site keeps its static fallback content.
 */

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

export function isGoogleBusinessConfigured(): boolean {
  return getCredentials() !== null;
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

/**
 * Returns the location's live reviews and photos, or null when the API is not
 * configured / not approved yet. The underlying fetches use Next's data cache
 * with `revalidate: 86400`, and the homepage is ISR, so this refreshes daily.
 */
export async function getGoogleBusinessData(): Promise<GoogleBusinessData | null> {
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
