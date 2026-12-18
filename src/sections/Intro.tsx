import { profile } from '../content.ts';

export default function Intro() {
  return (
    <section className="intro" aria-label="About">
      <p className="reveal">{profile.intro}</p>
    </section>
  );
}
