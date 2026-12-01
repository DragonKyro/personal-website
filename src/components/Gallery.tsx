import { type CSSProperties, type Dispatch, type SetStateAction, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageIcon, MapPin, UtensilsCrossed, X } from 'lucide-react';
import { type Photo, type PhotoCategory, categoryLabel, formatTaken, photos } from '../content/photos';
import { assetUrl } from '../content/site';
import { useInView } from '../lib/motion';
import { Reveal } from './ui';
import './Gallery.css';

type Filter = 'all' | PhotoCategory;

/** Masonry grid of food & travel photos, with a full-screen viewer. */
export function Gallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);
  const visible = useMemo(() => (filter === 'all' ? photos : photos.filter((p) => p.category === filter)), [filter]);

  const counts = useMemo(() => {
    const food = photos.filter((p) => p.category === 'food').length;
    const places = new Set(photos.filter((p) => p.category === 'travel' && p.place).map((p) => p.place)).size;
    return { all: photos.length, travel: photos.length - food, food, places };
  }, []);

  const filters: [Filter, string, number][] = [
    ['all', 'All', counts.all],
    ['travel', 'Travel', counts.travel],
    ['food', 'Food', counts.food],
  ];

  return (
    <section className="section gallery">
      <div className="container">
        <Reveal className="gallery__head">
          <h1 className="gallery__title">Food &amp; Travel</h1>
          <p className="gallery__desc">Places I’ve been, and what I ate there.</p>
          {photos.length > 0 && (
            <p className="gallery__stats">
              {[
                counts.places > 0 && `${counts.places} ${counts.places === 1 ? 'place' : 'places'}`,
                counts.food > 0 && `${counts.food} ${counts.food === 1 ? 'dish' : 'dishes'}`,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
        </Reveal>

        {photos.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <Reveal delay={80} className="chips gallery__filters">
              {filters.map(([id, label, count]) => (
                <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                  {label}
                  <span className="chip__count">{count}</span>
                </button>
              ))}
            </Reveal>
            <Masonry key={filter} photos={visible} onOpen={setOpen} />
          </>
        )}
      </div>
      <Lightbox photos={visible} index={open} setIndex={setOpen} />
    </section>
  );
}

/** Column count from the container's width. */
function useColumns<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setCols(w >= 900 ? 3 : w >= 520 ? 2 : 1);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, cols] as const;
}

/**
 * Photos are dealt left-to-right into the shortest column, using their known aspect ratios,
 * so the grid reads in order (unlike CSS columns) and never needs to measure images.
 */
function Masonry({ photos, onOpen }: { photos: Photo[]; onOpen: (i: number) => void }) {
  const [ref, cols] = useColumns<HTMLDivElement>();
  const [inViewRef, inView] = useInView<HTMLDivElement>('0px 0px -5% 0px');
  const columns = useMemo(() => {
    const out: { photo: Photo; index: number }[][] = Array.from({ length: cols }, () => []);
    const heights = new Array(cols).fill(0);
    photos.forEach((photo, index) => {
      const c = heights.indexOf(Math.min(...heights));
      out[c].push({ photo, index });
      heights[c] += photo.height / photo.width;
    });
    return out;
  }, [photos, cols]);

  return (
    <div ref={ref}>
      <div ref={inViewRef} className={`gallery__grid ${inView ? 'is-in' : ''}`} style={{ '--cols': cols } as CSSProperties}>
        {columns.map((column, c) => (
          <div key={c} className="gallery__col">
            {column.map(({ photo, index }) => (
              <PhotoTile key={photo.id} photo={photo} index={index} onOpen={() => onOpen(index)} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const describe = (p: Photo) => [p.caption, p.place].filter(Boolean).join(' — ') || categoryLabel[p.category];

function PhotoTile({ photo, index, onOpen }: { photo: Photo; index: number; onOpen: () => void }) {
  const Icon = photo.category === 'food' ? UtensilsCrossed : MapPin;
  return (
    <button
      type="button"
      className="photo"
      style={{ '--i': Math.min(index, 12), aspectRatio: `${photo.width} / ${photo.height}` } as CSSProperties}
      onClick={onOpen}
      aria-label={`Open photo: ${describe(photo)}`}
    >
      <img src={assetUrl(photo.thumb)} width={photo.width} height={photo.height} alt="" loading="lazy" decoding="async" />
      {photo.caption && <span className="photo__caption">{photo.caption}</span>}
      <span className="photo__label">
        <Icon aria-hidden />
        {photo.place ?? categoryLabel[photo.category]}
      </span>
    </button>
  );
}

function Lightbox({
  photos,
  index,
  setIndex,
}: {
  photos: Photo[];
  index: number | null;
  setIndex: Dispatch<SetStateAction<number | null>>;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);
  const photo = index === null ? null : photos[index];
  const many = photos.length > 1;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (photo && !dialog.open) dialog.showModal();
    else if (!photo && dialog.open) dialog.close();
  }, [photo]);

  // Warm up the neighbours so arrowing through feels instant.
  useEffect(() => {
    if (index === null || !many) return;
    for (const j of [index - 1, index + 1]) {
      const p = photos[(j + photos.length) % photos.length];
      new Image().src = assetUrl(p.src);
    }
  }, [index, photos, many]);

  const step = (dir: number) => setIndex((i) => (i === null ? null : (i + dir + photos.length) % photos.length));

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={() => setIndex(null)}
      onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' && many) step(1);
        else if (e.key === 'ArrowLeft' && many) step(-1);
      }}
      onPointerDown={(e) => (swipe.current = e.clientX)}
      onPointerUp={(e) => {
        if (swipe.current === null || !many) return;
        const dx = e.clientX - swipe.current;
        swipe.current = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}
    >
      {photo && (
        <figure className="lightbox__figure">
          <img
            key={photo.id}
            className="lightbox__img"
            src={assetUrl(photo.src)}
            width={photo.width}
            height={photo.height}
            alt={describe(photo)}
            draggable={false}
          />
          <figcaption className="lightbox__caption">
            {photo.place && <span className="lightbox__place">{photo.place}</span>}
            {photo.caption && <span>{photo.caption}</span>}
            <span className="lightbox__meta">
              {[formatTaken(photo.taken), many && `${(index ?? 0) + 1} / ${photos.length}`].filter(Boolean).join(' · ')}
            </span>
          </figcaption>
        </figure>
      )}
      <button type="button" className="lightbox__btn lightbox__close" onClick={() => setIndex(null)} aria-label="Close">
        <X />
      </button>
      {many && (
        <>
          <button type="button" className="lightbox__btn lightbox__prev" onClick={() => step(-1)} aria-label="Previous photo">
            <ChevronLeft />
          </button>
          <button type="button" className="lightbox__btn lightbox__next" onClick={() => step(1)} aria-label="Next photo">
            <ChevronRight />
          </button>
        </>
      )}
    </dialog>
  );
}

function EmptyState() {
  return (
    <Reveal delay={80} className="gallery__empty">
      <ImageIcon aria-hidden />
      <p>Photos are on their way.</p>
      {import.meta.env.DEV && (
        <p className="gallery__dev">
          Dev only: drop photos into <code>photo-inbox/travel/&lt;Place&gt;/</code> or <code>photo-inbox/food/</code>, then run{' '}
          <code>npm run photos</code>.
        </p>
      )}
    </Reveal>
  );
}
