import { useEffect, useRef, useState, type RefObject } from 'react';
import SectionHeader from '../components/SectionHeader.tsx';
import ArrowIcon from '../components/ArrowIcon.tsx';
import SplitChars from '../components/SplitChars.tsx';
import { useMediaQuery } from '../hooks/useMediaQuery.ts';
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
    <div className="project">{body}</div>
  );
}

/** Floating preview that trails the cursor while a linked project row is hovered. */
function usePreview(active: boolean, start: RefObject<{ x: number; y: number }>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    let { x, y } = start.current;
    let targetX = x;
    let targetY = y;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };
    const tick = () => {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      // Lean into the direction of travel.
      const tilt = Math.max(-10, Math.min(10, (targetX - x) * 0.08));
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
      frame = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [active, start]);

  return ref;
}

export default function Projects() {
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const [hovered, setHovered] = useState<number | null>(null);
  const start = useRef({ x: 0, y: 0 });
  const previewRef = usePreview(canHover && hovered !== null, start);
  const current = hovered === null ? null : projects[hovered];

  return (
    <section className="section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <SectionHeader id="projects-title" index="02" title="Projects" aside="Selected work" />
      <ol className="index">
        {projects.map((project, i) => (
          <li
            className="reveal"
            key={project.name}
            onPointerEnter={(event) => {
              if (!project.url) return;
              start.current = { x: event.clientX, y: event.clientY };
              setHovered(i);
            }}
            onPointerLeave={() => setHovered(null)}
          >
            <ProjectRow project={project} index={i} />
          </li>
        ))}
      </ol>

      {canHover && (
        <div className="preview" ref={previewRef} aria-hidden="true">
          <div
            className={[
              'preview__inner',
              current && 'is-visible',
              current && !current.image && 'preview__inner--badge',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {projects.map((project) =>
              project.image ? (
                <img
                  key={project.name}
                  src={project.image}
                  alt=""
                  className={project === current ? 'is-active' : undefined}
                />
              ) : null,
            )}
            {current && !current.image && <span className="preview__badge">Visit ↗</span>}
          </div>
        </div>
      )}
    </section>
  );
}
