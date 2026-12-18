import SplitChars from '../components/SplitChars.tsx';
import RichText from '../components/RichText.tsx';
import Viewfinder from '../components/Viewfinder.tsx';
import { photos, profile } from '../content.ts';

export default function Hero() {
  const [first, last] = profile.name.split(' ');

  return (
    <section className="hero" id="top" tabIndex={-1} aria-labelledby="hero-title">
      <p className="hero__statement">
        <RichText text={profile.statement} />
      </p>

      <Viewfinder className="hero__viewfinder" photos={photos} />

      <div className="hero__meta label">
        <span>{profile.roles.join(' & ')}</span>
        <span className="hero__coords">
          {profile.location} — {profile.coordinates}
        </span>
        <a className="hero__scroll" href="#about">
          (Scroll) <span aria-hidden="true">↓</span>
        </a>
      </div>

      <div className="hero__name-wrap">
        <h1 className="hero__name" id="hero-title">
          <span className="visually-hidden">{profile.name}</span>
          <SplitChars className="hero__word" text={first} />{' '}
          <SplitChars className="hero__word" text={last} offset={first.length} />
        </h1>
      </div>
    </section>
  );
}
