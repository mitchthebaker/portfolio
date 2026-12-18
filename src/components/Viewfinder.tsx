import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Corners from './Corners.tsx';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts';
import type { Photo } from '../content.ts';

interface ViewfinderProps {
  photos: Photo[];
  /** Milliseconds each frame stays up. */
  interval?: number;
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

// Text labels on roomy frames, icons on narrow ones (switched by a container query).
const icons = {
  pause: (
    <svg className="btn-icon" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <rect x="2" y="1.5" width="2.6" height="9" />
      <rect x="7.4" y="1.5" width="2.6" height="9" />
    </svg>
  ),
  play: (
    <svg className="btn-icon" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M3 1.5v9l7.5-4.5z" />
    </svg>
  ),
  next: (
    <svg className="btn-icon" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
};

/**
 * Cycles through photos like a camera viewfinder, with a shutter blink between
 * frames and each photo's real exposure settings in the overlay. Advancing is
 * driven by the progress bar's animation, so pausing the bar pauses everything.
 * Pauses on hover, focus, when off screen, or on request; never autoplays for
 * reduced-motion visitors.
 */
export default function Viewfinder({ photos, interval = 4500, className }: ViewfinderProps) {
  const [index, setIndex] = useState(0);
  const [shots, setShots] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const autoplay = !reducedMotion && !paused;
  const running = autoplay && !held && onScreen;
  const photo = photos[index];
  const next = () => {
    setIndex((i) => (i + 1) % photos.length);
    setShots((n) => n + 1);
  };

  return (
    <figure
      ref={ref}
      className={`viewfinder ${className ?? ''}`}
      style={{ '--interval': `${interval}ms` } as CSSProperties}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="viewfinder__frame">
        {photos.map((p, i) => (
          <img
            key={p.src}
            className={i === index ? 'is-active' : undefined}
            src={p.src}
            alt={i === index ? p.alt : ''}
            aria-hidden={i !== index}
            width={p.width}
            height={p.height}
            fetchPriority={i === 0 ? 'high' : 'auto'}
            decoding="async"
          />
        ))}
        {shots > 0 && <span className="viewfinder__shutter" key={shots} aria-hidden="true" />}
        <Corners />
        <span className="viewfinder__focus" aria-hidden="true" />

        <div className="viewfinder__hud viewfinder__hud--top" aria-hidden="true">
          <span>
            <span className={`rec ${running ? 'rec--live' : ''}`} /> {pad(index + 1)}/{pad(photos.length)}
          </span>
          <span>
            {photo.place}, {photo.region}
          </span>
        </div>
        <div className="viewfinder__hud viewfinder__hud--bottom">
          <span aria-hidden="true">{photo.settings?.join(' · ') ?? photo.date ?? '—'}</span>
          <span className="viewfinder__controls">
            {!reducedMotion && (
              <button
                type="button"
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                onClick={() => setPaused((p) => !p)}
              >
                <span className="btn-text">{paused ? 'Play' : 'Pause'}</span>
                {paused ? icons.play : icons.pause}
              </button>
            )}
            <button type="button" aria-label="Next photo" onClick={next}>
              <span className="btn-text">Next</span>
              {icons.next}
            </button>
          </span>
        </div>
        {autoplay && (
          <span
            key={`progress-${shots}`}
            className="viewfinder__progress"
            style={{ animationPlayState: running ? 'running' : 'paused' }}
            onAnimationEnd={next}
            aria-hidden="true"
          />
        )}
      </div>
    </figure>
  );
}
