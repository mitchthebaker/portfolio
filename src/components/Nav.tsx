import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Clock from './Clock.tsx';
import SplitChars from './SplitChars.tsx';
import { useMediaQuery } from '../hooks/useMediaQuery.ts';
import { setScrollLocked } from '../lib/smoothScroll.ts';
import { links, profile } from '../content.ts';

const SECTIONS = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#photos', label: 'Photos' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const isWide = useMediaQuery('(min-width: 56rem)');
  const menuOpen = open && !isWide;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    // Everything behind the menu is out of reach while it is open.
    const behind = document.querySelectorAll<HTMLElement>('#main, #contact');
    setScrollLocked(true);
    behind.forEach((el) => (el.inert = true));
    menuRef.current?.querySelector('a')?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      setScrollLocked(false);
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={menuOpen ? 'nav nav--menu-open' : 'nav'}>
        <a className="nav__brand" href="#top">
          {profile.name}
        </a>
        <nav className="nav__links" aria-label="Sections">
          <ul>
            {SECTIONS.map(({ href, label }, i) => (
              <li key={href}>
                <a href={href} className="roll">
                  <sup>0{i + 1}</sup>
                  <span className="visually-hidden">{label}</span>
                  <SplitChars text={label} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Clock className="nav__clock" />
        <button
          ref={buttonRef}
          type="button"
          className="nav__menu-button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      <div id="menu" ref={menuRef} className={menuOpen ? 'menu menu--open' : 'menu'}>
        <nav aria-label="Sections">
          <ol className="menu__links">
            {SECTIONS.map(({ href, label }, i) => (
              <li key={href} style={{ '--i': i } as CSSProperties}>
                <a href={href} onClick={() => setOpen(false)}>
                  <span className="label">(0{i + 1})</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu__footer label">
          <Clock />
          <span className="menu__socials">
            {links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </>
  );
}
