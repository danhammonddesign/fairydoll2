import { C, INK, dk, lt } from './palette';
import { LID } from './eyes';
import { STITCH } from './motifs';
import { F, L, P, at, both, ellipse, fit, idFor } from './ink';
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

/**
 * The shadow her hem casts on the tops of her shoes, or her bare feet. It is
 * kept inside whatever outlines the left foot is drawn with.
 */
export function hemShade(foot: string, slouch: boolean): string {
  const shade = slouch
    ? 'M 214 512 C 200 524 200 544 212 550 C 228 557 236 567 242 581 C 254 599 278 607 300 606 V 480 H 222 Z'
    : 'M 104 500 Q 202 596 300 596 V 480 H 104 Z';
  const outline = [...foot.matchAll(/<clipPath id="\w+"><path d="([^"]*)"/g)].map((m) => m[1]).join(' ');
  const id = 's' + idFor(outline);
  return `<clipPath id="${id}"><path d="${outline}"/></clipPath><g clip-path="url(#${id})">${F(shade, INK, 0.26)}</g>`;
}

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
  crooked: 'M 280 337 Q 288 328 296 335 Q 305 342 320 330 M 303 338 V 346 H 311 V 336',
  stitched:
    'M 266 328 Q 300 346 334 328 M 276 326 V 341 M 288 330 V 346 M 300 331 V 348 M 312 330 V 346 M 324 326 V 341',
};

/** Big dark eye sockets and a hole for a nose. */
export const skullPaint = (c = '#3B3233') =>
  both(
    F(
      'M 182 280 C 180 246 204 232 240 234 C 276 236 292 262 288 292 C 284 324 262 336 236 334 C 204 332 184 312 182 280 Z',
      c,
    ),
  ) + F('M 300 297 C 291 305 288 317 295 318 L 300 313 L 305 318 C 312 317 309 305 300 297 Z', '#3B3233');
/** Tired eyes, and a cheek that has been sewn back on. */
export const zombiePaint = (c: string) =>
  both(ellipse(236, 294, 56, 44, c, 0.45)) + F('M 356 360 C 350 338 372 322 400 318 L 450 300 V 370 Z', c, 0.55);
export const SCARS = at(374, 338, 1.2, STITCH(INK, 3.4), -30) + at(222, 337, 1, STITCH(INK, 3.2), 22);

/** Everything makeup can change about a face. */
export interface FaceLook {
  mouth?: keyof typeof MOUTH;
  blush?: string;
  freckles?: boolean;
  /** Two little pointy teeth. */
  fangs?: boolean;
  /** Painted straight onto her skin, under everything else. */
  paint?: string;
  /** Stitches or face paint, over her blush. */
  scars?: string;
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
const FANG = 'M 287 334 L 297 337 L 291 347 Z';
const features = (
  skin: string,
  eyes: string,
  { mouth = 'smile', fangs, lip, happy, under = '', over = '' }: FaceLook,
) =>
  L('M 295 311 Q 300 306 305 311', crease(skin, 0.42), 3.5) +
  (happy
    ? GRIN
    : lip
      ? F('M 288 332 Q 294 325 300 329 Q 306 325 312 332 Q 300 346 288 332 Z', lip)
      : L(MOUTH[mouth], nearlyBlack(skin) ? '#F2A9A0' : '#7A2F2C', 4)) +
  (fangs ? at(0, happy ? -5 : 0, 1, both(P(FANG, '#FFFFFF', '', 2.6))) : '') +
  under +
  eyes +
  over;

/** Her face, with `eyes` already drawn. `open` is for hair with no fringe. */
export const face = (skin: string, eyes: string, open: boolean, look: FaceLook = {}) =>
  P(
    open ? FOREHEAD : FACE,
    skin,
    (open ? '' : F('M 160 200 H 440 V 254 H 160 Z', dk(skin, 0.16))) +
      (look.paint ?? '') +
      cheeks(skin, look.blush) +
      (look.scars ?? '') +
      (look.freckles
        ? both(ellipse(284, 303, 2.2, 2.2, crease(skin, 0.42)) + ellipse(290, 297, 2.2, 2.2, crease(skin, 0.42)))
        : ''),
  ) + features(skin, look.happy ? both(JOY) : eyes, look);

/** Makeup up close, on skin that fills the frame, with her eyes shut to show it off, unless they are part of it. */
export const closeUp = (skin: string, look: FaceLook = {}, eyes = both(LID)) =>
  F('M 0 0 H 600 V 600 H 0 Z', skin) +
  (look.paint ?? '') +
  cheeks(skin, look.blush) +
  (look.scars ?? '') +
  features(skin, eyes, look);
