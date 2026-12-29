import type { ReactNode } from 'react';
import { OUTLINE, shade } from './palette';

// Hair is drawn in two passes: `back` sits behind the whole body, `front`
// sits on top of the head. Both share the same skull arc so every style
// reads as the same doll underneath.

const CAP = 'M 89 106 A 61 69 0 0 1 211 106';

/** A long fall of hair behind the body, ending at `bottom`. */
const sweep = (bottom: number, flare = 8) =>
  `M 89 102 C 88 40 212 40 211 102 C ${210 + flare} 180 ${207 + flare} ${bottom - 40} ${
    200 + flare * 0.6
  } ${bottom} Q 150 ${bottom + 18} ${100 - flare * 0.6} ${bottom} C ${93 - flare} ${
    bottom - 40
  } ${90 - flare} 180 89 102 Z`;

const BANGS_STRAIGHT = `${CAP} L 206 92 C 190 82 178 96 164 88 C 154 98 146 88 136 94 C 124 86 108 84 94 92 Z`;
const BANGS_SIDE = `${CAP} L 205 96 C 176 106 146 100 118 88 C 106 84 97 92 94 98 Z`;
const BANGS_WISPY = `${CAP} L 205 88 C 192 98 180 84 168 94 C 156 84 144 98 132 90 C 120 98 106 84 95 88 Z`;

/**
 * Parted in the middle and tucked down past the cheeks. The locks matter: they
 * are what still shows when a crown covers the top of the head.
 */
const BANGS_CURTAIN =
  'M 91 150 C 80 126 84 104 90 92 C 98 22 202 22 210 92 C 216 104 220 126 209 150 ' +
  'C 199 142 200 126 199 114 C 198 88 178 70 153 52 Q 150 49 147 52 C 122 70 102 88 101 114 C 100 126 101 142 91 150 Z';

/** One loose strand in front of the ear, hanging to `bottom`. Left side. */
const lock = (bottom: number) =>
  `M 92 90 C 82 ${bottom - 44} 80 ${bottom - 20} 91 ${bottom} C 102 ${bottom - 18} 101 ${bottom - 40} 106 92 Z`;

/** The strand on both sides, drawn under the fringe so its top is hidden. */
function Locks({ color, bottom }: { color: string; bottom: number }) {
  return (
    <g>
      <path d={lock(bottom)} fill={color} {...S} />
      <path d={lock(bottom)} transform="translate(300 0) scale(-1 1)" fill={color} {...S} />
    </g>
  );
}

/** A soft highlight across the crown of the head. */
function Shine({ color }: { color: string }) {
  return (
    <path
      d="M 112 66 Q 122 52 138 47"
      fill="none"
      stroke={shade(color, 14)}
      strokeWidth={6}
      strokeLinecap="round"
    />
  );
}

/** A rope of hair: overlapping blobs that read as a braid. */
function Braid({ x, y, n, w, color }: { x: number; y: number; n: number; w: number; color: string }) {
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <ellipse
          key={i}
          cx={x + (i % 2 === 0 ? -2 : 2)}
          cy={y + i * (w * 0.8)}
          rx={w * 0.62}
          ry={w * 0.55}
          fill={color}
          stroke={OUTLINE}
          strokeWidth={4}
        />
      ))}
    </g>
  );
}

export interface HairStyle {
  back?: (color: string) => ReactNode;
  front: (color: string) => ReactNode;
}

const S = { stroke: OUTLINE, strokeWidth: 5, strokeLinejoin: 'round' as const };

