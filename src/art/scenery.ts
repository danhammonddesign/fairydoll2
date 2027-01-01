import { C, INK, RAINBOW, dk, lt } from './palette';
import { SLEIGH } from './tricks';
import { F, L, P, at, circ, dots, ellipse, idFor, spread } from './ink';
import {
  BAUBLE,
  BAUBLE_COLORS,
  GIFT,
  bow,
  braid,
  pair,
  TEMPLE_CAT,
  blossom,
  BOLT,
  FLAME,
  HEART,
  SHELL,
  STAR,
  shellLines,
} from './motifs';

// Things to put in a place: skies, trees, castles, fish. Things far away are flat
// colour, and things close to the doll have an ink outline like hers.

// ------------------------------------------------------------------- moving
// Each of these wraps a drawing in a group that index.css moves, but only on the
// big stage. On buttons and in the closet it stays exactly where it's drawn,
// so always draw it somewhere it can be seen.

type Motion = 'bob' | 'rock' | 'twinkle' | 'light' | 'flap' | 'flit' | 'turn' | 'swell' | 'hop' | 'peek' | 'shoot';

/** `rock`, `turn`, `swell` and `flap` turn about 0,0, so put them inside an `at`. */
export const move = (how: Motion, art: string, secs: number, delay = 0, vars = '') =>
  `<g class="${how}" style="animation-duration:${secs}s;animation-delay:${-delay}s;${vars}">${art}</g>`;

/** Something drawn at `x` that crosses the whole view and comes round again. Swap `from` and `to` to go left. */
export const drift = (x: number, art: string, secs: number, from = -320, to = 920) =>
  `<g class="drift" style="--a:${from - x}px;--b:${to - x}px;animation-duration:${secs}s;animation-delay:${(-secs * (x - from)) / (to - from)}s">${art}</g>`;
/** The same going down, or up if `from` is below `to`. */
export const fall = (y: number, art: string, secs: number, from = -260, to = 640) =>
  `<g class="fall" style="--a:${from - y}px;--b:${to - y}px;animation-duration:${secs}s;animation-delay:${(-secs * (y - from)) / (to - from)}s">${art}</g>`;

/** Evenly scattered, but the same every time: 0 to 1. */
export const scatter = (i: number, step: number) => (i * step) % 1;

// --------------------------------------------------------------- backdrops

export const sky = (c: string) => F('M -1300 -900 H 1900 V 1600 H -1300 Z', c);
export const ground = (c: string) => F('M -1300 610 H 1900 V 1600 H -1300 Z', c) + L('M -1300 610 H 1900', INK, 3.5);

/** Repeat a 600-wide backdrop off both sides, mirrored so that the edges meet. */
export const wide = (art: string) => {
  const id = idFor(art);
  return (
    `<g id="${id}">${art}</g>` +
    ['scale(-1 1)', 'translate(1200 0) scale(-1 1)', 'translate(-1200 0)', 'translate(1200 0)']
      .map((t) => `<use href="#${id}" transform="${t}"/>`)
      .join('')
  );
};

const CLOUD = 'M -48 14 C -58 -10 -28 -20 -20 -10 C -14 -36 18 -34 22 -10 C 42 -22 58 0 46 14 Z';
export const cloud = (x: number, y: number, s: number, c = '#FFFDF6', o = 1) => at(x, y, s, F(CLOUD, c, o));
/** Clouds sailing across the sky: [x, y, size, seconds to cross]. */
export const clouds = (list: number[][], c?: string, o?: number) =>
  list.map(([x, y, s, secs]) => drift(x, cloud(x, y, s, c, o), secs)).join('');

/** Stars that twinkle: [x, y, turn, size]. */
export const stars = (list: number[][], c: string, r = 10) =>
  list
    .map(([x, y, turn = 0, s = 1], i) =>
      move('twinkle', at(x, y, s, F(STAR(r, 0.48), c), turn), 1.3 + scatter(i, 0.618) * 1.8, i * 0.7),
    )
    .join('');

/** A world far away, lit from its left: `inside` is painted on it. */
export const world = (r: number, c: string, inside = '') =>
  P(
    circ(0, 0, r),
    c,
    inside +
      `<path d="M ${-r} ${-r} H ${r} V ${r} H ${-r} Z ${circ(-r * 0.26, -r * 0.22, r)}" fill="#1B1740" fill-rule="evenodd" fill-opacity="0.26"/>`,
    3.4,
  );
/** A world with a ring round it, half of it passing behind. */
export const ringed = (r: number, c: string, ring: string, inside = '') => {
  const half = (over: number) => `M ${-r * 1.75} 0 A ${r * 1.75} ${r * 0.44} 0 0 ${over} ${r * 1.75} 0`;
  const band = (d: string) => L(d, INK, r * 0.38) + L(d, ring, r * 0.38 - 7);
  return band(half(1)) + world(r, c, inside) + band(half(0));
};
/** A small moon's craters: [x, y, size]. */
export const craters = (list: number[][], c: string) => list.map(([x, y, q]) => ellipse(x, y, q, q * 0.84, c)).join('');

export const shootingStar = (x: number, y: number, c: string, secs: number, delay = 0) =>
  at(
    x,
    y,
    1,
    move(
      'shoot',
      L('M 14 -9 L 74 -47', c, 5) + L('M 20 2 L 58 -20 M 6 -16 L 38 -38', c, 2.5) + F(STAR(13, 0.48), c),
      secs,
      delay,
    ),
  );

export const sun = (x: number, y: number, r: number, c = '#F8D58A') =>
  at(
    x,
    y,
    1,
    move(
      'turn',
      [...Array(12)]
        .map((_, i) => `<g transform="rotate(${i * 30})">${F(`M -7 ${-r - 9} L 0 ${-r - 27} L 7 ${-r - 9} Z`, c)}</g>`)
        .join(''),
      40,
    ) + F(circ(0, 0, r), c),
  );

/** A row of waves that rolls along by one wave at a time. */
export const waves = (y: number, c: string, secs: number, foam?: string) => {
  const top = `M -1300 ${y} ` + 'q 25 -18 50 0 t 50 0 '.repeat(32);
  return `<g class="roll" style="animation-duration:${secs}s">${F(`${top} V 640 H -1300 Z`, c)}${foam ? L(top, foam, 4) : ''}</g>`;
};

/** Things that keep falling, like snow: `one` draws the nth. A different `first` scatters them differently. */
export const falling = (n: number, one: (i: number) => string, secs = 9, first = 0) =>
  [...Array(n)]
    .map((_, k) => {
      const i = k + first;
      const x = -200 + scatter(i, 0.618) * 1000;
      const y = -200 + scatter(i, 0.7549) * 800;
      return fall(
        y,
        at(x, y, 0.7 + scatter(i, 0.2971) * 0.7, move('rock', one(i), 2 + scatter(i, 0.293) * 2, i, '--r:14deg')),
        secs * (0.75 + scatter(i, 0.4142) * 0.6),
      );
    })
    .join('');
/** Things that keep floating up, like bubbles. */
export const rising = (n: number, one: (i: number) => string, secs = 9) =>
  [...Array(n)]
    .map((_, i) => {
      const x = -200 + scatter(i, 0.618) * 1000;
      const y = -150 + scatter(i, 0.7549) * 720;
      return fall(
        y,
        at(x, y, 0.6 + scatter(i, 0.2971) * 0.7, one(i)),
        secs * (0.75 + scatter(i, 0.4142) * 0.6),
        640,
        -260,
      );
    })
    .join('');

// ------------------------------------------------------------------ growing

export const cactus = (x: number, y: number, s = 1, pot = C.coral) =>
  at(
    x,
    y,
    s,
    P(
      'M -18 -34 V -70 Q -18 -92 0 -92 Q 18 -92 18 -70 V -34 Z',
      '#7FA06C',
      F('M 6 -100 H 30 V -30 H 6 Z', dk('#7FA06C')),
    ) +
      P('M 17 -52 H 26 V -64 Q 32 -72 38 -64 V -50 Q 38 -40 28 -40 H 17 Z', '#7FA06C') +
      L('M -8 -76 V -68 M -8 -56 V -48 M 5 -64 V -56', dk('#7FA06C', 0.5), 3) +
      P('M -26 -36 H 26 L 20 0 H -20 Z', pot, F('M 8 -40 H 30 V 0 H 8 Z', dk(pot))) +
      P('M -29 -40 H 29 V -28 H -29 Z', pot),
  );
/** A bare, twisty tree. */
export const bare = (x: number, s: number, c: string, f = 1) =>
  at(
    x,
    612,
    1,
    `<g transform="scale(${s * f} ${s})">` +
      F(
        'M -20 0 C -10 -60 -14 -140 -12 -240 C -20 -290 -40 -330 -62 -360 L -52 -364 C -30 -340 -14 -316 -4 -290 C 0 -330 4 -390 -4 -452 C 16 -390 12 -320 12 -280 C 24 -310 44 -330 66 -344 L 72 -336 C 44 -310 24 -270 18 -230 C 16 -140 18 -60 28 0 Z',
        c,
      ) +
      '</g>',
  );
export const mush = (x: number, y: number, s: number, c: string) =>
  at(
    x,
    y,
    s,
    P('M -11 0 C -8 -14 -10 -26 -12 -34 H 12 C 10 -26 8 -14 11 0 Z', C.cream) +
      P(
        'M -34 -30 C -34 -62 34 -62 34 -30 Q 0 -20 -34 -30 Z',
        c,
        ellipse(-14, -44, 6, 5, C.cream) + ellipse(10, -50, 5, 4, C.cream) + ellipse(22, -36, 5, 4, C.cream),
      ),
  );
export const tulip = (x: number, y: number, s: number, c: string) =>
  at(
    x,
    y,
    s,
    move(
      'rock',
      L('M 0 0 V -40', INK, 8) +
        L('M 0 0 V -40', '#7FA06C', 3) +
        P('M 0 -8 C -6 -22 -18 -24 -22 -24 C -20 -10 -10 -4 0 -4 Z', '#7FA06C', '', 3.5) +
        P('M -14 -56 L -7 -48 L 0 -60 L 7 -48 L 14 -56 C 16 -40 10 -34 0 -34 C -10 -34 -16 -40 -14 -56 Z', c, '', 3.5),
      2.6,
      x / 100,
      '--r:5deg',
    ),
  );
const LEAFY =
  'M -58 -96 C -86 -140 -52 -186 -22 -178 C -8 -216 48 -204 48 -168 C 84 -152 72 -92 36 -86 C 10 -70 -34 -70 -58 -96 Z';
export const tree = (x: number, s: number, c: string, trunk = dk(c, 0.18)) =>
  at(x, 612, s, F('M -10 0 V -90 H 10 V 0 Z', trunk) + move('rock', F(LEAFY, c), 4, x / 90, '--r:1.6deg'));
export const pine = (x: number, s: number, c: string) =>
  at(
    x,
    612,
    s,
    F('M -8 0 V -30 H 8 V 0 Z', '#8B7A78') +
      F('M -62 -26 L -30 -84 H -46 L -20 -132 H -32 L 0 -190 L 32 -132 H 20 L 46 -84 H 30 L 62 -26 Z', c) +
      F('M -32 -132 L 0 -190 L 32 -132 Q 16 -122 0 -134 Q -16 -122 -32 -132 Z', '#FFFFFF') +
      F(
        'M -46 -84 L -36 -100 Q -14 -92 0 -98 Q 16 -92 36 -100 L 46 -84 Q 22 -74 0 -84 Q -22 -74 -46 -84 Z',
        '#FFFFFF',
        0.75,
      ),
  );
