interface SectionHeaderProps {
  id: string;
  index: string;
  title: string;
  aside?: string;
}

export default function SectionHeader({ id, index, title, aside }: SectionHeaderProps) {
  return (
    <div className="section-head">
      <span className="label">({index})</span>
      {aside && <span className="label section-head__aside">{aside}</span>}
      <h2 className="section-head__title" id={id}>
        {title}
      </h2>
    </div>
  );
}
