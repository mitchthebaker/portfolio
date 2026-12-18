import Sprite from './Sprite.tsx';
import type { SpriteName } from '../lib/sprites.ts';

interface SectionHeaderProps {
  id: string;
  index: string;
  title: string;
  icon: SpriteName;
  aside?: string;
}

export default function SectionHeader({ id, index, title, icon, aside }: SectionHeaderProps) {
  return (
    <div className="section-head">
      <Sprite name={icon} scale={3} />
      <h2 className="section-head__title" id={id}>
        <span className="section-head__index">{index}</span> {title}
      </h2>
      {aside && <span className="section-head__aside">{aside}</span>}
    </div>
  );
}