const FROND = 'M 0 0 C 30 -44 86 -44 116 4 C 92 -8 84 -4 78 2 C 66 -10 56 -8 50 0 C 38 -10 24 -8 0 8 Z';
export const palm = (x: number, y: number, s: number, f = 1) =>
  at(
    x,
    y,
    1,
    `<g transform="scale(${s * f} ${s})">` +
      P(
        'M -14 0 C -6 -120 -2 -210 26 -300 L 42 -294 C 22 -210 14 -120 18 0 Z',
        '#C39A72',
        [40, 90, 140, 190, 240].map((d) => L(`M -20 ${-d} Q 10 ${-d + 14} 50 ${-d}`, dk('#C39A72', 0.3), 4)).join(''),
      ) +
      at(
        34,
        -298,
        1,
        move(
          'rock',
          [165, -150, -100, -45, 15]
            .map(
              (a, i) =>
                `<g transform="rotate(${a})${a > 90 || a < -90 ? ' scale(1 -1)' : ''}">${P(FROND, i % 2 ? '#8DB57C' : '#7BA56E')}</g>`,
            )
            .join('') +
            P(circ(-8, 12, 11), '#A9714B') +
            P(circ(13, 14, 11), '#A9714B'),
          3.4,
          0,
          '--r:4deg',
        ),
      ) +
      '</g>',
  );
export const kelp = (x: number, s: number, c: string) =>
  at(
    x,
    612,
    s,
    move(
      'rock',
      F('M -8 0 C -26 -40 12 -70 -6 -112 C -22 -150 8 -180 2 -210 C 28 -176 4 -150 16 -112 C 32 -70 -4 -40 14 0 Z', c),
      3.2,
      x / 70,
      '--r:5deg',
    ),
  );
export const coral = (x: number, y: number, s: number, c: string) => {
  const d = 'M 0 0 V -60 M 0 -24 C -26 -26 -26 -46 -24 -62 M 0 -36 C 24 -38 24 -56 22 -74 M -24 -46 L -38 -58';
  return at(x, y, s, L(d, INK, 20) + L(d, c, 11));
};

// ----------------------------------------------------------------- creatures

/** Faces left. */
export const fish = (c: string) =>
  P(
    'M -26 0 C -14 -20 12 -18 20 -3 L 36 -15 V 15 L 20 3 C 12 18 -14 20 -26 0 Z',
    c,
    F('M -4 -22 h 9 v 44 h -9 Z', C.cream),
    4,
  ) + L('M -14 -3 v 1', INK, 5);
/** Fish crossing the sea: [x, y, size, seconds, 1 to swim right]. */
export const shoal = (list: [number, number, number, number, number, string][]) =>
  list
    .map(([x, y, s, secs, right, c]) =>
      drift(
        x,
        at(
          x,
          y,
          1,
          move('bob', `<g transform="scale(${right ? -s : s} ${s})">${fish(c)}</g>`, 1.6, x / 50, '--h:14px'),
        ),
        secs,
        right ? -320 : 920,
        right ? 920 : -320,
      ),
    )
    .join('');
/** Faces right. */
export const whale = (c: string) =>
  F(
    'M 84 -6 C 88 34 40 52 -10 46 C -44 42 -68 28 -88 -4 C -104 0 -122 -8 -126 -28 C -112 -28 -100 -24 -94 -18 C -94 -30 -86 -44 -72 -48 C -70 -34 -74 -22 -78 -12 C -54 8 -30 -6 -14 -24 C 16 -56 78 -48 84 -6 Z',
    c,
  ) +
  F('M 82 8 C 78 40 30 52 -10 46 C -32 43 -48 37 -62 26 C -14 38 40 30 82 8 Z', lt(c, 0.5)) +
  L('M 56 -10 q 6 -7 12 0', dk(c, 0.6), 4) +
  L('M 38 -52 V -66 M 38 -66 q -4 -16 -18 -12 M 38 -66 q 4 -16 18 -12', lt(c, 0.5), 5);
export const jelly = (c: string) =>
  [-20, -7, 7, 20]
    .map((x, i) => L(`M ${x} 0 q ${i % 2 ? 9 : -9} 14 0 28 t 0 ${24 + (i % 2) * 8}`, dk(c, 0.1), 5))
    .join('') +
  P(
    'M -34 2 C -36 -48 36 -48 34 2 Q 26 10 17 2 Q 8 10 0 2 Q -8 10 -17 2 Q -26 10 -34 2 Z',
    c,
    ellipse(-14, -20, 7, 10, lt(c, 0.5)),
    4,
  ) +
  L('M -9 -10 v 1 M 9 -10 v 1', INK, 5.5) +
  L('M -4 -5 Q 0 -1 4 -5', INK, 3);

const BAT =
  'M 0 6 C -6 -4 -12 -6 -30 -8 C -24 -2 -26 4 -22 10 C -14 4 -8 8 0 16 C 8 8 14 4 22 10 C 26 4 24 -2 30 -8 C 12 -6 6 -4 0 6 Z M -5 0 L -5 -9 L 0 -4 L 5 -9 L 5 0 Z';
/** Bats flapping across: [x, y, size, seconds], a minus to go left. */
export const bats = (list: number[][], c = '#4E4257') =>
  list
    .map(([x, y, s, secs], i) =>
      drift(
        x,
        at(x, y, s, move('bob', move('flap', F(BAT, c), 0.28 + i * 0.03), 1.1 + i * 0.2, i, '--h:26px')),
        Math.abs(secs),
        secs < 0 ? 920 : -320,
        secs < 0 ? -320 : 920,
      ),
    )
    .join('');
/** On her broom, flying right. */
export const witch =
  P(
    'M -56 14 L -96 2 L -106 18 L -98 36 L -56 26 Z',
    C.gold,
    L('M -60 20 L -100 12 M -60 22 L -98 28', dk(C.gold, 0.3), 3),
    4,
  ) +
  L('M -62 21 L 70 2', INK, 11) +
  L('M -62 21 L 70 2', '#B07C54', 5) +
  P('M 8 -30 C -18 -34 -42 -20 -66 -26 C -54 -8 -30 4 -8 8 Z', '#C8453F', '', 4) +
  P('M 16 -54 C -6 -62 -10 -44 -32 -44 C -22 -28 0 -26 14 -28 Z', '#EE8A4A', '', 4) +
  P('M -16 16 C -14 -14 -4 -32 12 -34 C 24 -26 24 -6 30 14 C 16 20 0 20 -16 16 Z', '#6B5385', '', 4) +
  L('M 16 16 L 24 34', INK, 11) +
  L('M 20 36 H 32', INK, 9) +
  L('M 16 -20 L 38 4', INK, 13) +
  L('M 16 -20 L 34 0', '#6B5385', 6) +
  P(circ(18, -44, 15), '#FFD9C6', '', 4) +
  L('M 24 -46 v 2', INK, 5) +
  L('M 22 -37 q 4 3 7 -1', INK, 3) +
  P('M -4 -56 C 0 -72 -4 -88 -16 -98 C 10 -98 26 -82 32 -62 Z', '#6B5385', '', 4) +
  P('M -16 -50 C -6 -64 32 -70 46 -58 C 32 -52 2 -48 -16 -50 Z', '#6B5385', '', 4);
export const ghost =
  P(
    'M -30 34 C -34 -14 -28 -44 0 -44 C 28 -44 34 -14 30 34 Q 22 24 14 34 Q 7 42 0 34 Q -7 24 -15 34 Q -22 42 -30 34 Z',
    '#FFFDF6',
    F('M 12 -50 H 40 V 44 H 18 C 26 10 24 -20 12 -50 Z', INK, 0.08),
    4,
  ) +
  F(circ(-9, -12, 4, 6) + circ(11, -12, 4, 6), INK) +
  ellipse(-18, -1, 5, 3, C.pink) +
  ellipse(20, -1, 5, 3, C.pink) +
  F(circ(1, 1, 4.5, 5.5), INK);
export const pumpkin = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    P(
      'M -30 -20 C -34 -48 -12 -50 0 -44 C 12 -50 34 -48 30 -20 C 28 0 -28 0 -30 -20 Z',
      '#EE8A4A',
      F('M 10 -60 H 40 V 0 H 6 Z', dk('#EE8A4A', 0.16)),
    ) +
      L('M -12 -42 C -18 -26 -14 -12 -10 -6 M 12 -42 C 18 -26 14 -12 10 -6', dk('#EE8A4A', 0.45), 3) +
      P('M -5 -44 L -2 -58 H 7 L 5 -43 Z', '#7FA06C') +
      L('M -11 -26 v 1 M 11 -26 v 1', INK, 6) +
      L('M -4 -18 Q 0 -14 4 -18', INK, 3),
  );
const owl =
  P(
    'M -24 0 C -28 -30 -24 -46 -22 -56 L -12 -48 H 12 L 22 -56 C 24 -46 28 -30 24 0 Q 0 10 -24 0 Z',
    '#A98A74',
    F('M -14 6 C -16 -20 16 -20 14 6 Z', '#D8C2AC'),
    4,
  ) +
  P(circ(-10, -34, 9.5), '#FFFDF6', '', 3) +
  P(circ(10, -34, 9.5), '#FFFDF6', '', 3) +
  `<g transform="translate(0 -34)">${move('peek', F(circ(-9, 0, 4.5) + circ(9, 0, 4.5), INK), 5, 0)}</g>` +
  F('M -4 -28 H 4 L 0 -20 Z', C.gold);
/** Sitting on its own bit of branch. */
export const owlOn = (x: number, y: number, s: number, branch: string) =>
  at(x, y, s, L('M -70 6 Q 0 -4 58 8', branch, 13) + move('rock', owl, 3, 0, '--r:3deg'));
/** Faces right, mid-hop. */
export const bunny =
  P('M -36 -14 a 9 9 0 1 1 -2 2 Z', '#FFFDF6', '', 3.5) +
  P(
    'M 14 -44 C -2 -66 -6 -84 4 -86 C 16 -84 22 -64 24 -46 Z',
    '#FFFDF6',
    F('M 14 -50 C 4 -66 2 -78 6 -80 C 14 -76 18 -62 19 -50 Z', C.pink),
    3.5,
  ) +
  P(
    'M -34 0 C -40 -34 -4 -42 10 -30 C 6 -48 38 -52 42 -30 C 44 -18 34 -12 26 -12 L 28 0 Z',
    '#FFFDF6',
    F('M -40 -8 H 40 V 4 H -40 Z', INK, 0.08),
    3.5,
  ) +
  L('M 30 -32 v 1', INK, 5.5) +
  ellipse(35, -23, 4, 2.5, C.pink);
export const butterfly = (c: string) =>
  move(
    'flit',
    pair(
      P(
        'M 2 -2 C 10 -30 38 -30 34 -10 C 32 2 14 4 2 2 C 16 4 26 12 20 22 C 12 30 4 14 2 2 Z',
        c,
        F(circ(24, -13, 5), lt(c, 0.5)),
        3,
      ),
    ),
    0.3,
  ) +
  L('M 0 -9 V 13', INK, 5) +
  L('M 0 -10 Q -3 -18 -8 -20 M 0 -10 Q 3 -18 8 -20', INK, 2.5);
/** Butterflies wandering across: [x, y, size, seconds, colour]. */
export const flutter = (list: [number, number, number, number, string][]) =>
  list
    .map(([x, y, s, secs, c], i) =>
      drift(x, at(x, y, s, move('bob', butterfly(c), 1.3 + i * 0.4, i, '--h:60px')), secs),
    )
    .join('');
export const gull = (x: number, y: number, s: number, secs: number) =>
  drift(x, at(x, y, s, move('flap', L('M -14 -5 q 9 -8 14 3 q 5 -11 14 -3', '#5B7D8A', 4), 0.6, x / 50)), secs);
