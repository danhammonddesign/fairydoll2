import { C, INK, against, dk, lineOn, lt } from './palette';
import { F, L, P, at, both, circ, drape, ellipse, flare, flip, idFor, settled, limb } from './ink';
import { BAUBLE, BAUBLE_COLORS, IVY, diamonds } from './motifs';

// The baggy shapes that every costume is cut from: bell sleeves, loose bodies
// that flare at the hem, skirts and pants that drape over the shoes, snug
// leggings, and chunky shoes. Drawn at the body's size; see art/body.ts.

/** Where her right hand ends up, for things she holds. */
export const HANDS = {
  bare: [396, 466],
  short: [396, 480],
  long: [397, 505],
  overShort: [406, 482],
  overLong: [410, 504],
  up: [452, 331],
};
export type HandSpot = keyof typeof HANDS;

// ------------------------------------------------------------------ sleeves
// Sleeves bring their own arm or hand, so nothing can poke out behind them. With
// no skin colour there is nobody in them, as on the menu buttons.

const hand = (x: number, y: number, skin: string) => (skin ? P(circ(x, y, 15.5), skin) : '');

/** A sleeve, as told to `raised`: length, skin, colour, cuff, and stripes if any. */
type Sleeve = [cut: 'long' | 'short' | 'bare', skin: string, color?: string, cuff?: string, stripe?: string];

/** Both arms, from the left one, labelled so that `cheer` can swap them for raised ones. */
export const arms = (sleeve: Sleeve, left: string) =>
  `<g data-arms="${sleeve.map((s) => s ?? '').join()}">${both(left)}<!--/arms--></g>`;

/** Her left arm thrown up, as long as when it hangs down: just past her cheek. */
function raised([cut, skin, c = '', cuff = '', stripe]: Sleeve): string {
  const arm = limb('M 260 402 C 226 398 184 370 152 332', skin);
  if (cut === 'bare') return arm + (c && at(176, 357, 1, bangle(c, cuff), -47));
  if (cut === 'short') {
    return (
      arm +
      P(
        'M 274 377 C 252 376 232 360 216 334 C 198 342 181 370 178 396 C 202 422 232 434 258 432 Z',
        c,
        (stripe ? F('M 252 360 L 266 440 H 250 L 236 360 Z', stripe) : '') +
          F('M 224 326 L 233 352 Q 206 366 197 412 L 160 404 Z', cuff),
      )
    );
  }
  return (
    hand(147, 331, skin) +
    P(
      'M 274 377 C 244 376 212 352 184 316 C 164 322 144 352 142 380 C 172 414 218 434 258 432 Z',
      c,
      F('M 192 306 L 201 334 Q 172 350 162 398 L 124 390 Z', cuff),
    ) +
    L('M 200 372 C 212 384 224 391 238 395', dk(c, 0.42), 3)
  );
}
/** The same drawing with her hands in the air. */
export const cheer = (art: string) =>
  art.replace(SLEEVES, (_, sleeve: string) => {
    const arm = raised(sleeve.split(',') as Sleeve);
    return `<g class="arm arm-left">${arm}</g>` + flip(`<g class="arm">${arm}</g>`);
  });
const SLEEVES = /<g data-arms="(.*?)">.*?<!--\/arms--><\/g>/gs;

/** Just her left arm, in the same sleeve, with her hand over her mouth. */
export const hushed = (art: string) =>
  [...art.matchAll(SLEEVES)]
    .map(([, sleeve]) => {
      const [cut, skin, c = '', cuff = ''] = sleeve.split(',') as Sleeve;
      const cloth =
        cut === 'long'
          ? limb('M 212 372 C 216 356 230 346 246 340', cuff, 38) +
            limb('M 256 404 C 206 420 200 380 214 362', c, 34) +
            L('M 256 404 C 206 420 200 380 214 362', c, 34)
          : cut === 'short'
            ? limb('M 256 404 C 244 408 234 409 222 405', c, 36) + limb('M 214 399 C 209 395 207 391 206 386', cuff, 38)
            : '';
      return (
        limb('M 262 404 C 206 422 196 366 272 332', skin) +
        cloth +
        P(
          'M 262 340 C 254 322 264 308 280 307 C 294 298 320 301 321 312 C 326 318 325 326 320 330 C 319 338 312 343 304 343 C 292 352 270 354 262 340 Z',
          skin,
        ) +
        L('M 300 314 L 319 315 M 301 324 L 321 325 M 300 334 L 316 334', INK, 3.4)
      );
    })
    .join('');

/** Long bell sleeves, tucked behind a loose top. */
export const bellL = (skin: string, c: string, cuff?: string) =>
  arms(
    ['long', skin, c, cuff || dk(c, 0.17)],
    hand(204, 505, skin) +
      P(
        'M 278 377 C 244 384 190 438 164 478 C 158 494 176 503 198 503 C 224 503 242 497 250 485 L 290 410 Z',
        c,
        F('M 140 468 C 178 492 222 492 262 466 V 520 H 140 Z', cuff || dk(c, 0.17)),
      ) +
      L('M 238 424 C 226 444 218 460 214 474', dk(c, 0.42), 3),
  );
