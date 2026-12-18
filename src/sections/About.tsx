import RichText from '../components/RichText.tsx';
import { profile, work } from '../content.ts';

export default function About() {
  const current = work[0];
  const facts = [
    { label: 'Currently', value: current ? `${current.role} at ${current.company}` : profile.roles[0] },
    { label: 'Based in', value: profile.location },
    { label: 'Shooting on', value: profile.camera },
  ];

  return (
    <section className="about" id="about" tabIndex={-1} aria-label="About">
      <span className="label about__label">(About)</span>
      <p className="about__text">
        <RichText text={profile.about} words />
      </p>
      <dl className="facts">
        {facts.map((fact) => (
          <div className="facts__item reveal" key={fact.label}>
            <dt className="label">({fact.label})</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