/** Faces left. */
export const unicorn = (x: number, y: number, s: number, f = 1) =>
  at(
    x,
    y,
    1,
    `<g transform="scale(${-s * f} ${s})">` +
      L('M -40 -56 C -66 -58 -58 -26 -76 -20', RAINBOW[4], 13) +
      L('M -38 -50 C -56 -48 -50 -20 -62 -12', RAINBOW[0], 8) +
      F(
        'M -42 -46 C -44 -72 4 -72 20 -66 C 26 -84 30 -100 38 -112 C 46 -122 62 -120 68 -108 L 84 -90 C 88 -80 76 -74 68 -80 L 58 -84 C 56 -64 52 -48 46 -36 L 46 0 H 34 L 32 -32 C 10 -26 -10 -26 -22 -32 L -24 0 H -36 L -38 -32 Z',
        '#FFFDF6',
      ) +
      F('M 46 -116 L 42 -132 L 56 -120 Z', '#FFFDF6') +
      F('M 60 -116 L 82 -146 L 70 -110 Z', C.gold) +
      F(circ(40, -114, 11), RAINBOW[0]) +
      F(circ(30, -100, 12), RAINBOW[1]) +
      F(circ(23, -84, 12), RAINBOW[3]) +
      F(circ(17, -70, 10), RAINBOW[4]) +
      L('M 62 -102 q 4 4 7 -1', INK, 3.5) +
      ellipse(72, -88, 4, 2.5, C.pink) +
      '</g>',
  );

// ------------------------------------------------------------------ buildings

const flag = (c: string) =>
  L('M 0 0 V -34', dk('#A9C8C0', 0.3), 4) + move('swell', F('M 0 -34 L 30 -25 L 0 -15 Z', c), 0.7, 0, '--k:0.8,1');
/** A round tower with a pointed roof: top of the wall at `top`. */
export const tower = (x: number, w: number, top: number, c: string, roof: string, windows = 1) =>
  F(`M ${x} 610 V ${top} H ${x + w} V 610 Z`, c) +
  F(`M ${x + w * 0.68} 610 V ${top} H ${x + w} V 610 Z`, dk(c, 0.08)) +
  F(`M ${x - 7} ${top + 16} V ${top - 2} H ${x + w + 7} V ${top + 16} Z`, dk(c, 0.14)) +
  at(x + w / 2, top - w * 1.3, 1, flag(C.gold)) +
  F(
    `M ${x - 13} ${top} Q ${x + w * 0.36} ${top - w * 0.5} ${x + w / 2} ${top - w * 1.36} Q ${x + w * 0.64} ${top - w * 0.5} ${x + w + 13} ${top} Z`,
    roof,
  ) +
  [...Array(windows)]
    .map((_, i) =>
      move(
        'twinkle',
        F(`M ${x + w / 2 - 10} ${top + 78 + i * 84} v -22 a 10 12 0 0 1 20 0 v 22 Z`, '#FBE3A4'),
        2.4 + i,
        x / 40 + i,
        '--dim:0.55',
      ),
    )
    .join('');
/** Windows in a grid, in a few groups that go on and off at different times. */
export const windows = (
  x: number,
  y: number,
  cols: number,
  rows: number,
  gapX: number,
  gapY: number,
  dark: string,
  lit = '#F9DC8C',
) => {
  const pane = (i: number) => `M ${x + (i % cols) * gapX} ${y + Math.floor(i / cols) * gapY} h 15 v 21 h -15 Z`;
  const all = [...Array(cols * rows).keys()];
  return (
    F(all.map(pane).join(' '), dark) +
    [0, 1, 2]
      .map((g) => {
        const mine = all.filter((i) => Math.floor(scatter(i + x / 7, 0.618) * 4) === g);
        return mine.length
          ? move('light', F(mine.map(pane).join(' '), lit), 5 + g * 2.3 + scatter(x, 0.13) * 3, x / 30 + g * 2)
          : '';
      })
      .join('')
  );
};
export const block = (x: number, w: number, y: number, c: string) =>
  F(`M ${x} 610 V ${y + 10} q 0 -10 10 -10 H ${x + w - 10} q 10 0 10 10 V 610 Z`, c);
export const antenna = (x: number, y: number, c: string) =>
  L(`M ${x} ${y} V ${y - 44}`, c, 5) + move('light', F(circ(x, y - 48, 6), C.coral), 1.6, x / 50);
export const house = (x: number, s: number, c: string, lit = '#F8D07A') =>
  at(
    x,
    610,
    s,
    F('M -44 0 L -50 -150 L -66 -146 L 4 -240 L 66 -154 L 50 -152 L 46 0 Z', c) +
      F('M 26 -210 V -246 H 42 V -190 Z', c) +
      F('M -14 -120 h 30 v 36 h -30 Z M -8 -178 h 18 v 22 h -18 Z', dk(c, 0.3)) +
      move('light', F('M -14 -120 h 30 v 36 h -30 Z', lit), 6, x / 60) +
      move('light', F('M -8 -178 h 18 v 22 h -18 Z', lit), 4.4, x / 45) +
      L('M 1 -120 v 36 M -14 -102 h 30', c, 4),
  );
export const car = (c: string) =>
  P('M -36 -26 L -24 -50 H 20 L 36 -26 Z', '#DCEFF2', F('M -4 -54 h 6 v 30 h -6 Z', c), 4) +
  P('M -60 -8 V -22 Q -58 -28 -48 -28 H 46 Q 60 -26 62 -8 Z', c, F('M -64 -14 H 66 V 0 H -64 Z', dk(c)), 4) +
  P(circ(-32, -8, 11), '#54484B', F(circ(-32, -8, 4), C.cream), 4) +
  P(circ(34, -8, 11), '#54484B', F(circ(34, -8, 4), C.cream), 4) +
  L('M 55 -20 h 1', '#F8DE98', 7);
/** Cars going by behind her: [x, seconds, colour], a minus to go left. */
export const traffic = (list: [number, number, string][]) =>
  list
    .map(([x, secs, c]) =>
      drift(
        x,
        `<g transform="translate(${x} 612) scale(${secs < 0 ? -1.15 : 1.15} 1.15)">${car(c)}</g>`,
        Math.abs(secs),
        secs < 0 ? 1300 : -700,
        secs < 0 ? -700 : 1300,
      ),
    )
    .join('');
export const sign = (x: number) =>
  L(`M ${x} 610 V 470`, INK, 11) +
  L(`M ${x} 610 V 470`, '#A5A0A0', 4) +
  P(circ(x, 452, 29), C.coral) +
  at(x, 452, 1.5, F(BOLT, C.cream));
export const lamp = (x: number) =>
  at(
    x,
    0,
    1,
    move('twinkle', ellipse(0, 418, 60, 60, '#F8DE98', 0.35), 2.2, 0, '--dim:0.5') +
      L('M 0 612 V 440', INK, 12) +
      L('M 0 612 V 440', '#8D7CA8', 5) +
      P('M -18 440 L -28 396 H 28 L 18 440 Z', '#F8DE98') +
      P('M -34 396 L 0 374 L 34 396 Z', '#8D7CA8') +
      P('M -20 640 V 616 Q -20 606 0 606 Q 20 606 20 616 V 640 Z', '#8D7CA8'),
  );
const PUP = '#C99468';
/** With a puppy who pops out to look. */
export const kennel = (x: number, s: number) =>
  at(
    x,
    610,
    s,
    F('M -54 0 V -84 L 0 -134 L 54 -84 V 0 Z', '#E8A08A') +
      F('M -68 -80 L 0 -148 L 68 -80 L 58 -68 L 0 -124 L -58 -68 Z', '#C96A58') +
      `<clipPath id="kennel"><path d="M -30 0 V -44 a 30 30 0 0 1 60 0 V 0 Z"/></clipPath><g clip-path="url(#kennel)">` +
      F('M -40 -90 H 40 V 4 H -40 Z', '#6B4A40') +
      move(
        'hop',
        P('M -22 6 C -26 -34 26 -34 22 6 Z', PUP, ellipse(0, 0, 11, 9, C.cream), 3.5) +
          P('M -18 -18 C -32 -20 -32 6 -22 6 C -16 4 -16 -8 -12 -20 Z', dk(PUP, 0.3), '', 3.5) +
          P('M 18 -18 C 32 -20 32 6 22 6 C 16 4 16 -8 12 -20 Z', dk(PUP, 0.3), '', 3.5) +
          L('M -8 -11 v 1 M 8 -11 v 1', INK, 5) +
          F(circ(0, -4, 4, 3), INK),
        3,
        0,
        '--h:-16px',
      ) +
      '</g>',
  );

// ------------------------------------------------------------------- treats

export const lolly = (x: number, y: number, s: number, a: string, b: string, secs = 9) =>
  at(
    x,
    y,
    s,
    L('M 0 0 V -110', INK, 13) +
      L('M 0 0 V -110', C.cream, 5) +
      P(circ(0, -138, 36), a, '') +
      at(
        0,
        -138,
        1,
        move('turn', L('M 0 0 c 8 -10 18 2 8 12 c -14 12 -32 -4 -24 -22 c 10 -22 42 -14 42 12', b, 7), secs),
      ),
  );
export const gum = (x: number, y: number, s: number, c: string) =>
  at(
    x,
    y,
    s,
    P(
      'M -26 0 C -28 -44 28 -44 26 0 Z',
      c,
      F('M 6 -50 H 34 V 4 H 10 Z', dk(c)) +
        dots(
          [
            [-10, -20, 2.4],
            [2, -28, 2.4],
            [-4, -8, 2.4],
            [12, -14, 2.4],
          ],
          '#FFFFFF',
        ),
    ),
  );
export const cupcake = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    F('M -52 0 L -62 -70 H 62 L 52 0 Z', '#E9B08E') +
      L('M -34 -4 L -40 -66 M -12 -4 L -14 -66 M 12 -4 L 14 -66 M 34 -4 L 40 -66', dk('#E9B08E', 0.15), 6) +
      F(
        'M -58 -64 C -90 -92 -58 -122 -44 -112 C -48 -146 -14 -152 -10 -146 C -8 -176 22 -170 20 -142 C 44 -146 52 -122 44 -112 C 62 -118 88 -92 58 -64 Z',
        '#FFFDF6',
      ) +
      spread('M -7 -2.5 H 7 V 2.5 H -7 Z', C.coral, [
        [-40, -88, 30],
        [2, -122, -30],
        [40, -90, 60],
      ]) +
      spread('M -7 -2.5 H 7 V 2.5 H -7 Z', C.teal, [
        [-14, -96, -40],
        [22, -100, 20],
        [-28, -122, 70],
      ]) +
      F(circ(6, -172, 15), C.coral) +
      ellipse(1, -177, 4, 3, '#FFFFFF', 0.7),
  );

// ------------------------------------------------------------- odds and ends

export const balloon = (x: number, y: number, s: number, a: string, b: string) =>
  at(
    x,
    y,
    s,
    move(
      'bob',
      L('M -16 36 L -10 62 M 16 36 L 10 62', dk(a, 0.4), 3) +
        F('M -56 -24 C -56 -100 56 -100 56 -24 C 56 12 22 30 16 44 H -16 C -22 30 -56 12 -56 -24 Z', a) +
        F('M -20 -78 C -34 -50 -30 10 -10 44 H 10 C 30 10 34 -50 20 -78 C 8 -83 -8 -83 -20 -78 Z', b) +
        at(0, -28, 1.7, F(HEART, a)) +
        F('M -14 60 H 14 L 11 82 H -11 Z', '#B98A68'),
      3.6,
      x / 100,
      '--h:22px',
    ),
  );
export const kite = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    move(
      'rock',
      L('M 0 58 C 30 90 -24 120 10 160 C 30 190 0 220 -30 260', '#8A9C8A', 3) +
        P(
          'M 0 -58 L 42 -6 L 0 58 L -42 -6 Z',
          C.coral,
          F('M 0 -60 L 44 -6 H 0 Z', C.gold) + F('M 0 60 L -44 -6 H 0 Z', C.lav),
          4,
        ) +
        L('M 0 -58 V 58 M -42 -6 H 42', INK, 3) +
        [84, 122, 160]
          .map((y, i) =>
            at([8, -4, 8][i], y, 0.9, F('M 0 0 L -14 -8 V 8 Z M 0 0 L 14 -8 V 8 Z', [C.gold, C.pink, C.teal][i])),
          )
          .join(''),
      2.2,
      0,
      '--r:9deg',
    ),
  );
