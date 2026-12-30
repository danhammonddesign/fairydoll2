import { C, INK, dk, lt } from './palette';
import { F, L, P, at, both, circ, ellipse, fit, flip, idFor } from './ink';
import { HEART } from './motifs';

// ---------------------------------------------------------------------------
// The doll stands on a 600-wide stage: middle at x = 300, soles at y = 641.
// She is drawn in four parts, each at the size that is easiest to draw, and the
// fits below put them together: big head, tiny body, big feet. Hats, clothes
// and shoes are drawn at the size of the part they go on, so they always line up.
// ---------------------------------------------------------------------------

export const STAGE = '10 0 580 665';

/** The part of the scene that shows in a framed picture of a look or a place: the stage, a bit wider. */
export const PICTURE = '-20 -90 640 853';

/** Chin at y 357, eyes at (238, 286) and (362, 286). */
export const HEAD = fit(1.2, 300, 357, 300, 455);
/** Shoulders at y 377, waist at 450, hems around 480 to 530. */
export const BODY = fit(0.7, 300, 372, 300, 460);
/** Wings, tails and capes. */
export const BACK = fit(0.88, 300, 372, 300, 455);
/** The left foot is drawn and then mirrored. Soles at y 641. */
export const FEET = fit(0.675, 300, 641, 300, 641);

export const SHADOW = ellipse(300, 642, 154, 11, INK, 0.17);

// --------------------------------------------------------------------- body

export const neck = (skin: string) =>
  P('M 286 335 V 390 H 314 V 335 Z', skin, F('M 270 330 H 330 V 374 H 270 Z', dk(skin, 0.25)));
export const chest = (skin: string) => P('M 270 376 H 330 L 344 470 H 256 Z', skin);
/** Underclothes, for when she has no top or no bottoms on. */
export const vest =
  P(
    'M 268 380 L 278 394 Q 300 402 322 394 L 332 380 L 346 466 H 254 Z',
    '#FFF8EE',
    F('M 326 376 H 360 V 480 H 332 Z', dk('#FFF8EE', 0.1)),
  ) + at(300, 402, 0.8, P(HEART, C.pink, '', 3.4));
export const shorts = P(
  'M 252 454 H 348 L 366 508 H 306 L 300 494 L 294 508 H 234 Z',
  '#FFF8EE',
  L('M 236 500 H 294 M 306 500 H 364', C.pink, 4),
);

/** What her legs are wearing: a colour, and maybe stripes. */
export type Legwear = [color: string, stripe?: string];
/** Very short legs: only a sliver shows between hem and shoe. */
export const legs = ([c, stripe]: Legwear) =>
  both(
    P(
      'M 245 505 H 285 V 566 H 245 Z',
      c,
      (stripe ? [512, 530, 548].map((y) => F(`M 230 ${y} H 290 V ${y + 9} H 230 Z`, stripe)).join('') : '') +
        F('M 230 500 H 290 V 534 H 230 Z', INK, 0.16),
    ),
  );
/** Bare leg and foot are one shape, so there is no seam at the ankle. The left one. */
export const bareleg = (skin: string, wear?: Legwear) =>
  P(
    'M 245 505 H 286 V 630 Q 286 641 276 641 H 166 Q 149 641 147 626 C 145 608 168 594 200 590 C 228 586 245 578 245 554 Z',
    skin,
    F('M 120 629 C 180 637 240 635 300 623 V 650 H 120 Z M 274 500 H 300 V 650 H 270 Z', dk(skin, 0.13)) +
      F('M 230 500 H 290 V 530 H 230 Z', INK, 0.16) +
      (wear
        ? F('M 230 500 H 300 V 556 Q 270 566 230 556 Z', wear[0]) +
          (wear[1] ? [512, 530, 548].map((y) => F(`M 230 ${y} H 300 V ${y + 9} H 230 Z`, wear[1])).join('') : '') +
          L('M 236 557 Q 268 565 292 557', INK, 4.5)
        : ''),
  ) + L('M 168 627 Q 165 618 170 612 M 188 626 Q 185 615 190 608', crease(skin, 0.5), 4);

// --------------------------------------------------------------------- face

const FACE = 'M 170 215 C 160 300 192 357 300 357 C 408 357 440 300 430 215 Z';
/** A taller forehead, for hair that is swept off it. */
const FOREHEAD =
  'M 170 240 C 148 160 220 122 300 122 C 380 122 452 160 430 240 C 440 302 408 357 300 357 C 192 357 160 302 170 240 Z';
/** Fine lines on her skin: darker than it, or lighter if it is nearly black. */
const nearlyBlack = (skin: string) => [1, 3, 5].reduce((sum, i) => sum + parseInt(skin.slice(i, i + 2), 16), 0) < 240;
const crease = (skin: string, amount: number) => (nearlyBlack(skin) ? lt(skin, 0.35) : dk(skin, amount));

export const ears = (skin: string) =>
  both(
    P(
      'M 184 264 C 158 240 134 260 140 290 C 145 316 170 322 188 306 Z',
      skin,
      F('M 188 250 L 166 262 C 176 290 164 306 160 322 L 200 322 Z', dk(skin, 0.12)),
      4.5,
    ) + L('M 172 274 C 156 266 150 284 164 296', crease(skin, 0.4), 3.5),
  );

