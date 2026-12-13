import { SITE } from '../data/site';

const stripHtml = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const publisher = () => ({
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
});

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    inLanguage: 'en',
    publisher: publisher(),
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(trail: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, SITE.url).href,
    })),
  };
}

export interface ArticleInput {
  headline: string;
  description: string;
  path: string;
  updated: string;
  /** Optional section list, mirroring the table of contents. */
  sections?: { text: string; id: string }[];
  /** Absolute URL of another image for the page, such as its emblem. */
  image?: string;
}

export function articleSchema({ headline, description, path, updated, sections, image }: ArticleInput) {
  const url = new URL(path, SITE.url).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    description,
    url,
    mainEntityOfPage: url,
    inLanguage: 'en',
    datePublished: SITE.patchReleased,
    dateModified: updated,
    author: publisher(),
    publisher: publisher(),
    image: [
      new URL(`/og/${path.replaceAll('/', '') || 'home'}.png`, SITE.url).href,
      ...(image ? [image] : []),
    ],
    articleSection: sections?.map((section) => section.text),
  };
}

export interface FaqItem {
  q: string;
  /** May contain light inline HTML; it is stripped for the structured data. */
  a: string;
}

export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(item.a) },
    })),
  };
}

export function itemListSchema(items: { name: string; path: string }[], name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: new URL(item.path, SITE.url).href,
    })),
  };
}
