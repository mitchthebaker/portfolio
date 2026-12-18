import { Fragment, type ReactNode } from 'react';
import { profile } from '../content.ts';

interface RichTextProps {
  text: string;
  /** Wrap each word in a span so it can be revealed on scroll. */
  words?: boolean;
}

function splitWords(text: string, key: string): ReactNode[] {
  return text
    .split(/(\s+)/)
    .map((word, i) => (/^\s*$/.test(word) ? word : <span className="word" key={`${key}-${i}`}>{word}</span>));
}

/** Renders `*emphasis*` in the italic serif and `{avatar}` as an inline portrait. */
export default function RichText({ text, words = false }: RichTextProps) {
  const parts = text.split(/(\*[^*]+\*|\{avatar\})/).filter(Boolean);

  return parts.map((part, i) => {
    if (part === '{avatar}') {
      const img = <img className="inline-avatar" src={profile.avatar} alt="" width={160} height={160} />;
      return words ? <span className="word" key={i}>{img}</span> : <Fragment key={i}>{img}</Fragment>;
    }
    const emphasis = part.length > 2 && part.startsWith('*') && part.endsWith('*');
    const content = emphasis ? part.slice(1, -1) : part;
    const inner = words ? splitWords(content, String(i)) : content;
    return emphasis ? (
      <em className="serif" key={i}>
        {inner}
      </em>
    ) : (
      <Fragment key={i}>{inner}</Fragment>
    );
  });
}
