/**
 * Everything personal about the site lives in this folder.
 *
 * Privacy: no phone number or street address anywhere on the site, and the email address
 * never appears whole — not here, not in the built JS, not in the page — because spam
 * scrapers look for "name@domain". See `email` below.
 */

export type SocialIcon = 'github' | 'linkedin' | 'mail' | 'resume';

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export interface SiteConfig {
  name: string;
  initials: string;
  githubUser: string;
  /** Work-in-progress bar across the top of every page. Set to null to remove it. */
  wipBanner: string | null;
  /** Small pill above your name. Set to null to hide it. */
  status: string | null;
  /** Hero line, followed by one of `rotatingWords`. */
  headline: string;
  rotatingWords: string[];
  intro: string;
  about: string[];
  facts: { label: string; value: string }[];
  now: string[];
  /** Month the "Now" list was last touched, e.g. "Nov 2026". */
  nowUpdated: string;
  /** Line under the contact heading. */
  contact: string;
  /**
   * Kept in two pieces on purpose. They're only joined (by `emailAddress()`) when a visitor
   * clicks "Say hello" or "Copy email", so bots reading the source or the page never see it.
   */
  email: { user: string; domain: string };
  /**
   * Path to a PDF in /public (e.g. "resume.pdf") or a full URL. null hides it.
   * If you add one, export a copy without your phone number and street address.
   */
  resumeUrl: string | null;
  /** Path to an image in /public (e.g. "portrait.jpg"). null shows a monogram instead. */
  portrait: string | null;
  /** Small square photo on the Contact card (path in /public). null hides it. */
  avatar: string | null;
  socials: SocialLink[];
}

export const site: SiteConfig = {
  name: 'Kyle Lui',
  initials: 'KL',
  githubUser: 'DragonKyro',

  wipBanner: 'This site is still being built — a few pieces are placeholder.',

  status: 'Currently building a shelf of browser board games',

  headline: 'Quant trader who builds',
  rotatingWords: ['board games.', 'game AIs.', 'poker solvers.', 'weekend side quests.'],

  intro:
    'I trade fixed income relative value at DRW in New York. Off the desk, I build browser versions of the games I play with friends — and the bots and solvers to go with them.',

  about: [
    'By day I’m an Associate Portfolio Manager at DRW, where I backtest and trade fixed income relative value across rates, FX and commodities. Before that I studied EECS, Statistics and Applied Math at UC Berkeley, and wrote software at GoDaddy, the National Security Innovation Network and Princeton Plasma Physics Lab.',
    'The rest of this site is the other half of my brain. I build browser versions of the board and card games I play with friends — Catan, Mahjong, Tractor, Spirit Island — plus trainers for bridge, poker and blackjack, and bots good enough to play against when nobody else is around.',
  ],

  facts: [
    { label: 'Based in', value: 'New York area' },
    { label: 'Day job', value: 'Associate PM · DRW' },
    { label: 'Studied', value: 'EECS, Stats & Applied Math · Berkeley' },
    { label: 'Taught', value: 'CS 70 · Discrete Math & Probability' },
  ],

  now: [
    'Solving poker spots with my own CFR solver',
    'Teaching bots to play social deduction games well',
    'Writing campaigns for two tactics games, Gridfall and Oath of Thorns',
  ],
  nowUpdated: 'Nov 2026',

  contact:
    'Want to talk games, trading or side projects? Email is the fastest way to reach me, or find me on LinkedIn.',
  email: { user: 'kyle31412', domain: 'gmail.com' },
  resumeUrl: null,
  // Web copies with all metadata (incl. GPS) stripped — never commit the camera originals.
  portrait: 'images/portrait.webp',
  avatar: 'images/avatar.webp',

  socials: [
    { label: 'GitHub', href: 'https://github.com/DragonKyro', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kyle-lui-bb7168192/', icon: 'linkedin' },
  ],
};

/** Joins the address at the moment it's needed (on click), never at build or render time. */
export const emailAddress = () => [site.email.user, site.email.domain].join('@');

/** Sections on the home page, in order. Used by the nav and the command palette. */
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'launchpad', label: 'Launchpad' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const BASE = import.meta.env.BASE_URL;
export const APPS_PAGE = `${BASE}apps/`;
export const PHOTOS_PAGE = `${BASE}photos/`;

/** A path in /public (e.g. "images/portrait.webp") → URL under the base path. Full URLs pass through. */
export const assetUrl = (p: string) => (/^https?:/.test(p) ? p : `${BASE}${p}`);