export const boat = (c: string) =>
  F('M 4 -96 C 40 -76 52 -44 50 -22 H 4 Z', '#FFFDF6') +
  F('M -4 -84 C -28 -62 -38 -42 -38 -22 H -4 Z', c) +
  L('M 0 -104 V -14', '#8A6A58', 5) +
  F('M -50 -14 H 58 C 50 10 38 16 28 16 H -26 C -38 14 -46 4 -50 -14 Z', '#C97B62');
export const snowman = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    L('M -34 -66 L -62 -92 M -54 -84 L -66 -80 M 34 -66 L 60 -88 M 52 -82 L 62 -74', INK, 9) +
      L('M -34 -66 L -62 -92 M -54 -84 L -66 -80 M 34 -66 L 60 -88 M 52 -82 L 62 -74', '#8A6A58', 4) +
      P(circ(0, -36, 40), '#FFFFFF', F('M 12 -90 H 60 V 10 H 0 C 26 -10 30 -50 12 -90 Z', INK, 0.09)) +
      P(circ(0, -98, 30), '#FFFFFF', F('M 10 -140 H 60 V -60 H 4 C 20 -76 22 -110 10 -140 Z', INK, 0.09)) +
      P('M -28 -80 Q 0 -66 28 -80 L 30 -68 Q 0 -54 -30 -68 Z', C.coral) +
      P('M 12 -68 L 28 -70 L 32 -36 L 16 -34 Z', C.coral) +
      P('M -20 -122 V -158 H 20 V -122 Z', '#5B4C6B', F('M -30 -136 H 30 V -122 H -30 Z', C.pink)) +
      P('M -34 -126 H 34 V -116 H -34 Z', '#5B4C6B') +
      L('M -10 -102 v 1 M 11 -102 v 1 M 0 -40 v 1 M 0 -22 v 1', INK, 7) +
      P('M 0 -97 L 24 -91 L 0 -87 Z', '#EE8A4A', '', 3) +
      ellipse(-18, -90, 5, 3.5, C.pink),
  );
export const starfish = (x: number, y: number) => at(x, y, 1.5, P(STAR(12, 0.55), C.coral, '', 2.8), 12);
export const shell = (x: number, y: number) => at(x, y, 1.5, P(SHELL, C.pink, shellLines(C.pink), 2.8));
export const campfire = (x: number, y: number) =>
  at(
    x,
    y,
    1.5,
    P('M -20 8 L -14 -6 L 0 -10 L 16 -4 L 22 8 Z', '#8C6A62', '', 3) +
      at(0, -6, 1.1, move('swell', at(0, -10, 1, P(FLAME, C.gold, '', 2.6)), 0.4, x / 100, '--k:0.95,1.15')),
  );

// -------------------------------------------------------------------- Japan

/** A tall snowy mountain, its peak at 0,0. */
export const fuji = (c: string) =>
  F('M -34 0 Q 0 10 34 0 C 90 130 210 270 460 420 V 600 H -460 V 420 C -210 270 -90 130 -34 0 Z', c) +
  F(
    'M -34 0 Q 0 10 34 0 C 48 32 66 66 90 100 L 72 88 L 62 112 L 40 84 L 24 118 L 6 88 L -12 114 L -30 84 L -50 112 L -68 86 L -90 100 C -66 66 -48 32 -34 0 Z',
    '#FFFDF6',
  );
/** The red and white tower. */
export const redTower = (x: number, s: number, c = '#E4624F') =>
  at(
    x,
    610,
    s,
    F(
      'M -66 0 C -40 -110 -24 -210 -15 -350 H 15 C 24 -210 40 -110 66 0 H 38 C 30 -44 16 -66 0 -66 C -16 -66 -30 -44 -38 0 Z',
      c,
    ) +
      L(
        'M -46 -78 L 36 -134 M 46 -78 L -36 -134 M -30 -160 L 22 -206 M 30 -160 L -22 -206 M -18 -244 L 14 -290 M 18 -244 L -14 -290',
        '#FFF1E2',
        5,
      ) +
      F('M -46 -98 H 46 V -82 H -46 Z M -36 -236 H 36 V -206 H -36 Z M -20 -366 H 20 V -346 H -20 Z', '#FFF1E2') +
      F('M -30 -226 H 30 V -216 H -30 Z', '#7F6FA8') +
      L('M 0 -366 V -436', '#FFF1E2', 9) +
      L('M 0 -388 V -404 M 0 -424 V -440', c, 9) +
      move('light', F(circ(0, -448, 7), C.gold), 1.8, 0),
  );
/** Red posts and roofs that turn up at the corners. */
export const pagoda = (x: number, s: number, roof = '#4F456F') =>
  at(
    x,
    610,
    s,
    [0, 1, 2, 3]
      .map((i) => {
        const y = -i * 92;
        const w = 52 - i * 7;
        return (
          F(`M ${-w} ${y} V ${y - 62} H ${w} V ${y} Z`, '#F7E3CC') +
          F(
            `M ${-w} ${y} V ${y - 62} h 9 V ${y} Z M ${w} ${y} V ${y - 62} h -9 V ${y} Z M ${-w} ${y} v -9 H ${w} v 9 Z`,
            '#D9574C',
          ) +
          move(
            'twinkle',
            F(`M -14 ${y - 12} V ${y - 46} H 14 V ${y - 12} Z`, '#F9D27E'),
            2 + i * 0.6,
            i,
            '--dim:0.55',
          ) +
          L(`M 0 ${y - 12} V ${y - 46} M -14 ${y - 29} H 14`, '#D9574C', 3) +
          F(
            `M ${-w - 42} ${y - 66} C ${-w - 18} ${y - 62} ${-w} ${y - 80} ${-w + 14} ${y - 98} H ${w - 14} C ${w} ${y - 80} ${w + 18} ${y - 62} ${w + 42} ${y - 66} Q ${w + 24} ${y - 48} ${w + 6} ${y - 52} H ${-w - 6} Q ${-w - 24} ${y - 48} ${-w - 42} ${y - 66} Z`,
            roof,
          )
        );
      })
      .join('') +
      L('M 0 -372 V -428', C.gold, 6) +
      L('M -9 -388 H 9 M -7 -400 H 7 M -5 -412 H 5', C.gold, 5),
  );
/** A noodle shop's sign, reading "ramen" from top to bottom. */
export const ramenSign = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    P('M -20 -76 H 20 V 78 H -20 Z', '#D9574C', '', 4) +
      move(
        'twinkle',
        L('M -8 -64 H 8 M -11 -54 H 11 C 10 -44 2 -37 -7 -34', '#FFF1C9', 4.4) +
          L('M 0 -22 V 0', '#FFF1C9', 4.4) +
          L('M 9 10 C 6 22 -2 31 -11 36 M -8 18 L 10 33', '#FFF1C9', 4.4) +
          L('M -10 48 L -3 53 M -9 69 C 2 66 9 58 11 48', '#FFF1C9', 4.4),
        1.5,
        0,
        '--dim:0.45',
      ),
  );
export const petal = F('M 0 -7 C 8 -4 7 6 0 8 C -7 6 -8 -4 0 -7 Z', '#F9BFD0');
/** A branch of cherry blossom reaching in from the right. */
export const cherryBranch = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    move(
      'rock',
      L(
        'M 400 -60 C 200 -40 60 -30 -40 6 C -80 20 -110 22 -140 44 M -6 -8 C -30 -26 -52 -30 -70 -30 M -62 14 C -70 34 -70 46 -80 62 M 60 -28 C 50 4 40 16 20 34',
        INK,
        12,
      ) +
        L(
          'M 400 -60 C 200 -40 60 -30 -40 6 C -80 20 -110 22 -140 44 M -6 -8 C -30 -26 -52 -30 -70 -30 M -62 14 C -70 34 -70 46 -80 62 M 60 -28 C 50 4 40 16 20 34',
          '#8A6470',
          5.5,
        ) +
        (
          [
            [-142, 46, 1, 10],
            [-104, 24, 1.15, 40],
            [-80, 62, 0.95, 0],
            [-72, -30, 1, 20],
            [-40, 4, 1.25, 60],
            [-8, -14, 1, 15],
            [20, 36, 1.05, 30],
            [44, 4, 1.2, 50],
            [64, -30, 1.15, 5],
            [120, -34, 1.2, 25],
          ] as [number, number, number, number][]
        )
          .map(([a, b, k, r], i) => at(a, b, k, blossom(i % 3 ? '#F9BFD0' : '#FFE3EA'), r))
          .join(''),
      4,
      0,
      '--r:1.4deg',
    ),
  );
/** The bullet train, heading right. Its wheels are at 0. */
const CARRIAGE = 'M -300 -8 V -58 Q -300 -64 -294 -64 H 150 C 204 -64 246 -44 286 -20 Q 298 -8 282 -8 Z';
export const bullet = P(
  CARRIAGE,
  '#FFFDF6',
  F('M -310 -30 H 262 L 290 -14 V -6 H -310 Z', '#5C8FC9') +
    F('M -310 -30 H 262 L 256 -24 H -310 Z', '#3F6FA8') +
    F([...Array(12)].map((_, i) => `M ${-284 + i * 34} -54 h 20 v 16 h -20 Z`).join(' '), '#5B5580') +
    F('M 166 -62 C 194 -58 214 -48 230 -40 H 178 Q 166 -40 166 -50 Z', '#5B5580') +
    L('M -92 -64 V -8 M 124 -64 V -8', dk('#FFFDF6', 0.25), 3),
  4,
);
/** The lucky cat, waving you in. */
export const luckyCat = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    P(
      'M -30 0 C -42 -30 -30 -56 0 -56 C 30 -56 42 -30 30 0 Z',
      '#FFFDF6',
      F('M 12 -60 H 50 V 4 H 16 C 26 -20 24 -40 12 -60 Z', INK, 0.08),
      4,
    ) +
      P(
        'M -36 -78 L -34 -112 L -14 -100 H 14 L 34 -112 L 36 -78 C 38 -46 -38 -46 -36 -78 Z',
        '#FFFDF6',
        F('M -30 -104 L -28 -92 L -20 -98 Z M 30 -104 L 28 -92 L 20 -98 Z', '#D9574C'),
        4,
      ) +
      L('M -20 -78 q 5 -7 10 0 M 10 -78 q 5 -7 10 0', INK, 3.6) +
      L('M -5 -66 Q -2 -62 0 -66 Q 2 -62 5 -66', INK, 3) +
      F('M -4 -73 H 4 L 0 -68 Z', '#D9577F') +
      ellipse(-23, -69, 5, 3, C.pink) +
      ellipse(23, -69, 5, 3, C.pink) +
      P('M -27 -54 Q 0 -42 27 -54 L 26 -45 Q 0 -34 -26 -45 Z', '#D9574C', '', 3.4) +
      P(circ(0, -39, 6.5), C.gold, '', 3.2) +
      P(circ(-6, -16, 13, 17), C.gold, L('M -6 -26 V -6', dk(C.gold, 0.4), 3.4), 3.6) +
      P(circ(-22, -22, 8), '#FFFDF6', '', 3.6) +
      at(
        36,
        -46,
        1,
        move(
          'rock',
          P(
            'M -9 6 C -10 -14 -9 -30 -6 -42 C -2 -54 16 -52 16 -40 C 16 -28 12 -8 9 6 Z',
            '#FFFDF6',
            F('M -10 -56 H 20 V -40 H -10 Z', C.pink, 0.5),
            4,
          ),
          0.7,
          0,
          '--r:13deg',
        ),
      ),
  );
