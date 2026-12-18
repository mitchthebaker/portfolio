import SectionHeader from '../components/SectionHeader.tsx';
import Sprite from '../components/Sprite.tsx';
import { links, profile } from '../content.ts';
import { sectionIndex } from '../lib/sections.ts';

const year = new Date().getFullYear();

export default function Contact() {
  return (
    <footer className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="section contact__inner">
        <SectionHeader id="contact-title" index={sectionIndex('contact')} title="Contact" icon="envelope" />

        <div className="card contact__card reveal">
          <p className="contact__continue" aria-hidden="true">
            Continue?
            <span className="caret" />
          </p>
          <p className="contact__text">Have a role, a project, or a question? My inbox is open.</p>
          <div className="contact__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <Sprite name="cursor" scale={2} />
              Say hello
            </a>
            {links.map((link) => (
              <a className="btn" key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>

        <div className="contact__legal">
          <span>
            © {year} {profile.name}
          </span>
          <a href="https://github.com/mitchthebaker/portfolio">Built with React + Vite</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
