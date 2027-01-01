import { C, INK, RAINBOW, dk, lt } from './palette';
import { F, L, P, at, circ } from './ink';

// Small pictures used all over the wardrobe, each about 25 wide around 0,0.

export const HEART =
  'M 0 9 C -14 -1 -11 -12 -4.5 -11 C -1.5 -10.5 0 -8 0 -6 C 0 -8 1.5 -10.5 4.5 -11 C 11 -12 14 -1 0 9 Z';
export const STAR = (r = 10, k = 0.5, p = 5) =>
  'M ' +
  [...Array(p * 2)]
    .map((_, i) => {
      const q = i % 2 ? r * k : r,
        a = Math.PI * (i / p) - Math.PI / 2;
      return `${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`;
    })
    .join(' L ') +
  ' Z';
export const MOON = 'M 3 -11 A 11 11 0 1 0 11 5 A 9 9 0 0 1 3 -11 Z';
export const BOLT = 'M 3 -13 L -9 2 L -1 2 L -4 13 L 9 -3 L 1 -3 Z';
export const PAW = [
  circ(0, 4, 6.5, 5.5),
  circ(-8, -3, 2.8, 3.4),
  circ(-3, -8, 2.8, 3.4),
  circ(3.5, -8, 2.8, 3.4),
  circ(8.5, -3, 2.8, 3.4),
].join(' ');
export const SHELL = 'M 0 10 L -5 8 C -14 2 -13 -7 -8 -7 C -7 -12 -2 -12 0 -9 C 2 -12 7 -12 8 -7 C 13 -7 14 2 5 8 Z';

/** A friendly skull. */
export const SKULL = (c = '#FFF8EE') =>
  P(
    'M -13 -2 C -13 -17 13 -17 13 -2 C 13 3 10 6 7.5 7 L 7 11 Q 5 13.5 2.6 11 Q 0 13.5 -2.6 11 Q -5 13.5 -7 11 L -7.5 7 C -10 6 -13 3 -13 -2 Z',
    c,
    '',
    2.6,
  ) +
  F(circ(-5.2, -1, 3.2, 3.9) + ' ' + circ(5.2, -1, 3.2, 3.9), INK) +
  F('M 0 3 l -1.8 3 h 3.6 Z', INK);
/** A sugar skull: heart eyes, a flower on her forehead and icing dots. */
export const CALAVERA = (c = '#FFF8EE', heart = '#E8487F', icing = '#3FB5AC') =>
  P(
    'M -14 -3 C -14 -19 14 -19 14 -3 C 14 3 11 6 8.5 7.5 L 8 12 Q 5.5 14.5 2.8 12 Q 0 14.5 -2.8 12 Q -5.5 14.5 -8 12 L -8.5 7.5 C -11 6 -14 3 -14 -3 Z',
    c,
    '',
    2.6,
  ) +
  at(-5.8, -1.4, 0.42, F(HEART, heart)) +
  at(5.8, -1.4, 0.42, F(HEART, heart)) +
  at(0, -9.4, 0.27, FLOWER(icing, '#F2B53F', false)) +
  F(circ(-10.4, 3.2, 1.1) + circ(10.4, 3.2, 1.1) + circ(-6.4, -10, 1) + circ(6.4, -10, 1), icing) +
  F('M 0 3 l -1.7 2.8 h 3.4 Z', INK) +
  L('M -5 9 H 5 M -2.8 7.6 V 10.6 M 0 7.6 V 10.6 M 2.8 7.6 V 10.6', INK, 1.1);
/** The same with no outline, for printing on cloth. */
export const skullFlat = (c: string, bg: string) =>
  F(
    'M -13 -2 C -13 -17 13 -17 13 -2 C 13 3 10 6 7.5 7 L 7 11 Q 5 13.5 2.6 11 Q 0 13.5 -2.6 11 Q -5 13.5 -7 11 L -7.5 7 C -10 6 -13 3 -13 -2 Z',
    c,
  ) + F(circ(-5.2, -1, 3.2, 3.9) + ' ' + circ(5.2, -1, 3.2, 3.9) + ' M 0 3 l -1.8 3 h 3.6 Z', bg);