export const HAIR_STYLES: Record<string, HairStyle> = {
  longWavy: {
    back: (c) => (
      <g>
        <path d={sweep(330, 12)} fill={shade(c, -8)} {...S} />
        <path
          d="M 96 300 q 18 22 34 2 q 16 20 34 0 q 16 22 34 -4"
          fill="none"
          stroke={shade(c, -18)}
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>
    ),
    front: (c) => (
      <g>
        <path d={BANGS_CURTAIN} fill={c} {...S} />
        <Shine color={c} />
      </g>
    ),
  },

  longStraight: {
    back: (c) => <path d={sweep(348, 4)} fill={shade(c, -8)} {...S} />,
    front: (c) => (
      <g>
        <Locks color={c} bottom={168} />
        <path d={BANGS_STRAIGHT} fill={c} {...S} />
        <Shine color={c} />
      </g>
    ),
  },

  bob: {
    back: (c) => <path d={sweep(178, 14)} fill={shade(c, -8)} {...S} />,
    front: (c) => (
      <g>
        <Locks color={c} bottom={156} />
        <path d={BANGS_STRAIGHT} fill={c} {...S} />
        <Shine color={c} />
      </g>
    ),
  },

  pixie: {
    back: (c) => <path d={sweep(132, 2)} fill={shade(c, -8)} {...S} />,
    front: (c) => (
      <g>
        <Locks color={c} bottom={138} />
        <path d={BANGS_WISPY} fill={c} {...S} />
        <Shine color={c} />
      </g>
    ),
  },

  twinTails: {
    back: (c) => (
      <g>
        <path d={sweep(168, 6)} fill={shade(c, -8)} {...S} />
        <path d="M 84 122 C 46 150 42 220 62 268 C 84 258 96 200 100 150 Z" fill={shade(c, -6)} {...S} />
        <path d="M 216 122 C 254 150 258 220 238 268 C 216 258 204 200 200 150 Z" fill={shade(c, -6)} {...S} />
      </g>
    ),
    front: (c) => (
      <g>
        <path d={BANGS_STRAIGHT} fill={c} {...S} />
        <Shine color={c} />
        <circle cx={88} cy={118} r={13} fill="#FF7FA8" {...S} />
        <circle cx={212} cy={118} r={13} fill="#FF7FA8" {...S} />
      </g>
    ),
  },

  ponytail: {
    back: (c) => (
      <g>
        <path d={sweep(150, 4)} fill={shade(c, -8)} {...S} />
        <path
          d="M 206 104 C 250 128 258 210 232 276 C 216 282 204 262 210 232 C 216 190 206 150 194 130 Z"
          fill={shade(c, -6)}
          {...S}
        />
      </g>
    ),
    front: (c) => (
      <g>
        <path d={BANGS_SIDE} fill={c} {...S} />
        <Shine color={c} />
        <circle cx={204} cy={104} r={12} fill="#FFD166" {...S} />
      </g>
    ),
  },

  afro: {
    back: (c) => (
      <g>
        <circle cx={150} cy={92} r={78} fill={shade(c, -6)} {...S} />
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={150 + Math.cos(a) * 74}
              cy={92 + Math.sin(a) * 74}
              r={17}
              fill={shade(c, -6)}
              {...S}
            />
          );
        })}
        <circle cx={150} cy={92} r={78} fill={shade(c, -6)} />
      </g>
    ),
    front: (c) => (
      <g>
        <path d={BANGS_WISPY} fill={c} {...S} />
        <Shine color={c} />
      </g>
    ),
  },

  braids: {
    back: (c) => (
      <g>
        <path d={sweep(158, 6)} fill={shade(c, -8)} {...S} />
        <Braid x={84} y={130} n={9} w={22} color={shade(c, -4)} />
        <Braid x={216} y={130} n={9} w={22} color={shade(c, -4)} />
      </g>
    ),
    front: (c) => (
      <g>
        <path d={BANGS_STRAIGHT} fill={c} {...S} />
        <Shine color={c} />
        <circle cx={84} cy={302} r={10} fill="#FF7FA8" {...S} />
        <circle cx={216} cy={302} r={10} fill="#FF7FA8" {...S} />
      </g>
    ),
  },

  sideBraid: {
    back: (c) => <path d={sweep(160, 6)} fill={shade(c, -8)} {...S} />,
    front: (c) => (
      <g>
        <path d={BANGS_SIDE} fill={c} {...S} />
        <Shine color={c} />
        <Braid x={96} y={140} n={9} w={24} color={shade(c, -4)} />
        <circle cx={96} cy={330} r={11} fill="#B98CFF" {...S} />
      </g>
    ),
  },

  spaceBuns: {
    back: (c) => <path d={sweep(150, 4)} fill={shade(c, -8)} {...S} />,
    front: (c) => (
      <g>
        <circle cx={96} cy={48} r={30} fill={shade(c, -4)} {...S} />
        <circle cx={204} cy={48} r={30} fill={shade(c, -4)} {...S} />
        <Locks color={c} bottom={146} />
        <path d={BANGS_STRAIGHT} fill={c} {...S} />
        <Shine color={c} />
        <circle cx={96} cy={48} r={13} fill="none" stroke={shade(c, -22)} strokeWidth={4} />
        <circle cx={204} cy={48} r={13} fill="none" stroke={shade(c, -22)} strokeWidth={4} />
      </g>
    ),
  },

  messyBun: {
    back: (c) => <path d={sweep(146, 4)} fill={shade(c, -8)} {...S} />,
    front: (c) => (
      <g>
        <circle cx={150} cy={30} r={31} fill={shade(c, -4)} {...S} />
        <Locks color={c} bottom={160} />
        <path d={BANGS_WISPY} fill={c} {...S} />
        <Shine color={c} />
        <path
          d="M 132 24 q 18 -14 36 0"
          fill="none"
          stroke={shade(c, -20)}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      </g>
    ),
  },

  halfUp: {
    back: (c) => (
      <g>
        <path d={sweep(310, 10)} fill={shade(c, -8)} {...S} />
        <path
          d="M 100 286 q 16 20 32 0 q 16 20 34 0 q 16 20 32 -2"
          fill="none"
          stroke={shade(c, -18)}
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>
    ),
    front: (c) => (
      <g>
        <path d={BANGS_CURTAIN} fill={c} {...S} />
        <Shine color={c} />
        <path d="M 150 42 C 116 30 104 60 128 62 C 140 62 148 54 150 44 Z" fill={shade(c, -4)} {...S} />
        <path d="M 150 42 C 184 30 196 60 172 62 C 160 62 152 54 150 44 Z" fill={shade(c, -4)} {...S} />
        <circle cx={150} cy={48} r={8} fill="#FF7FA8" {...S} />
      </g>
    ),
  },
};
