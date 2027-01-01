import { C, INK, RAINBOW, dk, lt } from './palette';
import { F, L, P, at, circ } from './ink';
import { BAUBLES } from './garments';
import {
  BAUBLE,
  BAUBLE_COLORS,
  GIFT,
  BAT,
  BOLT,
  FLAKE,
  FLAME,
  HEART,
  MOON,
  SMILE,
  PATCH,
  STAR,
  STITCH,
  checks,
} from './motifs';

// What flies, falls and bursts out when she does a trick; see data/tricks.ts. All of
// it is placed on the stage, where her soles are at y 641 and her mouth at (300, 424).

/** Evenly scattered but the same every time, from 0 to 1. */
const scatter = (i: number, step: number) => (i * step) % 1;
const pick = <T>(from: T[], i: number) => from[i % from.length];

type Way = 'burst' | 'drift' | 'pop';
interface Flight {
  /** Where it starts. */
  x: number;
  y: number;
  /** How far it goes. */
  dx?: number;
  dy?: number;
  size?: number;
  spin?: number;
  /** When it sets off, and how long it takes, in ms. */
  wait?: number;
  ms?: number;
}
/** One small picture on its way. It can't be seen before or after. */
export const bit = (way: Way, art: string, f: Flight) =>
  `<g transform="translate(${f.x.toFixed(0)} ${f.y.toFixed(0)})"><g class="bit-${way}" style="--x:${(f.dx ?? 0).toFixed(0)}px;--y:${(f.dy ?? 0).toFixed(0)}px;--spin:${(f.spin ?? 0).toFixed(0)}deg;animation-delay:${(f.wait ?? 0).toFixed(0)}ms;animation-duration:${(f.ms ?? 1000).toFixed(0)}ms">${at(0, 0, f.size ?? 1.6, art)}</g></g>`;

const many = (n: number, one: (i: number) => string) => Array.from({ length: n }, (_, i) => one(i)).join('');

/** Out in all directions from one spot. */
export const burst = (art: string[], x: number, y: number, r = 130, { n = 10, wait = 0, ms = 900, size = 1.6 } = {}) =>
  many(n, (i) => {
    const turn = ((i + 0.5) / n) * Math.PI * 2;
    const reach = r * (i % 2 ? 0.68 : 1);
    return bit('burst', pick(art, i), {
      x,
      y,
      dx: Math.cos(turn) * reach,
      dy: Math.sin(turn) * reach,
      spin: i % 2 ? 60 : -60,
      size: size * (i % 2 ? 0.8 : 1),
      wait,
      ms,
    });
  });

/** A spark that climbs from (x, y) and goes off at (X, Y). */
export const firework = (art: string[], x: number, y: number, X: number, Y: number, wait: number, r = 105) =>
  bit('drift', at(0, 0, 1, P(STAR(9), '#FFF3B8', '', 3)), { x, y, dx: X - x, dy: Y - y, spin: 200, wait, ms: 420 }) +
  bit('pop', L(circ(0, 0, 11), '#FFF3B8', 2.4), { x: X, y: Y, size: 4.5, wait: wait + 330, ms: 420 }) +
  burst(art, X, Y, r, { wait: wait + 360, ms: 1050 });

/** Down past her, all across the stage. */
export const rain = (art: string[], n = 16, { ms = 1900, over = 750, size = 1.6 } = {}) =>
  many(n, (i) =>
    bit('drift', pick(art, i), {
      x: 40 + scatter(i, 0.618) * 520,
      y: -20,
      dx: scatter(i, 0.381) * 90 - 45,
      dy: 560 + scatter(i, 0.754) * 90,
      spin: scatter(i, 0.569) * 400 - 200,
      size: size * (0.75 + scatter(i, 0.3) * 0.5),
      wait: (i / n) * over,
      ms,
    }),
  );

/** Floating up around her, to both sides so that they don't cover her face. */
export const rise = (art: string[], n = 12, { ms = 1500, over = 900, size = 1.6, wait = 0 } = {}) =>
  many(n, (i) =>
    bit('drift', pick(art, i), {
      x: 300 + (i % 2 ? 1 : -1) * (110 + scatter(i, 0.618) * 150),
      y: 600 - scatter(i, 0.754) * 130,
      dx: (i % 2 ? 1 : -1) * scatter(i, 0.381) * 40,
      dy: -260 - scatter(i, 0.569) * 130,
      spin: scatter(i, 0.437) * 80 - 40,
      size: size * (0.75 + scatter(i, 0.3) * 0.5),
      wait: wait + (i / n) * over,
      ms,
    }),
  );

