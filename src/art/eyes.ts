import { INK, dk, lt } from './palette';
import { F, L, P, at, circ, ellipse, flip, idFor } from './ink';
import { FLOWER, HEART, STAR } from './motifs';

// Her eyes: a shape, what is inside it, and lashes. All of these are her left
// eye, about (240, 285); the other is its mirror image. Her fringe comes down to
// y 250, so lashes that should always show go out to the side or underneath.

const ROUND =
  'M 194 284 C 194 262 212 250 238 250 C 264 250 279 266 278 288 C 276 311 258 323 236 323 C 211 323 195 306 194 284 Z';
const ALMOND =
  'M 184 266 C 204 252 226 248 246 251 C 268 256 280 274 284 300 C 268 318 252 323 234 321 C 208 317 192 296 184 266 Z';
const SLY =
  'M 186 268 C 206 262 230 260 250 266 C 270 273 280 286 285 303 C 268 316 250 319 232 316 C 208 311 194 292 186 268 Z';
const CROSS = 'M 190 258 C 222 262 254 274 283 294 C 280 312 260 324 236 323 C 208 322 190 302 190 258 Z';
const HALF = 'M 193 284 Q 236 276 279 286 C 277 310 259 323 236 323 C 211 323 195 307 193 284 Z';

const WHITE = '#FFFBF4';
const DARK = '#211B1C';

/** Her left eye shut. */
export const LID = L(
  'M 194 292 C 210 306 262 308 280 290 M 206 300 L 196 312 M 222 305 L 216 319 M 240 306 L 240 320',
  INK,
  7,
);

/** One lash: a spike from (x, y) to (tx, ty). */
const lash = (x: number, y: number, tx: number, ty: number, w = 4.5) => {
  const len = Math.hypot(tx - x, ty - y);
  const [nx, ny] = [(-(ty - y) / len) * w, ((tx - x) / len) * w];
  return F(`M ${x + nx} ${y + ny} L ${tx} ${ty} L ${x - nx} ${y - ny} Z`, INK);
};
const lashes = (list: [number, number, number, number, number?][]) => list.map((l) => lash(...l)).join('');

const TOP = L('M 191 283 C 193 260 213 248 238 248 C 260 248 276 259 280 279', INK, 7);
const FLICKS = F(
  'M 193 278 C 186 274 178 266 175 254 C 184 262 192 262 198 260 C 194 254 192 248 193 241 C 200 250 208 251 214 250 Z',
  INK,
);
const LOW = L('M 198 307 L 192 310 M 204 315 L 199 320', INK, 3);
/** Three curls sweeping out to the side. */
const CURLS = L('M 195 270 Q 182 270 175 258 M 192 281 Q 178 284 169 275 M 193 293 Q 181 299 171 294', INK, 5);

