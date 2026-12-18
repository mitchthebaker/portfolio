// Everything the site says lives in this file. Edit here; the components just render it.
//
// Experience, education and toolkit come from Mitchel's August 2022 resume and the previous
// version of this site. Anything since then (marked TODO) still needs adding.
//
// In `statement` and `about`, *words in asterisks* are picked out in gold.

import avatar from './assets/pixel/avatar.png';
import lisbon from './assets/photos/lisbon.webp';
import goldenGate from './assets/photos/golden-gate.webp';
import pointReyes from './assets/photos/point-reyes.webp';
import lisbonPx1 from './assets/pixel/lisbon-1.png';
import lisbonPx2 from './assets/pixel/lisbon-2.png';
import goldenGatePx1 from './assets/pixel/golden-gate-1.png';
import goldenGatePx2 from './assets/pixel/golden-gate-2.png';
import pointReyesPx1 from './assets/pixel/point-reyes-1.png';
import pointReyesPx2 from './assets/pixel/point-reyes-2.png';
import firstDigitalShot from './assets/work/first-digital.webp';
import veevShot from './assets/work/veev.webp';
import heartbleedShot from './assets/work/heartbleed.webp';
import portfolioShot from './assets/projects/portfolio.webp';

export const profile = {
  name: 'Mitchel Baker',
  title: 'Software Engineer',
  discipline: 'Full-stack',
  location: 'San Francisco, CA',
  coordinates: '37.77° N, 122.42° W',
  timeZone: 'America/Los_Angeles',
  timeZoneLabel: 'SF',
  /** 40 × 40 pixel-art portrait, shown scaled up. */
  avatar,
  // TODO: your current address.
  email: 'TODO@mitchelbaker.com',
  statement:
    'Full-stack software engineer building web products end to end, from the *interface* to the API, database, and the pipeline that ships it.',
  about:
    "Hi, I'm Mitchel, a software engineer in San Francisco. My work is *full stack* by nature: intuitive interfaces, the business logic behind them, and the pipelines and servers that ship it all. Off the clock, I'm usually in the ocean or out exploring the Bay.",
};

export interface Job {
  company: string;
  role: string;
  /** Shown in the experience list. */
  period: string;
  /** Short form for the hero summary. */
  years: string;
  location?: string;
  type?: string;
  highlights: string[];
  stack: string[];
  url?: string;
  /** Screenshot shown beside the highlights. */
  image?: string;
}

// Most recent first. TODO: add any roles since August 2022, and update First Digital's end date.
export const work: Job[] = [
  {
    company: 'First Digital',
    role: 'Software Engineer',
    period: 'Apr 2022 — Present',
    years: '2022 — Now',
    type: 'Contract',
    highlights: [
      'Led the redesign of the First2UMedia website with modular, scalable React and TypeScript components.',
      'Rendered a Google Maps heatmap showing the intensity of geographic data across the United States.',
      'Set up DNS and CDN hosting through DigitalOcean’s App Platform.',
    ],
    stack: ['React', 'TypeScript', 'Material UI', 'Google Maps API', 'DigitalOcean', 'CI/CD'],
    image: firstDigitalShot,
  },
  {
    company: 'VEEV',
    role: 'Software Engineer',
    period: 'Oct 2019 — Oct 2020, May 2021',
    years: '2019 — 21',
    location: 'San Francisco, CA',
    highlights: [
      'Introduced new checkout functionality for an ecommerce platform where people browse events, groups and local merchants.',
      'Built payment intents with Stripe.js for an integrated, modern payment experience.',
    ],
    stack: ['JavaScript', 'jQuery', 'PHP', 'Laravel', 'PostgreSQL', 'Stripe'],
    image: veevShot,
  },
  {
    company: 'Heartbleed',
    role: 'Software Developer Intern',
    period: 'Apr 2019 — Oct 2019',
    years: '2019',
    location: 'Remote',
    highlights: [
      'Built in-game mechanics for an online trading card game: playing cards to the battlefield, managing the deck and the graveyard.',
      'Improved the live chat where players talk to opponents or enter game commands.',
      'Worked through GitHub code reviews and planned features in Trello.',
    ],
    stack: ['JavaScript', 'jQuery', 'Node.js', 'Socket.io'],
    image: heartbleedShot,
  },
];

export const education = {
  degree: 'B.S. Computer Science',
  school: 'San Francisco State University',
  period: 'Aug 2017 — Dec 2021',
  note: 'Cum Laude',
};

export const toolkit = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Node.js', 'PHP', 'SQL', 'Shell'] },
  { label: 'Frameworks', items: ['React', 'Redux', 'Express', 'Laravel', 'GraphQL / Apollo'] },
  { label: 'Cloud & DevOps', items: ['AWS (EC2, RDS, S3, CodePipeline)', 'Docker', 'Nginx', 'DigitalOcean', 'CI/CD'] },
  { label: 'Testing', items: ['React Testing Library', 'Enzyme'] },
];

export interface Project {
  name: string;
  description: string;
  tags: string[];
  year: string;
  url?: string;
  /** Screenshot shown on the project card. */
  image?: string;
}

// TODO: add recent projects. Ones hosted on their own subdomain can link straight there.
// If this list is empty, the Projects section and its nav link are hidden.
export const projects: Project[] = [
  {
    name: 'mitchelbaker.com',
    description: 'This site. Static React and TypeScript on Vite, deployed to Cloudflare Pages.',
    tags: ['React', 'TypeScript', 'Vite', 'Cloudflare'],
    year: '2026',
    url: 'https://github.com/mitchthebaker/portfolio',
    image: portfolioShot,
  },
];

export interface Photo {
  src: string;
  alt: string;
  place: string;
  region: string;
  width: number;
  height: number;
  /** Two low-resolution copies (coarsest first) the photo sharpens through as it scrolls in. */
  pixel?: [string, string];
  /** From the original file's EXIF data. */
  date?: string;
  settings?: string[];
}

export const camera = 'Canon EOS Rebel T6';

export const photos: Photo[] = [
  {
    src: goldenGate,
    alt: 'Pelicans flying over the bay toward the Golden Gate Bridge, framed by a cypress tree',
    place: 'Golden Gate',
    region: 'San Francisco',
    width: 1600,
    height: 1067,
    pixel: [goldenGatePx1, goldenGatePx2],
    date: 'Aug 2019',
    settings: ['75mm', 'f/6.3', '1/80s', 'ISO 100'],
  },
  {
    src: lisbon,
    alt: 'Roofless gothic arches of a ruined church in Lisbon, lit by afternoon sun',
    place: 'Lisbon',
    region: 'Portugal',
    width: 1600,
    height: 1067,
    pixel: [lisbonPx1, lisbonPx2],
    date: 'Feb 2019',
    settings: ['50mm', '1/100s', 'ISO 100'],
  },
  {
    src: pointReyes,
    alt: 'Waves rolling onto a long misty beach with hills beyond',
    place: 'Point Reyes',
    region: 'California',
    width: 893,
    height: 596,
    pixel: [pointReyesPx1, pointReyesPx2],
  },
];

// Set this once photos.mitchelbaker.com exists to show a "see all" link.
export const photosUrl: string | undefined = undefined;

export interface Link {
  label: string;
  href: string;
}

export const links: Link[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mitchel-baker-146768146/' },
  { label: 'GitHub', href: 'https://github.com/mitchthebaker' },
];
