import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Clock from './Clock.tsx';
import Sprite from './Sprite.tsx';
import { useMediaQuery } from '../hooks/useMediaQuery.ts';
import { setScrollLocked } from '../lib/scroll.ts';
import { links, profile } from '../content.ts';
import { SECTIONS } from '../lib/sections.ts';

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
      <header className="nav">
        <a className="nav__brand" href="#top">
          <span className="nav__badge" aria-hidden="true">
            MB
          </span>
          <span className="nav__name">{profile.name}</span>
        </a>
        <nav className="nav__links" aria-label="Sections">
          <ul>
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <Sprite name="cursor" scale={2} className="select-cursor" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Clock className="nav__clock" />
        <button
          ref={buttonRef}
          type="button"
          className="btn btn--small nav__menu-button"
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
            {SECTIONS.map(({ id, label, index }, i) => (
              <li key={id} style={{ '--i': i } as CSSProperties}>
                <a href={`#${id}`} onClick={() => setOpen(false)}>
                  <Sprite name="cursor" scale={3} className="select-cursor" />
                  <span className="menu__index">{index}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu__footer">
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
