import SplitChars from '../components/SplitChars.tsx';
import RichText from '../components/RichText.tsx';
import { education, profile, work } from '../content.ts';

export default function Hero() {
  const [first, last] = profile.name.split(' ');

  return (
    <section className="hero" id="top" tabIndex={-1} aria-labelledby="hero-title">
      <p className="hero__statement">
        <RichText text={profile.statement} />
      </p>

      <aside className="hero__glance" aria-label="Experience at a glance">
        <div className="hero__glance-head label">
          <span>(Experience)</span>
          <a href="#experience">Full history ↓</a>
        </div>
        <ol className="hero__roles">
          {work.map((job, i) => (
            <li key={`${job.company}-${job.period}`}>
              <span className="hero__company">
                {i === 0 && <span className="hero__now-dot" aria-hidden="true" />}
                {job.company}
              </span>
              <span className="hero__role">{job.role}</span>
              <span className="label hero__years">{job.years}</span>
            </li>
          ))}
          <li>
            <span className="hero__company">SF State</span>
            <span className="hero__role">{education.degree}</span>
            <span className="label hero__years">{education.period.slice(-4)}</span>
          </li>
        </ol>
      </aside>

      <div className="hero__meta label">
        <span>
          {profile.discipline} {profile.title}
        </span>
        <span className="hero__coords">
          {profile.location} — {profile.coordinates}
        </span>
        <a className="hero__scroll" href="#about">
          (Scroll) <span aria-hidden="true">↓</span>
        </a>
      </div>

      <div className="hero__name-wrap">
        <h1 className="hero__name" id="hero-title">
          <span className="visually-hidden">
            {profile.name}, {profile.title}
          </span>
          <SplitChars className="hero__word" text={first} />{' '}
          <SplitChars className="hero__word" text={last} offset={first.length} />
        </h1>
      </div>
    </section>
  );
}