export const FLAKE = (c: string, w = 2.4) =>
  L(
    [0, 60, 120]
      .map((a) => {
        const x = Math.cos((a * Math.PI) / 180),
          y = Math.sin((a * Math.PI) / 180),
          p = (r, d) => `${(r * x - d * y).toFixed(1)} ${(r * y + d * x).toFixed(1)}`;
        return `M ${p(-11, 0)} L ${p(11, 0)} M ${p(10, -4)} L ${p(6, 0)} L ${p(10, 4)} M ${p(-10, -4)} L ${p(-6, 0)} L ${p(-10, 4)}`;
      })
      .join(' '),
    c,
    w,
  );
export const FLAME =
  'M 0 12 C -13 10 -11 -3 -5 -8 C -5 -4 -3 -3 -1 -4 C -3 -10 0 -14 4 -17 C 3 -10 12 -5 10 4 C 9 9 6 12 0 12 Z';
export const WAVE = 'M -12 9 C -12 -8 2 -14 10 -6 C 14 0 6 5 3 0 C 0 4 4 9 12 9 Z';
export const FLOWER = (c: string, m = C.gold, o = true) => {
  const p = [0, 72, 144, 216, 288].map((a) => {
    const t = ((a - 90) * Math.PI) / 180;
    return [9 * Math.cos(t), 9 * Math.sin(t)];
  });
  return (
    (o ? p.map(([x, y]) => F(circ(x, y, 9.6), INK)).join('') : '') +
    p.map(([x, y]) => F(circ(x, y, 7), c)).join('') +
    (o ? P(circ(0, 0, 5), m, '', 2.4) : F(circ(0, 0, 4.5), m))
  );
};
export const ROSE = (c: string) =>
  P(
    'M -14 2 C -16 -12 -2 -17 6 -13 C 16 -12 17 2 11 9 C 4 17 -11 14 -14 2 Z',
    c,
    F('M 0 14 C 10 8 12 -2 10 -14 H 22 V 18 Z', dk(c)),
    2.6,
  ) + L('M -5 2 C -8 -6 4 -10 6 -2 C 7 5 -3 7 -8 3 M 6 -2 C 10 -4 12 -8 9 -12', dk(c, 0.55), 2.4);
export const kitty = (c: string) =>
  P('M -20 -6 L -20 -24 L -8 -16 H 8 L 20 -24 V -6 C 24 14 -24 14 -20 -6 Z', c, '', 3) +
  L('M -8 -3 v 2 M 8 -3 v 2', INK, 5) +
  F('M -3 2 h 6 l -3 4 Z', C.pink);
export const bone = (c: string) =>
  F('M -16 -4 C -24 -14 -36 -4 -28 2 C -36 8 -24 18 -16 8 H 16 C 24 18 36 8 28 2 C 36 -4 24 -14 16 -4 Z', c);
export const BONE_EDGE = L(
  'M -16 -4 C -24 -14 -36 -4 -28 2 C -36 8 -24 18 -16 8 H 16 C 24 18 36 8 28 2 C 36 -4 24 -14 16 -4 Z',
  INK,
  7,
);
export const bow = (c: string, s = 1) =>
  at(
    0,
    0,
    s,
    P(
      'M -5 0 C -24 -26 -48 -20 -46 0 C -48 20 -24 26 -5 0 Z M 5 0 C 24 -26 48 -20 46 0 C 48 20 24 26 5 0 Z',
      c,
      F('M -60 6 H 60 V 30 H -60 Z', dk(c, 0.16)),
      4,
    ) + P(circ(0, 0, 10), lt(c, 0.15), '', 4),
  );
/** Lines on a shell. */
export const shellLines = (c: string) => L('M 0 8 L -6 -6 M 0 8 V -8 M 0 8 L 6 -6', dk(c, 0.35), 1.6);
export const bowFlat = 'M 14 0 C 2 -12 -12 -8 -10 0 C -12 8 2 12 14 0 Z';
/** Four stripes of a tiny rainbow. */
export const arc = (bands = RAINBOW) =>
  [0, 1, 2, 3]
    .map((i) => L(`M ${-12 + i * 3} 7 A ${12 - i * 3} ${12 - i * 3} 0 0 1 ${12 - i * 3} 7`, bands[i], 3.1))
    .join('');
export const rainbowBadge = (bands = RAINBOW) =>
  P('M -14 8 A 14 14 0 0 1 14 8 H 1.5 A 1.5 1.5 0 0 0 -1.5 8 Z', bands[3], arc(bands), 1.8);
