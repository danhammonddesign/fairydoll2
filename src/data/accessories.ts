import { C, INK, RAINBOW, bandsFor, dk, lt, against } from '../art/palette';
import { F, L, P, at, both, circ, spread } from '../art/ink';
import {
  HANDBELL,
  rosettes,
  FAN,
  blossom,
  IVY,
  FLYTRAP,
  CALAVERA,
  bowFlat,
  FULL_MOON,
  BRAIN,
  BAT,
  HEART,
  STAR,
  MOON,
  SMILE,
  checks,
  BOLT,
  SHELL,
  SKULL,
  FLAKE,
  FLAME,
  ROSE,
  bone,
  BONE_EDGE,
  bow,
  shellLines,
  rainbowBadge,
} from '../art/motifs';
import { PRINCESSES } from './themes';
import { HANDS, NILE } from '../art/garments';
import type { DrawCtx, Item } from '../types';

// `back` goes behind her, `draw` around her neck, and `front` in her hand.

const wing = (c: string) =>
  P(
    'M 296 410 C 220 300 70 262 34 330 C 10 392 110 446 292 432 Z',
    c,
    F('M 276 416 C 210 340 100 300 62 342 C 50 384 140 420 276 420 Z', '#F6DCE6'),
  ) +
  P(
    'M 292 430 C 200 430 84 470 100 520 C 124 566 230 540 294 440 Z',
    c,
    F('M 276 440 C 210 446 126 480 128 510 C 150 536 220 510 276 444 Z', '#F6DCE6'),
  );
/** Feathers, petals or shards fanned out from between her shoulders. */
const fan = (spread: [turn: number, size: number][], one: (i: number) => string) =>
  spread.map(([turn, size], i) => at(292, 424, size, one(i), turn)).join('');
const PETAL =
  'M 0 6 C -26 -40 -52 -130 -30 -184 C -20 -204 -6 -200 0 -186 C 6 -200 20 -204 30 -184 C 52 -130 26 -40 0 6 Z';
const FEATHER = 'M 0 6 C -20 -50 -32 -150 -22 -196 Q 0 -232 22 -196 C 32 -150 20 -50 0 6 Z';
const SHARD = 'M 0 6 L -28 -124 L 0 -216 L 28 -124 Z';
/** Big rounded top wing and a smaller one below, like a butterfly's. */
const TOP_WING = 'M 294 418 C 256 330 160 262 70 262 C 22 264 20 334 54 376 C 88 420 190 444 292 432 Z';
const LOW_WING = 'M 292 430 C 214 432 120 452 104 500 C 96 542 134 574 178 562 C 230 544 272 492 294 440 Z';
const butterflyWing = (c: string) =>
  P(
    TOP_WING,
    '#4A4042',
    F('M 276 408 C 240 340 160 288 88 286 C 54 290 54 330 78 362 C 108 402 190 422 276 416 Z', c) +
      L('M 290 420 L 70 300 M 290 420 L 70 380 M 290 420 L 170 270', '#4A4042', 6) +
      F(
        [
          [42, 300],
          [40, 326],
          [48, 352],
          [96, 272],
          [128, 276],
        ]
          .map(([x, y]) => circ(x, y, 5))
          .join(''),
        C.cream,
      ),
  ) +
  P(
    LOW_WING,
    '#4A4042',
    F('M 272 442 C 210 446 136 464 126 502 C 122 530 144 550 174 542 C 214 528 252 484 272 442 Z', lt(c, 0.25)) +
      L('M 290 436 L 112 526 M 290 436 L 180 570', '#4A4042', 6) +
      F(
        [
          [112, 520],
          [128, 548],
          [156, 558],
        ]
          .map(([x, y]) => circ(x, y, 4.5))
          .join(''),
        C.cream,
      ),
  );
const dragonflyWing = (c: string) =>
  [
    [
      'M 294 420 C 240 370 120 296 46 292 C 12 294 14 332 48 346 C 120 384 220 430 292 430 Z',
      'M 288 422 C 200 386 110 340 30 318 M 200 372 L 214 346 M 150 346 L 166 318 M 100 324 L 112 300 M 170 384 L 178 362 M 116 360 L 126 336',
    ],
    [
      'M 292 430 C 220 428 90 428 42 462 C 14 484 36 516 72 508 C 156 494 248 466 294 440 Z',
      'M 288 434 C 200 446 110 462 34 488 M 200 446 L 206 474 M 150 454 L 158 486 M 100 468 L 106 498 M 176 450 L 168 430 M 122 460 L 112 438',
    ],
  ]
    .map(([d, veins], i) =>
      P(d, i ? lt(c, 0.3) : c, L(veins, dk(c, 0.3), 3.5) + F(circ(36, i ? 488 : 314, 16), dk(c, 0.35))),
    )
    .join('');
const leafWing = (c: string) =>
  P(
    'M 292 430 C 230 426 130 450 84 548 C 164 560 256 522 294 440 Z',
    lt(c, 0.28),
    L(
      'M 292 434 C 220 460 150 500 84 548 M 226 462 L 214 520 M 172 490 L 158 540 M 206 472 L 160 462 M 160 500 L 122 494',
      dk(c, 0.22),
      4,
    ),
  ) +
  P(
    'M 294 420 C 262 322 140 270 22 286 C 56 322 62 392 142 420 C 200 440 262 436 294 428 Z',
    c,
    L(
      'M 292 424 C 210 380 120 326 22 286 M 236 392 L 236 334 M 180 358 L 176 294 M 120 330 L 118 284 M 220 386 L 158 412 M 166 354 L 96 380 M 112 326 L 66 336',
      dk(c, 0.3),
      4,
    ),
  );
const petalWing = (c: string) =>
  fan(
    [
      [-122, 0.86],
      [-34, 0.86],
      [-92, 1.12],
      [-62, 1.08],
    ],
    (i) =>
      P(
        PETAL,
        i % 2 ? c : lt(c, 0.3),
        L('M 0 -10 V -130 M -4 -20 C -14 -60 -22 -100 -20 -140 M 4 -20 C 14 -60 22 -100 20 -140', dk(c, 0.22), 3.5),
      ),
  );
