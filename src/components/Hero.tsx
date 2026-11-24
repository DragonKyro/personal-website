import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { ArrowDown, Rocket } from 'lucide-react';
import { APPS_PAGE, site } from '../content/site';
import { hasFinePointer, prefersReducedMotion, useMagnetic } from '../lib/motion';
import { modKey } from '../lib/text';
import { useSeason } from '../shell/Shell';
import { SeasonalEffect } from './SeasonalEffect';
import './Hero.css';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** Radius of the cursor spotlight on the dot grid; matches .hero__lit in Hero.css. */
const LIT_R = 220;

export function Hero() {
  const { season } = useSeason();
  const heroRef = useRef<HTMLElement>(null);
  const litRef = useRef<HTMLDivElement>(null);
  const litDotsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.2);
  const status = season?.greeting ?? site.status;

  // Light up the dot grid around the cursor. Rather than repainting a full-screen mask on
  // every move, a small window (with its own static mask) follows the cursor and its dots
  // layer counter-moves to stay aligned with the grid. Both are transforms, so nothing repaints.
  useEffect(() => {
    const hero = heroRef.current;
    const lit = litRef.current;
    const dots = litDotsRef.current;
    if (!hero || !lit || !dots || !hasFinePointer()) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    let onScreen = true;
    const update = () => {
      frame = 0;
      if (!last) return;
      const r = hero.getBoundingClientRect();
      const x = last.clientX - r.left;
      const y = last.clientY - r.top;
      lit.style.transform = `translate3d(${x - LIT_R}px, ${y - LIT_R}px, 0)`;
      dots.style.transform = `translate3d(${LIT_R - x}px, ${LIT_R - y}px, 0)`;
      if (!hero.dataset.pointer) hero.dataset.pointer = 'on';
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (onScreen && !frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => delete hero.dataset.pointer;
    const io = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting));
    io.observe(hero);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="top" className="hero" ref={heroRef}>
      <div className="hero__bg" aria-hidden>
        <div className="hero__aurora hero__aurora--a" />
        <div className="hero__aurora hero__aurora--b" />
        <div className="hero__grid" />
        <div className="hero__lit" ref={litRef}>
          <div className="hero__lit-dots" ref={litDotsRef} />
        </div>
        {season && <SeasonalEffect key={season.id} effect={season.effect} />}
      </div>

      <div className="container hero__inner">
        {status && (
          <p className="hero__status hero-in" style={delay(0)}>
            <span className="hero__status-dot" />
            {status}
          </p>
        )}

        <h1 className="hero__name" aria-label={site.name}>
          <WavyText text={site.name} />
        </h1>

        <p className="hero__headline hero-in" style={delay(480)}>
          {site.headline} <RotatingWords words={site.rotatingWords} />
        </p>

        <p className="hero__intro hero-in" style={delay(580)}>
          {site.intro}
        </p>

        <div className="hero__ctas hero-in" style={delay(680)}>
          <a ref={ctaRef} href="#work" className="btn btn--primary">
            View my work <ArrowDown className="icon-nudge-down" />
          </a>
          <a href={APPS_PAGE} className="btn btn--ghost">
            <Rocket /> Launchpad
          </a>
        </div>

        <p className="hero__hint hero-in" style={delay(820)}>
          or press <kbd>{modKey}</kbd> <kbd>K</kbd> to jump anywhere
        </p>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  );
}

/** Letters rise in on load, and ripple when hovered. */
function WavyText({ text }: { text: string }) {
  let i = 0;
  return (
    <span aria-hidden>
      {text.split(' ').map((word, w) => (
        <span key={w}>
          {w > 0 && ' '}
          <span className="hero__word">
            {[...word].map((ch) => {
              const idx = i++;
              return (
                <span key={idx} className="hero__letter" style={{ '--i': idx } as CSSProperties}>
                  {ch}
                </span>
              );
            })}
          </span>
        </span>
      ))}
    </span>
  );
}

function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (words.length < 2 || prefersReducedMotion()) return;
    const id = window.setInterval(() => setIndex((n) => (n + 1) % words.length), 2600);
    return () => window.clearInterval(id);
  }, [words.length]);

  const prev = (index - 1 + words.length) % words.length;
  return (
    <span className="rotator">
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden
          className={`rotator__word gradient-text ${i === index ? 'is-active' : ''} ${i === prev && words.length > 1 ? 'is-prev' : ''}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