const ANKH_PATH = 'M 0 0 C -13 -12 -8 -23 0 -23 C 8 -23 13 -12 0 0 V 17 M -11 3 H 11';
export const ANKH = (c: string) => L(ANKH_PATH, INK, 9) + L(ANKH_PATH, c, 4.4);
/** A friendly cobra with her hood up, standing on (0, 0). */
export const COBRA = (c: string, teal: string, coral: string) =>
  P(
    'M -20 0 C -18 -24 -54 -34 -54 -68 C -54 -96 -24 -106 0 -106 C 24 -106 54 -96 54 -68 C 54 -34 18 -24 20 0 Q 0 9 -20 0 Z',
    c,
    F('M -11 8 C -9 -26 -43 -40 -43 -68 C -40 -88 40 -88 43 -68 C 43 -40 9 -26 11 8 Z', coral) +
      F('M -11 -112 H 11 L 60 -90 V -46 H -60 V -90 Z', teal) +
      F(
        'M -20 0 C -18 -24 -54 -34 -54 -68 C -54 -96 -24 -106 0 -106 L 0 -90 C -20 -90 -43 -84 -43 -68 C -43 -42 -11 -28 -11 10 Z M 20 0 C 18 -24 54 -34 54 -68 C 54 -96 24 -106 0 -106 L 0 -90 C 20 -90 43 -84 43 -68 C 43 -42 11 -28 11 10 Z',
        c,
      ) +
      F('M -10 -90 H 10 V 10 H -10 Z', '#FFF6E8') +
      L('M -10 -62 H 10 M -10 -49 H 10 M -10 -36 H 10 M -10 -23 H 10 M -10 -10 H 10', coral, 4.5),
  ) +
  L('M 0 -86 V -73 L -5 -67 M 0 -73 L 5 -67', '#C8453F', 3.6) +
  P(
    'M -31 -100 C -36 -124 -18 -134 0 -134 C 18 -134 36 -124 31 -100 C 26 -86 12 -82 0 -82 C -12 -82 -26 -86 -31 -100 Z',
    c,
    F('M 12 -140 H 44 V -76 H 8 C 22 -90 24 -116 12 -140 Z', dk(c, 0.16)),
  ) +
  F(circ(-14, -109, 5) + circ(14, -109, 5), INK) +
  L('M -9 -96 Q 0 -89 9 -96', INK, 3.6);
/** A cat sitting up very straight, like the ones carved in Egypt. */
export const TEMPLE_CAT =
  'M -12 18 H 12 V 13 H 10 C 13 2 8 -5 3 -9 L 5 -14 L 4 -21 L 0 -17 H -4 L -8 -21 L -9 -13 C -9 -9 -6 -7 -5 -5 C -9 2 -8 8 -8 13 H -12 Z';
const RING = 'M -10 3 C -23 11 -18 15 0 8 C 19 1 25 -8 10 -6';
/** A little planet with a ring. */
export const PLANET = (c: string, ring = C.gold) =>
  P(circ(0, 0, 11), c, F('M 4 -14 H 14 V 14 H 0 C 8 6 9 -6 4 -14 Z', dk(c, 0.16)), 2.6) +
  L(RING, INK, 6.4) +
  L(RING, ring, 2.8);
export const SMILE = (c = '#F9D65C') =>
  P(circ(0, 0, 13), c, '', 2.8) + L('M -4.5 -4 v 2.5 M 4.5 -4 v 2.5', INK, 4) + L('M -7 3 Q 0 11 7 3', INK, 2.8);
export const BAT =
  'M 0 6 C -6 -4 -12 -6 -30 -8 C -24 -2 -26 4 -22 10 C -14 4 -8 8 0 16 C 8 8 14 4 22 10 C 26 4 24 -2 30 -8 C 12 -6 6 -4 0 6 Z M -5 -2 L -3 -10 L 0 -5 L 3 -10 L 5 -2 Z';
/** Checkerboard: every other square, from its top left corner. */
export const checks = (x: number, y: number, cols: number, rows: number, size: number, c: string) =>
  F(
    [...Array(cols * rows)]
      .map((_, i) => [i % cols, Math.floor(i / cols)])
      .filter(([a, b]) => (a + b) % 2 === 0)
      .map(([a, b]) => `M ${x + a * size} ${y + b * size} h ${size} v ${size} h ${-size} Z`)
      .join(' '),
    c,
  );
