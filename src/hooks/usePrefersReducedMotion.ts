import { useMediaQuery } from './useMediaQuery.ts';

/** True when the visitor has asked their OS to minimise motion. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
