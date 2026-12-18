import { useEffect, useRef, type CSSProperties } from 'react';
import Corners from '../components/Corners.tsx';
import { useMediaQuery } from '../hooks/useMediaQuery.ts';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts';
import { photos, photosUrl, profile } from '../content.ts';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * On wide screens the section pins while vertical scrolling slides the strip of
 * photos sideways. Elsewhere (and for reduced motion) it is a plain swipeable row.
 */
function usePinnedStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isWide = useMediaQuery('(min-width: 64rem)');
  const reducedMotion = usePrefersReducedMotion();
  const pinned = isWide && !reducedMotion;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!pinned || !section || !track) return;

    let distance = 0;
    const update = () => {
      const progress = distance > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance)) : 0;
      track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
      section.style.setProperty('--progress', progress.toFixed(4));
    };
    const measure = () => {
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${window.innerHeight + distance}px`;
      update();
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', update);
      section.style.height = '';
      section.style.removeProperty('--progress');
      track.style.transform = '';
    };
  }, [pinned]);

  return { sectionRef, trackRef, pinned };
}

export default function Photos() {
  const { sectionRef, trackRef, pinned } = usePinnedStrip();

  return (
    <section
      ref={sectionRef}
      className={pinned ? 'photos photos--pinned' : 'photos'}
      id="photos"
      tabIndex={-1}
      aria-labelledby="photos-title"
    >
      <div className="photos__viewport">
        <div className="photos__track" ref={trackRef}>
          <div className="photos__intro">
            <span className="label">(03)</span>
            <h2 className="photos__title" id="photos-title">
              Photos
            </h2>
            <p>
              A few frames from behind the camera. Shot on a {profile.camera}; settings are straight from
              each file.
            </p>
            <span className="label">{pinned ? '(Keep scrolling) →' : '(Swipe) →'}</span>
          </div>

          {photos.map((photo, i) => (
            <figure
              className="frame"
              key={photo.src}
              style={{ '--ratio': `${photo.width} / ${photo.height}` } as CSSProperties}
            >
              <div className="frame__image">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                />
                <Corners />
              </div>
              <figcaption className="label">
                <span>
                  {pad(i + 1)} — {photo.place}, {photo.region}
                </span>
                <span>{[...(photo.settings ?? []), photo.date].filter(Boolean).join(' · ')}</span>
              </figcaption>
            </figure>
          ))}

          {photosUrl && (
            <a className="photos__more" href={photosUrl}>
              See all photos <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
        {pinned && (
          <div className="photos__progress" aria-hidden="true">
            <span />
          </div>
        )}
      </div>
    </section>
  );
}
