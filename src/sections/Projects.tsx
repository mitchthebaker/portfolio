import { useRef, useState } from 'react';
import SectionHeader from '../components/SectionHeader.tsx';
import { sectionIndex } from '../lib/sections.ts';
import ArrowIcon from '../components/ArrowIcon.tsx';
import SplitChars from '../components/SplitChars.tsx';
import CursorPreview from '../components/CursorPreview.tsx';
import { projects, type Project } from '../content.ts';

const pad = (n: number) => String(n).padStart(2, '0');

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const body = (
    <>
      <span className="project__index label">({pad(index + 1)})</span>
      <span className="project__name">
        <span className="visually-hidden">{project.name}</span>
        <SplitChars text={project.name} />
      </span>
      <span className="project__meta">
        <span className="project__description">{project.description}</span>
        <span className="label">
          {project.tags.join(' / ')} — {project.year}
        </span>
      </span>
      {project.url && <ArrowIcon className="project__arrow external-arrow" />}
    </>
  );
  return project.url ? (
    <a className="project project--link roll" href={project.url}>
      {body}
    </a>
  ) : (
    <div className="project roll">{body}</div>
  );
}

export default function Projects() {
  const listRef = useRef<HTMLOListElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const images = projects.flatMap((project) => (project.image ? [project.image] : []));
  if (projects.length === 0) return null;

  return (
    <section className="section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <SectionHeader id="projects-title" index={sectionIndex('projects')} title="Projects" aside="Selected" />
      <ol className="index" ref={listRef}>
        {projects.map((project, i) => (
          <li
            className="reveal"
            key={project.name}
            onPointerEnter={() => setHovered(project.image ?? null)}
            onPointerLeave={() => setHovered(null)}
          >
            <ProjectRow project={project} index={i} />
          </li>
        ))}
      </ol>
      <CursorPreview images={images} active={hovered} listRef={listRef} />
    </section>
  );
}