/** A cartoon brain. */
export const BRAIN = (c: string) =>
  P(
    'M 0 -11 C 4 -16 12 -14 13 -9 C 19 -7 19 2 15 4 C 15 10 7 13 0 9 C -7 13 -15 10 -15 4 C -19 2 -19 -7 -13 -9 C -12 -14 -4 -16 0 -11 Z',
    c,
    F('M -20 5 Q 0 12 20 3 V 16 H -20 Z', dk(c, 0.14)),
    2.6,
  ) +
  L('M 0 -10 V 8 M -12 -3 q 4 -5 8 0 M -10 5 q 3 -4 6 -1 M 12 -3 q -4 -5 -8 0 M 10 5 q -3 -4 -6 -1', dk(c, 0.45), 2);
/** A seam sewn up in a hurry. */
export const STITCH = (c = INK, w = 3) => L('M -14 0 H 14 M -9 -5 V 5 M 0 -5 V 5 M 9 -5 V 5', c, w);
/** A square patch, sewn on crooked. */
export const PATCH = (c: string) =>
  P('M -12 -10 L 10 -12 L 12 10 L -10 12 Z', c, '', 2.6) +
  L('M -7 -15 V -8 M 4 -16 V -9 M -6 8 V 16 M 6 7 V 15 M -16 -3 H -9 M -15 5 H -8 M 8 -5 H 15 M 9 4 H 16', INK, 2);
/** Ribs, a backbone and a little heart. */
export const RIBS = (c: string, heart: string = C.coral) =>
  L('M 0 -26 V 30', c, 7) +
  L(
    [-18, -4, 10]
      .map(
        (y, i) =>
          `M 0 ${y} C -12 ${y - 9} ${-32 + i * 3} ${y - 4} ${-29 + i * 3} ${y + 9} M 0 ${y} C 12 ${y - 9} ${32 - i * 3} ${y - 4} ${29 - i * 3} ${y + 9}`,
      )
      .join(' '),
    c,
    6,
  ) +
  at(9, -6, 0.72, P(HEART, heart, '', 3));
/** A jester's diamonds, tip to tip, filling a box. The gaps between them are diamonds too. */
export const diamonds = (c: string, w = 28, h = 40, x0 = 160, y0 = 360, x1 = 440, y1 = 620) => {
  let d = '';
  for (let y = y0; y <= y1; y += h)
    for (let x = 300 - Math.ceil((300 - x0) / w) * w; x <= x1; x += w)
      d += `M ${x} ${y - h / 2} L ${x + w / 2} ${y} L ${x} ${y + h / 2} L ${x - w / 2} ${y} Z `;
  return F(d.trim(), c);
};
/** A curly lucky cloud. */
export const CLOUD = (c: string) =>
  P(
    'M -15 8 C -25 8 -24 -5 -14 -4 C -14 -16 4 -17 6 -6 C 17 -10 23 8 11 8 Z',
    c,
    L('M -9 2 C -4 6 2 0 -3 -4', dk(c, 0.45), 2.4),
    2.8,
  );
/** An ivy leaf, hanging point down. */
export const IVY = (c: string, w = 3) =>
  // Its veins stay well inside the edge, so there is nothing to clip: a dress is made of dozens of these.
  P('M 0 20 L -6 9 L -15 11 L -12 1 L -18 -7 L -8 -8 L 0 -15 L 8 -8 L 18 -7 L 12 1 L 15 11 L 6 9 Z', c, '', w) +
  L('M 0 -11 V 13 M 0 0 L -9 -3 M 0 0 L 9 -3', dk(c, 0.3), 2);