/** Short ones. `inside` can add stripes. */
export const bellS = (skin: string, c: string, trim?: string, inside = '') =>
  arms(
    ['short', skin, c, trim || dk(c, 0.17), inside && trim],
    limb('M 234 424 C 222 448 212 462 206 480', skin) +
      P(
        'M 278 377 C 246 383 204 414 180 448 C 175 463 194 471 216 471 C 238 471 252 465 258 455 L 290 410 Z',
        c,
        inside + F('M 160 444 C 196 464 234 462 268 440 V 490 H 160 Z', trim || dk(c, 0.17)),
      ),
  );
/** Long bell sleeves hanging over a draped dress, leaving its front clear. */
const overSleeve = (skin: string, c: string, cuff = dk(c, 0.17)) =>
  hand(192, 503, skin) +
  P(
    'M 274 377 C 240 384 182 438 154 478 C 148 494 166 503 188 503 C 212 503 228 497 235 486 L 268 402 Z',
    c,
    F('M 130 468 C 168 492 210 492 250 466 V 520 H 130 Z', cuff),
  ) +
  L('M 230 424 C 218 444 210 460 205 474', dk(c, 0.42), 3);
export const overL = (skin: string, c: string, cuff?: string) =>
  arms(['long', skin, c, cuff || dk(c, 0.17)], overSleeve(skin, c, cuff));
interface KimonoOptions {
  /** Drawn on the cloth of the skirt, and on the left sleeve. */
  print?: string;
  sleevePrint?: string;
  trim: string;
  obi: string;
  bead?: string;
}
/** The two edges of the neck. Her left side always goes over her right. */
export const crossed = (over: string, under = '#FFF6EA') => {
  const [a, b] = ['M 266 370 L 306 412', 'M 334 370 L 262 428'];
  return L(a, INK, 19) + L(a, under, 12) + L(b, INK, 19) + L(b, over, 12);
};
/** Long, with sleeves that hang down to the hem, tied with a wide sash. */
export const kimono = (
  skin: string,
  c: string,
  { print = '', sleevePrint = '', trim, obi, bead = '' }: KimonoOptions,
) => {
  const edge = 'M 284 456 C 278 490 272 516 262 556';
  return (
    drape(
      P(flare(HEMS.round, 372, 512, 0.1), '#FFF6EA') +
        at(
          0,
          -11,
          1,
          P(
            flare(HEMS.round, 372, 512, 0.1),
            c,
            sheen +
              F('M 160 504 Q 300 546 440 504 V 560 H 160 Z', trim) +
              print +
              L(edge, INK, 14) +
              L(edge, trim, 8) +
              at(0, 11, 1, crossed(trim)),
          ),
        ) +
        P(
          'M 252 412 Q 300 426 348 412 L 358 452 Q 300 468 242 452 Z',
          obi,
          F('M 330 400 H 370 V 470 H 336 Z', dk(obi, 0.18)) +
            L('M 240 421 Q 300 436 360 421 M 236 444 Q 300 460 364 444', dk(obi, 0.22), 3),
        ) +
        L('M 249 432 Q 300 447 351 432', INK, 9.5) +
        L('M 249 432 Q 300 447 351 432', '#FFF6EA', 4) +
        at(300, 440, 1, bead),
    ) +
    arms(
      ['long', skin, c, trim],
      P(
        'M 236 424 L 156 470 L 144 552 Q 176 570 212 558 L 246 466 Z',
        c,
        sleevePrint + F('M 130 536 Q 176 560 226 544 V 580 H 130 Z', trim),
      ) + overSleeve(skin, c, trim),
    )
  );
};
export const overS = (skin: string, c: string, trim?: string) =>
  arms(
    ['short', skin, c, trim || dk(c, 0.17)],
    limb('M 224 424 C 212 448 202 462 196 480', skin) +
      P(
        'M 274 377 C 242 383 196 414 170 448 C 165 463 184 471 206 471 C 226 471 238 465 243 456 L 268 402 Z',
        c,
        F('M 150 444 C 186 464 222 462 256 440 V 490 H 150 Z', trim || dk(c, 0.17)),
      ),
  );
export const stripesS = (skin: string, a: string, b: string) =>
  bellS(
    skin,
    a,
    b,
    [
      [388, 11],
      [414, 11],
      [440, 11],
    ]
      .map(([y, k]) => F(`M 160 ${y} L 290 ${y + 20} V ${y + 20 + k} L 160 ${y + k} Z`, b))
      .join(''),
  );

// --------------------------------------------------------------------- tops

export const TOR = 'M 268 377 H 332 C 341 410 366 446 380 478 Q 300 502 220 478 C 234 446 259 410 268 377 Z';
const TORL = 'M 268 377 H 332 C 342 416 380 470 396 512 Q 300 538 204 512 C 220 470 258 416 268 377 Z';
export const loose = (c: string, inside = '', { long, band }: { long?: boolean; band?: string } = {}) =>
  P(
    long ? TORL : TOR,
    c,
    inside +
      F('M 330 370 C 344 410 356 450 362 540 H 420 V 370 Z', INK, 0.11) +
      (band
        ? F(long ? 'M 190 498 Q 300 524 410 498 V 550 H 190 Z' : 'M 200 466 Q 300 490 400 466 V 510 H 200 Z', band)
        : ''),
  );
/** Shade down one side of anything cut like TOR. */
export const side = F('M 332 370 C 346 410 356 450 362 540 H 420 V 370 Z', INK, 0.11);
export const collar = (c: string, d = 'M 252 374 Q 300 404 348 374 L 340 394 Q 300 414 260 394 Z') => P(d, c);
/** A curved stripe across a top. */
export const curve = (y: number, h: number, c: string) =>
  F(`M 190 ${y} Q 300 ${y + 22} 410 ${y} V ${y + h} Q 300 ${y + 22 + h} 190 ${y + h} Z`, c);
