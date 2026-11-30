import raw from '../content/media.json';

/**
 * Resolves the image paths that Pages CMS writes into media.json to the real
 * image modules, so Astro can still optimise them (AVIF, responsive widths).
 *
 * Everything under src/assets is picked up at build time. The lookup is
 * deliberately forgiving about the shape of the path, because a path can be
 * written by Pages CMS, typed by hand, or pasted from somewhere else:
 *
 *   /src/assets/site/hero.jpg
 *   src/assets/site/hero.jpg
 *   ../../assets/site/hero.jpg
 *   site/hero.jpg
 *   hero.jpg
 *
 * all resolve to the same file.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpeg,jpg,png,webp,avif,gif,svg}',
  { eager: true },
);

/** Keyed by full path and by every meaningful suffix of it. */
const index = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(modules)) {
  const image = mod.default;
  index.set(path, image);
  index.set(path.replace(/^\//, ''), image);
  const afterAssets = path.split('/src/assets/')[1];
  if (afterAssets) {
    index.set(afterAssets, image);
    const fileName = afterAssets.split('/').pop();
    if (fileName && !index.has(fileName)) index.set(fileName, image);
  }
}

export type MediaKey = Exclude<keyof typeof raw, '_readme' | `${string}Alt`>;

export const media = raw;

/**
 * The image for a slot, or undefined when the owner has not set one.
 * Undefined is a normal state, not an error — Figure.astro renders a labelled
 * placeholder at the same size.
 */
export function image(key: MediaKey): ImageMetadata | undefined {
  return resolve((raw as Record<string, string>)[key]);
}

/**
 * Resolve any stored image path — from media.json, or from a `photo:` field in
 * a team or service entry. Undefined whenever nothing is set.
 */
export function resolve(value: string | undefined | null): ImageMetadata | undefined {
  if (!value || typeof value !== 'string') return undefined;

  const trimmed = value.trim();
  if (!trimmed || /^\[.*\]$/.test(trimmed)) return undefined;

  // Strip any leading ./ or ../ segments, then try progressively shorter tails.
  const cleaned = trimmed.replace(/^(\.\.?\/)+/, '');
  const candidates = [
    trimmed,
    cleaned,
    `/${cleaned}`,
    `/src/assets/${cleaned}`,
    cleaned.replace(/^src\/assets\//, ''),
    cleaned.split('/').pop() ?? '',
  ];

  for (const candidate of candidates) {
    const hit = index.get(candidate);
    if (hit) return hit;
  }
  return undefined;
}

/** True when the resolved asset is an SVG, which skips the image pipeline. */
export function isVector(img: ImageMetadata | undefined): boolean {
  return img?.format === 'svg';
}

/** Alt text for a slot. Empty is correct for a purely decorative image. */
export function alt(key: MediaKey): string {
  const value = (raw as Record<string, string>)[`${key}Alt`];
  if (!value || typeof value !== 'string') return '';
  const trimmed = value.trim();
  return /^\[.*\]$/.test(trimmed) ? '' : trimmed;
}
