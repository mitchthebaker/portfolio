// In-page navigation. Smoothness comes from `scroll-behavior` in the CSS, which is
// only set for visitors who have not asked for reduced motion.

export function setScrollLocked(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

/**
 * In-page links: scroll to the section, keep the URL hash in sync, and move
 * keyboard focus there (which a native jump does not do).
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
    // Next frame, so anything the click just closed (the mobile menu) has let go of the page.
    requestAnimationFrame(() => {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    });
    history.pushState(null, '', `#${id}`);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
