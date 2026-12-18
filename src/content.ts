// Everything the site says lives in this file. Edit here; the components just render it.
// Entries marked TODO are placeholders — replace them before merging to main.

import lisbon from './assets/photos/lisbon.webp';
import goldenGate from './assets/photos/golden-gate.webp';
import pointReyes from './assets/photos/point-reyes.webp';

export const profile = {
  name: 'Mitchel Baker',
  title: 'Software Engineer',
  location: 'San Francisco, CA',
  // TODO: make this yours.
  intro:
    "I'm a software engineer in San Francisco who likes building for the web — and spending the rest of my time behind a camera.",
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
    period: '20XX — Present',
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
  url?: string;
}

export const projects: Project[] = [
  {
    name: 'mitchelbaker.com',
    description: 'This site. A static React app built with Vite and deployed on Cloudflare Pages.',
    tags: ['React', 'TypeScript', 'Vite', 'Cloudflare Pages'],
    url: 'https://github.com/mitchthebaker/portfolio',
  },
  // TODO: add real projects. Ones hosted on their own subdomain can link straight there.
  {
    name: 'Project name',
    description: 'What it is, why you built it, and what is interesting about how it works.',
    tags: ['Tag', 'Tag'],
  },
];

export interface Photo {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const photos: Photo[] = [
  {
    src: lisbon,
    alt: 'Roofless gothic arches of a ruined church in Lisbon, lit by afternoon sun',
    caption: 'Lisbon, Portugal',
    width: 1600,
    height: 1067,
  },
  {
    src: goldenGate,
    alt: 'Pelicans flying over the bay toward the Golden Gate Bridge, framed by a cypress tree',
    caption: 'Golden Gate, San Francisco',
    width: 1600,
    height: 1067,
  },
  {
    src: pointReyes,
    alt: 'Waves rolling onto a long misty beach with hills beyond',
    caption: 'Point Reyes, California',
    width: 893,
    height: 596,
  },
];

// Set this once photos.mitchelbaker.com exists to show a "see more" link.
export const photosUrl: string | undefined = undefined;

export interface Link {
  label: string;
  href: string;
  handle: string;
}

export const links: Link[] = [
  { label: 'GitHub', href: 'https://github.com/mitchthebaker', handle: '@mitchthebaker' },
  // TODO: fill in or delete.
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/TODO', handle: 'in/TODO' },
  { label: 'Email', href: 'mailto:TODO@mitchelbaker.com', handle: 'TODO@mitchelbaker.com' },
];