/** Blown across from her hand on the right to the left. */
export const blow = (art: string[], n = 16, { x = 430, y = 370, ms = 1300, over = 1300, size = 1.7 } = {}) =>
  many(n, (i) =>
    bit('drift', pick(art, i), {
      x,
      y: y + scatter(i, 0.437) * 40,
      dx: -330 - scatter(i, 0.618) * 160,
      dy: -190 + scatter(i, 0.381) * 400,
      spin: -500 * scatter(i, 0.569),
      size,
      wait: (i / n) * over,
      ms,
    }),
  );

const cloud = (ink: number) =>
  P(
    'M -16 9 C -27 6 -24 -9 -13 -8 C -10 -19 8 -19 11 -8 C 23 -11 27 6 16 9 C 10 16 -10 16 -16 9 Z',
    '#FFFDF6',
    '',
    ink,
  );
const puff = cloud(2.4);
/** Dust or snow kicked up on both sides of her feet. */
export const puffs = (wait: number, x = 300, y = 632) =>
  many(6, (i) =>
    bit('burst', puff, {
      x: x + (i % 2 ? 60 : -60),
      y,
      dx: (i % 2 ? 1 : -1) * (40 + i * 22),
      dy: -14 - (i % 3) * 22,
      size: 1.7 - i * 0.14,
      wait: wait + i * 25,
      ms: 700,
    }),
  );
/** A cloud of smoke big enough to hide her. */
export const smoke = (wait: number) =>
  many(16, (i) =>
    bit('pop', cloud(0.8), {
      x: 300 + (scatter(i, 0.618) - 0.5) * 360,
      y: 190 + (i / 15) * 410,
      size: 4.6 + scatter(i, 0.381) * 2,
      wait: wait + scatter(i, 0.754) * 90,
      ms: 750,
    }),
  );

