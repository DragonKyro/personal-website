import { useEffect, useRef } from 'react';
import { experience } from '../content/experience';
import { FileText } from 'lucide-react';
import { BASE, site } from '../content/site';
import { Reveal, SectionHeading } from './ui';
import './sections.css';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  // The timeline rail fills as you scroll; dots light up as the fill passes them.
  // All positions are read before anything is written, so this never forces a layout.
  useEffect(() => {
    const timeline = timelineRef.current;
    const fill = fillRef.current;
    if (!timeline || !fill) return;
    const items = Array.from(timeline.querySelectorAll<HTMLElement>('.timeline__item'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = timeline.getBoundingClientRect();
      const tops = items.map((item) => item.getBoundingClientRect().top);
      const line = innerHeight * 0.62;
      const progress = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
      fill.style.transform = `scaleY(${progress.toFixed(4)})`;
      items.forEach((item, i) => item.toggleAttribute('data-passed', tops[i] + 14 < line));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          index="04"
          label="Experience"
          title="Where I’ve been"
          action={
            site.resumeUrl && (
              <a className="link-arrow" href={/^https?:/.test(site.resumeUrl) ? site.resumeUrl : `${BASE}${site.resumeUrl}`}>
                <FileText /> Full résumé
              </a>
            )
          }
        />
        <div className="timeline" ref={timelineRef}>
          <span className="timeline__fill" ref={fillRef} aria-hidden />
          <ol className="timeline__list">
            {experience.map((item, i) => (
              <li key={`${item.org}-${item.period}`} className="timeline__item">
                <Reveal delay={i * 60} className="timeline__row">
                  <div className="timeline__period">{item.period}</div>
                  <div className="timeline__dot" aria-hidden />
                  <div className="timeline__body">
                    <h3 className="timeline__title">
                      {item.title}{' '}
                      <span className="timeline__org">
                        · {item.href ? <a href={item.href}>{item.org}</a> : item.org}
                      </span>
                    </h3>
                    {item.location && <p className="timeline__location">{item.location}</p>}
                    <p className="timeline__summary">{item.summary}</p>
                    {item.tags && (
                      <div className="timeline__tags">
                        {item.tags.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
