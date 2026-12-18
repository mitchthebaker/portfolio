import { useRef, useState } from 'react';
import SectionHeader from '../components/SectionHeader.tsx';
import { sectionIndex } from '../lib/sections.ts';
import CursorPreview from '../components/CursorPreview.tsx';
import ArrowIcon from '../components/ArrowIcon.tsx';
import { education, toolkit, work } from '../content.ts';

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const images = work.flatMap((job) => (job.image ? [job.image] : []));

  return (
    <section className="section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <SectionHeader id="experience-title" index={sectionIndex('experience')} title="Experience" aside={`${work.length} roles`} />

      <ol className="index" ref={listRef}>
        {work.map((job) => (
          <li className="job reveal" key={`${job.company}-${job.period}`}>
            <div className="job__when">
              <span className="label">{job.period}</span>
              <span className="label job__where">{[job.type, job.location].filter(Boolean).join(' · ')}</span>
            </div>
            {/* Only the title triggers the preview, so it never covers the highlights being read. */}
            <div
              className="job__who"
              onPointerEnter={() => setHovered(job.image ?? null)}
              onPointerLeave={() => setHovered(null)}
            >
              <h3 className="job__role">{job.role}</h3>
              <p className="job__company">
                {job.url ? (
                  <a href={job.url}>
                    {job.company} <ArrowIcon className="external-arrow" />
                  </a>
                ) : (
                  job.company
                )}
              </p>
            </div>
            <div className="job__what">
              <ul className="job__highlights">
                {job.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <ul className="tags" aria-label="Stack">
                {job.stack.map((tech) => (
                  <li className="tag" key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="job job--education reveal">
          <div className="job__when">
            <span className="label">{education.period}</span>
            <span className="label job__where">(Education)</span>
          </div>
          <div className="job__who">
            <h3 className="job__role">{education.degree}</h3>
            <p className="job__company">{education.school}</p>
          </div>
          <div className="job__what">
            <p className="job__note">{education.note}</p>
          </div>
        </li>
      </ol>

      <div className="toolkit reveal">
        <span className="label toolkit__label">(Toolkit)</span>
        <dl className="toolkit__groups">
          {toolkit.map((group) => (
            <div key={group.label}>
              <dt className="label">{group.label}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>

      <CursorPreview images={images} active={hovered} listRef={listRef} className="preview--compact" />
    </section>
  );
}
