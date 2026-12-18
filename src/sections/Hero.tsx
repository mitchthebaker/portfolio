import { useEffect, useRef } from 'react';
import Marquee from '../components/Marquee.tsx';
import ArrowIcon from '../components/ArrowIcon.tsx';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts';
import { profile } from '../content.ts';
import heroVideo from '../assets/hero.mp4';
import heroPoster from '../assets/hero-poster.webp';
import avatar from '../assets/avatar.webp';

function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }

    // React sets `muted` as a property rather than an attribute; iOS only allows
    // autoplay for videos it can see are muted, so set it explicitly before play().
    video.muted = true;

    // Only play while the hero is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Autoplay can still be refused (e.g. iOS Low Power Mode); the poster stays up.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <video
      ref={videoRef}
      className="hero__video"
      src={heroVideo}
      poster={heroPoster}
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <HeroVideo />
      <div className="hero__scrim" />
      <h1 className="hero__name" id="hero-title">
        <span className="visually-hidden">{profile.name}</span>
        <Marquee text={`${profile.name} —`} />
      </h1>
      <div className="hero__meta">
        <ArrowIcon className="hero__arrow" />
        <div className="hero__meta-row">
          <p className="hero__role">
            {profile.title}
            <br />
            {profile.location}
          </p>
          <img className="hero__avatar" src={avatar} alt="" width={160} height={160} />
        </div>
      </div>
    </section>
  );
}