/** Rows of fish scales. */
export const scallops = (y0: number, rows: number, c: string) =>
  [...Array(rows)]
    .map((_, r) =>
      [...Array(12)]
        .map((_, i) => L(`M ${168 + i * 24 + (r % 2) * 12} ${y0 + r * 17} a 12 12 0 0 0 24 0`, c, 3))
        .join(''),
    )
    .join('');

/** The colours of the Nile. */
export const NILE = {
  gold: '#D9A95B',
  teal: '#4FB3AE',
  mint: '#8CCFBB',
  coral: '#EF7373',
  black: '#3A3032',
  linen: '#FFF6E8',
};
const SUN_COLLAR = 'M 262 372 Q 300 394 338 372 L 374 398 Q 300 452 226 398 Z';
/** A wide Egyptian collar, striped like sunbeams. */
export const sunCollar = (rays: string[], gold = NILE.gold) =>
  P(
    SUN_COLLAR,
    rays[0],
    [...Array(17)]
      .map((_, i) => {
        const x = 156 + i * 18;
        return F(`M 300 330 L ${x} 470 H ${x + 18} Z`, rays[i % rays.length]);
      })
      .join('') +
      L('M 226 394 Q 300 448 374 394', INK, 21) +
      L('M 226 394 Q 300 448 374 394', gold, 14) +
      L('M 254 372 Q 300 402 346 372', INK, 17) +
      L('M 254 372 Q 300 402 346 372', gold, 10),
  );
/** Bare arms with a big bracelet on each; `wide` holds them clear of a dress. */
export const bangles = (skin: string, c: string, gem: string, wide = false) =>
  arms(
    ['bare', skin, c, gem],
    skin &&
      limb(wide ? 'M 252 400 C 228 424 206 450 197 480' : 'M 252 398 C 230 424 214 442 206 466', skin) +
        at(wide ? 206 : 215, wide ? 456 : 445, 1, bangle(c, gem), wide ? 27 : 34),
  );
const bangle = (c: string, gem: string) =>
  P('M -18 -9 Q 0 -4 18 -9 V 7 Q 0 13 -18 7 Z', c, F('M -20 -3 Q 0 2 20 -3 V 2 Q 0 7 -20 2 Z', gem));
/** The long panel hanging down the front of an Egyptian skirt. */
export const panel = (c: string, edge: string, x = 300) =>
  P(
    `M ${x - 17} 414 H ${x + 17} L ${x + 27} 520 Q ${x} 530 ${x - 27} 520 Z`,
    c,
    L(`M ${x - 17} 412 L ${x - 27} 524 M ${x + 17} 412 L ${x + 27} 524`, edge, 11) +
      F(`M ${x - 40} 511 Q ${x} 522 ${x + 40} 511 V 540 H ${x - 40} Z`, edge),
  );
/** A short, wide skirt of diamonds with a frill peeping out underneath. */
export const jesterSkirt = (c: string) =>
  P(
    'M 250 440 H 350 C 372 456 406 474 420 490 Q 401 508 382 495 Q 362 512 341 498 Q 320 514 300 499 Q 280 514 259 498 Q 238 512 218 495 Q 199 508 180 490 C 194 474 228 456 250 440 Z',
    '#FFF8EE',
    L(
      'M 206 484 L 200 500 M 240 486 L 237 504 M 279 488 L 278 506 M 321 488 L 322 506 M 360 486 L 363 504 M 394 484 L 400 500',
      '#C9B8A8',
      3,
    ),
  ) +
  P(
    'M 250 440 H 350 C 370 454 400 466 414 480 Q 300 504 186 480 C 200 466 230 454 250 440 Z',
    c,
    diamonds(against(c), 28, 38, 160, 446) + F('M 344 436 C 366 456 382 474 384 500 H 430 V 436 Z', INK, 0.12),
  );
const GREENS = ['#6FAE4E', '#8CC063', '#5B9A48', '#7DB556', '#C9695A'];
/** Rows of ivy leaves, overlapping like shingles: how far down, how wide each way, and how many. */
export const shingles = (rows: [y: number, reach: number, count: number, size: number][], c: string) =>
  rows
    .map(([y, reach, count, size], r) =>
      [...Array(count)]
        .map((_, i) => {
          const x = -reach + (2 * reach * i) / (count - 1);
          // Now and then one has turned red, as poison ivy does.
          const shade = (i * 3 + r * 2) % 7;
          const leaf = shade < 5 && shade > 0 ? GREENS[shade] : c;
          return at(300 + x, y - 14 * (x / 130) ** 2, size, IVY(leaf, 3.2), -x * 0.16);
        })
        .join(''),
    )
    .join('');
/** A clown's big frilly collar. */
export const ruff = (c: string, edge: string) =>
  P(
    RUFF,
    c,
    L(RUFF, edge, 15) +
      L(
        'M 262 388 L 248 404 M 282 394 L 274 414 M 300 396 V 418 M 318 394 L 326 414 M 338 388 L 352 404',
        dk(c, 0.35),
        3,
      ),
  );
const RUFF =
  'M 250 374 Q 300 396 350 374 q 18 2 20 16 q 2 16 -16 18 q -4 14 -20 12 q -8 12 -22 6 q -12 10 -24 0 q -14 6 -22 -6 q -16 2 -20 -12 q -18 -2 -16 -18 q 2 -14 20 -16 Z';
