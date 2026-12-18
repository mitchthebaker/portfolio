import Marquee from '../components/Marquee.tsx';
import { profile } from '../content.ts';

function Asterisk() {
  return (
    <svg className="band__star" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0v24M0 12h24M3.5 3.5l17 17M20.5 3.5l-17 17" stroke="currentColor" strokeWidth="3.2" />
    </svg>
  );
}

const ITEMS = [profile.title, 'React', 'TypeScript', 'Node.js', profile.location.split(',')[0]];

export default function Band() {
  return (
    <div className="band">
      <Marquee className="band__strip" speed={-90}>
        {ITEMS.map((item) => (
          <span className="band__item" key={item}>
            {item}
            <Asterisk />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
