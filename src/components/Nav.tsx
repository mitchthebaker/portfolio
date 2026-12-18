import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#photos', label: 'Photos' },
  { href: '#connect', label: 'Connect' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={scrolled ? 'nav nav--scrolled' : 'nav'}>
      <a className="nav__brand" href="#top" aria-label="Mitchel Baker, back to top">
        <span className="nav__brand-full">Mitchel Baker</span>
        <span className="nav__brand-short">MB</span>
      </a>
      <nav aria-label="Sections">
        <ul className="nav__links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