const WHITE =
  'M 194 284 C 194 262 212 250 238 250 C 264 250 279 266 278 288 C 276 311 258 323 236 323 C 211 323 195 306 194 284 Z';
/** Her left eye shut. */
export const LID = L(
  'M 194 292 C 210 306 262 308 280 290 M 206 300 L 196 312 M 222 305 L 216 319 M 240 306 L 240 320',
  INK,
  7,
);
/**
 * Her left eye: dark at the top, fading to the eye colour. The `eye` group is
 * squashed flat to blink, and `lid` is what shows while it is shut (index.css).
 */
export const eye = (color: string, mirror = false) => {
  const fade = 'g' + idFor(color);
  const clip = idFor(WHITE);
  return (
    `<g class="eye"><linearGradient id="${fade}" x1="0" y1="0" x2="0" y2="1"><stop offset=".34" stop-color="#211B1C"/><stop offset="1" stop-color="${color}"/></linearGradient><clipPath id="${clip}"><path d="${WHITE}"/></clipPath>` +
    F(WHITE, '#FFFBF4') +
    `<g clip-path="url(#${clip})">${ellipse(238, 248, 60, 14, '#D9CFCB')}${F(circ(240, 284, 28, 34), `url(#${fade})`)}${F(circ(mirror ? 231 : 249, 273, 5.5, 6.5), '#FFFBF4')}</g>` +
    L(WHITE, INK, 3) +
    L('M 191 283 C 193 260 213 248 238 248 C 260 248 276 259 280 279', INK, 7) +
    F(
      'M 193 278 C 186 274 178 266 175 254 C 184 262 192 262 198 260 C 194 254 192 248 193 241 C 200 250 208 251 214 250 Z',
      INK,
    ) +
    L('M 198 307 L 192 310 M 204 315 L 199 320', INK, 3) +
    '</g>' +
    `<g class="lid" opacity="0">${LID}</g>`
  );
};

/** Her left eye squeezed shut with joy. */
const JOY = L('M 200 300 C 208 262 266 262 276 300', INK, 9) + L('M 204 288 L 189 285 M 210 276 L 197 268', INK, 6);
const GRIN = P(
  'M 281 326 Q 300 332 319 326 Q 320 353 300 353 Q 280 353 281 326 Z',
  '#8E3734',
  ellipse(300, 353, 14, 10, '#EF8E8A'),
  4,
);

const MOUTH = {
  smile: 'M 288 331 Q 300 342 312 331',
  pout: 'M 291 337 Q 300 327 309 337',
  cat: 'M 286 330 Q 293 339 300 330 Q 307 339 314 330',
};

/** Everything makeup can change about a face. */
export interface FaceLook {
  mouth?: keyof typeof MOUTH;
  blush?: string;
  freckles?: boolean;
  lip?: string;
  /** Cheering: eyes squeezed shut and a big grin. */
  happy?: boolean;
  /** Drawn under her eyes, like eyeshadow. */
  under?: string;
  /** Drawn over them, like whiskers. */
  over?: string;
}

const BLUSH = '#E8604F';
/** Rosy cheeks. Coral goes muddy on green or blue skin, so there they are pink and stronger. */
const cheeks = (skin: string, blush = BLUSH) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(skin.slice(i, i + 2), 16));
  const cool = Math.max(g, b) > r;
  return `<g opacity="${cool ? 0.8 : 0.55}">${both(ellipse(229, 336, 25, 10, cool && blush === BLUSH ? '#F58BB0' : blush))}</g>`;
};
const features = (skin: string, eyes: string, { mouth = 'smile', lip, happy, under = '', over = '' }: FaceLook) =>
  L('M 295 311 Q 300 306 305 311', crease(skin, 0.42), 3.5) +
  (happy
    ? GRIN
    : lip
      ? F('M 288 332 Q 294 325 300 329 Q 306 325 312 332 Q 300 346 288 332 Z', lip)
      : L(MOUTH[mouth], nearlyBlack(skin) ? '#F2A9A0' : '#7A2F2C', 4)) +
  under +
  eyes +
  over;

export const face = (skin: string, eyes: string, open: boolean, look: FaceLook = {}) =>
  P(
    open ? FOREHEAD : FACE,
    skin,
    (open ? '' : F('M 160 200 H 440 V 254 H 160 Z', dk(skin, 0.16))) +
      cheeks(skin, look.blush) +
      (look.freckles
        ? both(ellipse(284, 303, 2.2, 2.2, crease(skin, 0.42)) + ellipse(290, 297, 2.2, 2.2, crease(skin, 0.42)))
        : ''),
  ) + features(skin, look.happy ? both(JOY) : eye(eyes) + flip(eye(eyes, true)), look);

/** Makeup up close, on skin that fills the frame, with her eyes shut to show it off. */
export const closeUp = (skin: string, look: FaceLook = {}) =>
  F('M 0 0 H 600 V 600 H 0 Z', skin) + cheeks(skin, look.blush) + features(skin, both(LID), look);
