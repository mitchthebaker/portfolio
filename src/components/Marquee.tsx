import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts';

interface MarqueeProps {
  text: string;
  /** Base speed in px/s. Negative moves left. */
  speed?: number;
  /** Copies rendered back to back; enough to cover wide screens plus one wrap. */
  copies?: number;
}

/**
 * Endless horizontal text loop. Scrolling the page speeds it up, and scrolling
 * back up reverses its direction. Writes the transform straight to the DOM every
 * frame, so it never re-renders React. Stays still for reduced-motion visitors.
 */
export default function Marquee({ text, speed = -60, copies = 4 }: MarqueeProps) {
  const trackRef = useRef<HTMLSpanElement>(null);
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
    <span className="marquee" aria-hidden="true">
      <span className="marquee__track" ref={trackRef}>
        {Array.from({ length: copies }, (_, i) => (
          <span className="marquee__copy" key={i}>
            {text}
          </span>
        ))}
      </span>
    </span>
  );
}
