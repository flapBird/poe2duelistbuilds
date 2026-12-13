import type { ImageMetadata } from 'astro';

/**
 * Original line-art emblems, one SVG per guide in src/assets/emblems/.
 * They are vector sources, so Astro serves them unconverted and they stay sharp at any size.
 */
const files = import.meta.glob<ImageMetadata>('../assets/emblems/*.svg', {
  eager: true,
  import: 'default',
});

/** The emblem drawn for a page or build slug, or `undefined` when none exists. */
export function emblemFor(slug: string): ImageMetadata | undefined {
  return files[`../assets/emblems/${slug}.svg`];
}

/** Slug of the guide a path points at: `/duelist-bleed-build/` -> `duelist-bleed-build`. */
export function slugOfPath(path: string): string {
  return path.split('/').filter(Boolean).at(0) ?? '';
}
