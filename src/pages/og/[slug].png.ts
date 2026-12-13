import type { APIRoute } from 'astro';
import { GUIDES } from '../../data/pages';
import { SITE } from '../../data/site';
import { renderOgPng } from '../../lib/og';

interface OgPage {
  slug: string;
  kicker: string;
  title: string;
  subtitle?: string;
}

const updated = new Date(SITE.updated).toLocaleDateString('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const pages: OgPage[] = [
  {
    slug: 'home',
    kicker: `Path of Exile 2 · Patch ${SITE.patch}`,
    title: SITE.name,
    subtitle: 'League starters, leveling and class guides for the Duelist',
  },
  ...GUIDES.map((guide) => ({
    slug: guide.slug,
    kicker: `Path of Exile 2 · Patch ${SITE.patch} · Updated ${updated}`,
    title: guide.title,
  })),
];

export const getStaticPaths = (): { params: { slug: string }; props: OgPage }[] =>
  pages.map((page) => ({ params: { slug: page.slug }, props: page }));

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgPng(props as OgPage);
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