const crystalWing = (c: string) =>
  fan(
    [
      [-124, 0.74],
      [-36, 0.82],
      [-100, 1.04],
      [-54, 1.06],
      [-77, 1.22],
    ],
    (i) =>
      P(
        SHARD,
        i % 2 ? lt(c, 0.35) : c,
        F('M 0 6 L 0 -216 L 40 -124 Z', '#FFFFFF', 0.45) +
          L('M -28 -124 L 0 -100 L 28 -124 M 0 -100 V 0', dk(c, 0.25), 3),
      ),
  );
const rainbowWing = (bands: string[]) =>
  fan(
    [
      [-120, 0.8],
      [-98, 0.98],
      [-76, 1.1],
      [-54, 1.04],
      [-32, 0.86],
    ],
    (i) =>
      P(
        FEATHER,
        bands[4 - i],
        F('M -40 -230 H 40 V -178 Q 0 -160 -40 -178 Z', lt(bands[4 - i], 0.45)) +
          L('M 0 -20 V -150', dk(bands[4 - i], 0.2), 3.5),
      ),
  );
const nightWing = (c: string) =>
  P(
    TOP_WING,
    c,
    F('M 30 390 C 110 440 200 440 292 420 V 460 H 30 Z', lt(c, 0.18)) +
      stars([
        [82, 304, 1.2],
        [128, 350, 0.8],
        [176, 318, 1],
        [214, 372, 0.8],
        [62, 346, 0.7],
      ]) +
      at(134, 300, 1.4, F(MOON, '#F6E7B8'), -10),
  ) +
  P(
    LOW_WING,
    lt(c, 0.18),
    stars([
      [146, 512, 1.1],
      [196, 486, 0.8],
      [178, 536, 0.7],
    ]),
  );
const stars = (list: number[][]) =>
  spread(
    STAR(11, 0.5),
    '#F6E7B8',
    list.map(([x, y, s]) => [x, y, 0, s]),
  );
const angelWing = (c: string) =>
  P(
    'M 294 424 C 258 330 160 262 60 268 C 30 272 28 298 50 304 C 28 312 32 342 58 344 C 42 358 54 382 80 378 C 70 398 92 418 118 408 C 118 430 144 442 166 430 C 176 448 206 454 224 440 C 250 452 280 448 294 438 Z',
    c,
    F('M 60 330 C 120 400 210 430 294 424 V 470 H 60 Z', dk(c, 0.1)) +
      L(
        'M 52 304 C 90 306 130 316 160 332 M 60 344 C 100 344 140 354 172 368 M 82 378 C 118 376 156 382 186 394 M 120 408 C 150 402 180 404 206 412',
        dk(c, 0.28),
        4,
      ),
  );
const heartWing = (c: string) =>
  at(238, 460, 7, P(HEART, lt(c, 0.35), at(0, 0, 0.62, F(HEART, lt(c, 0.7))), 0.65), -118) +
  at(190, 380, 12, P(HEART, c, at(0, -0.5, 0.62, F(HEART, lt(c, 0.45))), 0.38), -66);
/** The goddess Isis's wings: long feathers with a short row over them. */
const isisWing = (c: string) =>
  fan(
    [
      [-128, 0.86],
      [-112, 1],
      [-96, 1.12],
      [-80, 1.18],
      [-64, 1.14],
      [-48, 1.02],
    ],
    (i) => P(FEATHER, i % 2 ? '#4DB6AC' : '#3F6FB0', F('M -40 -230 H 40 V -186 Q 0 -168 -40 -186 Z', c)),
  ) +
  fan(
    [
      [-120, 0.56],
      [-100, 0.64],
      [-80, 0.68],
      [-60, 0.62],
    ],
    (i) => P(FEATHER, i % 2 ? c : C.coral, '', 7),
  ) +
  P(circ(286, 424, 26), c);
const jetpack = (c: string) =>
  both(
    P(
      'M 118 520 C 100 548 104 584 128 604 C 152 584 156 548 138 520 Z',
      '#F59A45',
      F('M 128 536 C 118 552 120 570 128 582 C 136 570 138 552 128 536 Z', '#F9D65C'),
    ) +
      P('M 96 440 L 44 500 L 58 520 L 104 496 Z', C.coral) +
      P('M 104 516 H 198 L 206 534 H 96 Z', '#8B97A8') +
      P(
        'M 94 400 C 94 340 208 340 208 400 V 520 H 94 Z',
        c,
        F('M 170 330 H 216 V 530 H 176 Z', INK, 0.12) + F('M 80 396 H 220 V 414 H 80 Z', C.coral),
      ) +
      P(circ(150, 458, 20), '#8FD0E0', F('M 130 462 L 150 434 h 12 L 138 476 Z', '#FFFFFF', 0.6)) +
      P('M 206 420 H 304 V 446 H 206 Z', '#8B97A8'),
  );
/** A board stood on its end. */
const deck = (c: string, top: number, end: number, w: number, print: string) =>
  P(
    `M ${-w} ${top + w} A ${w} ${w} 0 0 1 ${w} ${top + w} V ${end - w} A ${w} ${w} 0 0 1 ${-w} ${end - w} Z`,
    c,
    print + F(`M ${w * 0.45} ${top} H ${w + 4} V ${end} H ${w * 0.45} Z`, INK, 0.13),
  );
const ringLine = 'M -36 -120 C -80 -92 -66 -78 -2 -104 C 66 -132 88 -156 36 -150';
const bigPlanet = (c: string) =>
  P(
    circ(0, -128, 38),
    c,
    F('M 14 -170 H 50 V -80 H -6 C 26 -100 30 -146 14 -170 Z', dk(c, 0.16)) +
      F(circ(-14, -142, 8) + circ(-2, -114, 5), lt(c, 0.3)),
  ) +
  L(ringLine, INK, 15) +
  L(ringLine, C.gold, 7);
