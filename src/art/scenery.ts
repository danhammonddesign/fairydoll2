import { C, INK, RAINBOW, dk, lt } from './palette';
import { F, L, P, at, circ, dots, ellipse, idFor, spread } from './ink';
import { BOLT, FLAME, HEART, SHELL, STAR, shellLines } from './motifs';

// Things to put in a place: skies, trees, castles, fish. Things far away are flat
// colour, and things close to the doll have an ink outline like hers.

// ------------------------------------------------------------------- moving
// Each of these wraps a drawing in a group that index.css moves, but only on the
// big stage. On buttons and in saved pictures it stays exactly where it's drawn,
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
/** A drawing and its mirror image about x = 0. */
const both0 = (art: string) => art + `<g transform="scale(-1 1)">${art}</g>`;
export const butterfly = (c: string) =>
  move(
    'flit',
    both0(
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
