import type { APIRoute } from 'astro';
import { GUIDES } from '../../data/pages';
import { SITE } from '../../data/site';
import { renderOgPng, type OgInput } from '../../lib/og';

/**
 * Raw markup of every emblem in src/assets/emblems, keyed by slug. Only the inside of the
 * <svg> element is kept, so an emblem can be nested into the card at any size.
 */
const emblems = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('../../assets/emblems/*.svg', {
      eager: true,
      query: '?raw',
      import: 'default',
    }),
  ).map(([file, svg]) => [
    file.slice(file.lastIndexOf('/') + 1, -4),
    svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''),
  ]),
);

type OgPage = OgInput & { slug: string };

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
    emblem: emblems[guide.slug],
  })),
];

export const getStaticPaths = (): { params: { slug: string }; props: OgPage }[] =>
  pages.map((page) => ({ params: { slug: page.slug }, props: page }));

export const GET: APIRoute = async ({ props }) => {
  // `slug` only routes the request; every other prop describes the card.
  const png = await renderOgPng(props as OgPage);
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
