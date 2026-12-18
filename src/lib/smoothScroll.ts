import Lenis from 'lenis';

// One Lenis instance for the page. Skipped entirely for reduced-motion visitors,
// in which case every helper below falls back to native scrolling.
let lenis: Lenis | null = null;

export function initSmoothScroll(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  lenis = new Lenis({ autoRaf: true, lerp: 0.11 });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToElement(target: HTMLElement) {
  if (lenis) lenis.scrollTo(target, { force: true });
  else target.scrollIntoView();
}

export function setScrollLocked(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  } else {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
  }
}

/**
 * In-page links: smooth-scroll to the section, keep the URL hash in sync, and
 * move keyboard focus there (what a native jump would have done).
 */
export function handleAnchorClicks(): () => void {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    const id = link?.getAttribute('href')?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!id || !target) return;

    event.preventDefault();
    scrollToElement(target);
    history.pushState(null, '', `#${id}`);
    // Next frame, so anything the click just closed (the mobile menu) has let go of focus.
    requestAnimationFrame(() => target.focus({ preventScroll: true }));
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
