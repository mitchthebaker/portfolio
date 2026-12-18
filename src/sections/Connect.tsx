import Section from '../components/Section.tsx';
import ArrowIcon from '../components/ArrowIcon.tsx';
import { links } from '../content.ts';

export default function Connect() {
  return (
    <Section id="connect" index="04" title="Connect">
      <p className="connect__lede reveal">
        Have a project in mind, or just want to say hi? I'd love to hear from you.
      </p>
      <ul className="connect__links">
        {links.map((link) => (
          <li className="reveal" key={link.label}>
            <a className="connect__link" href={link.href}>
              <span>{link.label}</span>
              <span className="connect__handle">{link.handle}</span>
              <ArrowIcon className="connect__arrow" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
