import Section from '../components/Section.tsx';
import { work } from '../content.ts';

export default function Work() {
  return (
    <Section id="work" index="01" title="Work">
      <ol className="work">
        {work.map((job) => (
          <li className="work__item reveal" key={`${job.company}-${job.period}`}>
            <span className="work__period">{job.period}</span>
            <div>
              <h3 className="work__role">
                {job.role}{' '}
                <span className="work__company">
                  · {job.url ? <a href={job.url}>{job.company}</a> : job.company}
                </span>
              </h3>
              <p className="work__summary">{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
