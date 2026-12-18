import SectionHeader from '../components/SectionHeader.tsx';
import ArrowIcon from '../components/ArrowIcon.tsx';
import { work } from '../content.ts';

export default function Work() {
  return (
    <section className="section" id="work" tabIndex={-1} aria-labelledby="work-title">
      <SectionHeader id="work-title" index="01" title="Work" aside="Experience" />
      <div className="index-head label" aria-hidden="true">
        <span>(Years)</span>
        <span>(Role)</span>
        <span>(Company)</span>
      </div>
      <ol className="index">
        {work.map((job) => {
          const body = (
            <>
              <span className="job__period label">{job.period}</span>
              <span className="job__role">{job.role}</span>
              <span className="job__company">
                {job.company}
                {job.url && <ArrowIcon className="external-arrow" />}
              </span>
              <span className="job__summary">{job.summary}</span>
            </>
          );
          return (
            <li className="reveal" key={`${job.company}-${job.period}`}>
              {job.url ? (
                <a className="job job--link" href={job.url}>
                  {body}
                </a>
              ) : (
                <div className="job">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
