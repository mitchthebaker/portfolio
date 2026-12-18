import { useEffect, useRef, useState, type RefObject } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery.ts';

interface CursorPreviewProps {
  images: string[];
  /** The image to show, or null when nothing is hovered. */
  active: string | null;
  /** The list this preview belongs to; its images start loading as it nears the viewport. */
  listRef: RefObject<HTMLElement | null>;
  /** Extra class for the outer element, e.g. a size modifier. */
  className?: string;
}

/**
 * A screenshot that trails the cursor and leans into its direction of travel
 * while a row is hovered. Mouse and trackpad only; renders nothing on touch.
 */
export default function CursorPreview({ images, active, listRef, className }: CursorPreviewProps) {
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const visible = active !== null;

  useEffect(() => {
    const list = listRef.current;
    if (!canHover || !list || near) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: '100% 0px',
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [canHover, listRef, near]);

  useEffect(() => {
    if (!canHover) return;
    const onMove = (event: PointerEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [canHover]);

  useEffect(() => {
    const el = ref.current;
    if (!visible || !el) return;
    let { x, y } = pointer.current;
    let frame = 0;
    const tick = () => {
      const target = pointer.current;
      x += (target.x - x) * 0.16;
      y += (target.y - y) * 0.16;
      const tilt = Math.max(-10, Math.min(10, (target.x - x) * 0.08));
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  if (!canHover) return null;

  return (
    <div className={className ? `preview ${className}` : 'preview'} ref={ref} aria-hidden="true">
      <div className={visible ? 'preview__inner is-visible' : 'preview__inner'}>
        {near &&
          images.map((src) => (
            <img key={src} src={src} alt="" decoding="async" className={src === active ? 'is-active' : undefined} />
          ))}
      </div>
    </div>
  );
}
