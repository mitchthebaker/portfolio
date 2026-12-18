import { Fragment } from 'react';

/** Renders text with `*emphasis*` picked out in the highlight colour. */
export default function RichText({ text }: { text: string }) {
  return text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part, i) =>
      part.length > 2 && part.startsWith('*') && part.endsWith('*') ? (
        <em key={i}>{part.slice(1, -1)}</em>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
}
