import type { CSSProperties } from 'react';
import { STAGE } from '../art/body';
import { STAR } from '../art/motifs';
import { INK } from '../art/palette';
import type { CategoryId } from '../types';

/** Middle of each part of the doll, and how far its stars fly. */
const SPOTS: Record<CategoryId, { y: number; r: number; stars?: number }> = {
  doll: { y: 340, r: 300, stars: 16 },
  costume: { y: 340, r: 300, stars: 16 },
  closet: { y: 340, r: 300, stars: 16 },
  scene: { y: 340, r: 300, stars: 16 },
  hair: { y: 250, r: 270 },
  eyes: { y: 362, r: 210 },
  makeup: { y: 370, r: 210 },
  hat: { y: 150, r: 240 },
  accessory: { y: 460, r: 260 },
  shirt: { y: 500, r: 170 },
  dress: { y: 520, r: 200 },
  pants: { y: 550, r: 180 },
  shoes: { y: 605, r: 170 },
};

const COLORS = ['#F8DE98', '#F09BAE', '#A9D3E6', '#CDB1DF'];

const BIG = STAR(26);
const SMALL = STAR(18);

/** One burst of stars. Mount it again (new `key`) to play it again. */
export function Sparkles({ at, className }: { at: CategoryId; className?: string }) {
  const { y, r, stars = 10 } = SPOTS[at];
  return (
    <svg viewBox={STAGE} className={className} overflow="visible" aria-hidden>
      {Array.from({ length: stars }, (_, i) => {
        const angle = ((i + 0.5) / stars) * Math.PI * 2;
        // Every other star flies less far, so the ring doesn't look mechanical.
        const reach = i % 2 ? 0.75 : 1;
        const cos = Math.cos(angle) * r * reach;
        const sin = Math.sin(angle) * r * reach;
        const fly = {
          '--dx': `${(cos * 0.55).toFixed(1)}px`,
          '--dy': `${(sin * 0.55).toFixed(1)}px`,
          animationDelay: `${(i % 3) * 50}ms`,
        } as CSSProperties;
        return (
          // Placed by the outer group: flying takes over the star's own transform.
          <g key={i} transform={`translate(${(300 + cos * 0.45).toFixed(1)} ${(y + sin * 0.45).toFixed(1)})`}>
            <path
              className="sparkle"
              style={fly}
              d={i % 2 ? SMALL : BIG}
              fill={COLORS[i % COLORS.length]}
              stroke={INK}
              strokeWidth={4}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </svg>
  );
}
