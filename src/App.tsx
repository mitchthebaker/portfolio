import Nav from './components/Nav.tsx';
import Footer from './components/Footer.tsx';
import Hero from './sections/Hero.tsx';
import Intro from './sections/Intro.tsx';
import Work from './sections/Work.tsx';
import Projects from './sections/Projects.tsx';
import Photos from './sections/Photos.tsx';
import Connect from './sections/Connect.tsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <Work />
        <Projects />
        <Photos />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
