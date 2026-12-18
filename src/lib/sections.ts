import { projects } from '../content.ts';

/** Page sections in order. Drives the nav and each section's "(01)" index. */
export const SECTIONS = [
  { id: 'experience', label: 'Experience' },
  ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
  { id: 'photos', label: 'Photos' },
  { id: 'contact', label: 'Contact' },
].map((section, i) => ({ ...section, index: String(i + 1).padStart(2, '0') }));

export const sectionIndex = (id: string) => SECTIONS.find((section) => section.id === id)?.index ?? '';