/** A thick furry collar. */
export const fur = (c: string) =>
  P(
    'M 244 376 q -8 -16 10 -16 q 10 14 24 16 q 22 10 44 0 q 14 -2 24 -16 q 18 0 10 16 q 8 12 -8 16 q -4 12 -18 8 q -10 10 -22 4 q -8 8 -16 0 q -12 6 -22 -4 q -14 4 -18 -8 q -16 -4 -8 -16 Z',
    c,
    F('M 240 392 Q 300 408 360 392 V 420 H 240 Z', dk(c, 0.12)),
  );

// ------------------------------------------------------------------- dresses

export const HEMS = {
  scallop:
    'M 270 372 H 330 C 350 420 396 470 406 510 Q 394 530 376 517 Q 362 536 338 521 Q 320 538 300 523 Q 280 538 262 521 Q 238 536 224 517 Q 206 530 194 510 C 204 470 250 420 270 372 Z',
  spike:
    'M 270 372 H 330 C 350 420 396 470 408 504 L 386 528 L 366 510 L 344 534 L 322 514 L 300 538 L 278 514 L 256 534 L 234 510 L 214 528 L 192 504 C 204 470 250 420 270 372 Z',
  flame:
    'M 270 372 H 330 C 350 420 396 470 410 498 C 402 506 404 520 396 530 C 386 524 380 516 378 510 C 370 518 366 530 354 536 C 346 528 340 520 338 512 C 326 520 316 530 300 540 C 284 530 274 520 262 512 C 260 520 254 528 246 536 C 234 530 230 518 222 510 C 220 516 214 524 204 530 C 196 520 198 506 190 498 C 204 470 250 420 270 372 Z',
  witch:
    'M 270 372 H 330 C 350 420 392 470 400 508 L 380 526 L 362 508 L 340 530 L 320 512 L 300 532 L 280 512 L 260 530 L 238 508 L 220 526 L 200 508 C 208 470 250 420 270 372 Z',
  mermaid:
    'M 270 372 H 330 C 344 420 372 452 384 484 C 400 494 420 498 424 520 C 392 530 340 516 300 524 C 260 516 208 530 176 520 C 180 498 200 494 216 484 C 228 452 256 420 270 372 Z',
  round: 'M 270 372 H 330 C 350 420 398 470 408 514 Q 300 546 192 514 C 202 470 250 420 270 372 Z',
};
export const sheen = F(flare('M 336 372 C 350 430 372 470 372 540 H 430 V 372 Z', 372, 512, 0.2), INK, 0.12);
/** Hems with gaps in them, that need the inside of the cloth showing behind. */
const JAGGED = ['spike', 'flame', 'witch'];
/** Soft folds running up from the hem. */
export const folds = (c: string) =>
  both(L('M 222 520 C 226 500 234 486 244 474 M 268 530 C 268 512 272 500 276 492', dk(c, 0.24), 3));
interface GownOptions {
  hem?: keyof typeof HEMS;
  inside?: string;
  sash?: string;
  sleeve?: string;
  trim?: string;
  long?: boolean;
  seams?: boolean;
}
/** The princesses' gown. Each gets her own hem, pattern and sleeves. */
export const gown = (
  skin: string,
  c: string,
  { hem = 'scallop', inside = '', sash = C.gold, sleeve = lt(c, 0.25), trim, long, seams }: GownOptions = {},
) =>
  drape(
    (JAGGED.includes(hem) ? P(flare(HEMS.round, 372, 512, 0.12), dk(c, 0.5)) : '') +
      P(flare(HEMS[hem], 372, 512, 0.2), c, sheen + inside + (seams ? '' : folds(c))) +
      (seams ? L('M 262 414 L 240 512 M 338 414 L 362 512', dk(c, 0.42), 3) : '') +
      P('M 262 404 Q 300 414 338 404 L 342 420 Q 300 430 258 420 Z', sash),
  ) + (long ? overL : overS)(skin, sleeve, trim);
/** A hoodie long enough to be a dress. */
export const hoodie = (skin: string, b: string, cuff = lt(b, 0.2), motif = '') =>
  drape(loose(b, '', { long: true, band: cuff }) + L('M 262 510 L 270 482 H 330 L 338 510', dk(b, 0.42), 3.5) + motif) +
  overL(skin, b, cuff) +
  P('M 250 372 Q 300 402 350 372 L 340 396 Q 300 416 260 396 Z', cuff);