/** Fill a shape from top to bottom: [how far down, colour] for each step. */
function fade(d: string, stops: [number, string][]): string {
  const id = 'g' + idFor(stops.join());
  return (
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>` +
    F(d, `url(#${id})`)
  );
}

const iris = circ(240, 284, 28, 34);
const spot = (x: number, y: number, r: number, c = WHITE) => ellipse(x, y, r, r * 1.15, c);
const SPARK = 'M 0 -12 Q 1.6 -1.6 10 0 Q 1.6 1.6 0 12 Q -1.6 1.6 -10 0 Q -1.6 -1.6 0 -12 Z';
const slit = (w: number) =>
  `M 240 248 C ${240 + w} 268 ${240 + w} 302 240 324 C ${240 - w} 302 ${240 - w} 268 240 248 Z`;

export interface EyeStyle {
  name: string;
  shape?: string;
  /** What fills the shape, if not white. */
  white?: (c: string) => string;
  /**
   * Pupil and iris, clipped to the shape. `x` keeps gleams on the same side of
   * both eyes: pass where they go on her left eye.
   */
  inside: (c: string, x: (at: number) => number) => string;
  lashes: string;
}

const styles = <T extends string>(list: Record<T, EyeStyle>): Record<T, EyeStyle> => list;

export const EYE_STYLES = styles({
  gradient: {
    name: 'Gradient',
    inside: (c, x) =>
      fade(iris, [
        [0.34, DARK],
        [1, c],
      ]) + ellipse(x(249), 273, 5.5, 6.5, WHITE),
    lashes: TOP + FLICKS + LOW,
  },
  sparkle: {
    name: 'Sparkle',
    inside: (c, x) =>
      fade(circ(240, 286, 33, 37), [
        [0, dk(c, 0.55)],
        [0.55, c],
        [1, lt(c, 0.6)],
      ]) +
      spot(240, 284, 13, DARK) +
      at(x(252), 272, 1.25, F(SPARK, WHITE)) +
      at(x(224), 300, 0.75, F(SPARK, WHITE)) +
      spot(x(226), 270, 3.2) +
      spot(x(254), 303, 3.6) +
      spot(x(241), 311, 2.2),
    lashes: TOP + FLICKS + lashes([[194, 288, 172, 282]]) + LOW + L('M 214 320 L 211 327', INK, 3),
  },
  cat: {
    name: 'Cat Eye',
    shape: ALMOND,
    inside: (c, x) =>
      fade(circ(240, 286, 34, 38), [
        [0, dk(c, 0.3)],
        [0.6, c],
        [1, lt(c, 0.5)],
      ]) +
      F(slit(12), DARK) +
      spot(x(254), 272, 5.5),
    lashes:
      F(
        'M 158 246 C 172 258 190 254 212 248 C 246 240 276 254 287 302 C 272 266 250 254 226 255 C 208 256 196 262 190 272 C 178 268 166 260 158 246 Z',
        INK,
      ) + L('M 187 274 C 194 296 206 310 222 318', INK, 4),
  },
  snake: {
    name: 'Snake Eye',
    shape: SLY,
    white: (c) => c,
    inside: (c, x) =>
      fade(SLY, [
        [0, dk(c, 0.35)],
        [0.45, c],
        [1, lt(c, 0.6)],
      ]) +
      L('M 206 258 Q 216 290 208 326 M 272 258 Q 262 290 270 326', dk(c, 0.3), 3) +
      F(slit(6.5), DARK) +
      spot(x(252), 279, 4.2),
    lashes:
      L('M 182 264 C 206 258 232 257 252 264 C 272 271 282 286 288 306', INK, 8) +
      L('M 186 268 C 194 292 208 311 232 316 C 250 319 268 316 286 304', INK, 5) +
      lashes([[190, 266, 166, 256, 6]]) +
      L('M 190 306 q 5 6 11 2 M 202 320 q 5 6 11 1 M 180 292 q 4 6 9 3', INK, 3),
  },
  evil: {
    name: 'Evil',
    shape: CROSS,
    inside: (c, x) =>
      ellipse(240, 296, 22, 24, dk(c, 0.45)) +
      ellipse(240, 297, 17, 19, c) +
      ellipse(240, 298, 6.5, 9, DARK) +
      spot(x(249), 291, 3.6),
    lashes:
      F('M 170 238 C 206 246 256 262 292 292 L 286 301 C 254 278 222 269 192 266 L 164 264 L 180 256 Z', INK) +
      lashes([
        [194, 286, 170, 284, 5],
        [200, 304, 180, 310, 4.5],
      ]) +
      L('M 192 270 C 192 300 208 321 236 323', INK, 4.5),
  },
  angel: {
    name: 'Angel',
    inside: (c, x) =>
      fade(circ(240, 287, 34, 38), [
        [0, c],
        [0.5, lt(c, 0.4)],
        [1, lt(c, 0.85)],
      ]) +
      ellipse(240, 285, 13, 15, dk(c, 0.5)) +
      L(circ(240, 285, 19, 21), '#F7CE62', 3.5) +
      spot(x(251), 271, 6.5) +
      spot(x(229), 299, 3.4),
    lashes: L('M 191 283 C 193 260 213 248 238 248 C 260 248 276 259 280 279', INK, 5.5) + CURLS,
  },
  hearts: {
    name: 'Hearts',
    inside: (c, x) =>
      at(240, 288, 2.5, P(HEART, c, F('M -14 2 Q 0 16 14 2 V 16 H -14 Z', dk(c, 0.18)), 1.6)) +
      spot(x(252), 276, 5) +
      spot(x(228), 280, 2.6),
    lashes: TOP + CURLS + LOW,
  },
  cross: {
    name: 'X Eyes',
    inside: (c, x) =>
      ellipse(240, 286, 33, 36, dk(c, 0.3)) +
      fade(circ(240, 286, 29, 32), [
        [0, c],
        [1, lt(c, 0.6)],
      ]) +
      L('M 226 270 L 254 302 M 254 270 L 226 302', DARK, 12) +
      spot(x(258), 268, 4.5) +
      spot(x(223), 288, 2.6),
    lashes: TOP + FLICKS + lashes([[193, 290, 170, 291]]) + LOW,
  },
  stars: {
    name: 'Starry',
    inside: (c, x) =>
      ellipse(240, 285, 33, 37, dk(c, 0.62)) +
      ellipse(240, 300, 24, 20, dk(c, 0.3)) +
      at(240, 287, 1, F(STAR(21, 0.5), lt(c, 0.55))) +
      spot(x(256), 268, 4) +
      spot(x(222), 306, 2.6),
    lashes:
      TOP +
      lashes([
        [204, 257, 182, 244],
        [195, 270, 170, 262],
        [192, 286, 170, 288],
      ]) +
      LOW,
  },
  dolly: {
    name: 'Big Lashes',
    inside: (c, x) =>
      ellipse(240, 286, 30, 34, dk(c, 0.35)) +
      ellipse(240, 286, 26, 30, c) +
      ellipse(240, 286, 17, 20, DARK) +
      spot(x(250), 273, 7) +
      spot(x(231), 298, 3),
    lashes:
      L('M 189 285 C 190 258 212 246 238 246 C 262 246 278 258 282 280', INK, 9) +
      lashes([
        [208, 254, 186, 238, 5],
        [198, 264, 170, 250, 5],
        [193, 276, 162, 268, 5],
        [192, 288, 164, 288, 5],
        [202, 312, 190, 325],
        [216, 320, 208, 335],
        [232, 323, 229, 339],
        [248, 322, 250, 337],
      ]),
  },
  sleepy: {
    name: 'Sleepy',
    shape: HALF,
    inside: (c, x) =>
      fade(circ(240, 290, 27, 31), [
        [0.3, dk(c, 0.6)],
        [1, c],
      ]) +
      ellipse(240, 296, 11, 13, DARK) +
      spot(x(249), 295, 4),
    lashes:
      L('M 187 287 Q 236 271 284 288', INK, 8.5) +
      L('M 200 266 Q 236 254 272 268', INK, 3) +
      L('M 193 288 Q 182 296 171 295 M 199 300 Q 190 308 179 309 M 209 311 Q 202 319 192 321', INK, 4.5),
  },
  galaxy: {
    name: 'Galaxy',
    white: (c) => dk(c, 0.75),
    inside: (c, x) =>
      fade(ROUND, [
        [0.1, '#251D38'],
        [0.65, dk(c, 0.35)],
        [1, lt(c, 0.25)],
      ]) +
      `<g opacity=".8">${L('M 204 306 Q 236 268 276 288 M 216 316 Q 244 292 274 302', lt(c, 0.5), 4)}</g>` +
      at(x(252), 270, 1, F(SPARK, WHITE)) +
      at(x(216), 285, 0.55, F(SPARK, WHITE)) +
      [
        [228, 264, 2.6],
        [262, 292, 2.4],
        [238, 288, 2],
        [224, 304, 2.6],
        [246, 310, 2.2],
      ]
        .map(([a, b, r]) => spot(x(a), b, r))
        .join(''),
    lashes: TOP + FLICKS + lashes([[193, 290, 171, 290]]) + L(ROUND, INK, 4),
  },
  dizzy: {
    name: 'Dizzy',
    inside: (c) =>
      ellipse(240, 286, 33, 35, lt(c, 0.55)) +
      L(
        'M 240 286 C 240 281 247 281 248 287 C 249 296 236 299 231 291 C 225 280 236 270 247 273 C 261 277 263 296 252 305 C 238 316 217 305 217 286 C 217 265 238 255 254 261',
        dk(c, 0.15),
        6,
      ),
    lashes: TOP + L('M 196 268 Q 184 262 182 250 M 192 280 Q 178 278 171 268', INK, 5) + LOW,
  },
  button: {
    name: 'Button',
    white: () => 'none',
    shape: circ(238, 286, 40, 40),
    inside: (c) =>
      ellipse(238, 286, 40, 40, c) +
      F('M 198 286 A 40 40 0 0 0 278 286 A 44 34 0 0 1 198 286 Z', dk(c, 0.22)) +
      L(circ(238, 286, 29, 29), dk(c, 0.35), 3.5) +
      L('M 227 275 L 249 297 M 249 275 L 227 297', WHITE, 5) +
      [
        [227, 275],
        [249, 275],
        [227, 297],
        [249, 297],
      ]
        .map(([a, b]) => ellipse(a, b, 4.5, 4.5, INK))
        .join(''),
    lashes:
      L(circ(238, 286, 40, 40), INK, 5) +
      lashes([
        [204, 262, 184, 248],
        [198, 276, 173, 270],
        [197, 291, 172, 294],
      ]),
  },
  goth: {
    name: 'Goth',
    inside: (c, x) =>
      ellipse(240, 284, 25, 30, DARK) +
      ellipse(240, 284, 20, 25, c) +
      fade(circ(240, 284, 20, 25), [
        [0, DARK],
        [0.75, c],
      ]) +
      ellipse(240, 285, 8, 10, DARK) +
      spot(x(249), 274, 4.5),
    lashes:
      F(
        'M 164 256 C 176 262 188 258 200 254 C 222 240 262 242 282 272 L 284 288 C 278 266 262 256 238 256 C 214 256 200 268 200 286 C 201 304 214 318 236 320 C 254 320 268 312 278 298 C 272 320 254 330 234 329 C 208 327 190 308 189 284 C 180 278 170 268 164 256 Z',
        INK,
      ) +
      lashes([
        [204, 318, 194, 334],
        [222, 326, 218, 343],
        [242, 327, 245, 342],
      ]),
  },
  flower: {
    name: 'Flower',
    inside: (c, x) =>
      ellipse(240, 286, 34, 38, lt(c, 0.7)) +
      at(240, 287, 1.7, FLOWER(c)) +
      spot(x(257), 268, 4.5) +
      spot(x(222), 306, 2.6),
    lashes:
      TOP +
      at(181, 262, 1, P('M 14 8 C -2 10 -12 2 -12 -12 C 2 -12 14 -6 14 8 Z', '#A6CF8A', '', 3.5)) +
      at(178, 283, 1, P('M 15 2 C 6 12 -8 10 -14 0 C -6 -10 8 -10 15 2 Z', '#A6CF8A', '', 3.5)) +
      LOW,
  },
});

export type EyeStyleId = keyof typeof EYE_STYLES;

/**
 * Her left eye. The `eye` group is squashed flat to blink, and `lid` is what
 * shows while it is shut (index.css).
 */
const eye = (color: string, style: EyeStyleId, mirror = false) => {
  const { shape = ROUND, white, inside, lashes: around }: EyeStyle = EYE_STYLES[style];
  const clip = idFor(shape);
  return (
    `<g class="eye"><clipPath id="${clip}"><path d="${shape}"/></clipPath>` +
    F(shape, white?.(color) ?? WHITE) +
    `<g clip-path="url(#${clip})">${white ? '' : ellipse(238, 248, 60, 14, '#D9CFCB')}${inside(color, (x) => (mirror ? 480 - x : x))}</g>` +
    L(shape, INK, 3) +
    around +
    '</g>' +
    `<g class="lid" opacity="0">${LID}</g>`
  );
};

/** Both eyes, moved `closer` together on the menu buttons so they can be bigger. */
export const eyes = (color: string, style: EyeStyleId, closer = 0) =>
  at(closer, 0, 1, eye(color, style)) + at(-closer, 0, 1, flip(eye(color, style, true)));
