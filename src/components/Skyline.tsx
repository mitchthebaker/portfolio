import { memo, type CSSProperties, type ReactElement, type SVGProps } from 'react';

// A night skyline in scene pixels, drawn once at module load. Each scene pixel
// renders as 4 CSS pixels, so the scene is 2240 × 880 and is cropped to fit.
const W = 560;
const H = 220;
const GROUND = H - 4;

const colors = {
  far: '#1a1830',
  near: '#25223f',
  window: '#ffcc33',
  windowDim: '#8a6d1f',
  star: '#f4ecd8',
  moon: '#f4ecd8',
  crater: '#d9cfb6',
  beacon: '#ff4d6d',
  ground: '#07060e',
};

// Small seeded PRNG so the city is the same on every visit.
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function build() {
  const rnd = random(1849);
  const int = (min: number, max: number) => min + Math.floor(rnd() * (max - min + 1));
  const out: ReactElement[] = [];
  let k = 0;
  const rect = (x: number, y: number, w: number, h: number, fill: string, extra?: SVGProps<SVGRectElement>) =>
    out.push(<rect key={k++} x={x} y={y} width={w} height={h} fill={fill} {...extra} />);

  // Stars, some of which twinkle.
  for (let i = 0; i < 90; i++) {
    const twinkle = rnd() < 0.3;
    rect(int(0, W - 1), int(0, 130), 1, 1, colors.star, {
      className: twinkle ? 'scene__twinkle' : undefined,
      opacity: twinkle ? 1 : 0.55,
      style: twinkle ? ({ animationDelay: `${(rnd() * 3).toFixed(2)}s` } as CSSProperties) : undefined,
    });
  }

  // Moon, with a couple of craters. Just right of centre, so on wide screens it sits
  // between the title and the player card, above the tower; hidden on narrow ones.
  const [mx, my, r] = [W / 2 + 14, 34, 10];
  const moon = { className: 'scene__moon' };
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.floor(Math.sqrt(r * r - dy * dy));
    rect(mx - half, my + dy, half * 2 + 1, 1, colors.moon, moon);
  }
  rect(mx - 4, my - 3, 3, 2, colors.crater, moon);
  rect(mx + 3, my + 3, 2, 2, colors.crater, moon);

  // Far skyline: tall, plain silhouettes.
  for (let x = 0; x < W; ) {
    const w = int(8, 20);
    const h = int(24, 62);
    rect(x, GROUND - h, w, h, colors.far);
    if (rnd() < 0.25) rect(x + Math.floor(w / 2), GROUND - h - 6, 1, 6, colors.far); // antenna
    x += w + int(0, 2);
  }

  // One pyramid tower, a little off centre, with a blinking beacon.
  const px = Math.round(W * 0.55);
  const ph = 96;
  for (let i = 0; i < ph; i++) {
    const half = Math.floor(i / 7) + 1;
    rect(px - half, GROUND - ph + i, half * 2, 1, colors.near);
  }
  rect(px - 1, GROUND - ph - 8, 2, 8, colors.near);
  rect(px - 1, GROUND - ph - 10, 2, 2, colors.beacon, { className: 'scene__beacon' });

  // Near buildings with lit windows.
  for (let x = -4; x < W; ) {
    const w = int(10, 24);
    const h = int(12, 44);
    const top = GROUND - h;
    const nearPyramid = x + w > px - 18 && x < px + 18;
    if (!nearPyramid) {
      rect(x, top, w, h, colors.near);
      for (let wy = top + 3; wy < GROUND - 3; wy += 4) {
        for (let wx = x + 2; wx < x + w - 2; wx += 3) {
          const roll = rnd();
          if (roll < 0.16) rect(wx, wy, 1, 2, colors.window);
          else if (roll < 0.24) rect(wx, wy, 1, 2, colors.windowDim);
        }
      }
    }
    x += w + int(1, 3);
  }

  rect(0, GROUND, W, H - GROUND, colors.ground);
  return out;
}

const scene = build();

/** The night-time city behind the title screen. Decorative. */
function Skyline() {
  return (
    <svg
      className="scene"
      viewBox={`0 0 ${W} ${H}`}
      width={W * 4}
      height={H * 4}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {scene}
    </svg>
  );
}

export default memo(Skyline);