/** A wing with nothing on it but the bones. */
const bonyWing = (c: string) => {
  const bones =
    'M 290 426 C 240 400 200 360 166 336 M 166 336 C 130 312 92 300 58 300 M 166 336 C 120 346 74 376 50 416 M 166 336 C 140 372 112 424 104 480 M 166 336 C 172 390 176 440 176 498';
  const knobs =
    circ(290, 426, 15) +
    circ(166, 336, 17) +
    [
      [58, 300],
      [50, 416],
      [104, 480],
      [176, 498],
    ]
      .map(([x, y]) => circ(x, y, 11))
      .join('');
  return L(bones, INK, 23) + P(knobs, c, '', 9) + L(bones, c, 14) + F(knobs, c);
};
/** Dracula's cape: scalloped like a bat's wing, with a collar that stands up. */
const countCape = (c: string) =>
  P(
    'M 254 374 C 170 404 96 470 48 546 Q 92 530 118 570 Q 152 540 190 576 Q 228 548 262 578 Q 300 554 338 578 Q 372 548 410 576 Q 448 540 482 570 Q 508 530 552 546 C 504 470 430 404 346 374 Z',
    c,
    F('M 172 600 C 214 510 246 440 258 372 H 342 C 354 440 386 510 428 600 Z', '#C8343F') +
      both(L('M 232 412 C 180 450 142 508 122 566', lt(c, 0.25), 3.5)),
  ) +
  both(
    P(
      'M 286 420 C 200 416 116 372 92 262 C 128 300 200 336 286 352 Z',
      c,
      F('M 286 410 C 212 402 138 364 110 292 C 146 320 210 346 286 362 Z', '#C8343F'),
    ),
  );
const coffin = (c: string) =>
  L('M -11 12 C -11 -9 11 -9 11 12', INK, 11) +
  L('M -11 12 C -11 -9 11 -9 11 12', '#A82C42', 4) +
  P('M -13 8 H 13 L 25 28 L 15 80 H -15 L -25 28 Z', c, F('M 9 0 H 30 V 90 H 5 Z', INK, 0.16), 4) +
  L('M -9 15 H 9 L 17 29 L 10 73 H -10 L -17 29 Z', lt(c, 0.3), 2.4) +
  at(0, 40, 0.95, P(HEART, '#F0617A', '', 3));
const goblet = (c: string) =>
  L('M 8 -66 L 22 -92 L 36 -96', INK, 9) +
  L('M 8 -66 L 22 -92 L 36 -96', C.cream, 4) +
  P('M -4 -30 H 4 V 14 H 18 Q 20 22 18 24 H -18 Q -20 22 -18 14 H -4 Z', c, '', 4) +
  P(
    'M -23 -72 H 23 C 26 -40 12 -24 0 -24 C -12 -24 -26 -40 -23 -72 Z',
    c,
    F('M -30 -60 H 30 V -78 H -30 Z', '#C8343F') + F('M 12 -60 H 30 V -20 H 4 C 12 -34 14 -46 12 -60 Z', INK, 0.14),
    4,
  ) +
  at(0, -46, 0.62, F(HEART, '#C8343F'));
const LONG_CROOK = 'M 0 112 V -66 C 0 -106 50 -106 50 -72 C 50 -64 47 -56 42 -50';
const parasol = (c: string) =>
  L('M 0 40 V -120 M 0 40 C 0 56 -18 56 -18 42', INK, 13) +
  L('M 0 40 V -120 M 0 40 C 0 56 -18 56 -18 42', '#8E6CB8', 5) +
  P(
    'M -70 -52 q 4 14 17 12 q 6 12 18 5 q 7 10 17 3 q 9 9 18 0 q 9 9 18 0 q 10 7 17 -3 q 12 7 18 -5 q 13 2 17 -12 Z',
    C.cream,
  ) +
  P(
    'M -72 -50 C -70 -112 -30 -134 0 -134 C 30 -134 70 -112 72 -50 Q 54 -64 36 -48 Q 18 -62 0 -46 Q -18 -62 -36 -48 Q -54 -64 -72 -50 Z',
    c,
    F('M 20 -140 C 40 -110 44 -80 36 -40 H 80 V -140 Z', INK, 0.22) +
      L('M 0 -134 C -20 -110 -34 -80 -36 -48 M 0 -134 C 20 -110 34 -80 36 -48', '#8E6CB8', 3.5),
  ) +
  L('M 0 -134 V -146', INK, 7) +
  at(0, -92, 0.75, P(BAT, C.lav, '', 3));
const batWing = (c: string) =>
  `<g transform="translate(292 440) scale(1.28) translate(-292 -430)">${P('M 292 420 C 250 360 180 330 96 340 C 110 362 104 384 84 400 C 108 402 116 420 110 442 C 134 434 152 444 156 466 C 180 446 208 446 220 466 C 244 448 272 440 292 446 Z', c, L('M 286 428 C 230 390 170 366 104 344 M 280 434 C 220 410 170 420 116 438 M 282 438 C 240 430 190 440 160 460', lt(c, 0.35), 3))}</g>`;
const TAIL = 'M 290 506 C 400 552 470 530 496 452 C 502 408 556 404 560 450 C 562 540 470 616 290 566 Z';
const tail = (c: string, tip: string) => P(TAIL, c, F('M 480 390 H 580 V 456 Q 530 470 480 452 Z', tip));
const rainbowTail = (bands: string[]) =>
  P(
    TAIL,
    bands[4],
    [0, 1, 2, 3]
      .map((i) =>
        L(
          `M 280 ${512 + i * 13} C ${400 + i * 4} ${558 + i * 12} ${480 + i * 13} ${530 + i * 13} ${500 + i * 13} ${446 + i * 2} V 400`,
          bands[i],
          14,
        ),
      )
      .join(''),
  );