/** What hangs on the tree dress: where, and which colour. */
export const BAUBLES: [x: number, y: number, color: number][] = [
  [283, 409, 0],
  [315, 413, 1],
  [264, 426, 3],
  [337, 427, 2],
  [300, 434, 4],
  [252, 455, 1],
  [283, 463, 2],
  [318, 464, 0],
  [349, 455, 3],
  [228, 474, 4],
  [373, 473, 1],
  [218, 503, 0],
  [250, 507, 2],
  [284, 512, 3],
  [318, 511, 1],
  [351, 506, 4],
  [382, 503, 0],
];
/** One row of branches, with points all along the bottom. */
const boughs = (y0: number, w0: number, y1: number, w1: number, n: number, c: string) => {
  const tip = (i: number) => {
    const x = 1 - (2 * i) / n;
    return [300 + w1 * x, y1 + 13 * (1 - x * x)];
  };
  const points = [...Array(n)].map((_, i) => {
    const [[x, y], [X, Y]] = [tip(i), tip(i + 1)];
    return `Q ${(x + X) / 2} ${(y + Y) / 2 - 15} ${X} ${Y}`;
  });
  return P(
    `M ${300 - w0} ${y0} H ${300 + w0} Q ${300 + w0 + (w1 - w0) * 0.4} ${(y0 + y1) / 2 + 8} ${300 + w1} ${y1} ${points.join(' ')} Q ${300 - w0 - (w1 - w0) * 0.4} ${(y0 + y1) / 2 + 8} ${300 - w0} ${y0} Z`,
    c,
    F(
      `M ${300 + w0} ${y0 - 10} C ${300 + w1 * 0.62} ${y0 + 20} ${300 + w1 * 0.66} ${y1} ${300 + w1 * 0.6} ${y1 + 30} H 440 V ${y0 - 10} Z`,
      INK,
      0.12,
    ) +
      // Needles.
      L(
        [...Array(n * 2 - 1)]
          .map((_, i) => {
            const x = 1 - (i + 1) / n;
            return `M ${300 + w1 * x * 0.86} ${y1 - 13 - (i % 2) * 9} l ${x * 7} 8`;
          })
          .join(' '),
        dk(c, 0.28),
        2.8,
      ),
  );
};
const tinsel = (y: number, w: number) => {
  const string = `M ${300 - w} ${y - 9} Q ${300 - w * 0.4} ${y + 13} 300 ${y + 2} Q ${300 + w * 0.5} ${y - 9} ${300 + w} ${y - 6}`;
  return L(string, INK, 9) + L(string, '#FFE9A8', 4.6);
};
/** A Christmas tree to wear. Its ornaments come off; see tricks.css. */
export const treeDress = (c: string) =>
  boughs(446, 48, 511, 116, 8, dk(c, 0.1)) +
  tinsel(493, 84) +
  boughs(408, 36, 467, 86, 7, c) +
  tinsel(450, 62) +
  boughs(372, 30, 424, 62, 5, lt(c, 0.12)) +
  tinsel(410, 40) +
  BAUBLES.map(([x, y, color], i) =>
    at(x, y, 0.98, `<g class="bauble" style="--i:${i}">${BAUBLE(BAUBLE_COLORS[color])}</g>`),
  ).join('');

// ------------------------------------------------------------------- bottoms

/** Belt, with a buckle or badge. */
export const band = (c: string, b = '') => P('M 254 446 Q 300 458 346 446 L 350 462 Q 300 475 250 462 Z', c) + b;
const SKIRTS = {
  scallop:
    'M 254 450 H 346 C 356 474 378 494 388 512 Q 372 530 354 518 Q 336 534 318 521 Q 300 535 282 521 Q 264 534 246 518 Q 228 530 212 512 C 222 494 244 474 254 450 Z',
  spike:
    'M 254 450 H 346 C 356 474 378 494 390 508 L 370 530 L 352 512 L 334 534 L 317 514 L 300 536 L 283 514 L 266 534 L 248 512 L 230 530 L 210 508 C 222 494 244 474 254 450 Z',
  round: 'M 254 450 H 346 C 356 474 378 494 390 516 Q 300 542 210 516 C 222 494 244 474 254 450 Z',
};
const shade = F('M 334 440 C 344 480 356 500 358 540 H 400 V 440 Z', INK, 0.12);
/** The waist stays at the belt while the hem swings out over the shoes. */
export const skirtOf = (d: string, c: string, inside = '', k = 1.4, ky = 1.5) =>
  P(settled(flare(d, 450, 512, k - 1, ky)), c, drape(inside, 450, k, ky));
export const skirt = (hem: keyof typeof SKIRTS, c: string, inside = '') =>
  (hem === 'spike' ? skirtOf(SKIRTS.round, dk(c, 0.5), '', 1.42, 1.42) : '') +
  skirtOf(flare(SKIRTS[hem], 450, 512, 0.13), c, inside + shade);
/** One frilly layer of a tutu. */
export const tier = (y: number, w: number, c: string) =>
  P(
    `M ${300 - w * 0.45} ${y - 34} H ${300 + w * 0.45} C ${300 + w * 0.8} ${y - 24} ${300 + w} ${y - 10} ${300 + w} ${y + 4} ` +
      [...Array(8)].map((_, i) => `q ${-w / 8} ${i % 2 ? 18 : 20} ${-w / 4} 0`).join(' ') +
      ` C ${300 - w} ${y - 10} ${300 - w * 0.8} ${y - 24} ${300 - w * 0.45} ${y - 34} Z`,
    c,
    L(
      [-0.6, -0.3, 0, 0.3, 0.6]
        .map((k) => `M ${300 + k * w * 0.5} ${y - 28} L ${300 + k * w * 1.2} ${y + 12}`)
        .join(' '),
      dk(c, 0.25),
      3,
    ),
  );