/** Drinks at any hour. */
export const vending = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    P(
      'M -38 0 V -146 Q -38 -152 -32 -152 H 32 Q 38 -152 38 -146 V 0 Z',
      '#D9574C',
      F('M -28 -142 H 28 V -58 H -28 Z', '#FFF6DC') +
        F('M 28 -156 H 42 V 4 H 28 Z', INK, 0.14) +
        F('M -22 -28 H 18 V -12 H -22 Z', '#6E3B45'),
    ) +
      ['#5C8FC9', '#F2B53F', '#6FAE7E', '#F27FB2', '#8E6CB8', '#EE8A4A']
        .map((c, i) =>
          at(
            -17 + (i % 3) * 17,
            i < 3 ? -108 : -70,
            1,
            F('M -5 0 V -18 L -3 -24 H 3 L 5 -18 V 0 Z', c) + F('M -5 -14 H 5 V -7 H -5 Z', '#FFFFFF', 0.75),
          ),
        )
        .join('') +
      L('M -26 -103 H 26 M -26 -65 H 26', dk('#FFF6DC', 0.25), 3) +
      move('light', F(circ(-16, -44, 3.6) + circ(0, -44, 3.6), '#FFE79A'), 2.2, 0) +
      F('M 10 -48 h 12 v 8 h -12 Z', '#6E3B45'),
  );

// ----------------------------------------------------------------- cemetery

/** A headstone: `kind` 0 is round with "RIP", 1 has a cross on top, 2 is heart-shaped. */
export const grave = (x: number, y: number, s: number, kind = 0, c = '#A9B3BD', turn = 0) => {
  const top = [
    'M -34 0 V -66 C -34 -106 34 -106 34 -66 V 0 Z',
    'M -30 0 V -58 H -9 V -72 H -26 V -90 H -9 V -112 H 9 V -90 H 26 V -72 H 9 V -58 H 30 V 0 Z',
    'M -26 0 L -28 -44 C -60 -78 -22 -112 0 -84 C 22 -112 60 -78 28 -44 L 26 0 Z',
  ][kind];
  return at(
    x,
    y,
    s,
    P(
      top,
      c,
      F('M 14 -120 H 60 V 4 H 14 C 24 -30 24 -70 14 -120 Z', INK, 0.12) +
        (kind === 0
          ? L(
              'M -20 -46 V -66 H -14 Q -9 -61 -14 -56 H -20 M -15 -56 L -9 -46 M -1 -66 V -46 M 9 -46 V -66 H 15 Q 21 -60 15 -55 H 9',
              dk(c, 0.5),
              4,
            )
          : L('M -14 -34 H 14 M -9 -22 H 9', dk(c, 0.45), 4)) +
        L(kind ? 'M 24 -20 L 14 -12 L 18 -2' : 'M 32 -34 L 20 -26 L 24 -14 L 14 -6', dk(c, 0.45), 3) +
        F('M -40 4 V -12 Q -30 -20 -22 -8 Q -14 -14 -8 4 Z', '#7F9F74'),
    ),
    turn,
  );
};
/** The same shapes far off, flat. */
export const farGraves = (list: [number, number, number, number][], c: string) =>
  list
    .map(([x, y, s, kind]) =>
      at(
        x,
        y,
        s,
        F(
          kind
            ? 'M -6 0 V -40 H -22 V -52 H -6 V -70 H 6 V -52 H 22 V -40 H 6 V 0 Z'
            : 'M -22 0 V -40 C -22 -66 22 -66 22 -40 V 0 Z',
          c,
        ),
      ),
    )
    .join('');
/** Iron railings with pointed tops, 600 wide. */
export const railings = (y: number, c: string) =>
  [...Array(15)]
    .map(
      (_, i) =>
        L(`M ${20 + i * 40} 612 V ${y}`, c, 6) +
        F(`M ${11 + i * 40} ${y + 2} L ${20 + i * 40} ${y - 24} L ${29 + i * 40} ${y + 2} Z`, c),
    )
    .join('') + L(`M 0 ${y + 22} H 600 M 0 590 H 600`, c, 6);
/** The iron arch over the gate, high enough to clear her hat. */
export const gateArch = (c: string) => {
  const half =
    L('M 30 250 C 30 110 130 14 300 4', c, 10) +
    L('M 58 250 C 62 140 150 50 300 38', c, 6) +
    L('M 33 200 L 62 212 M 50 148 L 78 162 M 84 98 L 108 116 M 134 56 L 152 78 M 196 26 L 206 52', c, 5) +
    L(
      'M 244 -4 C 232 -30 208 -30 208 -14 C 208 -2 224 -4 222 -14 M 120 44 C 100 26 84 40 92 52 C 98 60 108 52 102 46',
      c,
      6,
    ) +
    F('M 54 104 L 28 74 L 66 90 Z M 166 26 L 152 -8 L 180 20 Z', c);
  return half + `<g transform="translate(600 0) scale(-1 1)">${half}</g>`;
};
/** A stone gatepost, `top` high. */
export const pillar = (x: number, top: number, c = '#8E9AA8') =>
  P(
    `M ${x - 29} 640 V ${top} H ${x + 29} V 640 Z`,
    c,
    F(`M ${x + 11} ${top - 10} H ${x + 40} V 650 H ${x + 11} Z`, INK, 0.13) +
      L(
        [0, 1, 2, 3, 4, 5, 6]
          .map((i) => `M ${x - 30} ${top + 50 + i * 50} h 60 M ${x + (i % 2 ? -9 : 9)} ${top + i * 50} v 50`)
          .join(' '),
        dk(c, 0.3),
        3,
      ) +
      F(
        `M ${x - 34} 460 C ${x - 10} 470 ${x - 14} 510 ${x - 4} 530 C ${x - 14} 560 ${x - 20} 590 ${x - 34} 600 Z`,
        '#7F9F74',
        0.75,
      ),
  ) + P(`M ${x - 38} ${top + 4} V ${top - 14} H ${x + 38} V ${top + 4} Z`, lt(c, 0.12));
/** Faces right, keeping an eye on things. */
export const raven = (x: number, y: number, s: number, f = 1) =>
  at(
    x,
    y,
    1,
    `<g transform="scale(${s * f} ${s})">` +
      L('M -4 0 V -12 M 8 0 V -12', INK, 4) +
      P(
        'M -46 -8 L -24 -34 C -14 -56 4 -52 10 -62 C 14 -78 38 -78 40 -60 L 58 -54 L 38 -48 C 36 -20 16 -6 -8 -10 L -26 -14 Z',
        '#4A4660',
        F('M -40 -10 C -20 -16 -6 -26 2 -42 C 12 -30 6 -12 -8 -8 Z', '#36334A'),
        4,
      ) +
      P('M 38 -64 L 60 -54 L 38 -49 Z', C.gold, '', 3.4) +
      P(circ(27, -61, 6.5), '#FFFDF6', '', 3) +
      `<g transform="translate(27 -61)">${move('peek', F(circ(0, 0, 3.2), INK), 4, 0)}</g>` +
      '</g>',
  );
/** A ghost who pops up from behind a headstone. */
export const shyGhost = (x: number, y: number, s: number) =>
  at(x, y, s, move('hop', at(0, -106, 1, ghost), 2.4, 0, '--h:46px'));
/** Someone down there is waving. */
export const bonyHand = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    at(
      0,
      0,
      1,
      move(
        'rock',
        [INK, '#FFF8E8']
          .map((c, i) => {
            const w = i ? 7 : 15;
            return (
              L('M 0 4 V -26', c, w + 3) +
              L('M 0 -30 L -17 -46 M -2 -30 L -8 -58 M 2 -30 L 4 -60 M 4 -30 L 15 -54 M 5 -26 L 24 -34', c, w) +
              F(circ(0, -30, i ? 7 : 12), c)
            );
          })
          .join(''),
        0.8,
        0,
        '--r:12deg',
      ),
    ) + P('M -30 8 C -26 -8 -12 -8 -6 -4 C 4 -12 22 -8 28 8 Z', '#7A6A62', '', 4),
  );
/** Low mist sliding over the ground: [x, y, size, seconds]. */
export const mist = (list: number[][], c = '#DCE8EA') =>
  list
    .map(([x, y, s, secs]) =>
      drift(
        x,
        at(
          x,
          y,
          s,
          F(
            'M -150 8 C -150 -14 -96 -16 -84 -8 C -60 -28 -10 -24 4 -10 C 34 -26 84 -20 92 -4 C 130 -10 160 6 148 14 Z',
            c,
            0.42,
          ),
        ),
        secs,
        -560,
        1160,
      ),
    )
    .join('');

// ---------------------------------------------------------------- Hong Kong

/** The glass tower with a zigzag up its side. Stands on 0. */
const zigzagTower =
  L('M -8 -404 V -452 M 10 -398 V -440', '#CFE3F2', 5) +
  F('M -38 0 V -330 L 0 -410 L 38 -376 V 0 Z', '#4F86B8') +
  F('M 0 -410 L 38 -376 V 0 H 0 Z', '#3E6F9F') +
  L(
    'M -38 -330 L 0 -250 L 38 -330 M -38 -170 L 0 -250 L 38 -170 M -38 -170 L 0 -90 L 38 -170 M 0 -410 V 0 M -38 -330 L 0 -410 L 38 -376',
    '#DCEBF5',
    4,
  );
/** The very tall one with a crown on top. */
const crownTower =
  F(
    'M -36 0 V -430 C -36 -468 -26 -486 -20 -500 L -13 -482 L -7 -506 L 0 -486 L 7 -506 L 13 -482 L 20 -500 C 26 -486 36 -468 36 -430 V 0 Z',
    '#8E9FD0',
  ) +
  F('M 14 -478 L 20 -500 C 26 -486 36 -468 36 -430 V 0 H 14 Z', '#7686BB') +
  L([...Array(11)].map((_, i) => `M -34 ${-430 + i * 40} H 34`).join(' '), '#F9E3A6', 4);
export const harbourTowers = at(206, 540, 1, zigzagTower) + at(400, 540, 1, crownTower);
/** A burst of light that swells and fades. */
export const firework = (x: number, y: number, s: number, c: string, secs: number) =>
  at(
    x,
    y,
    s,
    move(
      'swell',
      move(
        'twinkle',
        [...Array(10)]
          .map((_, i) => {
            const a = (i * Math.PI) / 5;
            const p = (r: number) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
            return (
              L(`M ${p(14)} L ${p(34)}`, i % 2 ? c : '#FFF1C9', 4.5) +
              F(circ(+p(46).split(' ')[0], +p(46).split(' ')[1], 4), c)
            );
          })
          .join(''),
        secs,
        x / 90,
        '--dim:0',
      ),
      secs,
      x / 90,
      '--k:0.45',
    ),
  );
/** An old sailing boat with red sails, heading right. Floats at 0. */
export const junk =
  L('M -30 -8 V -92 M 14 -8 V -128 M 50 -8 V -84', '#6B4636', 5) +
  [
    'M -52 -22 C -62 -50 -56 -76 -32 -96 C -22 -72 -14 -46 -16 -22 Z',
    'M -14 -22 C -28 -62 -20 -104 12 -134 C 34 -100 42 -58 38 -22 Z',
    'M 40 -22 C 34 -46 38 -70 52 -88 C 68 -68 76 -44 74 -22 Z',
  ]
    .map((d) =>
      P(
        d,
        '#D9574C',
        L('M -70 -40 L 90 -46 M -70 -62 L 90 -70 M -70 -84 L 90 -94 M -70 -106 L 90 -118', '#A93A36', 3.5),
        4,
      ),
    )
    .join('') +
  P(
    'M -74 -26 L -60 -18 H 66 L 92 -30 C 88 -6 72 12 52 14 H -46 C -62 10 -72 -6 -74 -26 Z',
    '#8A5A3C',
    F('M -80 -4 H 96 V 20 H -80 Z', '#6B4636'),
    4,
  );
