export type SearchItemType = 'repair' | 'product' | 'blog' | 'page';

/**
 * A tiny, serialisable record for site search. The full product/blog data
 * stays on the server; only these short strings are sent to the browser.
 */
export interface SearchItem {
  type: SearchItemType;
  title: string;
  href: string;
  meta: string;
  keywords: string;
}

/**
 * Word-based matching across every indexed field. Multi-word queries match if
 * any word matches, and exact phrases / title matches rank higher. This lets
 * a visitor type a single symptom, brand or topic and still find the right
 * repair, product or guide.
 */
export function searchItems(index: SearchItem[], query: string): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const tokens = q.split(/\s+/).filter(token => token.length >= 2);
  if (tokens.length === 0) return [];

  return index
    .map(item => {
      const title = item.title.toLowerCase();
      const keywords = item.keywords.toLowerCase();
      let score = 0;

      for (const token of tokens) {
        if (title.includes(token)) score += 4;
        if (keywords.includes(token)) score += 1;
      }
      if (keywords.includes(q)) score += 6;
      if (title.includes(q)) score += 4;

      return { item, score };
    })
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .map(entry => entry.item);
}
