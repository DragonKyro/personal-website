import type { LucideIcon } from 'lucide-react';
import {
  Bird,
  Bomb,
  Castle,
  Club,
  Flag,
  Ghost,
  Heart,
  Hexagon,
  Layers,
  PartyPopper,
  Rocket,
  Spade,
  Squirrel,
  Swords,
  TrainFront,
  TreeDeciduous,
  TreePalm,
  VenetianMask,
} from 'lucide-react';

/**
 * Everything hosted on GitHub Pages under DragonKyro.
 *
 * This list is the curated source of truth (nice titles, icons, ordering). On top of it,
 * the site asks the GitHub API at runtime for any *other* repo with Pages enabled and
 * appends it automatically, so a newly deployed project shows up without editing this file.
 */

export interface HostedApp {
  /** Repo name; the URL defaults to https://dragonkyro.github.io/<repo>/ */
  repo: string;
  title: string;
  blurb: string;
  category: string;
  /** A Lucide icon, or a short text glyph. */
  icon?: LucideIcon;
  glyph?: string;
  /** Draw the icon filled rather than outlined. */
  solid?: boolean;
  /** 0–360, drives the icon gradient. */
  hue: number;
  /** 'offline' = Pages is enabled but nothing is served yet. Hidden until you delete this line. */
  status?: 'live' | 'offline';
  /** Override the default github.io URL (e.g. a custom domain). */
  url?: string;
  /** Keep it off the site without deleting the entry. */
  hidden?: boolean;
}

export const hostedApps: HostedApp[] = [
  {
    repo: 'ticket-to-ride',
    title: 'Ticket to Ride',
    blurb: 'Ticket to Ride, with every map.',
    category: 'Board games',
    icon: TrainFront,
    hue: 0,
    status: 'offline', // Hidden: Pages is on, but nothing has been deployed yet.
  },
  {
    repo: 'root',
    title: 'Root',
    blurb: 'Root and its expansions.',
    category: 'Board games',
    icon: Squirrel,
    hue: 30,
    status: 'offline', // Hidden: Pages is on, but nothing has been deployed yet.
  },
  {
    repo: 'catan',
    title: 'Catan',
    blurb: 'Settle, trade and build — base game plus expansions.',
    category: 'Board games',
    icon: Hexagon,
    hue: 28,
  },
  {
    repo: 'wingspan',
    title: 'Wingspan',
    blurb: 'The bird engine-builder, with Wyrmspan and Finspan variants.',
    category: 'Board games',
    icon: Bird,
    hue: 165,
  },
  {
    repo: 'Spirit-Island',
    title: 'Spirit Island',
    blurb: 'Solo Spirit Island, free in the browser.',
    category: 'Board games',
    icon: TreePalm,
    hue: 120,
  },
  {
    repo: 'ghost-stories',
    title: 'Ghost Stories',
    blurb: 'The co-op game of holding the village against the night.',
    category: 'Board games',
    icon: Ghost,
    hue: 250,
  },
  {
    repo: 'tractor',
    title: 'Tractor · 升级',
    blurb: 'Shengji, the trick-taking card game for four.',
    category: 'Cards & tiles',
    glyph: '升',
    hue: 352,
  },
  {
    repo: 'mahjong',
    title: 'Mahjong',
    blurb: 'Cantonese-style mahjong, tiles and all.',
    category: 'Cards & tiles',
    glyph: '中',
    hue: 8,
  },
  {
    repo: 'card-collecting',
    title: 'Card Collecting',
    blurb: 'Drafting and set-collection: Sushi Go, Sea Salt & Paper, 7 Wonders.',
    category: 'Cards & tiles',
    icon: Layers,
    hue: 200,
  },
  {
    repo: 'chaotic-games',
    title: 'Chaotic Games',
    blurb: 'Exploding Kittens, Unstable Unicorns, Here to Slay and friends.',
    category: 'Cards & tiles',
    icon: Bomb,
    hue: 300,
  },
  {
    repo: 'Bridge-Master',
    title: 'Bridge Master',
    blurb: '540 declarer-play deals against defenders who fight back.',
    category: 'Trainers',
    icon: Spade,
    solid: true,
    hue: 225,
  },
  {
    repo: 'Poker',
    title: 'Poker',
    blurb: 'GTO hold’em: preflop ranges and flop spots from its own solver.',
    category: 'Trainers',
    icon: Club,
    solid: true,
    hue: 50,
  },
  {
    repo: 'BlackJack',
    title: 'Blackjack',
    blurb: 'Basic strategy, Hi-Lo counting, bet spreads and a full table.',
    category: 'Trainers',
    glyph: '21',
    hue: 145,
  },
  {
    repo: 'turn-based-game',
    title: 'Gridfall',
    blurb: 'Advance Wars-style tactics with fog of war and online play.',
    category: 'Strategy',
    icon: Flag,
    hue: 105,
  },
  {
    repo: 'turn-based-game-personalized',
    title: 'Oath of Thorns',
    blurb: 'A Fire Emblem-style tactics RPG with a branching story.',
    category: 'Strategy',
    icon: Swords,
    hue: 15,
  },
  {
    repo: 'FTL',
    title: 'Helixfall',
    blurb: 'A story-driven starship roguelike, in the spirit of FTL.',
    category: 'Strategy',
    icon: Rocket,
    hue: 262,
  },
  {
    repo: 'tower-defense-game',
    title: 'Realmguard',
    blurb: 'A storybook tower defense: keep the realm’s beacons burning.',
    category: 'Strategy',
    icon: Castle,
    hue: 40,
  },
  {
    repo: 'social-deduction',
    title: 'Social Deduction',
    blurb: 'Werewolf, Avalon, Secret Hitler and Coup, with GTO-hunting sims.',
    category: 'Party',
    icon: VenetianMask,
    hue: 275,
  },
  {
    repo: 'party-games',
    title: 'Party Games',
    blurb: 'Fishbowl, Rank It, Sketch & Guess, Doodle Telephone and more.',
    category: 'Party',
    icon: PartyPopper,
    hue: 75,
  },
  {
    repo: 'dating-sim',
    title: 'Last Ferry',
    blurb: 'An AI dating game: say anything, and Gemini plays the islanders.',
    category: 'Experiments',
    icon: Heart,
    hue: 335,
  },
  {
    repo: 'family-tree',
    title: 'Family Tree',
    blurb: 'The Lui + Shum family tree.',
    category: 'Personal',
    icon: TreeDeciduous,
    hue: 95,
    hidden: true,
  },
];

/** Repos with Pages enabled that should never be auto-listed. */
export const excludedRepos = ['personal-website'];
