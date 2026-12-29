import { NextResponse } from 'next/server';
import { buildSearchIndex } from '@/data/search-builder';
import { searchItems } from '@/data/search-index';

// Built once from static data on the server. Keeping it out of the root layout
// removes ~136 KB from every ISR-cached HTML/RSC page, which directly reduces
// Vercel ISR read units (billed per 8 KB on cache misses).
const index = buildSearchIndex();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  if (searchParams.get('type') === 'repair') {
    return NextResponse.json(
      { results: index.filter(item => item.type === 'repair') },
      { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400' } }
    );
  }

  const query = (searchParams.get('q') || '').trim();
  return NextResponse.json(
    { results: query.length >= 2 ? searchItems(index, query).slice(0, 24) : [] },
    { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=3600' } }
  );
}
