export type SearchItemType = 'repair' | 'product' | 'blog';

/**
 * A tiny, serialisable record for the header search. The full product/blog data
 * stays on the server; only these short strings are sent to the browser.
 */
export interface SearchItem {
  type: SearchItemType;
  title: string;
  href: string;
  meta: string;
  keywords: string;
}