/** The little green and white ferry. */
export const ferry =
  P(
    'M -46 -56 H 46 V -36 H -46 Z',
    '#FFFDF6',
    F(
      'M -40 -51 h 11 v 9 h -11 Z M -22 -51 h 11 v 9 h -11 Z M -4 -51 h 11 v 9 h -11 Z M 14 -51 h 11 v 9 h -11 Z M 31 -51 h 9 v 9 h -9 Z',
      '#F9DC8C',
    ),
    4,
  ) +
  P(
    'M -62 -38 H 62 V -16 H -62 Z',
    '#FFFDF6',
    F([...Array(7)].map((_, i) => `M ${-56 + i * 17} -33 h 10 v 10 h -10 Z`).join(' '), '#F9DC8C'),
    4,
  ) +
  P('M -10 -78 H 8 V -56 H -10 Z', '#FFFDF6', F('M -14 -82 H 14 V -70 H -14 Z', '#3F8F68'), 4) +
  P('M -76 -18 H 76 C 72 2 64 12 56 14 H -56 C -64 12 -72 2 -76 -18 Z', '#3F8F68', '', 4);
/** A round red paper lantern hanging from 0,0. */
export const lantern = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    move(
      'rock',
      L('M 0 0 V 14', INK, 3.5) +
        ellipse(0, 34, 34, 32, '#FBD27A', 0.28) +
        P(
          circ(0, 34, 22, 18),
          '#E2503F',
          L('M -10 14 C -18 28 -18 40 -10 54 M 10 14 C 18 28 18 40 10 54 M 0 14 V 54', '#F6A45A', 3),
          3.8,
        ) +
        P('M -9 12 H 9 V 18 H -9 Z M -9 50 H 9 V 56 H -9 Z', C.gold, '', 3) +
        L('M 0 58 V 76 M -4 58 V 72 M 4 58 V 72', C.gold, 2.6),
      2.4 + s,
      x / 80,
      '--r:6deg',
    ),
  );
/** A neon sign reading "Hong Kong" from top to bottom. */
export const hongKongSign = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    P('M -27 -62 H 27 V 62 H -27 Z', '#3B2A55', '', 4) +
      L('M -21 -56 H 21 V 56 H -21 Z', '#57D3D8', 3) +
      move(
        'twinkle',
        at(
          0,
          -28,
          0.9,
          L(
            'M 11 -21 L -9 -17 M -18 -10 H 18 M 0 -18 V 2 M -2 -9 C -6 -2 -12 2 -18 4 M 2 -9 C 6 -2 12 2 18 4 M -9 6 H 9 V 21 H -9 Z M -9 13.5 H 9',
            '#FF9EC4',
            3.8,
          ),
        ) +
          at(
            0,
            27,
            0.9,
            L(
              'M -17 -17 L -12 -13 M -19 -5 L -14 -1 M -19 18 L -12 5 M -6 -12 H 17 M 0 -19 V -3 M 11 -19 V -3 M -8 -3 H 19 M -1 -3 L -8 6 M 12 -3 L 19 6 M -2 6 H 11 V 13 H -2 M -2 6 V 18 Q -2 21 2 21 H 16 V 16',
              '#FF9EC4',
              3.6,
            ),
          ),
        1.3,
        0,
        '--dim:0.65',
      ),
  );
/** Sitting down with a stick of bamboo. */
export const panda = (x: number, y: number, s: number) => {
  const black = '#3A3440';
  return at(
    x,
    y,
    s,
    P(circ(-24, -104, 12) + circ(24, -104, 12), black) +
      P(
        'M -36 -6 C -46 -44 -32 -64 0 -64 C 32 -64 46 -44 36 -6 Q 0 6 -36 -6 Z',
        '#FFFDF6',
        F('M -50 -70 H 50 V -40 Q 0 -30 -50 -40 Z', black),
      ) +
      P(
        circ(-25, -8, 15, 12) + circ(25, -8, 15, 12),
        black,
        ellipse(-26, -6, 7, 5, '#8D8290') + ellipse(26, -6, 7, 5, '#8D8290'),
      ) +
      P(
        'M -38 -78 C -40 -116 40 -116 38 -78 C 36 -48 -36 -48 -38 -78 Z',
        '#FFFDF6',
        F('M 20 -116 H 50 V -46 H 16 C 30 -66 32 -94 20 -116 Z', INK, 0.08),
      ) +
      at(-15, -80, 1, F(circ(0, 0, 9, 11), black), 24) +
      at(15, -80, 1, F(circ(0, 0, 9, 11), black), -24) +
      F(circ(-13, -81, 3.4) + circ(13, -81, 3.4), '#FFFFFF') +
      F('M -5 -70 H 5 L 0 -64 Z', black) +
      L('M -5 -60 Q 0 -56 5 -60', INK, 3) +
      ellipse(-26, -66, 5, 3.4, C.pink) +
      ellipse(26, -66, 5, 3.4, C.pink) +
      at(
        10,
        -34,
        1,
        move(
          'rock',
          L('M -6 18 L 22 -44', INK, 12) +
            L('M -6 18 L 22 -44', '#7FB069', 6.5) +
            L('M 2 0 L 7 3 M 12 -22 L 17 -19', '#5B8A4A', 3) +
            P(
              'M 20 -38 C 30 -56 42 -58 48 -56 C 46 -44 34 -36 20 -38 Z M 16 -34 C 6 -46 6 -58 10 -62 C 20 -56 22 -44 16 -34 Z',
              '#7FB069',
              '',
              3,
            ),
          1.6,
          0,
          '--r:5deg',
        ),
      ) +
      P(circ(8, -34, 11), black),
  );
};
/** A stack of bamboo baskets with hot buns on top. */
export const dimSum = (x: number, y: number, s: number) => {
  const bun = (a: number, b: number) =>
    P(
      `M ${a - 15} ${b} C ${a - 17} ${b - 17} ${a - 6} ${b - 24} ${a} ${b - 25} C ${a + 6} ${b - 24} ${a + 17} ${b - 17} ${a + 15} ${b} Z`,
      '#FFFDF6',
      L(`M ${a} ${b - 23} L ${a - 5} ${b - 15} M ${a} ${b - 23} L ${a + 5} ${b - 15}`, '#D8C7B4', 2.6) +
        F(circ(a - 5, b - 8, 2) + circ(a + 5, b - 8, 2), INK) +
        ellipse(a - 10, b - 5, 3, 2, C.pink) +
        ellipse(a + 10, b - 5, 3, 2, C.pink),
      3.6,
    ) + L(`M ${a - 2} ${b - 5} q 2 2 4 0`, INK, 2);
  const basket = (b: number) =>
    P(
      `M -46 ${b} V ${b - 26} H 46 V ${b} Q 0 ${b + 9} -46 ${b} Z`,
      '#E0B172',
      F(`M 22 ${b - 30} H 50 V ${b + 10} H 22 Z`, INK, 0.12) +
        L(`M -48 ${b - 18} H 48 M -48 ${b - 6} Q 0 ${b + 3} 48 ${b - 6}`, '#A87843', 3),
    );
  const steam = (a: number, wait: number) =>
    at(
      a,
      -86,
      1,
      move(
        'bob',
        move('twinkle', L('M 0 0 c -10 -12 10 -20 0 -34', '#FFFFFF', 5), 1.4, wait, '--dim:0.25'),
        1.8,
        wait,
        '--h:12px',
      ),
    );
  return at(
    x,
    y,
    s,
    steam(-24, 0) +
      steam(0, 0.6) +
      steam(24, 1.2) +
      bun(-24, -52) +
      bun(24, -52) +
      bun(0, -50) +
      basket(-27) +
      basket(-2),
  );
};

// -------------------------------------------------------------------- Egypt

/** Seen from one corner: a sunny side and a shady one. Its point is at 0,0. */
export const pyramid = (x: number, y: number, h: number, light = '#EBC07E', dark = '#C9935A') => {
  const w = h * 0.92;
  const rows = Math.round(h / 34);
  const line = [...Array(rows - 1)]
    .map((_, i) => {
      const k = (i + 1) / rows;
      return `M ${(-w * k).toFixed(0)} ${(h * k).toFixed(0)} L ${(w * 0.3 * k).toFixed(0)} ${(h * k).toFixed(0)} L ${(w * k).toFixed(0)} ${(h * k * 0.985).toFixed(0)}`;
    })
    .join(' ');
  return at(
    x,
    y,
    1,
    F(`M 0 0 L ${-w} ${h} H ${w} Z`, light) + F(`M 0 0 L ${w * 0.3} ${h} H ${w} Z`, dark) + L(line, dk(dark, 0.1), 2.6),
  );
};
/** Walking right, with a rug on its back. Stands on 0. */
export const camel = (c = '#D79C5E') =>
  L('M -34 -46 L -38 -2 M -20 -46 L -16 -2 M 22 -46 L 18 -2 M 36 -46 L 42 -2', INK, 15) +
  L('M -34 -46 L -38 -2 M -20 -46 L -16 -2 M 22 -46 L 18 -2 M 36 -46 L 42 -2', c, 7.5) +
  L('M -48 -62 C -60 -52 -58 -40 -56 -34', INK, 5) +
  P(
    'M -50 -52 C -56 -76 -42 -84 -28 -84 C -22 -112 10 -114 18 -84 C 34 -80 44 -74 52 -66 C 60 -74 56 -96 64 -112 C 72 -128 98 -122 106 -110 C 110 -102 102 -96 92 -97 C 82 -96 80 -86 78 -72 C 74 -46 54 -36 32 -38 H -34 C -44 -38 -48 -44 -50 -52 Z',
    c,
    F('M -60 -50 Q 0 -40 80 -60 V -30 H -60 Z', dk(c, 0.18)),
    4,
  ) +
  P(
    'M -26 -88 C -18 -112 8 -114 16 -88 L 20 -60 H -28 Z',
    '#D9574C',
    F('M -32 -72 H 26 V -66 H -32 Z', C.gold) + F('M -32 -84 H 26 V -78 H -32 Z', '#3FA9A4'),
    4,
  ) +
  P('M 68 -118 L 62 -130 L 76 -124 Z', c, '', 3.4) +
  L('M 86 -112 q 4 -4 8 0', INK, 3.4) +
  L('M 74 -96 L 88 -92', '#D9574C', 4.5);
/** The sphinx, sitting up and smiling. */
export const sphinx = (x: number, y: number, s: number) => {
  const c = '#E3B26C';
  return at(
    x,
    y,
    s,
    P(
      'M -44 0 C -50 -44 -34 -74 0 -74 C 34 -74 50 -44 44 0 Z',
      c,
      F('M 18 -80 H 56 V 4 H 22 C 32 -26 30 -56 18 -80 Z', INK, 0.12),
    ) +
      P(
        'M -50 0 V -16 Q -50 -26 -36 -26 Q -22 -26 -22 -16 V 0 Z M 22 0 V -16 Q 22 -26 36 -26 Q 50 -26 50 -16 V 0 Z',
        c,
        L('M -41 0 V -10 M -31 0 V -10 M 31 0 V -10 M 41 0 V -10', dk(c, 0.45), 3),
      ) +
      P(
        'M -26 -142 C -10 -150 10 -150 26 -142 C 42 -132 46 -108 56 -64 L 34 -56 H -34 L -56 -64 C -46 -108 -42 -132 -26 -142 Z',
        '#3F8FA8',
        L(
          'M -60 -72 L -20 -84 M -60 -90 L -20 -98 M -56 -108 L -20 -112 M -50 -126 L -16 -128 M 60 -72 L 20 -84 M 60 -90 L 20 -98 M 56 -108 L 20 -112 M 50 -126 L 16 -128',
          '#F2C35B',
          8,
        ),
      ) +
      P('M -29 -112 C -30 -138 30 -138 29 -112 C 28 -76 -28 -76 -29 -112 Z', c) +
      P('M -30 -122 Q 0 -134 30 -122 L 28 -114 Q 0 -126 -28 -114 Z', '#F2C35B', '', 3.4) +
      P('M -5 -130 C -9 -144 9 -144 5 -130 Z', '#D9574C', '', 3) +
      L('M -17 -107 q 5 -6 10 0 M 7 -107 q 5 -6 10 0', INK, 3.6) +
      L('M -5 -92 Q 0 -87 5 -92', INK, 3) +
      ellipse(-20, -97, 5, 3, C.coral, 0.7) +
      ellipse(20, -97, 5, 3, C.coral, 0.7),
  );
};
export const templeCat = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    P('M -20 18 H 20 V 27 H -20 Z', '#D9A95B', '', 2.2) +
      P(TEMPLE_CAT, '#3A3440', F('M -10 -8 H 6 L 4 -4 H -8 Z', C.gold), 2.2) +
      F(circ(-3, -13.5, 1.3), C.gold),
  );
