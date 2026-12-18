import type { CSSProperties } from 'react';

interface SplitCharsProps {
  text: string;
  /** Index of the first character, for staggered animations that span several words. */
  offset?: number;
  className?: string;
}

/**
 * Wraps every character in a span with its index as `--i`, for per-letter animation.
 * Decorative only: pair it with real text for screen readers.
 */
export default function SplitChars({ text, offset = 0, className }: SplitCharsProps) {
  return (
    <span className={className ? `chars ${className}` : 'chars'} aria-hidden="true">
      {Array.from(text, (char, i) => (
        <span className="char" style={{ '--i': offset + i } as CSSProperties} key={i}>
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </span>
  );
}
