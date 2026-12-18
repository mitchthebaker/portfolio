import RichText from '../components/RichText.tsx';
import Skyline from '../components/Skyline.tsx';
import Sprite from '../components/Sprite.tsx';
import { education, profile, work } from '../content.ts';

export default function Hero() {
  const current = work.find((job) => /present/i.test(job.period));
  const stats = [
    { label: 'Class', value: `${profile.discipline} engineer` },
    { label: 'Base', value: profile.location },
    ...(current ? [{ label: 'Now', value: `${current.role} @ ${current.company}` }] : []),
    { label: 'School', value: `${education.degree}, SF State` },
  ];

  return (
    <section className="hero" id="top" tabIndex={-1} aria-labelledby="hero-title">
      <Skyline />

      <div className="hero__inner">
        <div className="hero__title">
          <p className="hero__eyebrow">
            <Sprite name="star" scale={2} />
            {profile.location}
            <Sprite name="star" scale={2} />
          </p>
          <h1 className="hero__name" id="hero-title">
            {profile.name}
          </h1>
          <p className="hero__class">
            {profile.discipline} {profile.title}
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="hero__statement">
            <RichText text={profile.statement} />
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#experience">
              <Sprite name="cursor" scale={2} />
              View experience
            </a>
            <a className="btn" href="#contact">
              Say hello
            </a>
          </div>
        </div>

        <aside className="card player" aria-label="At a glance">
          <span className="card__tab">Player 1</span>
          <img
            className="player__portrait"
            src={profile.avatar}
            alt={`Pixel-art portrait of ${profile.name}`}
            width={160}
            height={160}
          />
          <dl className="stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="player__lives" aria-hidden="true">
            <span>Lives</span>
            <Sprite name="heart" scale={3} />
            <Sprite name="heart" scale={3} />
            <Sprite name="heart" scale={3} />
          </p>
        </aside>
      </div>
    </section>
  );
}