/** Sand blown along the ground: [x, y, size, seconds]. */
export const sandDrift = (list: number[][]) =>
  list
    .map(([x, y, s, secs]) =>
      drift(
        x,
        at(x, y, s, L('M -60 0 q 20 -8 40 0 t 40 0 t 40 0 M -20 10 q 16 -6 32 0 t 32 0', '#FFF1D0', 3.4)),
        secs,
        -420,
        1020,
      ),
    )
    .join('');

// ------------------------------------------------------------------ Toy box

/** A wooden soldier whose mouth goes up and down. Stands on 0, about 300 tall. */
export const nutcracker = (x: number, y: number, s: number, coat: string, trousers: string, wait = 0) =>
  at(
    x,
    y,
    s,
    P('M -34 -22 H -4 V -2 H -42 Q -42 -20 -34 -22 Z M 34 -22 H 4 V -2 H 42 Q 42 -20 34 -22 Z', '#3A3440') +
      P(
        'M -32 -96 H -3 V -18 H -32 Z M 32 -96 H 3 V -18 H 32 Z',
        trousers,
        F('M -34 -44 H 34 V -14 H -34 Z', '#3A3440') + F('M -34 -48 H 34 V -42 H -34 Z', C.gold),
      ) +
      // Arms by its sides.
      pair(
        P(
          'M -36 -180 C -52 -178 -56 -160 -56 -140 V -100 H -40 V -170 Z',
          coat,
          F('M -60 -118 H -36 V -108 H -60 Z', C.gold),
        ) + P(circ(-48, -94, 9), '#F6CFB4', '', 3.8),
      ) +
      P(
        'M -38 -184 H 38 L 42 -84 H -42 Z',
        coat,
        F('M -46 -108 H 46 V -94 H -46 Z', '#FFFDF6') + F('M 20 -190 H 50 V -80 H 24 Z', INK, 0.12),
      ) +
      at(-300, -560, 1, braid([398, 416, 434], C.gold, 20)) +
      P('M -8 -108 H 8 V -94 H -8 Z', C.gold, '', 3) +
      pair(P('M -52 -176 Q -50 -190 -28 -188 V -178 L -34 -168 L -40 -176 L -46 -166 Z', C.gold, '', 3.4)) +
      // White hair, beard and all.
      P(
        'M -36 -250 C -48 -232 -46 -200 -34 -192 L -22 -182 L -12 -190 L 0 -178 L 12 -190 L 22 -182 L 34 -192 C 46 -200 48 -232 36 -250 Z',
        '#FFFDF6',
      ) +
      P(
        'M -28 -252 H 28 V -218 Q 28 -196 0 -196 Q -28 -196 -28 -218 Z',
        '#F6CFB4',
        F(circ(-18, -222, 7) + circ(18, -222, 7), '#E8604F', 0.7),
      ) +
      F(circ(-11, -235, 4) + circ(11, -235, 4), INK) +
      L('M -18 -244 q 7 -5 13 0 M 5 -244 q 6 -5 13 0', INK, 3.4) +
      F(circ(0, -227, 4.5), '#E8806A') +
      F('M -11 -215 H 11 V -198 H -11 Z', '#7A2F2C') +
      move(
        'bob',
        P('M -12 -208 H 12 V -196 Q 0 -188 -12 -196 Z', '#F6CFB4', F('M -9 -208 H 9 V -202 H -9 Z', '#FFFFFF'), 3),
        0.6,
        wait,
        '--h:7px',
      ) +
      P('M -11 -217 H 11 V -211 H -11 Z', '#FFFFFF', L('M -4 -218 V -210 M 4 -218 V -210', INK, 1.6), 2.4) +
      P(
        'M 0 -222 C -8 -228 -20 -224 -25 -214 C -14 -211 -5 -213 0 -218 C 5 -213 14 -211 25 -214 C 20 -224 8 -228 0 -222 Z',
        '#FFFDF6',
        '',
        3,
      ) +
      P(
        'M -32 -256 L -36 -318 Q 0 -330 36 -318 L 32 -256 Z',
        '#3A3440',
        F('M -40 -326 H 40 V -306 Q 0 -318 -40 -306 Z', C.gold),
      ) +
      P('M -38 -256 Q 0 -270 38 -256 V -246 Q 0 -260 -38 -246 Z', coat) +
      at(0, -286, 1.1, F(STAR(12, 0.5), C.gold)) +
      P('M -7 -322 C -18 -330 -16 -350 0 -352 C 16 -350 18 -330 7 -322 Z', coat === '#D0433F' ? '#FFFDF6' : '#D0433F'),
  );
/** A clown on a spring. Its spring starts at 0. */
export const jackInTheBox = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    move(
      'rock',
      L('M -16 0 L 16 -10 L -16 -20 L 16 -30 L -16 -40 L 16 -50 L -14 -60 L 12 -70', INK, 11) +
        L('M -16 0 L 16 -10 L -16 -20 L 16 -30 L -16 -40 L 16 -50 L -14 -60 L 12 -70', '#C6CEDA', 5) +
        P('M 0 -150 C -14 -188 -48 -192 -58 -166 C -48 -166 -40 -158 -34 -136 Z', '#7A62C0') +
        P('M 0 -150 C 14 -188 48 -192 58 -166 C 48 -166 40 -158 34 -136 Z', '#F2B53F') +
        P(circ(-58, -164, 8) + circ(58, -164, 8), C.gold) +
        P(circ(0, -110, 36), '#FFE3D0', F(circ(-20, -98, 8) + circ(20, -98, 8), '#F29A9A')) +
        P('M -38 -122 C -36 -154 36 -154 38 -122 Q 0 -138 -38 -122 Z', '#D0433F') +
        F(circ(-12, -112, 4.6) + circ(12, -112, 4.6), INK) +
        P(circ(0, -102, 6.5), '#D0433F', '', 3) +
        L('M -12 -91 Q 0 -80 12 -91', INK, 4) +
        P('M -34 -74 q 8 -10 17 0 q 8 -10 17 0 q 8 -10 17 0 q 8 -10 17 0 L 22 -58 H -22 Z', '#3FA58E'),
      1.5,
      0,
      '--r:8deg',
    ),
  );
/** Teddy, waving. Its neck is at 0, and `down` is how far below that it ends. */
export const teddy = (x: number, y: number, s: number, down: number, c = '#C98F5E') =>
  at(
    x,
    y,
    s,
    at(
      38,
      24,
      1,
      move(
        'rock',
        P('M -14 10 C -8 -18 10 -44 28 -42 C 44 -36 34 -8 14 16 Z', c, F(circ(26, -29, 7), lt(c, 0.5))),
        0.8,
        0,
        '--r:14deg',
      ),
    ) +
      P(
        `M -46 ${down} V 90 C -56 40 -40 20 0 20 C 40 20 56 40 46 90 V ${down} Z`,
        c,
        ellipse(0, 78, 26, 34, lt(c, 0.5)),
      ) +
      P(circ(-32, -38, 16) + circ(32, -38, 16), c, F(circ(-32, -38, 7.5) + circ(32, -38, 7.5), lt(c, 0.5))) +
      P('M -44 -6 C -44 -52 44 -52 44 -6 C 42 30 -42 30 -44 -6 Z', c, ellipse(0, 10, 18, 13, lt(c, 0.55))) +
      F(circ(-17, -10, 4.8) + circ(17, -10, 4.8), INK) +
      P('M -7 1 H 7 L 0 9 Z', INK, '', 2) +
      L('M 0 9 V 13 M -7 13 Q 0 20 7 13', INK, 3.4) +
      at(0, 32, 0.5, bow('#D0433F')),
  );
/** A long-necked giraffe peering over the side, looking left. */
export const giraffe = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    move(
      'rock',
      L('M -10 -188 L -12 -206 M 10 -188 L 14 -206', INK, 9) +
        P(circ(-12, -208, 7) + circ(14, -208, 7), '#8A5A3C') +
        P(
          'M -18 10 L -14 -150 H 22 L 32 10 Z',
          '#F4CB64',
          F(circ(4, -118, 9) + circ(16, -88, 9) + circ(-6, -74, 10) + circ(16, -48, 11) + circ(-6, -28, 10), '#C98740'),
        ) +
        P('M 20 -178 C 36 -190 48 -186 52 -178 C 44 -168 32 -166 20 -168 Z', '#F4CB64') +
        P(
          'M -50 -146 C -54 -166 -30 -168 -22 -180 C -12 -194 22 -194 26 -172 C 30 -150 18 -138 0 -138 H -36 Q -48 -138 -50 -146 Z',
          '#F4CB64',
          F('M -60 -168 C -34 -166 -26 -150 -30 -130 H -60 Z', '#FBE6B0'),
        ) +
        F(circ(-2, -170, 4.6), INK) +
        F(circ(-42, -154, 2.4), INK) +
        L('M -46 -146 Q -34 -142 -28 -148', INK, 3),
      2.4,
      0.8,
      '--r:4deg',
    ),
  );
/** A little train with two trucks, heading right. Its wheels stand on 0. */
export const toyTrain = (() => {
  const wheels = (list: number[]) =>
    list.map((x) => at(x, -10, 1, P(circ(0, 0, 10), '#F2B53F', F(circ(0, 0, 3.5), INK), 3.8))).join('');
  const truck = (x: number, c: string, load: string) =>
    load +
    P(
      `M ${x - 30} -40 H ${x + 30} V -12 H ${x - 30} Z`,
      c,
      F(`M ${x - 40} -20 H ${x + 40} V -8 H ${x - 40} Z`, INK, 0.14),
    ) +
    wheels([x - 17, x + 17]);
  const puff = (x: number, y: number, r: number, wait: number) =>
    move('twinkle', F(circ(x, y, r), '#FFFDF6'), 0.9, wait, '--dim:0.15');
  return (
    L('M -150 -20 H 40', INK, 6) +
    truck(-132, '#7A62C0', P(circ(-146, -46, 13), '#EF7F96') + P(circ(-119, -46, 13), '#F2B53F')) +
    truck(
      -56,
      '#3FA58E',
      P('M -78 -62 H -56 V -40 H -78 Z', '#F6C945') + P('M -56 -58 H -36 V -40 H -56 Z', '#5F9FD8'),
    ) +
    P('M 16 -84 H 54 V -12 H 16 Z', '#D0433F', F('M 25 -72 H 45 V -52 H 25 Z', '#BFE3F2')) +
    P('M 8 -92 H 62 V -82 H 8 Z', '#3A4E86') +
    P('M 82 -46 L 78 -74 H 98 L 94 -46 Z', '#3A4E86') +
    P('M 54 -50 H 100 Q 112 -50 112 -32 Q 112 -12 100 -12 H 54 Z', '#D0433F', F('M 66 -60 H 74 V 0 H 66 Z', C.gold)) +
    wheels([32, 66, 96]) +
    puff(76, -92, 9, 0) +
    puff(62, -106, 12, 0.5) +
    puff(42, -118, 14, 1)
  );
})();
/** Building blocks with a picture on each: [x, y, colour, picture]. */
export const toyBlock = (x: number, y: number, c: string, art: string, turn = 0) =>
  at(
    x,
    y,
    1,
    P('M -24 -48 H 24 V 0 H -24 Z', c, F('M -17 -41 H 17 V -7 H -17 Z', '#FFFDF6')) + at(0, -24, 1, art),
    turn,
  );

// ---------------------------------------------------------- Christmas Land

