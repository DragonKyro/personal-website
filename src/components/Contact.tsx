import { useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { assetUrl, emailAddress, site } from '../content/site';
import { useMagnetic } from '../lib/motion';
import { useToast } from '../shell/Shell';
import { Reveal, SocialGlyph } from './ui';
import './sections.css';

/**
 * The email address is never in the page until a visitor clicks: "Say hello" builds the
 * mailto link on click, and "Copy email" copies it and only then shows it on the button.
 * Scrapers reading the HTML (or the JS bundle) never see a whole address.
 */
export function Contact() {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState<string | null>(null);
  const timer = useRef<number>(undefined);
  const mailRef = useMagnetic<HTMLButtonElement>(0.2);

  const sayHello = () => {
    location.href = `mailto:${emailAddress()}`;
  };

  const copy = async () => {
    const address = emailAddress();
    setRevealed(address);
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      toast('Email copied to clipboard');
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is now shown on the button instead */
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact__card">
          <div className="contact__glow" aria-hidden />
          {site.avatar && (
            <img className="contact__avatar" src={assetUrl(site.avatar)} alt={site.name} width={76} height={76} loading="lazy" />
          )}
          <div className="eyebrow">
            <span className="eyebrow__index">05</span>
            Contact
          </div>
          <h2 className="contact__title">
            Let’s make something <span className="gradient-text">fun.</span>
          </h2>
          <p className="contact__text">{site.contact}</p>

          <div className="contact__actions">
            <button ref={mailRef} type="button" className="btn btn--primary" onClick={sayHello}>
              <Mail /> Say hello
            </button>
            <button type="button" className="btn btn--ghost contact__copy" onClick={copy} data-copied={copied}>
              <span className="contact__copy-icons" aria-hidden>
                <Copy />
                <Check />
              </span>
              {revealed ?? 'Copy email'}
            </button>
          </div>

          <ul className="contact__socials">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="icon-btn" aria-label={s.label} title={s.label}>
                  <SocialGlyph icon={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