const LEAFLET = 'M 0 0 C -11 6 -11 18 0 27 C 11 18 11 6 0 0 Z';
/** Leaves of three: poison ivy. */
export const TRIO = (c: string) => {
  const leaf = (turn: number) => at(0, 0, 1, P(LEAFLET, c, L('M 0 4 V 20', dk(c, 0.3), 2), 2.8), turn);
  return L('M 0 0 V -14', INK, 5) + leaf(82) + leaf(-82) + leaf(0);
};
/** A snappy little flytrap, about 60 wide. */
export const FLYTRAP = (c: string) =>
  pair(L('M -20 -12 L -31 -22 M -27 -2 L -39 -7 M -12 -19 L -18 -32', INK, 4.5)) +
  P(circ(0, 0, 28, 23), c, F('M -30 6 Q 0 24 30 2 V 30 H -30 Z', dk(c, 0.2)), 3.8) +
  P(
    'M -21 0 Q 0 9 21 0 Q 17 19 0 19 Q -17 19 -21 0 Z',
    '#D94F70',
    F('M -16 1 L -11 9 L -6 4 L 0 11 L 6 4 L 11 9 L 16 1 V -4 H -16 Z', '#FFF8EE'),
    3.2,
  ) +
  pair(P(circ(-9, -10, 6.5), '#FFF8EE', F(circ(-8, -9, 3), INK), 2.6));
/** Mirrored about 0, where `both` is about the middle of the doll. */
export const pair = (art: string) => art + `<g transform="scale(-1 1)">${art}</g>`;
/** A fluffy ball. */
export const POMPOM = (c: string) =>
  P(
    [...Array(9)]
      .map((_, i) => {
        const p = (k: number, r: number) =>
          `${+(r * Math.sin((k / 9) * 2 * Math.PI)).toFixed(1)} ${+(-r * Math.cos((k / 9) * 2 * Math.PI)).toFixed(1)}`;
        return `${i ? '' : `M ${p(0, 10)} `}Q ${p(i + 0.5, 15)} ${p(i + 1, 10)}`;
      })
      .join(' ') + ' Z',
    c,
    F('M -14 4 Q 0 14 14 0 V 16 H -14 Z', dk(c, 0.16)),
    2.8,
  );
/** Checked cloth, over all of a dress or shirt. */
export const plaid = (c: string) =>
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => F(`M ${176 + i * 34} 360 h 13 V 620 h -13 Z`, c, 0.55)).join('') +
  [0, 1, 2, 3, 4, 5].map((i) => F(`M 130 ${392 + i * 30} H 470 v 11 H 130 Z`, c, 0.55)).join('');
/** A full moon. */
export const FULL_MOON = (c = '#F9E7A6') =>
  P(circ(0, 0, 12), c, F(circ(-4, -3, 3) + circ(5, 3, 2.4) + circ(-2, 6, 1.8), dk(c, 0.16)), 2.6);
export type MotifKind = 'heart' | 'snow' | 'flame' | 'rainbow' | 'moon' | 'wave';
/** Each princess's emblem, flat, in any colour. */
export const emblem = (kind: MotifKind, c: string): string => {
  switch (kind) {
    case 'heart':
      return F(HEART, c);
    case 'snow':
      return FLAKE(c);
    case 'flame':
      return F(FLAME, c);
    case 'rainbow':
      return arc();
    case 'moon':
      return F(MOON, c);
    case 'wave':
      return F(WAVE, c);
  }
};
const BLOSSOM = 'M 0 -2 C -9 -8 -8 -17 -3 -18 L 0 -15 L 3 -18 C 8 -17 9 -8 0 -2 Z';
/** Cherry blossom. */
export const blossom = (c = '#F9BFD0') =>
  [0, 72, 144, 216, 288].map((a) => at(0, 0, 1, P(BLOSSOM, c, '', 2.6), a)).join('') + F(circ(0, 0, 3.6), '#D9577F');
/** Rolling waves in rows of arches, as on a Japanese print. */
export const seigaiha = (x: number, y: number, cols: number, rows: number, c: string) =>
  L(
    [...Array(cols * rows)]
      .map((_, i) => {
        const cx = x + (i % cols) * 28 + (Math.floor(i / cols) % 2) * 14;
        const cy = y + Math.floor(i / cols) * 12;
        return `M ${cx - 14} ${cy} a 14 14 0 0 1 28 0 M ${cx - 7} ${cy} a 7 7 0 0 1 14 0`;
      })
      .join(' '),
    c,
    2.6,
  );
