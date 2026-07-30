/**
 * Insights / writing index.
 * Add real articles here only — never invent publication dates or fake posts.
 * When empty, the Insights page shows themes in development.
 */

export type Insight = {
  slug: string;
  title: string;
  description: string;
  /** ISO date string — only when actually published */
  publishedAt?: string;
  topic: string;
  /** Optional path under public/ or absolute URL */
  image?: string;
  body: string[];
};

export const insights: Insight[] = [];

export function getInsight(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug);
}

export function getPublishedInsights(): Insight[] {
  return insights
    .filter((i) => Boolean(i.publishedAt))
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
}
