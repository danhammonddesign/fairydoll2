import type { CSSProperties } from 'react';
import { STAGE } from '../art/body';
import { HEART, STAR } from '../art/motifs';
import { INK } from '../art/palette';

const COLORS = ['#F09BAE', '#F8DE98', '#A9D3E6', '#CDB1DF', '#A5CB9B', '#EF8E8A'];
const SHAPES = [
  'M -11 -6 H 11 V 6 H -11 Z',
  HEART,
  'M -8 0 A 8 8 0 1 1 8 0 A 8 8 0 1 1 -8 0 Z',
  STAR(13),
  'M -14 4 Q -7 -10 0 0 T 14 -4 L 14 4 Q 7 16 0 8 T -14 12 Z',
];
const PIECES = 64;

/** Evenly scattered but the same every time, from 0 to 1. */
const scatter = (i: number, step: number) => (i * step) % 1;

/**
 * Confetti shot up from both sides of the doll, then fluttering down. Mount one
 * with `behind` and one without, so that she's in the middle of it.
 */
export function Confetti({ behind = false, className }: { behind?: boolean; className?: string }) {
  return (
    <svg viewBox={STAGE} className={className} overflow="visible" aria-hidden>
      {Array.from({ length: PIECES }, (_, i) => {
        // Only a third fly in front, to leave her face clear.
        if ((i % 3 !== 0) !== behind) return null;
        const left = scatter(i, 0.5) === 0;
        const across = scatter(i, 0.618) * 460 - 60;
        const fly = {
          '--x': `${(left ? across : -across).toFixed(0)}px`,
          '--y': `${(-240 - scatter(i, 0.754) * 400).toFixed(0)}px`,
          '--drift': `${(scatter(i, 0.381) * 120 - 60).toFixed(0)}px`,
          '--spin': `${(scatter(i, 0.569) * 1100 - 550).toFixed(0)}deg`,
          animationDelay: `${(scatter(i, 0.437) * 350).toFixed(0)}ms`,
          animationDuration: `${(1900 + scatter(i, 0.293) * 700).toFixed(0)}ms`,
        } as CSSProperties;
        return (
          <g key={i} transform={`translate(${left ? 40 : 560} 600)`}>
            <path
              className="confetti"
              style={fly}
              d={SHAPES[i % SHAPES.length]}
              fill={COLORS[i % COLORS.length]}
              stroke={INK}
              strokeWidth={3}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </svg>
  );
}
