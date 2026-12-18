import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, index, title, children }: SectionProps) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="section__header reveal">
        <span className="section__index">{index}</span>
        <h2 id={`${id}-title`} className="section__title">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
