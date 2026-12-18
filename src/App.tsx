import { useEffect } from 'react';
import Nav from './components/Nav.tsx';
import Hero from './sections/Hero.tsx';
import Band from './sections/Band.tsx';
import About from './sections/About.tsx';
import Experience from './sections/Experience.tsx';
import Projects from './sections/Projects.tsx';
import Photos from './sections/Photos.tsx';
import Contact from './sections/Contact.tsx';
import { handleAnchorClicks } from './lib/scroll.ts';

export default function App() {
  useEffect(() => handleAnchorClicks(), []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Band />
        <About />
        <Experience />
        <Projects />
        <Photos />
      </main>
      <Contact />
    </>
  );
}
