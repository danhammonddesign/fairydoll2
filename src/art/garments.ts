import { C, INK, dk, lt } from './palette';
import { F, L, P, at, both, circ, drape, ellipse, flare, hang, idFor, settled, limb } from './ink';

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
  up: [558, 262],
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

/** Her left arm thrown up beside her head, elbow bent. */
function raised([cut, skin, c = '', cuff = '', stripe]: Sleeve): string {
  const arm = limb('M 262 400 C 170 424 84 372 44 270', skin);
  if (cut === 'bare') return arm + (c && at(78, 340, 1, bangle(c, cuff), -24));
  if (cut === 'short') {
    return (
      arm +
      P(
        'M 271 377 C 236 390 196 384 158 352 C 138 362 112 398 108 424 C 152 448 212 448 256 430 Z',
        c,
        (stripe ? [238, 200].map((x) => F(`M ${x} 360 h 16 l -14 100 h -16 Z`, stripe)).join('') : '') +
          F('M 158 340 L 182 372 Q 150 400 142 446 L 90 430 Z', cuff),
      )
    );
  }
  return (
    hand(42, 262, skin) +
    P(
      'M 271 377 C 196 394 128 356 92 262 C 70 256 22 278 10 300 C 48 408 156 452 256 430 Z',
      c,
      F('M 96 250 L 108 296 Q 62 304 30 340 L 0 300 Z', cuff),
    ) +
    L('M 120 372 C 142 396 166 408 192 414', dk(c, 0.42), 3)
  );
}
/** The same drawing with her hands in the air. */
export const cheer = (art: string) =>
  art.replace(/<g data-arms="(.*?)">.*?<!--\/arms--><\/g>/gs, (_, sleeve: string) =>
    both(`<g class="arm">${raised(sleeve.split(',') as Sleeve)}</g>`),
  );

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
export const overL = (skin: string, c: string, cuff?: string) =>
  arms(
    ['long', skin, c, cuff || dk(c, 0.17)],
    hand(192, 503, skin) +
      P(
        'M 274 377 C 240 384 182 438 154 478 C 148 494 166 503 188 503 C 212 503 228 497 235 486 L 268 402 Z',
        c,
        F('M 130 468 C 168 492 210 492 250 466 V 520 H 130 Z', cuff || dk(c, 0.17)),
      ) +
      L('M 230 424 C 218 444 210 460 205 474', dk(c, 0.42), 3),
  );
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
const folds = (c: string) =>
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
/** Loose pants that flare out over the shoes. */
export const baggy = (c: string, inside = '', d = BAGGY) =>
  hang(
    P(
      d,
      c,
      inside +
        crease +
        // Where it bunches up on her shoe.
        both(L('M 214 540 Q 232 552 250 548 M 246 526 Q 262 536 280 530 M 206 556 Q 222 566 236 564', dk(c, 0.3), 3)),
    ),
  );
const BAGGY =
  'M 252 450 H 348 C 362 490 402 530 420 558 Q 366 584 309 564 L 300 506 L 291 564 Q 234 584 180 558 C 198 530 238 490 252 450 Z';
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
