/** Timeline on the home page, newest first, education last. From the résumé. */

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  href?: string;
  location?: string;
  summary: string;
  tags?: string[];
}

export const experience: TimelineItem[] = [
  {
    period: '2022 — Now',
    title: 'Associate Portfolio Manager',
    org: 'DRW',
    location: 'New York, NY',
    summary:
      'Backtest and trade fixed income relative value: carry strategies in G3 swaps, basis and cross-currency basis swaps and FX; seasonal cash and swap-spread trades around auctions and data releases; mean reversion in Treasury and ETF basis; momentum in commodity futures.',
    tags: ['Rates', 'Swaps', 'FX', 'Commodities'],
  },
  {
    period: 'Summer 2021',
    title: 'Software Development Engineer Intern',
    org: 'GoDaddy',
    location: 'Remote',
    summary:
      'Built, tested and shipped merchandising packages to the main GoDaddy site, and migrated NuGet packages and libraries from Artifactory to AWS.',
    tags: ['.NET', 'AWS'],
  },
  {
    period: 'Summer 2020',
    title: 'Software Engineer Intern',
    org: 'National Security Innovation Network',
    location: 'Remote',
    summary:
      'Built an iOS app in SwiftUI that trains soldiers to identify combat vehicles, with AR and 3D vehicle views, plus a React web version backed by Firebase.',
    tags: ['SwiftUI', 'React', 'Firebase'],
  },
  {
    period: '2019',
    title: 'Computational Scientist',
    org: 'Princeton Plasma Physics Laboratory',
    location: 'Princeton, NJ',
    summary:
      'Turned large raw simulation files into 3D plasma visualizations in Python, animated them with VisIt, Blender and ParaView, and brought them into AR on HoloLens.',
    tags: ['Python', 'Unity', 'HoloLens'],
  },
  {
    period: 'Class of 2023',
    title: 'B.S. EECS · B.A. Statistics · B.A. Applied Mathematics',
    org: 'UC Berkeley',
    summary:
      'GPA 3.96. Two years as a CS 70 teaching assistant; VR/AR drone-control interfaces for the open-source ISAACS project at Extended Reality @ Berkeley; data-consulting projects as a project manager at the Student Association for Applied Statistics.',
    tags: ['CS 70 TA', 'XR @ Berkeley', 'Applied Statistics'],
  },
];
