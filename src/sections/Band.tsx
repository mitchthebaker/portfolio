import Sprite from '../components/Sprite.tsx';
import { profile } from '../content.ts';

const items = [profile.title, 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'San Francisco'];

/** A scrolling ticker between the title screen and the rest. Decorative: it repeats what the page says. */
export default function Band() {
  const group = (copy: number) => (
    <span className="ticker__group" key={copy}>
      {[...items, ...items].map((item, i) => (
        <span className="ticker__item" key={i}>
          <Sprite name="star" scale={2} />
          {item}
        </span>
      ))}
    </span>
  );

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">{[0, 1].map(group)}</div>
    </div>
  );
}