/** A folding fan, opening upwards from 0,0. */
export const FAN = (c: string, art = '') =>
  P(
    'M 0 6 L -46 -34 C -30 -62 30 -62 46 -34 Z',
    c,
    F('M -30 -20 C -18 -36 18 -36 30 -20 L 0 6 Z', dk(c, 0.3)) +
      L('M 0 6 L -46 -34 M 0 6 L -28 -50 M 0 6 L -9 -56 M 0 6 L 9 -56 M 0 6 L 28 -50 M 0 6 L 46 -34', dk(c, 0.3), 2) +
      art,
    3.6,
  ) + P(circ(0, 3, 4), C.gold, '', 2.8);
/** The broken rings on a snow leopard: [x, y, turn, size]. */
export const rosettes = (c: string, spots: number[][]) =>
  spots
    .map(([x, y, turn = 0, s = 1]) =>
      at(
        x,
        y,
        s,
        F(circ(0, 0, 7), c, 0.35) +
          L('M -8 -3 A 8.5 8.5 0 0 1 2 -8 M 7 -5 A 8.5 8.5 0 0 1 5 7 M 0 8.5 A 8.5 8.5 0 0 1 -8 3', c, 4.6),
        turn,
      ),
    )
    .join('');
/** A little gecko seen from above, climbing. */
export const GECKO = (c: string, spot = '#F2A23C') => {
  const legs = 'M -4 -6 L -16 -12 L -18 -20 M 4 -6 L 16 -12 L 18 -20 M -4 8 L -16 12 L -18 20 M 4 8 L 16 12 L 18 20';
  const tail = 'M 0 12 C 0 26 12 30 16 24';
  return (
    L(legs, INK, 8.5) +
    L(tail, INK, 11) +
    L(legs, c, 4) +
    L(tail, c, 6) +
    P(
      'M 0 -28 C 10 -28 12 -18 7 -13 C 10 -4 9 8 0 16 C -9 8 -10 -4 -7 -13 C -12 -18 -10 -28 0 -28 Z',
      c,
      F(circ(0, -6, 2.6) + circ(1, 4, 2.6), spot),
      2.8,
    ) +
    F(circ(-6, -23, 2.6) + circ(6, -23, 2.6), INK)
  );
};
/** Gold braid across the front of a soldier's coat, with a button at each end. */
export const braid = (rows: number[], c = C.gold, w = 30) =>
  rows
    .map(
      (y) =>
        L(`M ${300 - w} ${y} H ${300 + w}`, INK, 10) +
        L(`M ${300 - w} ${y} H ${300 + w}`, c, 4.6) +
        P(circ(300 - w, y, 5) + circ(300 + w, y, 5), c, '', 2.8),
    )
    .join('');
/** A nutcracker's face, chin to moustache, for a badge. */
export const NUTCRACKER = (hat = '#D0433F') =>
  P('M -24 -4 C -34 6 -32 30 -20 40 H 20 C 32 30 34 6 24 -4 Z', '#FFFDF6', '', 3) +
  P(
    'M -20 -10 H 20 V 14 Q 20 30 0 30 Q -20 30 -20 14 Z',
    '#F6CFB4',
    F(circ(-13, 10, 5) + circ(13, 10, 5), '#E8604F', 0.7),
    3,
  ) +
  P('M -22 -10 V -42 H 22 V -10 Z', hat, F('M -30 -44 H 30 V -36 H -30 Z', C.gold), 3) +
  P('M -26 -10 Q 0 -18 26 -10 V -4 Q 0 -12 -26 -4 Z', '#3A3440', '', 3) +
  at(0, -24, 0.6, F(STAR(12, 0.5), C.gold)) +
  F(circ(-8, 1, 2.8) + circ(8, 1, 2.8), INK) +
  P('M 0 9 C -6 4 -14 8 -17 14 C -10 17 -4 16 0 12 C 4 16 10 17 17 14 C 14 8 6 4 0 9 Z', '#FFFDF6', '', 2.4) +
  P('M -7 16 H 7 V 25 H -7 Z', '#FFFFFF', L('M 0 16 V 25 M -7 20.5 H 7', INK, 1.6), 2.2);

export const BAUBLE_COLORS = ['#E4524E', C.gold, '#F58BB0', '#6FB7DE', '#FFFDF6'];
/** A glass ball for the tree, hanging by its cap. */
export const BAUBLE = (c: string) =>
  P('M -3.5 -9 H 3.5 V -14 H -3.5 Z', C.gold, '', 2.4) +
  P(circ(0, 0, 9.5), c, F('M 2 -12 H 14 V 12 H -4 C 6 6 7 -6 2 -12 Z', INK, 0.13), 2.8) +
  L('M -5 -1 C -5 -4 -3.5 -5.5 -1.5 -6', '#FFFFFF', 2.4);