const SNOW = '#FFFFFF';
const SHADY_SNOW = '#D5E2F2';
/** Santa going by, far off. Nothing on it moves by itself, so that it keeps still on buttons. */
export const santaFlying = (s: number) => at(0, 0, s, SLEIGH.replace(/ class="(gallop|waving)"( style=".*?")?/g, ''));

/** Ribbons of light in a northern sky. */
export const northernLights = (list: [y: number, c: string, secs: number, wait: number][]) =>
  list
    .map(([y, c, secs, wait]) =>
      move(
        'twinkle',
        F(
          `M -1300 ${y + 60} C -700 ${y - 90} -300 ${y + 110} 100 ${y} C 400 ${y - 80} 700 ${y + 90} 1000 ${y - 10} C 1300 ${y - 90} 1600 ${y + 40} 1900 ${y} V ${y + 70} C 1600 ${y + 130} 1300 ${y} 1000 ${y + 84} C 700 ${y + 190} 400 ${y + 16} 100 ${y + 96} C -300 ${y + 210} -700 ${y + 10} -1300 ${y + 150} Z`,
          c,
          0.3,
        ),
        secs,
        wait,
        '--dim:0.35',
      ),
    )
    .join('');

/** A tall Christmas tree, standing on the snow, with lights that go on and off. */
export const christmasTree = (x: number, s: number, c = '#3F8F5B') => {
  const row = (y0: number, w0: number, y1: number, w1: number, n: number, shade: string) => {
    const tip = (i: number) => {
      const k = 1 - (2 * i) / n;
      return [w1 * k, y1 + 16 * (1 - k * k)];
    };
    const points = [...Array(n)].map((_, i) => {
      const [[ax, ay], [bx, by]] = [tip(i), tip(i + 1)];
      return `Q ${(ax + bx) / 2} ${(ay + by) / 2 - 20} ${bx} ${by}`;
    });
    const side = w0 + (w1 - w0) * 0.42;
    const mid = (y0 + y1) / 2 + 8;
    return P(
      `M ${-w0} ${y0} H ${w0} Q ${side} ${mid} ${w1} ${y1} ${points.join(' ')} Q ${-side} ${mid} ${-w0} ${y0} Z`,
      shade,
      F(
        `M ${w0} ${y0 - 10} C ${w1 * 0.5} ${y0 + 40} ${w1 * 0.6} ${y1} ${w1 * 0.5} ${y1 + 40} H 300 V ${y0 - 10} Z`,
        INK,
        0.13,
      ) +
        // Snow lying along the ends of the branches.
        L(
          points.reduce((d, q) => `${d} ${q}`, `M ${w1} ${y1}`),
          SNOW,
          13,
        ),
      4,
    );
  };
  const tinsel = (y: number, w: number) => {
    const d = `M ${-w} ${y - 14} Q ${-w * 0.4} ${y + 20} 0 ${y + 2} Q ${w * 0.5} ${y - 16} ${w} ${y - 10}`;
    return L(d, INK, 10) + L(d, '#FFE9A8', 5);
  };
  // Glass balls, and lights with a glow that comes and goes: three sets of glows take turns,
  // which is much less work than each by itself.
  const lights = (list: number[][]) => {
    const color = (i: number) => BAUBLE_COLORS[i % 5];
    const glow = (one: number) =>
      list
        .map(([lx, ly], i) =>
          i % 4 === one ? F(circ(lx, ly, 19), color(i), 0.4) + F(circ(lx, ly, 13), '#FFF8D8', 0.55) : '',
        )
        .join('');
    return (
      [0, 1, 2].map((one) => move('twinkle', glow(one), 1.1 + one * 0.3, one * 0.5, '--dim:0.05')).join('') +
      list
        .map(([lx, ly], i) =>
          i % 4 === 3
            ? at(lx, ly, 1.25, BAUBLE(color(i)))
            : P(circ(lx, ly, 8), color(i), F(circ(lx - 2.5, ly - 2.5, 2.6), '#FFFFFF'), 3),
        )
        .join('')
    );
  };
  return at(
    x,
    612,
    s,
    P('M -20 0 V -50 H 20 V 0 Z', '#9A6B4A', F('M 4 -60 H 30 V 10 H 4 Z', INK, 0.15)) +
      row(-196, 84, -44, 176, 9, dk(c, 0.1)) +
      tinsel(-86, 146) +
      row(-322, 60, -168, 138, 7, c) +
      tinsel(-212, 108) +
      row(-438, 36, -290, 102, 6, lt(c, 0.06)) +
      tinsel(-330, 76) +
      row(-540, 4, -408, 68, 5, lt(c, 0.12)) +
      lights([
        [-12, -452],
        [26, -430],
        [-34, -424],
        [-46, -346],
        [8, -350],
        [58, -336],
        [-16, -318],
        [-84, -222],
        [-30, -236],
        [30, -224],
        [88, -214],
        [-52, -192],
        [10, -188],
        [-126, -98],
        [-70, -108],
        [-10, -98],
        [52, -112],
        [112, -96],
        [-96, -68],
        [-30, -62],
        [40, -66],
        [100, -62],
      ]) +
      at(
        0,
        -556,
        1,
        move('twinkle', F(circ(0, 0, 46), '#FFE9A8', 0.45), 1.6, 0, '--dim:0.35') +
          move(
            'rock',
            P(STAR(33, 0.5), C.gold, F('M 4 -40 L 44 -10 V 40 H 10 C 20 10 18 -14 4 -40 Z', dk(C.gold, 0.16))),
            3,
            0,
            '--r:7deg',
          ),
      ),
  );
};

/** A striped candy cane stuck in the snow. `f` of -1 hooks it the other way. */
export const candyCane = (x: number, y: number, s: number, f = 1, c = '#D9504C') => {
  const d = 'M 0 6 V -96 C 0 -138 54 -138 54 -98 V -88';
  return (
    `<g transform="translate(${x} ${y}) scale(${f * s} ${s})">` +
    L(d, INK, 25) +
    L(d, SNOW, 16) +
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="butt" stroke-dasharray="11 13"/>` +
    P('M -24 10 Q -14 -6 0 -5 Q 14 -6 24 10 Z', SNOW, '', 3.6) +
    '</g>'
  );
};

const ICING = (d: string, w = 5) => L(d, SNOW, w);
/** A gingerbread house with snow for icing, standing on the snow. */
export const gingerbread = (x: number, s: number, c = '#B9774C', door = '#D9504C') => {
  const gum = (gx: number, gy: number, i: number) => P(circ(gx, gy, 9), BAUBLE_COLORS[i % 4], '', 3.2);
  const pane = (wx: number, wy: number, wait: number) =>
    at(
      wx,
      wy,
      1,
      F('M -24 0 V -34 Q 0 -58 24 -34 V 0 Z', '#7A4A30') +
        move('light', F('M -24 0 V -34 Q 0 -58 24 -34 V 0 Z', '#FFDF8C'), 6.5, wait) +
        L('M -24 0 V -34 Q 0 -58 24 -34 V 0 Z', INK, 9) +
        ICING('M -24 0 V -34 Q 0 -58 24 -34 V 0 Z', 4) +
        ICING('M 0 0 V -44 M -24 -20 H 24', 4) +
        P('M -32 -2 H 32 V 7 H -32 Z', SNOW, '', 3.4),
    );
  return at(
    x,
    614,
    s,
    // Smoke, and the chimney it comes out of.
    [
      [66, -520, 12, 0],
      [78, -546, 16, 0.7],
      [66, -578, 20, 1.4],
    ]
      .map(([px, py, r, wait]) => move('twinkle', F(circ(px, py, r), '#E6EEF8', 0.8), 2.2, wait, '--dim:0.1'))
      .join('') +
      P(
        'M 48 -400 V -492 H 84 V -360 Z',
        '#D9504C',
        ICING(
          'M 48 -470 H 84 M 48 -446 H 84 M 48 -422 H 84 M 66 -492 V -470 M 58 -470 V -446 M 74 -470 V -446 M 66 -446 V -422',
          3,
        ),
      ) +
      P('M 42 -488 Q 40 -506 54 -504 Q 66 -514 78 -504 Q 92 -506 90 -488 Z', SNOW) +
      P(
        'M -98 0 V -320 L 0 -478 L 98 -320 V 0 Z',
        c,
        F('M 44 -480 H 130 V 10 H 62 C 72 -150 70 -330 44 -480 Z', INK, 0.12) +
          ICING('M -98 -182 q 12 16 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0') +
          ICING('M -98 -28 q 12 16 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0 t 24.5 0'),
      ) +
      pane(-50, -206, 1) +
      pane(50, -206, 4) +
      at(0, -300, 1, P(circ(0, 0, 27), '#FFDF8C', L('M -30 0 H 30 M 0 -30 V 30', INK, 4)) + ICING(circ(0, 0, 27), 3)) +
      P('M -30 0 V -92 Q 0 -128 30 -92 V 0 Z', door, F('M 8 -130 H 40 V 10 H 8 Z', INK, 0.13)) +
      at(0, -76, 1.1, F(HEART, SNOW)) +
      F(circ(18, -44, 4.5), C.gold) +
      pair(
        at(
          -68,
          -52,
          0.95,
          P(
            circ(0, 0, 17),
            SNOW,
            L('M 0 0 c 4 -6 10 1 4 7 c -8 7 -18 -2 -13 -12 c 6 -12 23 -7 23 6', '#D9504C', 5),
            3.4,
          ),
        ),
      ) +
      // The roof, thick with snow, dripping at the edge.
      P(
        'M 0 -532 C 12 -532 18 -522 24 -512 L 140 -326 C 150 -308 134 -292 120 -302 Q 112 -284 98 -306 Q 84 -302 82 -330 Q 66 -328 64 -358 Q 48 -358 46 -388 Q 30 -388 28 -416 Q 12 -418 0 -440 Q -12 -418 -28 -416 Q -30 -388 -46 -388 Q -48 -358 -64 -358 Q -66 -328 -82 -330 Q -84 -302 -98 -306 Q -112 -284 -120 -302 C -134 -292 -150 -308 -140 -326 L -24 -512 C -18 -522 -12 -532 0 -532 Z',
        SNOW,
        F('M 12 -540 L 170 -290 H 96 L 20 -440 Z', SHADY_SNOW),
      ) +
      [
        [-112, -330],
        [-84, -376],
        [-56, -422],
        [-28, -468],
        [0, -500],
        [28, -468],
        [56, -422],
        [84, -376],
        [112, -330],
      ]
        .map(([gx, gy], i) => gum(gx, gy, i))
        .join(''),
  );
};

/** Presents in a heap. */
export const presents = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    at(-26, -2, 1.25, GIFT('#6FB7DE', SNOW)) +
      at(28, -2, 1.1, GIFT('#4E9B5C', C.gold)) +
      at(2, 10, 1.3, GIFT('#D9504C', SNOW)),
  );

/** A sign at the North Pole. */
export const northPole = (x: number, y: number, s: number) => {
  const d = 'M 0 4 V -128';
  return at(
    x,
    y,
    s,
    L(d, INK, 23) +
      L(d, SNOW, 14) +
      `<path d="${d}" fill="none" stroke="#D9504C" stroke-width="14" stroke-linecap="butt" stroke-dasharray="11 12"/>` +
      P(circ(0, -136, 14), C.gold, F('M 2 -152 H 20 V -118 H -4 C 8 -126 10 -142 2 -152 Z', INK, 0.13), 3.8) +
      P('M -46 -108 H 38 L 56 -86 L 38 -64 H -46 Z', '#B9774C', L('M -40 -74 H 36', dk('#B9774C', 0.25), 3)) +
      P('M -50 -104 Q -48 -118 -34 -112 Q -18 -122 -2 -112 Q 16 -122 30 -112 Q 44 -114 42 -102 Z', SNOW, '', 3.6) +
      `<text y="-76" x="-2" text-anchor="middle" font-size="25" font-weight="800" fill="${SNOW}">NORTH</text>` +
      P('M -26 10 Q -14 -8 0 -6 Q 14 -8 26 10 Z', SNOW, '', 3.6),
  );
};
