import RichText from '../components/RichText.tsx';
import Sprite from '../components/Sprite.tsx';
import { profile } from '../content.ts';

/** An RPG-style dialogue box. */
export default function About() {
  return (
    <section className="section about" id="about" tabIndex={-1} aria-label="About">
      <div className="dialog reveal">
        <span className="card__tab">{profile.name.split(' ')[0]}</span>
        <p className="dialog__text">
          <RichText text={profile.about} />
        </p>
        <Sprite name="down" scale={3} className="dialog__next" />
      </div>
    </section>
  );
}