/** The key in the back of a clockwork toy. */
const windUpKey = (c: string) =>
  P('M 330 428 H 430 V 446 H 330 Z', c, F('M 330 438 H 430 V 446 H 330 Z', dk(c, 0.25))) +
  P(
    'M 424 437 C 424 420 440 412 452 414 C 446 384 470 362 498 372 C 530 384 526 424 500 437 C 526 450 530 490 498 502 C 470 512 446 490 452 460 C 440 462 424 454 424 437 Z M 474 412 C 484 416 500 410 498 398 C 494 386 474 390 474 412 Z M 474 462 C 474 484 494 488 498 476 C 500 464 484 458 474 462 Z',
    c,
    F('M 420 470 Q 490 470 540 430 V 520 H 420 Z', dk(c, 0.2)) + L('M 468 384 Q 478 378 488 380', lt(c, 0.6), 5),
  );
const CURL = 'M 290 536 C 380 580 500 566 536 498 C 562 444 524 398 480 410 C 444 422 452 470 486 466';
const lizardTail = (c: string) =>
  L(CURL, INK, 46) +
  L(CURL, c, 37) +
  // Stripes across it, all the way to the tip.
  L(
    'M 344 540 L 336 570 M 384 546 L 384 578 M 424 540 L 434 570 M 462 526 L 480 552 M 494 504 L 518 524 M 514 476 L 544 484 M 516 446 L 542 436 M 498 428 L 508 402 M 474 430 L 460 404',
    '#F2A23C',
    10,
  );
const FLUFF =
  'M 290 504 C 356 540 420 536 452 506 C 474 486 470 456 470 428 C 468 388 500 360 536 370 C 578 384 584 440 572 484 C 554 552 494 592 420 594 C 370 594 324 582 290 562 Z';
const leopardTail = (c: string) =>
  P(
    FLUFF,
    c,
    F('M 290 554 C 380 588 500 580 580 470 V 610 H 290 Z', dk(c, 0.1)) +
      rosettes('#69758C', [
        [350, 550, 0, 1.3],
        [396, 564, 90, 1.4],
        [440, 548, 200, 1.4],
        [482, 520, 40, 1.4],
        [510, 480, 140, 1.4],
        [528, 440, 260, 1.3],
        [496, 432, 10, 1.1],
      ]) +
      F('M 460 340 H 600 V 402 L 578 410 L 562 398 L 544 412 L 526 398 L 508 410 L 490 396 L 460 408 Z', '#69758C'),
  );
const ribbon = (c: string) => P('M 262 372 Q 300 400 338 372 L 342 386 Q 300 416 258 386 Z', c);
const cottontail = (color: string) =>
  P(
    'M 408 486 C 400 462 426 450 440 462 C 458 450 480 464 476 484 C 494 498 482 524 462 520 C 450 538 424 534 420 518 C 400 516 394 498 408 486 Z',
    color,
    F('M 396 506 C 430 524 470 516 492 494 V 540 H 396 Z', dk(color, 0.13)),
  );
const collarBell =
  ribbon(C.pink) + at(300, 404, 1, P(circ(0, 0, 12), C.gold, '', 3.5) + L('M -5 2 H 5 M 0 2 V 7', INK, 3));
const moonCollar = ribbon('#5B4C57') + at(300, 408, 1.05, FULL_MOON());
/** Big and bushy, with a pale tip. */
const wolfTail = (c: string) =>
  P(
    'M 290 500 C 340 530 392 536 424 512 L 420 494 L 440 494 L 440 470 L 460 474 L 464 446 L 482 454 L 494 420 L 508 436 C 522 420 530 404 532 388 C 552 412 566 446 564 478 L 580 476 L 566 504 L 578 514 L 552 530 L 556 548 L 528 552 L 522 570 L 498 566 L 484 584 L 462 574 C 400 596 330 580 290 552 Z',
    c,
    F('M 480 380 H 590 V 452 L 566 470 L 556 452 L 540 474 L 526 450 L 508 466 L 494 440 L 480 452 Z', lt(c, 0.6)) +
      F('M 290 548 C 380 580 480 570 580 500 V 600 H 290 Z', dk(c, 0.16)) +
      L('M 400 546 L 414 556 M 450 532 L 466 540 M 500 504 L 516 508', dk(c, 0.35), 4),
  );
const dragonTail = (color: string) =>
  P(
    'M 363 580 L 396 608 L 410 582 Z M 422 581 L 456 602 L 462 573 Z M 471 570 L 505 584 L 502 555 Z M 510 550 L 544 555 L 532 529 Z M 537 523 L 571 518 L 551 498 Z M 554 490 L 584 476 L 560 462 Z',
    '#3FA58E',
  ) +
  at(528, 404, 3.1, P(FLAME, '#F2B53F', '', 1.9)) +
  P(
    TAIL,
    color,
    L('M 300 520 C 400 566 500 530 512 440', '#F2B53F', 20) +
      L(
        'M 340 516 L 334 548 M 376 524 L 374 556 M 412 526 L 416 556 M 446 514 L 458 542 M 474 492 L 494 512 M 490 462 L 518 474',
        dk('#F2B53F', 0.35),
        3.5,
      ),
  );
const flakeCollar = ribbon('#8CC4E4') + at(300, 408, 1.15, FLAKE('#FFFDF6'));
const geckoCollar =
  ribbon('#F2A23C') +
  P(circ(300, 409, 11), '#F8F0B4', F('M 300 400 C 305 405 305 413 300 418 C 295 413 295 405 300 400 Z', INK), 3.6);
const collarBone = ribbon(C.coral) + at(300, 412, 0.85, BONE_EDGE + bone('#FFFDF6'));
const collarBow = (c: string) => ribbon(c) + at(300, 398, 0.42, bow(C.pink));
const cape = (c: string) =>
  P(
    'M 262 378 C 180 410 110 470 60 530 C 92 530 98 560 130 554 C 156 548 170 576 204 562 H 396 C 430 576 444 548 470 554 C 502 560 508 530 540 530 C 490 470 420 410 338 378 Z',
    c,
    F('M 180 580 C 220 500 250 440 262 378 H 338 C 350 440 380 500 420 580 Z', dk(c, 0.3)),
  ) + both(L('M 240 408 C 190 446 150 500 134 548', dk(c, 0.45), 3.5));