const crease = F('M 338 440 C 350 480 370 520 378 590 H 430 V 440 Z M 276 502 H 300 V 590 H 266 Z', INK, 0.12);
// Pants pile up on top of her shoes. The hem is low at her heel, in the middle,
// and climbs over the laces so that the whole front of the shoe shows.
const BUNCHED = {
  whole:
    'M 252 450 H 348 C 362 466 390 474 402 486 C 417 490 420 505 409 511 C 424 516 426 532 413 538 C 386 534 364 543 350 560 C 340 574 323 583 305 581 L 300 508 L 295 581 C 277 583 260 574 250 560 C 236 543 214 534 187 538 C 174 532 176 516 191 511 C 180 505 183 490 198 486 C 210 474 238 466 252 450 Z',
  ragged:
    'M 252 450 H 348 C 362 466 390 474 402 486 C 417 490 420 505 409 511 L 424 540 L 404 532 L 394 552 L 378 538 L 368 562 L 354 550 L 344 578 L 331 566 L 320 590 L 305 574 L 300 508 L 295 574 L 280 590 L 269 566 L 256 578 L 246 550 L 232 562 L 222 538 L 206 552 L 196 532 L 176 540 L 191 511 C 180 505 183 490 198 486 C 210 474 238 466 252 450 Z',
  hem: 'M 174 531 C 214 527 240 536 256 554 C 267 568 282 576 302 574',
  shade:
    'M 186 511 C 218 502 246 508 268 530 C 244 518 216 514 188 520 Z M 194 487 C 220 482 246 486 262 498 C 240 494 218 493 192 497 Z M 300 532 C 284 534 270 526 262 516 C 268 536 284 544 300 543 Z M 300 557 C 286 558 274 550 266 541 C 270 559 286 568 300 567 Z',
  folds:
    'M 191 511 C 218 502 246 508 268 530 M 198 486 C 220 482 242 485 256 494 M 298 532 C 284 534 270 526 262 516 M 297 557 C 286 558 274 550 266 541',
};
/** With no shoes to land on, they hang straight to her ankles. */
const STRAIGHT = {
  whole:
    'M 252 450 L 348 450 C 360 478 390 498 398 524 C 408 532 410 561 404 575 Q 356 593 309 581 L 300 508 L 291 581 Q 244 593 196 575 C 190 561 192 532 202 524 C 210 498 240 478 252 450 Z',
  ragged:
    'M 252 450 L 348 450 C 360 478 390 498 398 524 C 406 532 409 542 410 567 L 394 561 L 384 583 L 366 567 L 352 589 L 336 571 L 322 589 L 308 573 L 300 508 L 292 573 L 278 589 L 264 571 L 248 589 L 234 567 L 216 583 L 206 561 L 190 567 C 191 542 194 532 202 524 C 210 498 240 478 252 450 Z',
  hem: 'M 180 566 Q 244 589 304 572',
  shade: 'M 196 526 C 218 538 242 540 264 530 C 244 563 216 563 194 538 Z',
  folds: 'M 202 524 C 218 536 240 538 262 530 M 297 534 C 286 538 276 535 270 529',
};
interface BaggyOptions {
  /** Colour of the hem. */
  cuff?: string;
  /** Worn to rags. */
  ragged?: boolean;
  /** Whether she has shoes on. */
  shoes?: boolean;
}
/** Loose pants that bunch up on her shoes. */
export const baggy = (c: string, inside = '', { cuff, ragged, shoes }: BaggyOptions = {}) => {
  const cut = shoes ? BUNCHED : STRAIGHT;
  return P(
    ragged ? cut.ragged : cut.whole,
    c,
    inside +
      both(
        (cuff ? L(cut.hem, dk(cuff, 0.45), 21) + L(cut.hem, cuff, 14.5) : '') +
          F(cut.shade, INK, 0.15) +
          L(cut.folds, lineOn(c, 0.62), 3.8),
      ) +
      crease,
  );
};
export const baggyShorts = (c: string, inside = '') =>
  P(
    'M 252 450 H 348 C 360 476 384 500 398 519 Q 354 541 308 526 L 300 498 L 292 526 Q 246 541 202 519 C 216 500 240 476 252 450 Z',
    c,
    inside + crease,
  );
const LEGGINGS =
  'M 241 536 V 502 C 241 484 248 468 254 450 H 346 C 352 468 359 484 359 502 V 536 H 315 V 514 Q 300 500 285 514 V 536 Z';
/** Leggings follow her legs exactly, with no flare, and run on into the shoes. */
export const snug = (c: string, inside = '', stripe?: string) => {
  const id = idFor(LEGGINGS);
  return (
    `<clipPath id="${id}"><path d="${LEGGINGS}"/></clipPath><g clip-path="url(#${id})">` +
    F('M 230 440 H 370 V 545 H 230 Z', c) +
    (stripe
      ? [465.2, 484.5, 503.8, 523.1].map((y) => F(`M 230 ${y} H 370 V ${y + 9.6} H 230 Z`, stripe)).join('')
      : '') +
    inside +
    F('M 346 440 H 370 V 545 H 348 Z M 274 512 H 300 V 545 H 274 Z', INK, 0.13) +
    '</g>' +
    // No line across the ankle, where they meet the shoe.
    L(
      'M 241 536 V 502 C 241 484 248 468 254 450 H 346 C 352 468 359 484 359 502 V 536 M 285 536 V 514 Q 300 500 315 514 V 536',
    )
  );
};

// --------------------------------------------------------------------- shoes
// Only the left one is drawn. Tall round toe outside, narrow ankle inside.

