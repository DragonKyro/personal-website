import { useEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hasFinePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** rAF-throttled pointer handler; the latest event wins. */
function throttled(fn: (e: PointerEvent) => void) {
  let frame = 0;
  let last: PointerEvent | null = null;
  const handler = (e: PointerEvent) => {
    last = e;
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (last) fn(last);
      });
  };
  return { handler, cancel: () => cancelAnimationFrame(frame) };
}

/** True once the element has scrolled into view (then stays true). */
export function useInView<T extends Element>(rootMargin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, inView] as const;
}

/** Glow radius on card borders, and the size of the .spotlight__blob it's scaled from. */
const GLOW_R = 224;
const BLOB_PX = 64;
const SPOTLIGHT_REACH = GLOW_R + 40;
const PARKED = 'translate3d(-9999px, -9999px, 0)';

/**
 * Cursor-following glow across a group of cards (see .spotlight in global.css). For every
 * `[data-spotlight]` card within reach, the glow inside its border ring is moved with a
 * transform, so nothing repaints. Only the hovered card gets --mx/--my, for its inner wash.
 * All rects are read before anything is written, so there's no layout thrash.
 */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !hasFinePointer()) return;
    const lit = new Set<HTMLElement>();
    const blobOf = (card: HTMLElement) => card.querySelector<HTMLElement>('.spotlight__blob');
    const park = (card: HTMLElement) => {
      const blob = blobOf(card);
      if (blob) blob.style.transform = PARKED;
      lit.delete(card);
    };
    const scale = (GLOW_R * 2) / BLOB_PX;
    const { handler, cancel } = throttled((e) => {
      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-spotlight]'));
      const rects = cards.map((el) => el.getBoundingClientRect()); // read phase
      const hovered = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-spotlight]') : null;
      cards.forEach((card, i) => {
        const r = rects[i];
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const near =
          x > -SPOTLIGHT_REACH && x < r.width + SPOTLIGHT_REACH && y > -SPOTLIGHT_REACH && y < r.height + SPOTLIGHT_REACH;
        if (near) {
          const blob = blobOf(card);
          if (blob) blob.style.transform = `translate3d(${x - GLOW_R}px, ${y - GLOW_R}px, 0) scale(${scale})`;
          lit.add(card);
        } else if (lit.has(card)) park(card);
        if (card === hovered) {
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
        }
      });
    });
    const onLeave = () => lit.forEach(park);
    root.addEventListener('pointermove', handler);
    root.addEventListener('pointerleave', onLeave);
    return () => {
      root.removeEventListener('pointermove', handler);
      root.removeEventListener('pointerleave', onLeave);
      cancel();
    };
  }, []);
  return ref;
}

/**
 * Subtle 3D tilt toward the cursor. Writes the transform directly (a CSS variable would
 * cascade a style recalc through the whole card on every move); CSS supplies the transition.
 */
export function useTilt<T extends HTMLElement>(maxDeg = 5) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const { handler, cancel } = throttled((e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg)`;
    });
    const reset = () => {
      cancel();
      el.style.transform = '';
    };
    el.addEventListener('pointermove', handler);
    el.addEventListener('pointerleave', reset);
    return () => {
      el.removeEventListener('pointermove', handler);
      el.removeEventListener('pointerleave', reset);
      cancel();
    };
  }, [maxDeg]);
  return ref;
}

/** Element drifts slightly toward the cursor while hovered. */
export function useMagnetic<T extends HTMLElement>(strength = 0.25) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const { handler, cancel } = throttled((e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${dx * strength}px ${dy * strength}px`;
    });
    const reset = () => {
      cancel();
      el.style.translate = '';
    };
    el.addEventListener('pointermove', handler);
    el.addEventListener('pointerleave', reset);
    return () => {
      el.removeEventListener('pointermove', handler);
      el.removeEventListener('pointerleave', reset);
      cancel();
    };
  }, [strength]);
  return ref;
}
