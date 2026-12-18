// Everything the site says lives in this file. Edit here; the components just render it.
// Entries marked TODO are placeholders. Replace them before merging to main.
//
// In `statement` and `about`: *words in asterisks* render in the italic serif,
// and {avatar} drops your portrait inline.

import avatar from './assets/avatar.webp';
import lisbon from './assets/photos/lisbon.webp';
import goldenGate from './assets/photos/golden-gate.webp';
import pointReyes from './assets/photos/point-reyes.webp';
import portfolioShot from './assets/projects/portfolio.webp';

export const profile = {
  name: 'Mitchel Baker',
  roles: ['Software Engineer', 'Photographer'],
  location: 'San Francisco, CA',
  coordinates: '37.77° N, 122.42° W',
  timeZone: 'America/Los_Angeles',
  timeZoneLabel: 'SF',
  camera: 'Canon EOS Rebel T6',
  avatar,
  // TODO: your real address.
  email: 'TODO@mitchelbaker.com',
  // TODO: make these yours.
  statement: 'Software engineer building for the web, and a *photographer* when the light is good.',
  about:
    "Hi, I'm Mitchel {avatar} — a software engineer in San Francisco who likes building things for the web that feel *fast and considered.* Away from the keyboard, I'm usually out *chasing light* with a camera.",
};

export interface Job {
  company: string;
  role: string;
  period: string;
  summary: string;
  url?: string;
}

// TODO: replace with real roles, most recent first.
export const work: Job[] = [
  {
    company: 'Company name',
    role: 'Software Engineer',
    period: '20XX — Now',
    summary: 'One or two sentences about what you build there and the impact it has.',
  },
  {
    company: 'Previous company',
    role: 'Role',
    period: '20XX — 20XX',
    summary: 'One or two sentences about what you worked on.',
  },
];

export interface Project {
  name: string;
  description: string;
  tags: string[];
  year: string;
  url?: string;
  /** Shown floating next to the cursor when the row is hovered. */
  image?: string;
}

export const projects: Project[] = [
  {
    name: 'mitchelbaker.com',
    description: 'This site. Static React + Vite, deployed on Cloudflare Pages.',
    tags: ['React', 'TypeScript', 'Vite'],
    year: '2026',
    url: 'https://github.com/mitchthebaker/portfolio',
    image: portfolioShot,
  },
  // TODO: add real projects. Ones hosted on their own subdomain can link straight there.
  {
    name: 'Project name',
    description: 'What it is and what is interesting about how it works.',
    tags: ['Tag', 'Tag'],
    year: '20XX',
  },
];

export interface Photo {
  src: string;
  alt: string;
  place: string;
  region: string;
  width: number;
  height: number;
  /** From the original file's EXIF data. */
  date?: string;
  settings?: string[];
}

export const photos: Photo[] = [
  {
    src: goldenGate,
    alt: 'Pelicans flying over the bay toward the Golden Gate Bridge, framed by a cypress tree',
    place: 'Golden Gate',
    region: 'San Francisco',
    width: 1600,
    height: 1067,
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
  },
];

// Set this once photos.mitchelbaker.com exists to show a "see all" link.
export const photosUrl: string | undefined = undefined;

export interface Link {
  label: string;
  href: string;
}

export const links: Link[] = [
  { label: 'GitHub', href: 'https://github.com/mitchthebaker' },
  // TODO: fill in or delete.
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/TODO' },
];
