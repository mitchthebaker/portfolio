import SplitChars from '../components/SplitChars.tsx';
import ArrowIcon from '../components/ArrowIcon.tsx';
import Clock from '../components/Clock.tsx';
import { links, profile } from '../content.ts';
import { sectionIndex } from '../lib/sections.ts';

const year = new Date().getFullYear();

export default function Contact() {
  return (
    <footer className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact__top label">
        <span>({sectionIndex('contact')})</span>
        <h2 id="contact-title" className="contact__heading">
          Contact
        </h2>
        <Clock />
      </div>

      <div className="contact__cta-wrap">
        <a className="contact__cta roll" href={`mailto:${profile.email}`}>
          <span className="visually-hidden">Say hello — email {profile.email}</span>
          <SplitChars text="Say hello" />
        </a>
      </div>

      <div className="contact__row">
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
          <ArrowIcon className="external-arrow" />
        </a>
        <ul className="contact__links">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="label">
                {link.label} <ArrowIcon className="external-arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="contact__legal label">
        <span>
          © {year} {profile.name}
        </span>
        <a href="https://github.com/mitchthebaker/portfolio">Built with React + Vite — source</a>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
