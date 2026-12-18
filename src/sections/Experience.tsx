import SectionHeader from '../components/SectionHeader.tsx';
import Sprite from '../components/Sprite.tsx';
import { sectionIndex } from '../lib/sections.ts';
import { education, toolkit, work } from '../content.ts';

export default function Experience() {
  return (
    <section className="section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
      <SectionHeader
        id="experience-title"
        index={sectionIndex('experience')}
        title="Experience"
        icon="briefcase"
        aside={`${work.length} roles`}
      />

      <ol className="stack-list">
        {work.map((job) => {
          const current = /present/i.test(job.period);
          return (
            <li className="card card--lift job reveal" key={`${job.company}-${job.period}`}>
              <div className="job__head">
                <div>
                  <h3 className="job__role">{job.role}</h3>
                  <p className="job__company">
                    {job.url ? <a href={job.url}>{job.company}</a> : job.company}
                    {current && <span className="badge badge--now">Now</span>}
                  </p>
                </div>
                <p className="job__when">
                  <span>{job.period}</span>
                  <span className="muted">{[job.type, job.location].filter(Boolean).join(' · ')}</span>
                </p>
              </div>
              <div className="job__body">
                <ul className="bullets">
                  {job.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                {job.image && (
                  <img
                    className="screen job__shot"
                    src={job.image}
                    alt={`Screenshot of ${job.company} work`}
                    loading="lazy"
                    decoding="async"
                    width={960}
                    height={600}
                  />
                )}
              </div>
              <ul className="chips" aria-label="Stack">
                {job.stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <div className="loadout">
        <article className="card edu reveal">
          <h3 className="card__title">
            <Sprite name="cap" scale={3} />
            Education
          </h3>
          <p className="edu__degree">{education.degree}</p>
          <p className="edu__school">{education.school}</p>
          <p className="muted">{education.period}</p>
          {education.note && (
            <span className="badge">
              <Sprite name="star" scale={1} />
              {education.note}
            </span>
          )}
        </article>

        <section className="card toolkit reveal" aria-labelledby="toolkit-title">
          <h3 className="card__title" id="toolkit-title">
            <Sprite name="chest" scale={3} />
            Toolkit
          </h3>
          <dl className="toolkit__groups">
            {toolkit.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>
                  <ul className="chips">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </section>
  );
}
