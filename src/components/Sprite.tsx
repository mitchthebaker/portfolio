import type { ReactElement } from 'react';
import { PALETTE, SPRITES, type SpriteName } from '../lib/sprites.ts';

interface SpriteProps {
  name: SpriteName;
  /** CSS pixels per sprite pixel. */
  scale?: number;
  className?: string;
}

// Each row becomes one rect per run of the same colour; built once per sprite.
const cache = new Map<SpriteName, ReactElement[]>();

function rects(name: SpriteName) {
  let built = cache.get(name);
  if (built) return built;
  built = [];
  SPRITES[name].forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      let run = 1;
      while (row[x + run] === row[x]) run++;
      if (row[x] !== '.') {
        built!.push(<rect key={`${x}-${y}`} x={x} y={y} width={run} height={1} fill={PALETTE[row[x]]} />);
      }
      x += run;
    }
  });
  cache.set(name, built);
  return built;
}

/** A small piece of pixel art. Decorative: always hidden from screen readers. */
export default function Sprite({ name, scale = 3, className }: SpriteProps) {
  const rows = SPRITES[name];
  const width = rows[0].length;
  const height = rows.length;
  return (
    <svg
      className={className ? `sprite ${className}` : 'sprite'}
      viewBox={`0 0 ${width} ${height}`}
      width={width * scale}
      height={height * scale}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rects(name)}
    </svg>
  );
}
