import { useEffect, useRef, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts';

interface MarqueeProps {
  children: ReactNode;
  /** Base speed in px/s. Negative moves left. */
  speed?: number;
  /** Copies rendered back to back; enough to cover wide screens plus one wrap. */
  copies?: number;
  className?: string;
}

/**
 * Endless horizontal loop. Scrolling the page speeds it up, and scrolling back up
 * reverses it. Writes the transform straight to the DOM every frame, so it never
 * re-renders React. Stands still for reduced-motion visitors. Decorative only.
 */
export default function Marquee({ children, speed = -60, copies = 4, className }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!track || !(first instanceof HTMLElement)) return;
    if (reducedMotion) {
      track.style.transform = '';
      return;
    }

    // Width of one copy: moving exactly this far and snapping back is seamless.
    let copyWidth = first.offsetWidth;
    const resizeObserver = new ResizeObserver(() => {
      copyWidth = first.offsetWidth;
    });
    resizeObserver.observe(first);

    let onScreen = true;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    intersectionObserver.observe(track);

    let offset = 0;
    let direction = 1;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let frame = requestAnimationFrame(tick);

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(now - lastTime, 100) / 1000;
      lastTime = now;
      if (dt === 0) return;

      const scrollY = window.scrollY;
      // Ease toward the current scroll speed so the boost doesn't jitter.
      scrollVelocity += ((scrollY - lastScrollY) / dt - scrollVelocity) * Math.min(1, dt * 8);
      lastScrollY = scrollY;
      if (!onScreen || copyWidth === 0) return;

      if (scrollVelocity > 1) direction = 1;
      else if (scrollVelocity < -1) direction = -1;
      const boost = 1 + Math.abs(scrollVelocity) / 200;

      offset = (offset + speed * direction * boost * dt) % copyWidth;
      if (offset > 0) offset -= copyWidth;
      track!.style.transform = `translate3d(${offset}px, 0, 0)`;
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [reducedMotion, speed]);

  return (
    <div className={`marquee ${className ?? ''}`} aria-hidden="true">
      <div className="marquee__track" ref={trackRef}>
        {Array.from({ length: copies }, (_, i) => (
          <div className="marquee__copy" key={i}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
