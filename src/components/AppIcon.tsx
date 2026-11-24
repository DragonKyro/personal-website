import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Sparkles } from 'lucide-react';

/** Gradient "app icon" tile used by the launchpad, palette and project covers. */
export function AppIcon({
  icon: Icon,
  glyph,
  hue,
  solid = false,
  size = 44,
  className = '',
}: {
  icon?: LucideIcon;
  glyph?: string;
  hue: number;
  /** Fill the icon instead of stroking it — reads better for solid shapes like card suits. */
  solid?: boolean;
  size?: number;
  className?: string;
}) {
  const Fallback = Icon ?? Sparkles;
  return (
    <span className={`app-icon ${className}`} style={{ '--hue': hue, '--size': `${size}px` } as CSSProperties} aria-hidden>
      {glyph ? <span className="app-icon__glyph">{glyph}</span> : <Fallback strokeWidth={solid ? 1.25 : 1.75} fill={solid ? 'currentColor' : 'none'} />}
    </span>
  );
}