/** Speed lines and the like that draw themselves. */
export const drawn = (d: string, color: string, w: number, wait = 0, ms = 1400) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="${w > 16 ? 'butt' : 'round'}" pathLength="1" class="bit-draw" style="animation-delay:${wait}ms;animation-duration:${ms}ms"/>`;
/** A rainbow from one side of her to the other, over her head. */
export const rainbow = (bands: string[], wait = 0, ms = 2400) => {
  const bow = (r: number) => `M ${300 - r} 610 V 330 A ${r} ${r} 0 0 1 ${300 + r} 330 V 610`;
  return (
    drawn(bow(233), INK, 88, wait, ms) +
    [0, 1, 2, 3, 4].map((i) => drawn(bow(265 - i * 16), bands[i], 17, wait, ms)).join('')
  );
};
/** Rings of sound, or of power. */
export const rings = (x: number, y: number, color: string, wait = 0, n = 3, size = 9) =>
  many(n, (i) => bit('pop', L(circ(0, 0, 11), color, 1.8), { x, y, size, wait: wait + i * 260, ms: 800 }));

// ----------------------------------------------------------------- pictures

const tint = (art: string, ...colors: string[]) => colors.map((c) => P(art, c, '', 2.6));
export const HEARTS = tint(HEART, C.pink, '#EE7FA4', '#D9504A');
export const STARS = tint(STAR(11), '#F9D65C', '#FFF3B8', C.pink, '#A9D3E6');
export const FLAKES = [
  FLAKE(INK, 5.4) + FLAKE('#FFFFFF'),
  FLAKE(INK, 5.4) + FLAKE('#BFE3F2'),
  P(circ(0, 0, 5), '#FFFFFF', '', 2.4),
];
/** The moon, big enough to stand in front of. */
export const bigMoon = P(
  circ(0, 0, 200),
  '#F9E7A6',
  F(circ(-70, -110, 34) + circ(90, -120, 24) + circ(130, -20, 30) + circ(-140, 10, 26), '#EBD48A'),
);
const fire = (ink: number) =>
  ['#F2792F', '#D8483A', '#F9B63C'].map((c) => P(FLAME, c, '', ink) + at(1, 4, 0.5, F(FLAME, '#FFF3B8')));
export const FLAMES = fire(2.6);
/** Dragon's breath, drawn bigger. */
export const BREATH = fire(1.4);
export const MOONS = [P(MOON, '#F6E7B8', '', 2.4), ...tint(STAR(11), '#CDB1DF', '#F9D65C')];
const bubble = (c: string) =>
  P(circ(0, 0, 11), c, F(circ(-4, -4, 3), '#FFFFFF') + L('M 3 7 Q 7 5 7 1', '#FFFFFF', 2), 2.2);
export const BUBBLES = [bubble('#BFE8F0'), bubble('#DDF4F8'), bubble('#F6D3E2')];
export const BANDS = tint(STAR(11), ...RAINBOW.slice(0, 5));
export const BATS = tint(BAT, '#5B4C57', '#8E6CB8').map((b) => b + F(circ(-2.5, 4, 1.6) + circ(2.5, 4, 1.6), C.cream));
export const BOLTS = tint(BOLT, '#F9D65C', '#FFF3B8');
const PETAL = 'M 0 11 C -11 3 -9 -9 0 -11 C 9 -9 11 3 0 11 Z';
export const petals = (...colors: string[]) => tint(PETAL, ...colors);
export const LEAF = (c: string) =>
  P('M 0 13 C -13 5 -10 -8 0 -14 C 10 -8 13 5 0 13 Z', c, '', 2.4) + L('M 0 9 V -7', dk(c, 0.3), 2);
export const FEATHER = (c: string) =>
  P('M -2 14 C -12 4 -8 -10 3 -15 C 10 -6 9 6 1 13 Z', c, '', 2.4) + L('M -3 18 L 3 -8', dk(c, 0.35), 2);
export const NOTE = (c: string) =>
  L('M -5 9 V -11 L 9 -14 V 6', INK, 6.5) +
  P(circ(-8, 9, 5, 4) + circ(6, 6, 5, 4), c, '', 2.4) +
  L('M -5 9 V -11 L 9 -14 V 6', c, 2.4);
export const CARROT =
  P('M -3 -11 C -12 -16 -8 -24 -4 -23 C -4 -30 4 -30 4 -23 C 8 -24 12 -16 3 -11 Z', '#7CC36A', '', 2.4) +
  P('M -8 -11 H 8 C 10 -2 4 14 0 20 C -4 14 -10 -2 -8 -11 Z', '#F59A45', L('M -8 -3 H -2 M 7 4 H 1', INK, 1.8), 2.4);
export const FISH = (c: string) =>
  P('M 14 0 C 6 -13 -8 -11 -13 -2 L -24 -10 V 10 L -13 2 C -8 11 6 13 14 0 Z', c, '', 2.4) + F(circ(6, -2, 2), INK);
export const BUTTERFLY = (c: string) =>
  P(
    'M 0 0 C -4 -16 -20 -16 -18 -5 C -17 1 -8 2 0 1 C -10 4 -12 14 -5 13 C -1 12 0 6 0 1 C 0 6 1 12 5 13 C 12 14 10 4 0 1 C 8 2 17 1 18 -5 C 20 -16 4 -16 0 0 Z',
    c,
    '',
    2.4,
  ) + L('M 0 -4 V 8', INK, 3);
export const SHINE = P(STAR(13, 0.28, 4), '#FFFFFF', '', 2.2);
export const CRUMB = (c: string) => P('M -5 -3 L 3 -6 L 6 2 L -2 6 Z', c, '', 2.2);

/** The bat Count Dracula turns into. */
export const bigBat =
  P(BAT, '#4A4042', '', 1) +
  F(circ(-2.6, 3.6, 1.7) + circ(2.6, 3.6, 1.7), '#FFF3B8') +
  F('M -2 8 l 1 3 l 1 -3 Z M 0 8 l 1 3 l 1 -3 Z', '#FFFFFF');

/** Fire from a jetpack nozzle at (0, 0), pointing down. */
const jet = P(
  'M -20 -10 C -44 40 -22 96 0 142 C 22 96 44 40 20 -10 Z',
  '#F2792F',
  F('M -14 -10 C -30 34 -14 72 0 104 C 14 72 30 34 14 -10 Z', '#F9B63C') +
    F('M -8 -10 C -16 20 -8 40 0 60 C 8 40 16 20 8 -10 Z', '#FFF3B8'),
);
export const jets = [149, 451]
  .map((x) => `<g transform="translate(${x} 584)"><g class="jet"><g class="flicker">${jet}</g></g></g>`)
  .join('');

/** A broom on its side, for sitting on. */
export const flyingBroom = (c: string) =>
  `<g class="ride-on" style="transform-origin:400px 540px">${
    L('M 150 566 L 560 540', INK, 23) +
    L('M 150 566 L 560 540', '#A9714B', 13) +
    P(
      'M 172 545 L 176 586 C 130 598 90 618 44 622 L 56 604 L 34 596 L 50 580 L 30 566 L 50 556 L 40 538 C 86 540 130 548 172 545 Z',
      c,
      L('M 160 556 L 62 552 M 160 567 L 52 578 M 162 576 L 66 604', dk(c, 0.4), 4),
    ) +
    P('M 166 540 L 184 538 L 190 586 L 170 588 Z', C.coral)
  }</g>`;

/** Under her soles: a board from the side, and flat on, for flipping. */
export const skateboard = (c: string) => {
  const wheels = P(circ(-74, 16, 14) + circ(74, 16, 14), '#F9D65C');
  const side =
    L('M -132 -18 Q -118 -4 -98 -4 H 98 Q 118 -4 132 -18', INK, 21) +
    L('M -132 -18 Q -118 -4 -98 -4 H 98 Q 118 -4 132 -18', c, 11) +
    wheels +
    F(circ(-74, 16, 4) + circ(74, 16, 4), INK);
  const flat = 'M -104 -29 H 104 A 29 29 0 0 1 104 29 H -104 A 29 29 0 0 1 -104 -29 Z';
  const under =
    P(flat, c, checks(-140, -30, 5, 6, 11, C.cream) + checks(85, -30, 5, 6, 11, C.cream)) +
    P(
      'M -66 -34 h 18 v 14 h -18 Z M -66 20 h 18 v 14 h -18 Z M 48 -34 h 18 v 14 h -18 Z M 48 20 h 18 v 14 h -18 Z',
      '#F9D65C',
    ) +
    at(0, 0, 1.7, SMILE());
  const face = (which: string, art: string) => `<g class="face-${which}">${art}</g>`;
  return `<g transform="translate(300 652)"><g class="ride-on"><g class="kickflip">${
    face('side', side) +
    face('under', under) +
    face('top', P(flat, '#5B4C57', F('M -140 8 H 140 V 30 H -140 Z', INK, 0.25)))
  }</g></g></g>`;
};
export const snowboard = (c: string) => {
  const d = 'M -158 -26 Q -138 -4 -108 -4 H 108 Q 138 -4 158 -26';
  return `<g transform="translate(300 652)"><g class="ride-on">${
    L(d, INK, 24) + L(d, c, 14) + L('M -90 -4 H -58 M 58 -4 H 90', '#EE7FA4', 14) + L('M -28 -4 H 28', '#8E6CB8', 14)
  }</g></g>`;
};

/** Up from the goblet at (x, y), round a loop, and into her mouth. */
export const loopyStraw = (x: number, y: number, juice: string) => {
  const d = `M ${x} ${y} C ${x + 6} ${y - 60} ${x - 50} ${y - 70} ${x - 48} ${y - 34} C ${x - 46} ${y - 8} ${x - 6} ${y - 24} ${x - 34} ${y - 56} C ${x - 54} ${y - 78} 330 372 304 426`;
  return (
    drawn(d, INK, 15, 0, 2600) +
    drawn(d, '#FFFFFF', 8, 0, 2600) +
    `<path d="${d}" fill="none" stroke="${juice}" stroke-width="6" stroke-dasharray="26 16" class="sip"/>`
  );
};

// ------------------------------------------------------------- zombie hands
// These and the mummies stand on the ground at 0, 0, with enough of them to go under it.

/** Fingers are thick lines. Outlines go under everything, so that the hand is all one shape. */
const palm = (skin: string, fingers: string, back: string) =>
  L(fingers, INK, 26) + L(back, INK, 54) + L(fingers, skin, 17) + L(back, skin, 45);
const sleeve = (c: string) =>
  P(
    'M -31 200 V -16 L -21 -27 L -13 -15 L -3 -28 L 7 -16 L 17 -27 L 31 -14 V 200 Z',
    c,
    F('M 12 -40 H 40 V 200 H 12 Z', INK, 0.16),
  );
const arm = (skin: string, cloth: string) =>
  P('M -17 200 V -70 H 17 V 200 Z', skin, F('M 6 -80 H 30 V 200 H 6 Z', dk(skin, 0.14))) + sleeve(cloth);
/** Reaching up with its fingers spread. */
const reaching = (skin: string, cloth: string) =>
  arm(skin, cloth) +
  palm(
    skin,
    'M -17 -104 L -31 -138 M -5 -108 L -9 -152 M 9 -108 L 14 -150 M 19 -102 L 36 -132 M -14 -80 L -46 -100',
    'M -6 -86 L 6 -86',
  ) +
  L('M -33 -141 l -2 -5 M -10 -155 v -5 M 15 -153 l 1 -5 M 39 -136 l 3 -4', dk(skin, 0.5), 7) +
  at(3, -48, 0.95, STITCH(INK, 3.2), -10);
/** Fingers curled, ready to grab. */
const grabbing = (skin: string, cloth: string) =>
  arm(skin, cloth) +
  palm(
    skin,
    'M -17 -102 L -36 -124 L -28 -140 M -5 -108 L -13 -138 L -2 -150 M 9 -108 L 15 -138 L 27 -146 M 19 -100 L 40 -116 L 50 -106 M -14 -80 L -44 -84 L -52 -98',
    'M -6 -86 L 6 -86',
  ) +
  at(2, -84, 0.62, PATCH(lt(skin, 0.3)), 12);
/** Nothing left but the bones. */
const BONES =
  'M 0 200 V -66 M -10 -82 L -17 -108 L -30 -136 M -3 -86 L -6 -114 L -9 -148 M 4 -86 L 9 -114 L 14 -146 M 11 -80 L 22 -104 L 36 -128 M -10 -72 L -30 -82 L -44 -98 M -10 -74 H 10';
const bony = (_: string, cloth: string) => L(BONES, INK, 20) + L(BONES, '#FFF8EE', 11.5) + sleeve(cloth);

const GREENS = ['#9CC57F', '#8DB8A2', '#B3C58A'];
const RAGS = ['#6E7FA6', '#8E6CB8', '#A8715A', '#5B7F78'];
/** A heap of earth, with whatever it is coming out of the top. */
const mound = (dirt: string) =>
  P(
    'M -58 14 C -56 -6 -38 -4 -31 -13 C -20 -23 -8 -14 0 -19 C 12 -25 20 -14 31 -13 C 42 -8 56 -6 58 14 Q 0 25 -58 14 Z',
    dirt,
    F('M -70 8 Q 0 20 70 2 V 40 H -70 Z', dk(dirt, 0.2)) + F(circ(-24, -2, 4) + circ(20, -5, 3.4), lt(dirt, 0.3)),
  ) + P('M -66 14 l 7 -8 l 9 7 l -5 7 Z M 52 17 l 8 -9 l 9 6 l -4 8 Z', dirt, '', 3.6);
const ABOVE = 'M -130 -230 H 130 V 6 H -130 Z';

/** Where something comes out of the ground: x, y, size, and when in ms. */
type Spot = [x: number, y: number, size: number, wait: number];

/** Things that burst out of the ground, sway about, and sink again. */
const outOfTheGround = (spots: Spot[], ms: number, dirt: string, one: (i: number) => string) =>
  spots
    .map(([x, y, size, wait], i) => {
      const life = `animation-delay:${wait}ms;animation-duration:${ms - wait - 60}ms`;
      return (
        `<g transform="translate(${x} ${y}) scale(${i % 2 ? -size : size} ${size})">` +
        `<clipPath id="above"><path d="${ABOVE}"/></clipPath>` +
        `<g clip-path="url(#above)"><g class="rising" style="${life}"><g class="grasping" style="animation-delay:${-i * 170}ms">${one(i)}</g></g></g>` +
        `<g class="mound" style="${life}">${mound(dirt)}</g></g>` +
        burst([CRUMB(dirt), CRUMB(dk(dirt, 0.2))], x, y - 12, 95 * size, {
          n: 8,
          wait: wait + 180,
          ms: 750,
          size: 1.7 * size,
        })
      );
    })
    .join('');

export const zombieHands = (spots: Spot[], ms: number) =>
  outOfTheGround(spots, ms, '#8A6B58', (i) =>
    pick([reaching, grabbing, bony, grabbing, reaching], i)(pick(GREENS, i), pick(RAGS, i)),
  );

// ----------------------------------------------------------------- mummies

const LINEN = '#F6EBD6';
const wraps = (d: string) => L(d, dk(LINEN, 0.3), 3.4);
const MUMMY_ARMS = 'M -30 -58 C -52 -56 -66 -66 -74 -88 M 30 -58 C 52 -56 66 -66 74 -88';
/** What its eyes do, by turns. */
const PEEPERS = [
  P(circ(-15, -122, 10) + circ(15, -122, 10), '#FFFFFF', '', 3) + F(circ(-12, -121, 5) + circ(18, -121, 5), INK),
  P(circ(-15, -122, 10), '#FFFFFF', '', 3) +
    F(circ(-13, -121, 5), INK) +
    L('M 6 -121 Q 15 -129 24 -121', '#FFFFFF', 4.5),
  at(-15, -121, 1, F(HEART, '#F58BB0')) + at(15, -121, 1, F(HEART, '#F58BB0')),
  L('M -24 -118 Q -15 -128 -6 -118 M 6 -118 Q 15 -128 24 -118', '#FFFFFF', 4.5),
];
/** Something from its tomb to wear. */
const FINERY = [
  () => '',
  // A striped headdress like hers.
  (c: string) =>
    P(
      'M -43 -132 C -40 -176 40 -176 43 -132 L 52 -78 H 34 L 32 -132 Q 0 -150 -32 -132 L -34 -78 H -52 Z',
      '#F0BE4E',
      L(
        'M -24 -168 L -34 -134 M 0 -174 V -138 M 24 -168 L 34 -134 M -52 -112 H -32 M -54 -94 H -32 M 52 -112 H 32 M 54 -94 H 32',
        c,
        8,
      ),
    ) + P(circ(0, -152, 7), '#D9574C', '', 3),
  // A bow.
  () => at(20, -158, 0.42, P(bowTie, C.pink, '', 7) + P(circ(0, 0, 10), C.pink, '', 7), 14),
  // A gold collar.
  (c: string) =>
    P('M -34 -76 Q 0 -58 34 -76 L 40 -58 Q 0 -34 -40 -58 Z', '#F0BE4E', L('M -38 -66 Q 0 -45 38 -66', c, 5), 3.6),
];
const bowTie = 'M -5 0 C -24 -26 -48 -20 -46 0 C -48 20 -24 26 -5 0 Z M 5 0 C 24 -26 48 -20 46 0 C 48 20 24 26 5 0 Z';

/** A little mummy, arms up, coming undone at the edges. */
const mummy = (i: number, trim: string) =>
  L('M 74 -88 C 92 -84 84 -62 98 -54', INK, 13) +
  L('M 74 -88 C 92 -84 84 -62 98 -54', LINEN, 6) +
  L(MUMMY_ARMS, INK, 33) +
  L(MUMMY_ARMS, LINEN, 24) +
  wraps(
    'M -44 -70 L -50 -47 M -60 -83 L -72 -66 M -84 -84 L -64 -92 M 44 -70 L 50 -47 M 60 -83 L 72 -66 M 84 -84 L 64 -92',
  ) +
  P(
    'M -36 -80 H 36 C 44 -40 44 20 40 200 H -40 C -44 20 -44 -40 -36 -80 Z',
    LINEN,
    F('M 16 -90 H 60 V 200 H 14 C 26 40 26 -40 16 -90 Z', dk(LINEN, 0.13)) +
      wraps('M -50 -52 L 50 -66 M -50 -34 L 50 -46 M -50 -24 L 50 -14 M -50 -8 L 50 4 M -50 22 L 50 10'),
  ) +
  P(
    'M -44 -118 C -44 -146 -26 -164 0 -164 C 26 -164 44 -146 44 -118 C 44 -90 26 -74 0 -74 C -26 -74 -44 -90 -44 -118 Z',
    LINEN,
    F('M 12 -170 H 60 V -70 H 6 C 30 -86 34 -140 12 -170 Z', dk(LINEN, 0.13)) +
      wraps('M -50 -148 L 30 -168 M -50 -138 L 50 -154 M -50 -94 L 50 -100 M -40 -84 L 40 -88') +
      P('M -52 -134 Q 0 -146 52 -136 V -110 Q 0 -102 -52 -110 Z', '#4A4042', '', 3.4),
  ) +
  pick(PEEPERS, i) +
  pick(FINERY, i)(trim);

export const mummies = (spots: Spot[], ms: number, trim: string) =>
  outOfTheGround(spots, ms, '#E2BC7A', (i) => mummy(i, trim));

// ------------------------------------------------------------ the tree dress

/** Thrown from (x, y), `up` and over, to bounce on the `ground` and stay there until `back`. */
const toss = (
  art: string,
  x: number,
  y: number,
  dx: number,
  up: number,
  ground: number,
  spin: number,
  wait: number,
  back: number,
) =>
  `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><g class="bit-fling" style="--x:${dx.toFixed(0)}px;--y:${up.toFixed(0)}px;--g:${(ground - y).toFixed(0)}px;--spin:${spin}deg;animation-delay:${wait}ms,${back - 200}ms">${art}</g></g>`;

/** Every ornament flung off as she spins, to bounce, and lie there until `back`, when it is on her again. */
export const flungOff = (first: number, every: number, back: number) =>
  BAUBLES.map(([X, Y, color], i) => {
    const x = 300 + (X - 300) * 0.84;
    const y = 460 + (Y - 372) * 0.86;
    // One for this side, one for that; and every so often one that goes a long way.
    const way = i % 2 ? 1 : -1;
    const dx = way * (i % 5 === 4 ? 420 + i * 9 : 95 + scatter(i, 0.618) * 165);
    const ground = 664 + scatter(i, 0.381) * 72;
    const art = at(0, 0, 1.35, BAUBLE(BAUBLE_COLORS[color]));
    return toss(art, x, y, dx, -190 - scatter(i, 0.754) * 230, ground, way * 540, first + i * every, back);
  }).join('') +
  // And some straight at whoever is watching.
  many(4, (i) =>
    bit('drift', at(0, 0, 1, BAUBLE(BAUBLE_COLORS[i])), {
      x: 300,
      y: 540,
      dx: (i % 2 ? 1 : -1) * (430 - i * 40),
      dy: [-330, -200, 60, 130][i],
      size: 5.5,
      spin: i % 2 ? 260 : -260,
      wait: first + 200 + i * 330,
      ms: 800,
    }),
  );

/** What she says, from `wait` for `ms`. The tail points at her mouth. */
export const says = (words: string, x: number, y: number, wait: number, ms: number) =>
  `<g transform="translate(${x} ${y})"><g class="bit-say" style="animation-delay:${wait}ms;animation-duration:${ms}ms">` +
  P(
    'M -72 44 C -112 34 -118 -36 -72 -48 C -36 -60 36 -60 72 -48 C 118 -36 116 34 72 44 C 40 52 4 54 -26 51 L -78 92 L -62 46 Z',
    '#FFFFFF',
    '',
    5,
  ) +
  `<text y="17" text-anchor="middle" font-size="54" font-weight="800" fill="${INK}">${words}</text></g></g>`;
/** A drop of worry. */
export const DROP = P('M 0 -12 C 8 -2 9 3 6 8 C 3 12 -3 12 -6 8 C -9 3 -8 -2 0 -12 Z', '#9AD4EE', '', 2.6);

// ---------------------------------------------------------------- the sleigh

const FUR = '#B98258';
const ANTLERS = 'M 40 -48 C 34 -58 36 -68 42 -76 M 37 -60 L 26 -68 M 46 -50 C 44 -60 50 -68 57 -72 M 48 -62 L 44 -72';
const LEGS = 'M -28 8 L -48 22 L -44 36 M -20 12 L -32 34 M 24 8 L 46 14 L 44 30 M 16 12 L 34 30';
/** One galloping reindeer. */
const reindeer = (nose: string) =>
  L(LEGS, INK, 14) +
  L(LEGS, dk(FUR, 0.15), 6.5) +
  P('M -34 -8 C -46 -20 -54 -8 -48 0 C -44 6 -38 4 -34 2 Z', '#F3E3CF', '', 3.4) +
  L(ANTLERS, INK, 11) +
  L(ANTLERS, '#E9CFA4', 4.6) +
  P(
    'M -36 -6 C -34 -20 4 -20 14 -14 C 18 -28 24 -40 36 -46 C 46 -52 58 -46 66 -36 C 74 -32 72 -20 62 -20 C 54 -18 48 -18 42 -16 C 38 -4 36 12 24 16 C 4 20 -22 18 -32 14 C -38 8 -38 0 -36 -6 Z',
    FUR,
    F('M -44 8 Q 0 16 34 4 V 30 H -44 Z', dk(FUR, 0.18)) + L('M 18 -24 L 42 -10', '#D0433F', 8),
    3.8,
  ) +
  P('M 34 -46 C 24 -56 16 -50 18 -42 C 24 -36 32 -38 36 -42 Z', FUR, '', 3.4) +
  F(circ(52, -37, 3), INK) +
  P(circ(69, -31, 5.5), nose, '', 3);
const santa =
  P('M -8 4 C -12 -44 40 -44 38 4 Z', '#D0433F', F('M 8 -40 H 20 V 10 H 8 Z', '#FFFDF6'), 3.8) +
  `<g class="waving">${L('M 30 -24 L 52 -48', INK, 19)}${L('M 30 -24 L 52 -48', '#D0433F', 11)}${P(circ(55, -52, 7), '#FFFDF6', '', 3.4)}</g>` +
  P(circ(15, -50, 17), '#FBCDB4', '', 3.8) +
  P(
    'M -4 -52 C -8 -28 4 -18 16 -18 C 30 -18 38 -32 33 -52 C 28 -44 22 -44 16 -46 C 8 -44 2 -46 -4 -52 Z',
    '#FFFDF6',
    '',
    3.6,
  ) +
  F(circ(10, -54, 2.2) + circ(23, -54, 2.2), INK) +
  F(circ(17, -47, 3.4), '#EF8E8A') +
  P('M -4 -60 C 0 -84 24 -86 34 -72 C 24 -76 20 -72 32 -60 Z', '#D0433F', '', 3.6) +
  P('M -7 -64 Q 14 -70 36 -64 V -56 Q 14 -62 -7 -56 Z', '#FFFDF6', '', 3.4) +
  P(circ(36, -72, 5.5), '#FFFDF6', '', 3);
const SACK = 'M -62 -10 C -88 -50 -66 -92 -38 -86 C -10 -92 4 -46 -6 -10 Z';
/** Santa, all his presents and two reindeer, flying to the right. */
export const SLEIGH = at(
  -95,
  0,
  1,
  L('M -72 44 H 46 C 68 44 76 30 68 20 M -44 22 V 44 M 22 22 V 44', INK, 12) +
    L('M -72 44 H 46 C 68 44 76 30 68 20 M -44 22 V 44 M 22 22 V 44', C.gold, 5) +
    at(-58, -58, 0.95, GIFT('#6FB7DE', '#FFFDF6'), -18) +
    at(-22, -62, 0.95, GIFT('#F58BB0', C.gold), 14) +
    P(SACK, '#9C6B4C', F('M -24 -90 H 10 V 0 H -18 C -10 -30 -12 -60 -24 -90 Z', INK, 0.14), 3.8) +
    santa +
    P(
      'M -60 -34 C -52 -8 -20 -8 0 -8 C 20 -8 36 -14 42 -40 C 46 -54 66 -50 62 -36 C 58 0 40 24 0 26 H -40 C -66 24 -76 -6 -82 -40 C -84 -52 -64 -48 -60 -34 Z',
      '#4E9B5C',
      F('M -80 8 Q 0 18 70 0 V 40 H -80 Z', dk('#4E9B5C', 0.2)) +
        L('M -70 -36 C -62 2 -30 4 0 4 C 28 4 46 -6 52 -38', C.gold, 5),
      3.8,
    ) +
    L('M 44 -18 Q 110 -4 262 -22', INK, 3.6) +
    `<g transform="translate(140 -8)"><g class="gallop">${reindeer('#5A4038')}</g></g>` +
    `<g transform="translate(244 -8)"><g class="gallop" style="animation-delay:-180ms">${reindeer('#E4524E')}</g></g>`,
);
/** Past her once: far away behind her, or close by in front and the other way. */
export const sleigh = (way: 'far' | 'near', wait: number, ms: number) =>
  `<g class="sleigh-${way}" style="animation-delay:${wait}ms;animation-duration:${ms}ms">${
    way === 'far' ? SLEIGH : `<g transform="scale(-1 1)">${SLEIGH}</g>`
  }</g>`;

const WRAPPING: [string, string][] = [
  ['#E4524E', C.gold],
  ['#6FB7DE', '#FFFDF6'],
  ['#4E9B5C', '#E4524E'],
  ['#F58BB0', '#FFFDF6'],
  ['#B48AD0', C.gold],
];
const gift = (i: number) => GIFT(...pick(WRAPPING, i));
const CHUTE = (c: string) =>
  L('M -40 -92 L -14 -42 M 40 -92 L 14 -42 M 0 -88 V -46', INK, 2.6) +
  P(
    'M -44 -90 C -44 -144 44 -144 44 -90 Q 30 -100 15 -90 Q 0 -100 -15 -90 Q -30 -100 -44 -90 Z',
    c,
    F('M -15 -84 C -18 -110 -12 -126 0 -134 C 12 -126 18 -110 15 -84 Z', '#FFFDF6'),
    3.4,
  );
/** Presents under parachutes, each landing at [x, y] to wait there until `back`. */
export const airmail = (spots: [x: number, y: number, wait: number][], back: number) =>
  spots
    .map(([x, y, wait], i) => {
      const fall = `animation-delay:${wait}ms`;
      return (
        `<g transform="translate(${x} ${y})"><g class="bit-land" style="animation-delay:${wait}ms,${back - 200}ms">` +
        at(0, 0, 1.25, `<g class="chute" style="${fall}">${CHUTE(pick(WRAPPING, i)[0])}</g>` + gift(i)) +
        '</g></g>'
      );
    })
    .join('');
/** Presents thrown out on the way past, each landing at [x, y]. */
export const thrown = (spots: [x: number, y: number, wait: number][], back: number) =>
  spots
    .map(([x, y, wait], i) => {
      const art = at(0, 0, 1.25, gift(i + 3));
      // Right way up when it lands.
      return toss(art, x + 90, 560, -90, -130, y, -360, wait, back);
    })
    .join('');