interface ShoeOptions {
  sole?: string;
  toe?: string;
  /** Printed on the toe, inside the lines. */
  print?: string;
  stripe?: string;
  badge?: string;
  strap?: string;
  trim?: string;
}
const lace = (...ds: string[]) =>
  ds.map((d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="16"/>` + L(d, '#FFF8EE', 7.5)).join('');
const slab = (c: string, { notch, arch, h = 598 }: { notch?: boolean; arch?: boolean; h?: number } = {}) =>
  P(
    notch
      ? `M 120 ${h} H 294 V 641 H 274 V 632 H 258 V 641 H 232 V 632 H 216 V 641 H 190 V 632 H 174 V 641 H 150 V 632 H 136 V 641 H 122 Q 111 641 111 628 V ${h + 12} Q 111 ${h} 120 ${h} Z`
      : `M 122 ${h} H 285 Q 294 ${h} 294 ${h + 9} V 632 Q 294 641 285 641 ${arch ? 'H 246 Q 244 626 236 626 Q 228 626 226 641 ' : ''}H 126 Q 111 641 111 626 V ${h + 12} Q 111 ${h} 122 ${h} Z`,
    c,
    F('M 100 626 H 300 V 650 H 100 Z', dk(c, 0.14)),
  );
export const sneaker = (
  c: string,
  { sole = '#FFF8EE', toe = '#FFF8EE', print = '', stripe, badge = '' }: ShoeOptions = {},
) =>
  P(
    'M 222 574 C 198 556 200 522 228 520 C 254 519 264 540 264 566 Z',
    lt(c, 0.14),
    F('M 244 510 H 270 V 580 H 250 Z', dk(c, 0.12)),
  ) +
  P(
    'M 293 606 V 552 Q 293 542 283 542 H 256 Q 246 542 245 553 C 226 556 200 556 176 562 L 180 606 Z',
    c,
    F('M 280 530 H 300 V 610 H 280 Z M 170 588 H 300 V 610 H 170 Z', dk(c, 0.2)),
  ) +
  P(
    'M 118 606 C 113 572 138 549 172 550 C 206 553 222 578 221 606 Z',
    toe,
    print + F('M 110 590 C 150 598 200 598 226 584 V 612 H 110 Z', dk(toe, 0.13)),
  ) +
  lace(
    'M 184 556 C 202 545 222 554 229 574',
    'M 199 547 C 217 536 238 545 245 565',
    'M 215 538 C 233 528 254 537 260 556',
  ) +
  slab(sole) +
  (stripe ? L('M 116 612 H 290', stripe, 5) : '') +
  at(268, 580, 1.15, badge);
const dome = 'M 294 606 V 562 Q 294 552 284 552 H 244 C 232 536 208 525 180 525 C 138 525 112 558 114 606 Z';
const shine = (c: string) => L('M 134 566 C 142 548 156 541 172 539', lt(c, 0.45), 7);
export const platform = (c: string, { sole = '#FFF8EE', badge = '', strap }: ShoeOptions = {}) =>
  P(
    dome,
    c,
    F('M 108 584 C 150 596 240 594 300 578 V 612 H 108 Z M 280 540 H 300 V 610 H 280 Z', dk(c, 0.18)) + shine(c),
  ) +
  L('M 214 598 C 216 568 206 546 190 536', dk(c, 0.45), 4) +
  (strap
    ? P('M 236 540 C 254 556 274 558 297 554 V 571 C 268 576 244 572 226 556 Z', strap) + at(262, 563, 0.9, badge)
    : '') +
  slab(sole, { arch: true, h: 594 }) +
  at(168, 572, 1.5, badge);
export const stomper = (c: string, { trim, badge = '', strap, sole }: ShoeOptions = {}) =>
  P(dome, c, F('M 108 588 H 300 V 612 H 108 Z M 280 540 H 300 V 610 H 280 Z', dk(c, 0.35)) + shine(c)) +
  (strap
    ? P('M 232 536 C 250 552 272 556 297 552 V 574 C 266 580 238 574 216 554 Z', strap) +
      P('M 246 548 h 28 v 28 h -28 Z', '#F2B53F') +
      F('M 255 557 h 10 v 10 h -10 Z', INK)
    : lace('M 214 546 C 228 542 238 552 238 566', 'M 230 544 C 244 542 253 552 252 564')) +
  (trim ? [130, 150, 170, 190, 210, 230, 250, 270].map((x) => ellipse(x, 589, 4.2, 4.2, trim)).join('') : '') +
  slab(sole || lt(c, 0.12), { notch: true }) +
  at(strap ? 172 : 273, strap ? 566 : 572, 1.1, badge);
export const bunnyShoe = (w: string, pink: string, nose: string) =>
  [
    [
      'M 192 552 C 168 520 170 488 186 486 C 204 488 212 516 212 546 Z',
      'M 194 544 C 180 520 180 500 187 496 C 196 500 202 522 203 540 Z',
    ],
    [
      'M 226 550 C 218 516 230 490 244 492 C 258 498 252 528 244 554 Z',
      'M 231 548 C 228 520 234 502 242 502 C 248 508 244 528 238 548 Z',
    ],
  ]
    .map(
      ([a, b], i) =>
        `<g transform="translate(${[-52, -46][i]} ${[14, 0][i]}) rotate(${[-12, -4][i]} ${[186, 244][i]} 540)">${P(a, w, F(b, pink))}</g>`,
    )
    .join('') +
  P(
    'M 294 632 V 568 Q 294 556 282 554 C 256 550 226 534 188 536 C 138 540 110 580 113 622 Q 114 641 132 641 H 285 Q 294 641 294 632 Z',
    w,
    F('M 100 616 C 160 630 250 628 300 612 V 650 H 100 Z', dk(w, 0.13)),
  ) +
  L('M 170 584 v 4 M 212 584 v 4', INK, 10) +
  F('M 184 594 h 14 l -7 8 Z', nose) +
  L('M 184 606 Q 188 611 191 606 Q 194 611 198 606', INK, 3) +
  ellipse(153, 600, 9, 6, pink) +
  ellipse(229, 600, 9, 6, pink);
/** Crossed straps over her bare toes, on a thick sole. */
export const sandal = (skin: string, c: string, sole: string, badge = '') =>
  (skin
    ? P(
        'M 240 500 H 288 V 606 H 126 C 118 582 146 566 182 560 C 218 554 240 544 240 524 Z',
        skin,
        F('M 272 490 H 300 V 610 H 268 Z', dk(skin, 0.13)),
      ) + L('M 146 596 Q 142 586 147 579 M 166 594 Q 162 582 168 574', dk(skin, 0.45), 4)
    : // With no foot in it, the heel stands up behind the straps.
      P('M 242 520 Q 266 532 290 520 V 606 H 126 C 120 592 136 582 160 582 C 200 582 238 580 242 520 Z', dk(c, 0.4))) +
  P('M 238 512 L 294 542 V 562 L 238 530 Z', dk(c, 0.18)) +
  P('M 293 512 L 214 552 C 212 562 216 572 224 576 L 293 532 Z', c) +
  P(
    'M 174 604 C 170 584 176 566 188 554 C 202 548 226 546 242 550 C 250 566 250 588 246 604 Z',
    c,
    F('M 226 540 H 260 V 610 H 230 Z', dk(c, 0.16)),
  ) +
  slab(sole, { arch: true, h: 598 }) +
  L('M 116 612 H 290', dk(sole, 0.3), 4) +
  at(209, 577, 1.15, badge);
/** A big furry foot with claws. */
export const wolfPaw = (c: string) =>
  P(
    'M 294 630 V 556 L 284 540 L 274 550 L 262 536 L 250 550 L 238 538 L 230 552 C 214 540 196 534 178 538 L 172 528 L 162 542 L 148 536 L 144 552 L 128 556 L 130 572 L 116 582 L 122 596 C 112 606 110 622 114 630 Q 118 641 132 641 H 285 Q 294 641 294 630 Z',
    c,
    F('M 100 624 C 160 632 250 630 300 616 V 650 H 100 Z', dk(c, 0.2)) +
      F('M 276 530 H 300 V 640 H 280 Z', dk(c, 0.14)) +
      L('M 196 560 L 202 572 L 208 562 M 226 578 L 232 590 L 238 580 M 170 566 L 175 577 L 181 568', dk(c, 0.35), 3.5),
  ) +
  L('M 156 640 C 150 622 154 608 164 602 M 200 640 C 194 622 198 608 208 602', INK, 4) +
  [120, 162, 208].map((x) => P(`M ${x} 626 q 10 -9 20 0 q -1 14 -12 20 q -9 -6 -8 -20 Z`, '#FFF6EA', '', 3.5)).join('');
/** The top of a sock, showing above a shoe. */
export const sock = (c: string) => P('M 236 534 H 286 V 560 H 236 Z', c);

/** Gold shoulder pieces with a fringe, for a soldier. */
export const epaulettes = (c = C.gold) =>
  both(
    P(
      'M 268 378 C 250 380 234 390 224 404 L 228 418 L 235 411 L 239 419 L 246 409 L 251 415 L 257 404 L 268 398 Z',
      c,
      F('M 220 400 Q 240 404 268 392 V 424 H 220 Z', dk(c, 0.22)),
      3.6,
    ),
  );
/** A gecko's foot, with fat round toes. */
export const geckoFoot = (c: string, toe: string) =>
  P(
    'M 294 630 V 562 Q 294 548 280 548 H 246 C 232 536 208 528 182 530 C 144 532 118 560 116 606 V 630 Q 118 641 132 641 H 285 Q 294 641 294 630 Z',
    c,
    F('M 100 622 C 160 632 250 630 300 612 V 650 H 100 Z', dk(c, 0.2)) +
      F('M 276 530 H 300 V 640 H 280 Z', dk(c, 0.14)) +
      F(circ(168, 566, 9) + circ(204, 556, 7) + circ(232, 580, 9) + circ(196, 586, 6), toe),
  ) +
  P(
    circ(124, 624, 17) + circ(164, 624, 18) + circ(206, 624, 17),
    toe,
    L('M 118 618 q 4 -6 10 -5 M 157 617 q 5 -6 11 -5 M 200 618 q 4 -6 10 -5', lt(toe, 0.55), 4),
  );
/** A big soft paw. */
export const snowPaw = (c: string, spots: string) =>
  P(
    'M 294 630 V 556 L 282 542 L 272 552 L 260 538 L 248 552 L 238 542 C 222 532 202 528 180 530 C 144 534 118 560 114 604 C 108 616 108 624 112 631 Q 118 641 132 641 H 285 Q 294 641 294 630 Z',
    c,
    F('M 100 624 C 160 634 250 632 300 616 V 650 H 100 Z', dk(c, 0.14)) +
      F('M 276 530 H 300 V 640 H 280 Z', dk(c, 0.1)) +
      spots,
  ) + L('M 150 640 C 144 624 147 612 156 606 M 196 640 C 190 624 193 612 202 606', INK, 4);
