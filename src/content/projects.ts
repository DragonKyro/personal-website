import type { LucideIcon } from 'lucide-react';
import { Bot, ChartSpline, Drone, Sigma, SquareTerminal } from 'lucide-react';

/**
 * "Selected work" on the home page: research, coursework and side projects.
 * Don't repeat anything from the Launchpad (content/apps.ts); the games live there.
 *
 * The first project gets the large tile. Five projects fills the grid neatly; four or six also work.
 */

export interface Project {
  title: string;
  summary: string;
  tags: string[];
  year: string;
  live?: string;
  source?: string;
  /** Screenshot in /public (e.g. "work/isaacs.webp"). Without one, a generated cover is used. */
  image?: string;
  /** Generated cover: an icon on a gradient. */
  cover: { icon: LucideIcon; hue: number; solid?: boolean };
}

const gh = (repo: string) => `https://github.com/DragonKyro/${repo}`;

export const projects: Project[] = [
  {
    title: 'ISAACS',
    summary:
      'VR/AR interfaces for flying drones remotely, built for the open-source ISAACS project at Extended Reality @ Berkeley — plus a server that streams drone and radiation-sensor data into VR, in collaboration with Lawrence Berkeley National Lab.',
    tags: ['VR/AR', 'Drones', 'Research'],
    year: '2019–22',
    source: gh('ISAACS-Search'),
    cover: { icon: Drone, hue: 185 },
  },
  {
    title: 'Jenga-Stacking Robot',
    summary: 'EECS 106A final project: path planning and joint control for a robot arm that builds a Jenga tower.',
    tags: ['Robotics', 'Path planning'],
    year: '2022',
    source: gh('eecs106a-final-project'),
    cover: { icon: Bot, hue: 30 },
  },
  {
    title: 'Data Consulting',
    summary:
      'For the Student Association for Applied Statistics: produce-price forecasting with Prophet for Produce Pay, survival analysis of customer retention for byHumankind, and lectures, workshops and a Kaggle competition.',
    tags: ['Time series', 'Survival analysis'],
    year: '2020–22',
    source: gh('Fall_2022_SAAS_ED_Materials'),
    cover: { icon: ChartSpline, hue: 150 },
  },
  {
    title: 'Math Competition Archive',
    summary: 'AMC 8, AMC 10, AMC 12 and AIME problems with worked solutions, organised so you can practise by exam or by topic.',
    tags: ['Math', 'Python'],
    year: '2026',
    source: gh('Math-Competition'),
    cover: { icon: Sigma, hue: 280 },
  },
  {
    title: 'OverTheWire Writeups',
    summary:
      'Beginner-friendly, step-by-step writeups for every level of the OverTheWire wargames: Linux, web security, binaries and classical crypto.',
    tags: ['Security', 'Linux'],
    year: '2026',
    source: gh('OverTheWire'),
    cover: { icon: SquareTerminal, hue: 120 },
  },
];
