import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BASE } from '../content/site';
import { Footer } from './Footer';
import { Brand, PaletteButton, ThemeToggle } from './ui';
import './Nav.css';
import './PageHeader.css';

/** Layout for the standalone pages (/apps/, /photos/): sticky header, main, footer. */
export function SubPage({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="page-header">
        <div className="container page-header__inner">
          <Brand />
          <nav className="page-header__actions" aria-label="Site">
            <a href={BASE} className="link-arrow">
              <ArrowLeft /> Home
            </a>
            <PaletteButton compact />
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="page-main">{children}</main>
      <Footer />
    </>
  );
}