/** A bell that jingles. */
export const JINGLE = (c = C.gold) =>
  P(circ(0, 0, 9), c, F('M 2 -12 H 14 V 12 H -4 C 6 6 7 -6 2 -12 Z', INK, 0.13), 2.8) +
  L('M -8.5 -1.5 H 8.5', INK, 2.4) +
  F(circ(0, 3.4, 2), INK) +
  L('M 0 4 V 8.5', INK, 2.2);
/** Three rows of branches with a star on top, for a sweater. */
export const LITTLE_TREE = (c: string) =>
  P('M -4 14 H 4 V 21 H -4 Z', '#9A6B4A', '', 2.6) +
  P('M 0 -20 L 11 -6 H 6 L 15 5 H 9 L 18 16 H -18 L -9 5 H -15 L -6 -6 H -11 Z', c, '', 2.8) +
  F(circ(-4, 1, 2.4) + circ(8, 11, 2.4), '#E4524E') +
  F(circ(4, -5, 2.2) + circ(-8, 11, 2.4), C.gold) +
  at(0, -21, 0.62, P(STAR(10), C.gold, '', 3.6));

const HOLLY_LEAF = 'M -2 -4 C -18 -22 -38 -16 -50 -28 C -50 -14 -60 -8 -56 4 C -42 0 -34 12 -2 0 Z';
/** Two leaves and three berries. */
export const HOLLY = (c = '#4E9B5C') =>
  pair(P(HOLLY_LEAF, c, L('M -6 -3 L -44 -10', dk(c, 0.35), 3), 3.8)) +
  P(circ(-10, 4, 8.5) + circ(9, 5, 8.5), '#E4524E', '', 3.4) +
  P(circ(0, -11, 8.5), '#E4524E', '', 3.4);
/** A present, sitting on 0. */
export const GIFT = (c: string, ribbon: string) =>
  P(
    'M -19 -28 H 19 V 0 H -19 Z',
    c,
    F('M -5 -30 H 5 V 2 H -5 Z', ribbon) + F('M 10 -30 H 24 V 2 H 10 Z', INK, 0.13),
    3,
  ) +
  P('M -23 -37 H 23 V -26 H -23 Z', lt(c, 0.15), F('M -5 -40 H 5 V -24 H -5 Z', ribbon), 3) +
  pair(P('M 0 -38 C -6 -54 -22 -54 -19 -43 C -17 -37 -8 -37 0 -38 Z', ribbon, '', 3));
/** A brass handbell with a bow, to ring. */
export const HANDBELL = (c: string) =>
  P(circ(4, 9, 7), dk(c, 0.3), '', 3.4) +
  P(
    'M -11 -48 C -14 -62 14 -62 11 -48 C 24 -42 24 -16 34 -2 Q 0 14 -34 -2 C -24 -16 -24 -42 -11 -48 Z',
    c,
    F('M 6 -64 H 44 V 14 H 10 C 20 -10 18 -40 6 -64 Z', dk(c, 0.15)) +
      L('M -34 -12 Q 0 2 34 -12', dk(c, 0.3), 3.4) +
      L('M -15 -38 C -18 -30 -19 -24 -20 -18', '#FFFDF6', 4.5),
    4,
  );
/** Mrs. Claus herself. */
export const MRS_CLAUS =
  P(circ(0, -17, 8), '#F4F0F2', '', 2.6) +
  P('M -19 12 C -26 -2 -20 -16 0 -16 C 20 -16 26 -2 19 12 Z', '#F4F0F2', '', 2.6) +
  P('M -14 0 C -6 -2 -2 -5 0 -8 C 2 -5 6 -2 14 0 C 15 11 9 17 0 17 C -9 17 -15 11 -14 0 Z', '#FBD5BE', '', 2.6) +
  pair(P(circ(-6.5, 4, 5), '#FFFFFF', F(circ(-6.5, 4, 2.2), INK), 2)) +
  L('M -3 11.5 Q 0 14 3 11.5', '#C8453F', 2.2) +
  at(0, -12, 0.3, HOLLY());