/** Something in her hand, wherever her sleeve leaves it. */
const held = (ctx: DrawCtx, art: string, turn: number) => {
  const [x, y] = HANDS[ctx.hand ?? 'bare'];
  const up = ctx.hand === 'up';
  return (
    `<g class="arm-right">` +
    at(x + 2, y - 4, 1.25, `<g class="prop">${art}</g>`, up ? 14 : turn) +
    (ctx.skin && P(circ(x, y, 14), ctx.skin)) +
    '</g>'
  );
};
const bat = (c: string, x: number, y: number, s: number, r = 0) =>
  at(x, y, s, P(BAT, c, '', 2) + F(circ(-2.5, 4, 1.4) + circ(2.5, 4, 1.4), C.cream), r);
/** A balloon with a jester's diamond on it. */
const balloon = (c: string, mark: string) =>
  P('M -5 36 L 5 36 L 0 27 Z', c, '', 3.4) +
  P(
    'M 0 30 C -18 24 -29 6 -28 -9 C -27 -26 -14 -34 0 -34 C 14 -34 27 -26 28 -9 C 29 6 18 24 0 30 Z',
    c,
    F('M 0 -20 L 11 -3 L 0 14 L -11 -3 Z', mark) + L('M -18 -10 C -18 -18 -14 -23 -9 -25', lt(c, 0.6), 4.5),
    3.6,
  );
const stick = (c: string) => L('M 0 26 V -66', INK, 14) + L('M 0 26 V -66', c, 5.5);
/** What is on top of each princess's wand. */
const WANDS: Record<string, { own: string; stick?: string; head: (c: string) => string }> = {
  pinkP: { own: C.coral, head: (c) => at(0, -88, 2.7, P(HEART, c, F('M 3 -14 H 16 V 12 H 4 Z', dk(c, 0.16)), 1.7)) },
  iceP: { own: '#DDEFF7', head: (c) => at(0, -92, 2.5, FLAKE(INK, 5.6) + FLAKE(c)) },
  fireP: { own: '#D8483A', head: (c) => at(0, -86, 2.3, P(FLAME, c, '', 2) + at(1, 4, 0.5, F(FLAME, C.gold))) },
  rainbowP: {
    own: RAINBOW[0],
    head: (c) =>
      at(
        0,
        -90,
        2.6,
        rainbowBadge(bandsFor(c, RAINBOW[0])) +
          P('M -18 11 C -20 4 -14 2 -12 5 C -10 0 -4 2 -4 7 C -2 10 -4 12 -6 12 H -16 Z', '#FFFDF6', '', 1.8) +
          P('M 18 11 C 20 4 14 2 12 5 C 10 0 4 2 4 7 C 2 10 4 12 6 12 H 16 Z', '#FFFDF6', '', 1.8),
      ),
  },
  midnightP: {
    own: '#F6E7B8',
    head: (c) => at(-2, -90, 2.5, P(MOON, c, '', 1.8) + at(6, -5, 0.45, P(STAR(11, 0.5), C.gold, '', 2.6))),
  },
  oceanP: {
    own: '#5FB3C4',
    head: (c) => at(0, -88, 2.5, P(SHELL, c, shellLines(c), 1.8) + at(0, 13, 1, P(circ(0, 0, 4.5), C.cream, '', 1.6))),
  },
};

const WING_FRAME = '46 350 508 280';

