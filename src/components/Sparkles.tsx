import type { CSSProperties } from 'react';
import { STAGE } from '../art/body';
import { OUTLINE } from '../art/palette';
import { starPoints } from '../art/shapes';
import type { CategoryId } from '../types';

/** Middle of each part of the doll, and how far its stars fly. */
const SPOTS: Record<CategoryId, { x?: number; y: number; r: number; stars?: number }> = {
  doll: { y: 210, r: 150, stars: 16 },
  costume: { y: 210, r: 150, stars: 16 },
  closet: { y: 210, r: 150, stars: 16 },
  scene: { y: 210, r: 150, stars: 16 },
  hair: { y: 90, r: 95 },
  eyes: { y: 108, r: 80 },
  makeup: { y: 115, r: 80 },
  hat: { y: 50, r: 95 },
  accessory: { y: 235, r: 130 },
  shirt: { y: 220, r: 95 },
  dress: { y: 270, r: 120 },
  pants: { y: 300, r: 105 },
  shoes: { y: 400, r: 80 },
};

const COLORS = ['#FFF0A8', '#FF9FC4', '#BFE8FF', '#E3CCFF'];

/** One burst of stars. Mount it again (new `key`) to play it again. */
export function Sparkles({ at, className }: { at: CategoryId; className?: string }) {
  const { x = 150, y, r, stars = 10 } = SPOTS[at];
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
          <polygon
            key={i}
            className="sparkle"
            style={fly}
            points={starPoints(x + cos * 0.45, y + sin * 0.45, i % 2 ? 9 : 13)}
            fill={COLORS[i % COLORS.length]}
            stroke={OUTLINE}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
}
