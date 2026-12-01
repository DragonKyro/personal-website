import data from './photos.json';

/**
 * Food & travel photos. `photos.json` is written by `npm run photos` (scripts/add_photos.py),
 * which strips GPS and all other metadata. You can edit it by hand: add a `caption`, fix a
 * `place`, set `"hidden": true`, or reorder entries (it's kept newest-first).
 */

export type PhotoCategory = 'travel' | 'food';

export interface Photo {
  id: string;
  category: PhotoCategory;
  /** From the inbox folder name, e.g. "Porto, Portugal". */
  place?: string;
  caption?: string;
  /** "YYYY-MM" — month only, on purpose. */
  taken?: string;
  /** 1600px version for the viewer, and an 800px one for the grid. Paths in /public. */
  src: string;
  thumb: string;
  width: number;
  height: number;
  hidden?: boolean;
}

export const photos = (data as Photo[]).filter((p) => !p.hidden);

export const categoryLabel: Record<PhotoCategory, string> = { travel: 'Travel', food: 'Food' };

export function formatTaken(taken?: string) {
  if (!taken) return '';
  const [y, m] = taken.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en', { month: 'short', year: 'numeric' });
}