export const ACCESSORIES: Item[] = [
  { id: 'none', name: 'Nothing', color: C.pink },
  {
    id: 'witch',
    name: 'Broomstick',
    theme: 'witch',
    frame: '282 459 140 163',
    color: C.gold,
    front: (ctx) =>
      held(
        ctx,
        L('M 0 -58 V 40', INK, 17) +
          L('M 0 -58 V 40', '#A9714B', 9) +
          P(
            'M -12 26 H 12 C 18 50 32 74 34 96 L 22 90 L 12 102 L 0 92 L -12 102 L -22 90 L -34 96 C -32 74 -18 50 -12 26 Z',
            ctx.color,
            L('M 0 40 V 88 M -8 44 L -16 82 M 8 44 L 16 82', dk(ctx.color, 0.4), 3),
          ) +
          P('M -14 22 H 14 V 36 H -14 Z', C.coral),
        24,
      ),
  },
  {
    id: 'fairy',
    name: 'Fairy Wings',
    theme: 'fairy',
    frame: '53 378 494 236',
    color: '#D5EAF0',
    back: ({ color }) => both(wing(color)),
  },
  {
    id: 'butterfly',
    name: 'Butterfly Wings',
    theme: 'fairy',
    frame: WING_FRAME,
    color: '#F59A45',
    back: ({ color }) => both(butterflyWing(color)),
  },
  {
    id: 'dragonfly',
    name: 'Dragonfly',
    theme: 'fairy',
    frame: WING_FRAME,
    color: '#A6DDE3',
    back: ({ color }) => both(dragonflyWing(color)),
  },
  {
    id: 'leafwings',
    name: 'Leaf Wings',
    theme: 'fairy',
    frame: WING_FRAME,
    color: '#8FBF73',
    back: ({ color }) => both(leafWing(color)),
  },
  {
    id: 'petalwings',
    name: 'Petal Wings',
    theme: 'fairy',
    frame: WING_FRAME,
    color: C.pink,
    back: ({ color }) => both(petalWing(color)),
  },
  {
    id: 'rainbowwings',
    name: 'Rainbow Wings',
    theme: 'fairy',
    frame: WING_FRAME,
    color: RAINBOW[0],
    back: ({ color }) => both(rainbowWing(bandsFor(color, RAINBOW[0]))),
  },
  {
    id: 'crystalwings',
    name: 'Crystal Wings',
    theme: 'fairy',
    frame: WING_FRAME,
    color: '#A9D3E6',
    back: ({ color }) => both(crystalWing(color)),
  },
  {
    id: 'nightwings',
    name: 'Starry Wings',
    theme: 'fairy',
    frame: WING_FRAME,
    color: '#4B4775',
    back: ({ color }) => both(nightWing(color)),
  },
  {
    id: 'heartwings',
    name: 'Heart Wings',
    theme: 'fairy',
    frame: WING_FRAME,
    color: '#EE7FA4',
    back: ({ color }) => both(heartWing(color)),
  },
  {
    id: 'angelwings',
    name: 'Angel Wings',
    frame: WING_FRAME,
    color: '#FFFBF4',
    back: ({ color }) => both(angelWing(color)),
  },
  {
    id: 'cat',
    name: 'Tail & Bell',
    theme: 'cat',
    frame: '262 372 330 236',
    alone: ({ color }) => tail(color, C.pink) + at(-270, -390, 2.1, collarBell),
    color: C.black,
    back: ({ color }) => tail(color, C.pink),
    draw: () => collarBell,
  },
  {
    id: 'dog',
    name: 'Bone Collar',
    theme: 'dog',
    frame: '262 372 330 236',
    alone: ({ color }) => tail(color, C.cream) + at(-270, -390, 2.1, collarBone),
    color: '#A9714B',
    back: ({ color }) => tail(color, C.cream),
    draw: () => collarBone,
  },
  {
    id: 'gothic',
    name: 'Bat Wings',
    theme: 'gothic',
    frame: '48 401 504 165',
    color: '#5B4C57',
    back: ({ color }) => both(batWing(color)),
  },
  {
    id: 'batclip',
    name: 'Bat Swarm',
    theme: 'gothic',
    frame: '4 -6 192 140',
    alone: ({ color }) => bat(color, 62, 40, 1.9, -10) + bat(color, 142, 62, 1.5, 12) + bat(color, 76, 100, 1.4, 6),
    color: '#5B4C57',
    front: ({ color }) =>
      bat(color, 150, 398, 1.5, -10) +
      bat(color, 96, 470, 1.15, 8) +
      bat(color, 446, 392, 1.5, 10) +
      bat(color, 506, 462, 1.15, -8),
  },
  {
    id: 'mermaid',
    name: 'Pearl Shells',
    theme: 'mermaid',
    frame: '230 430 140 112',
    color: C.pink,
    draw: ({ color }) =>
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((i) => {
          const a = (i - 4) / 4;
          return P(circ(300 + a * 36, 398 - a * a * 22, 5.5), C.cream, '', 2.8);
        })
        .join('') +
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((i) => {
          const a = (i - 4) / 4;
          return P(circ(300 + a * 42, 420 - a * a * 36, 5.5), C.cream, '', 2.8);
        })
        .join('') +
      at(300, 434, 1.5, P(SHELL, color, shellLines(color), 2.4)),
  },
  {
    id: 'unicorn',
    name: 'Rainbow Tail',
    theme: 'unicorn',
    frame: '282 485 256 164',
    color: RAINBOW[4],
    back: ({ color }) => rainbowTail(bandsFor(color, RAINBOW[4])),
  },
  {
    id: 'ballerina',
    name: 'Rose Bouquet',
    theme: 'ballerina',
    frame: '316 449 140 112',
    color: C.pink,
    front: (ctx) =>
      held(
        ctx,
        P('M -26 -34 L 0 34 L 26 -34 Z', C.cream, F('M 6 -40 H 40 L 0 46 Z', dk(C.cream))) +
          [
            [-22, -38, ctx.color],
            [22, -38, ctx.color],
            [0, -34, '#D9504A'],
            [-12, -58, '#D9504A'],
            [13, -58, ctx.color],
          ]
            .map(([x, y, c]) => at(+x, +y, 1.1, ROSE(c as string)))
            .join(''),
        38,
      ),
  },
  {
    id: 'hero',
    name: 'Hero Cape',
    theme: 'hero',
    frame: '79 450 442 185',
    color: C.gold,
    back: ({ color }) => cape(color),
    draw: ({ color }) =>
      ribbon(color) + at(300, 398, 0.8, P(circ(0, 0, 13), C.red, '', 4) + at(0, 0, 0.7, F(BOLT, C.cream))),
  },
  {
    id: 'bunny',
    name: 'Cottontail',
    theme: 'bunny',
    frame: '52 58 166 142',
    alone: ({ color }) => at(-330, -404, 1.05, cottontail(color)) + at(-270, -370, 1.35, collarBow(color)),
    color: '#FFF6EE',
    back: ({ color }) => at(-44, -4, 1, cottontail(color)),
    draw: ({ color }) => collarBow(color),
  },
  {
    id: 'skullbag',
    name: 'Skull Bag',
    theme: 'gothic',
    frame: '262 452 140 128',
    color: C.coral,
    front: ({ color }) =>
      L('M 270 382 C 300 420 350 450 378 474', INK, 15) +
      L('M 270 382 C 300 420 350 450 378 474', color, 6) +
      at(
        392,
        496,
        1.2,
        P(
          'M -28 -14 Q -28 -28 -14 -28 H 14 Q 28 -28 28 -14 V 16 Q 28 28 14 28 H -14 Q -28 28 -28 16 Z',
          color,
          F('M 14 -30 H 32 V 32 H 14 Z', dk(color)),
        ) +
          P('M -29 -16 Q -28 -29 -14 -29 H 14 Q 28 -29 29 -16 Q 24 4 0 4 Q -24 4 -29 -16 Z', lt(color, 0.15)) +
          at(0, 4, 1.1, SKULL()),
      ),
  },
  {
    id: 'pharaoh',
    name: 'Candy Crook',
    theme: 'pharaoh',
    frame: '325 420 124 216',
    color: NILE.teal,
    front: (ctx) =>
      held(
        ctx,
        L(LONG_CROOK, INK, 21) +
          L(LONG_CROOK, ctx.color, 13) +
          `<path d="${LONG_CROOK}" fill="none" stroke="${NILE.coral}" stroke-width="13" stroke-dasharray="13 15" stroke-linecap="butt"/>`,
        8,
      ),
  },
  {
    id: 'anubis',
    name: 'Jackal Staff',
    theme: 'anubis',
    frame: '325 420 124 216',
    color: '#5A4B4E',
    front: (ctx) =>
      held(
        ctx,
        at(
          0,
          10,
          0.9,
          P(
            'M -7 116 L -5 -56 C -24 -72 -26 -122 14 -124 C 48 -124 56 -96 50 -70 L 60 -44 L 34 -66 C 40 -92 36 -106 16 -106 C -4 -104 -4 -80 9 -66 L 7 116 Q 0 122 -7 116 Z',
            ctx.color,
            F('M 3 -60 H 12 V 120 H 3 Z', dk(ctx.color, 0.3)) +
              F('M -10 -50 H 12 V -40 H -10 Z M -10 -32 H 12 V -26 H -10 Z M -10 96 H 12 V 106 H -10 Z', '#F6C65B'),
          ),
        ),
        6,
      ),
  },
  {
    id: 'isiswings',
    name: 'Isis Wings',
    theme: 'pharaoh',
    frame: WING_FRAME,
    color: C.gold,
    back: ({ color }) => both(isisWing(color)),
  },
  {
    id: 'astro',
    name: 'Jetpack',
    theme: 'astro',
    frame: '70 420 460 246',
    color: '#F4F6FA',
    back: ({ color }) => jetpack(color),
    draw: () =>
      both(L('M 262 376 C 252 400 246 424 246 446', INK, 15) + L('M 262 376 C 252 400 246 424 246 446', C.coral, 7)),
  },
  {
    id: 'planet',
    name: 'Planet Balloon',
    theme: 'astro',
    frame: '330 330 200 220',
    color: '#8E86C4',
    front: (ctx) => held(ctx, L('M 0 10 C -8 -30 10 -60 0 -96', INK, 3.5) + bigPlanet(ctx.color), 34),
  },
  {
    id: 'skater',
    name: 'Skateboard',
    theme: 'skater',
    frame: '310 408 140 196',
    color: '#EE7FA4',
    front: (ctx) =>
      held(
        ctx,
        [-66, 26].map((y) => P(`M 14 ${y - 9} h 16 q 5 0 5 5 v 8 q 0 5 -5 5 h -16 Z`, '#F9D65C')).join('') +
          deck(
            ctx.color,
            -112,
            72,
            23,
            checks(-24, -112, 6, 4, 9, C.cream) + checks(-24, 36, 6, 4, 9, C.cream) + at(0, -22, 1.25, SMILE()),
          ),
        24,
      ),
  },
  {
    id: 'snow',
    name: 'Snowboard',
    theme: 'snow',
    frame: '308 376 146 236',
    color: '#58ABA2',
    front: (ctx) =>
      held(
        ctx,
        deck(
          ctx.color,
          -148,
          78,
          27,
          F('M -40 -92 L -14 -108 L 14 -86 L 40 -102 V -62 L 14 -46 L -14 -68 L -40 -52 Z', '#EE7FA4') +
            F('M -40 26 L -14 10 L 14 32 L 40 16 V 100 H -40 Z', '#8E6CB8') +
            at(-2, -122, 1, FLAKE(C.cream)) +
            at(-2, 50, 1, F(STAR(11), C.gold)),
        ) + [-44, 12].map((y) => P(`M -31 ${y - 8} H 31 V ${y + 8} H -31 Z`, '#4A4042')).join(''),
        22,
      ),
  },
  {
    id: 'gothgirl',
    name: 'Bat Parasol',
    theme: 'gothgirl',
    frame: '308 412 178 150',
    color: C.black,
    front: (ctx) => held(ctx, parasol(ctx.color), 48),
  },
  {
    id: 'zombie',
    name: 'Brain Pop',
    theme: 'zombie',
    frame: '322 424 132 134',
    color: C.pink,
    front: (ctx) => held(ctx, stick(C.cream) + at(0, -86, 2.05, BRAIN(ctx.color)), 28),
  },
  {
    id: 'skeleton',
    name: 'Bone Wings',
    theme: 'skeleton',
    frame: '46 330 508 240',
    color: '#FFF8EE',
    back: ({ color }) => both(bonyWing(color)),
  },
  {
    id: 'vampire',
    name: 'Coffin Bag',
    theme: 'vampire',
    frame: '312 496 110 108',
    color: '#77658C',
    front: (ctx) => held(ctx, coffin(ctx.color), -6),
  },
  {
    id: 'goblet',
    name: 'Berry Juice',
    theme: 'vampire',
    frame: '318 430 116 124',
    color: C.gold,
    front: (ctx) => held(ctx, goblet(ctx.color), 12),
  },
  {
    id: 'dracula',
    name: 'Dracula Cape',
    theme: 'dracula',
    frame: '66 346 468 300',
    color: C.black,
    back: ({ color }) => countCape(color),
    draw: () => ribbon('#C8343F') + at(300, 402, 1, P(circ(0, 0, 11), C.gold, F(circ(0, 0, 4.5), '#C8343F'), 3.5)),
  },
  {
    id: 'werewolf',
    name: 'Wolf Tail',
    theme: 'werewolf',
    frame: '262 372 330 236',
    alone: ({ color }) => wolfTail(color) + at(-270, -390, 2.1, moonCollar),
    color: '#8B7F88',
    back: ({ color }) => wolfTail(color),
    draw: () => moonCollar,
  },
  {
    id: 'sugar',
    name: 'Skull Maraca',
    theme: 'sugar',
    frame: '336 410 124 152',
    color: '#FFF8EE',
    front: (ctx) =>
      held(
        ctx,
        L('M 0 34 V -42', INK, 16) +
          L('M 0 34 V -42', '#F6A32D', 8) +
          at(-7, -40, 1, P(bowFlat, '#3FB5AC', '', 3), 150) +
          at(7, -40, 1, P(bowFlat, '#3FB5AC', '', 3), 30) +
          at(0, -72, 2.1, CALAVERA(ctx.color)),
        46,
      ),
  },
  {
    id: 'clown',
    name: 'Clown Balloons',
    theme: 'clown',
    frame: '330 330 190 230',
    color: '#F27FB2',
    front: (ctx) =>
      held(
        ctx,
        L('M 0 12 C -10 -30 -16 -50 -14 -74 M 0 12 C 8 -30 24 -60 30 -96', INK, 3.5) +
          at(32, -124, 1, balloon(against(ctx.color), ctx.color), 10) +
          at(-14, -102, 1, balloon(ctx.color, against(ctx.color)), -8),
        50,
      ),
  },
  {
    id: 'dragon',
    name: 'Dragon Tail',
    theme: 'dragon',
    frame: '274 330 322 290',
    color: '#DB4A40',
    alone: ({ color }) => dragonTail(color),
    back: ({ color }) => dragonTail(color),
  },
  {
    id: 'ivy',
    name: 'Snappy Plant',
    theme: 'ivy',
    frame: '338 436 104 118',
    color: '#6FAE4E',
    front: (ctx) =>
      held(
        ctx,
        L('M 0 26 C -8 0 8 -20 0 -48', INK, 10) +
          L('M 0 26 C -8 0 8 -20 0 -48', '#4E7F3B', 4.6) +
          at(-12, -14, 0.62, IVY('#8CC063', 4), 60) +
          at(13, -24, 0.62, IVY('#C9695A', 4), -60) +
          at(0, -62, 0.86, FLYTRAP(ctx.color)),
        34,
      ),
  },
  {
    id: 'bride',
    name: 'Dark Roses',
    theme: 'bride',
    frame: '336 450 88 104',
    color: '#A83A52',
    front: (ctx) =>
      held(
        ctx,
        P('M -7 -14 H 7 L 5 24 H -5 Z', '#4E7F3B', '', 3.4) +
          at(-22, -22, 0.7, IVY('#7E9A78', 4), 70) +
          at(22, -22, 0.7, IVY('#7E9A78', 4), -70) +
          at(0, -54, 0.7, IVY('#7E9A78', 4), 180) +
          at(-15, -28, 1.05, ROSE('#5B4C57')) +
          at(15, -28, 1.05, ROSE('#5B4C57')) +
          at(0, -42, 1.25, ROSE(ctx.color)) +
          at(0, -8, 0.36, bow(C.cream)),
        26,
      ),
  },
  {
    id: 'kimono',
    name: 'Folding Fan',
    theme: 'kimono',
    frame: '334 462 92 82',
    color: '#D9574C',
    front: (ctx) =>
      held(
        ctx,
        FAN(
          ctx.color,
          at(-20, -40, 0.55, blossom('#FFF1F4')) +
            at(4, -46, 0.7, blossom('#FFD98C')) +
            at(26, -38, 0.5, blossom('#FFF1F4')),
        ) + L('M 0 8 C 4 18 -4 24 2 34', INK, 5),
        14,
      ),
  },
  {
    id: 'nutcracker',
    name: 'Wind-up Key',
    theme: 'nutcracker',
    frame: '318 340 224 196',
    alone: ({ color }) => windUpKey(color),
    color: C.gold,
    back: ({ color }) => windUpKey(color),
  },
  {
    id: 'lizard',
    name: 'Lizard Tail',
    theme: 'lizard',
    frame: '262 372 330 236',
    alone: ({ color }) => lizardTail(color) + at(-270, -390, 2.1, geckoCollar),
    color: '#7CC36A',
    back: ({ color }) => lizardTail(color),
    draw: () => geckoCollar,
  },
  {
    id: 'leopard',
    name: 'Leopard Tail',
    theme: 'leopard',
    frame: '262 362 330 246',
    alone: ({ color }) => leopardTail(color) + at(-270, -400, 2.1, flakeCollar),
    color: '#EEF2F8',
    back: ({ color }) => leopardTail(color),
    draw: () => flakeCollar,
  },

  {
    id: 'tree',
    name: 'Tree Star',
    theme: 'tree',
    frame: '312 396 160 156',
    color: '#F6C65B',
    front: (ctx) =>
      held(
        ctx,
        // The cone that sits on top of a tree, and a star with a smile.
        P('M -8 -22 H 8 L 13 22 H -13 Z', '#D9504C', L('M -12 -8 L 12 -12 M -14 6 L 14 2', '#FFFDF6', 4.5), 3.4) +
          at(
            0,
            -62,
            1,
            P(
              STAR(54, 0.56),
              ctx.color,
              F('M 8 -50 L 60 -20 V 50 H 14 C 28 16 24 -20 8 -50 Z', dk(ctx.color, 0.14)),
              4,
            ),
          ) +
          at(
            0,
            -62,
            1.3,
            F(circ(-9, -2, 3.4) + circ(9, -2, 3.4), INK) +
              L('M -6 6 Q 0 12 6 6', INK, 3) +
              F(circ(-17, 6, 4) + circ(17, 6, 4), '#F2937E'),
          ),
        22,
      ),
  },

  {
    id: 'claus',
    name: 'Sleigh Bell',
    theme: 'claus',
    frame: '326 412 142 140',
    color: '#F2B53F',
    // Upside down in her fist, as bells are when they aren't being rung.
    front: (ctx) =>
      held(
        ctx,
        L('M 0 24 V -22', INK, 16) +
          L('M 0 24 V -22', '#9A6B4A', 7.5) +
          at(0, -76, 1.12, HANDBELL(ctx.color), 180) +
          at(0, -20, 0.62, bow('#D0433F')),
        20,
      ),
  },
  ...PRINCESSES.map((p): Item => {
    const { own, head } = WANDS[p.id];
    return {
      id: `wand-${p.id}`,
      name: `${p.short} Wand`,
      theme: p.id,
      frame: '319 428 166 142',
      color: own,
      front: (ctx) => held(ctx, stick(p.trim) + at(0, -58, 0.36, bow(p.pale)) + head(ctx.color), 50),
    };
  }),
];
