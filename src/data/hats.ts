import { C, INK, RAINBOW, against, dk, lt } from '../art/palette';
import { F, L, P, at, both, circ, dots, ellipse, flip, spread } from '../art/ink';
import { NILE } from '../art/garments';
import {
  rosettes,
  blossom,
  IVY,
  FLYTRAP,
  POMPOM,
  diamonds,
  ANKH,
  COBRA,
  STITCH,
  HEART,
  STAR,
  MOON,
  SHELL,
  SKULL,
  BAT,
  SMILE,
  FLAKE,
  FLAME,
  WAVE,
  FLOWER,
  ROSE,
  bow,
  checks,
} from '../art/motifs';
import type { Item } from '../types';

// Drawn at the head's size: eyes at y 286, fringe down to 243. `fit` is how the
// hair makes room; see art/hair.ts.

// A snug hat's crown and brim. Everyone's head is this wide here, and loose hair
// only spreads out below it, so one size fits all.
const SNUG = 'M 144 222 C 130 124 204 74 300 74 C 396 74 470 124 456 222 Q 300 180 144 222 Z';
const SNUG_BRIM = 'M 144 198 Q 300 156 456 198 C 468 202 472 232 460 239 Q 300 196 140 239 C 128 232 132 202 144 198 Z';

/** One of the two floppy side horns of a jester hat, on her left. */
const jesterHorn = (c: string, print: string, tip: string) =>
  P(
    'M 268 184 C 266 122 214 76 162 86 C 114 96 94 134 88 176 L 104 180 C 114 152 140 142 162 150 C 182 158 190 172 192 188 Z',
    c,
    print +
      F(
        'M 104 180 C 114 152 140 142 162 150 C 182 158 190 172 192 188 L 206 188 C 196 146 150 118 92 158 Z',
        INK,
        0.14,
      ),
  ) + at(95, 186, 1.35, tip);
const sides = (art: string) => art + `<g transform="scale(-1 1)">${art}</g>`;
/** A tiny clown to pin on. */
const CLOWN_PIN = (c: string) =>
  at(0, 20, 0.5, bow(C.black)) +
  sides(P('M -14 -10 C -20 -24 -32 -24 -34 -10 C -28 -14 -22 -8 -18 0 Z', c, '', 3)) +
  P(circ(0, 0, 21, 19), C.cream, '', 3.6) +
  L('M 4 -8 L 13 3 M 13 -8 L 4 3', INK, 3.2) +
  F(circ(-8, -3, 3.4), INK) +
  F(circ(0, 4, 4), c) +
  L('M -8 9 Q 0 15 8 9', INK, 2.6);
const DRAGON_MANE =
  'M 160 366 L 122 372 L 128 344 L 84 350 L 102 318 L 62 306 L 92 284 L 60 256 L 96 248 L 74 212 L 112 212 L 102 172 L 150 170 Z';
const ANTLER =
  'M 208 128 C 206 108 194 98 170 96 C 154 94 152 78 164 74 C 170 74 174 78 180 80 C 172 64 172 48 182 44 C 194 42 196 60 208 72 C 202 48 206 22 220 20 C 234 22 230 46 234 66 C 240 84 250 100 250 122 Z';
const WHISKER = 'M 250 186 C 214 182 206 214 178 210 C 160 206 162 184 178 186 C 188 188 186 198 180 198';
const VEIL =
  'M 300 96 C 210 96 160 130 130 210 C 104 280 78 350 72 436 Q 78 456 96 448 Q 106 468 128 456 Q 142 474 162 460 Q 180 476 200 460 H 400 Q 420 476 438 460 Q 458 474 472 456 Q 494 468 504 448 Q 522 456 528 436 C 522 350 496 280 470 210 C 440 130 390 96 300 96 Z';
const wolfEar = (c: string) =>
  P(
    'M 122 216 C 102 150 104 84 128 34 C 148 48 164 58 176 74 L 178 62 C 202 78 222 96 236 116 C 180 130 142 168 122 216 Z',
    c,
    F('M 142 160 C 132 118 134 88 142 66 C 168 82 190 100 202 120 C 178 130 156 144 142 160 Z', '#C98A94') +
      F('M 142 164 L 150 128 L 158 148 L 168 124 L 174 140 L 190 122 L 204 122 L 150 176 Z', lt(c, 0.45)),
  );
const WOLF =
  'M 134 366 L 124 340 L 104 344 L 110 316 L 90 308 L 104 284 L 92 262 L 110 246 C 118 140 206 92 300 92 C 394 92 482 140 490 246 L 508 262 L 496 284 L 510 308 L 490 316 L 496 344 L 476 340 L 466 366 C 452 342 446 322 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 322 148 342 134 366 Z';

/** Striped cloth that flares out past her cheeks: one with corners, one with long soft ends. */
const NEMES =
  'M 150 412 L 74 374 C 66 369 65 360 69 350 L 114 214 C 114 168 122 122 138 92 C 143 83 152 81 162 85 L 226 104 Q 300 86 374 104 L 438 85 C 448 81 457 83 462 92 C 478 122 486 168 488 214 L 531 350 C 535 360 534 369 526 374 L 450 412 C 446 376 446 330 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 330 154 376 150 412 Z';
const LAPPETS =
  'M 154 292 C 156 340 158 384 152 418 C 146 436 112 436 104 420 C 98 402 104 378 94 366 C 76 354 64 346 66 326 C 72 298 90 256 102 210 C 122 130 206 92 300 92 C 394 92 478 130 498 210 C 510 256 528 298 534 326 C 536 346 524 354 506 366 C 496 378 502 402 496 420 C 488 436 454 436 448 418 C 442 384 444 340 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 Z';
const JACKAL_EAR = 'M 158 196 C 154 140 172 82 204 45 C 212 36 223 36 229 46 C 252 84 272 122 286 168 Z';

const earrings = (c: string) =>
  both(L('M 146 306 C 136 314 142 328 153 322', INK, 8) + L('M 146 306 C 136 314 142 328 153 322', c, 3.5));
const HOOD =
  'M 134 346 C 100 336 96 280 112 222 C 130 134 212 94 300 94 C 388 94 470 134 488 222 C 504 280 500 336 466 346 C 452 334 446 318 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 318 148 334 134 346 Z';
const hood = (c: string, face = '') =>
  P(
    HOOD,
    c,
    F(
      'M 134 346 C 126 300 112 206 300 168 C 488 206 474 300 466 346 C 452 334 446 318 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 318 148 334 134 346 Z',
      dk(c, 0.3),
    ) + F('M 430 124 C 500 176 506 270 478 346 H 520 V 104 Z', dk(c, 0.15)),
  ) + face;
const catEar = (c: string) =>
  P(
    'M 118 214 C 104 150 106 84 122 60 C 160 60 206 84 232 112 C 180 130 142 164 118 214 Z',
    c,
    F('M 136 170 C 128 132 130 104 138 88 C 162 92 186 104 202 118 C 174 130 152 146 136 170 Z', C.pink),
  );
const puppyEar = (c: string) =>
  P(
    'M 146 156 C 96 150 60 210 64 286 C 68 336 112 346 128 304 C 138 262 150 226 176 190 Z',
    dk(c, 0.25),
    F('M 60 280 C 90 300 110 300 134 280 V 350 H 60 Z', dk(c, 0.4)),
  );
const RAIN = ['#F08A86', '#F6C063', '#9CC79A', '#86B9DC', '#B79ADB'];
const mane = [
  [300, 86, 30, 0],
  [256, 94, 27, 1],
  [344, 94, 27, 4],
  [218, 114, 25, 2],
  [382, 114, 25, 3],
]
  .map(([x, y, q, i]) =>
    P(circ(x, y, q), RAIN[i], F(circ(x + 8, y + 9, q), dk(RAIN[i], 0.12)) + F(circ(x - 4, y - 4, q - 5), RAIN[i])),
  )
  .join('');
const unicornEar = (c: string) =>
  P(
    'M 150 176 C 124 130 126 92 144 72 C 176 82 204 106 214 130 Z',
    c,
    F('M 160 158 C 142 126 144 104 152 94 C 174 104 190 116 196 130 Z', C.pink),
  );
const bunnyEars = (c: string) =>
  P(
    'M 206 132 C 164 104 150 34 178 12 C 210 0 244 52 250 112 Z',
    c,
    F('M 212 118 C 184 90 174 44 186 32 C 206 28 228 70 232 108 Z', C.pink),
  ) +
  P(
    'M 394 132 C 392 74 420 24 454 30 C 492 40 506 92 496 134 C 482 148 462 140 460 122 C 452 108 440 112 432 126 Z',
    c,
    F('M 414 112 C 416 78 434 50 452 52 C 474 58 484 84 482 116 C 470 94 440 88 414 112 Z', C.pink),
  );
const crown = (c: string, tips: string, badge: string) =>
  [
    [254, 58],
    [300, 38],
    [346, 58],
  ]
    .map(([x, q]) => P(circ(x, q, 8), tips))
    .join('') +
  P(
    'M 262 126 L 252 68 L 280 90 L 300 50 L 320 90 L 348 68 L 338 126 Q 300 138 262 126 Z',
    c,
    F('M 326 50 H 360 V 140 H 322 Z', dk(c, 0.15)) + F('M 250 116 Q 300 128 350 116 V 140 H 250 Z', dk(c, 0.15)),
  ) +
  at(300, 105, 1.05, badge);

export const HATS: Item[] = [
  { id: 'none', name: 'No Hat', color: C.pink },
  {
    id: 'witch',
    name: 'Witch Hat',
    theme: 'witch',
    frame: '82 3 436 192',
    color: '#7F6299',
    fit: 'brim',
    draw: ({ color }) =>
      P(
        'M 188 160 C 222 112 238 50 296 20 C 334 2 390 20 408 52 C 384 44 366 54 366 76 C 366 106 384 134 412 160 Z',
        color,
        F('M 340 0 C 330 60 344 120 352 170 H 420 V 0 Z', dk(color)),
      ) +
      P('M 192 154 C 208 136 216 124 221 110 C 268 126 330 126 369 110 C 376 126 390 140 408 154 Z', C.coral) +
      P(
        'M 92 176 C 110 140 180 134 300 134 C 420 134 490 140 508 176 C 480 196 400 178 300 178 C 200 178 120 196 92 176 Z',
        color,
        F('M 90 170 C 180 160 420 160 510 170 V 200 H 90 Z', dk(color)),
      ) +
      at(300, 137, 1.75, SKULL()) +
      at(
        276,
        84,
        1,
        L('M 0 0 v 2 M 40 -2 v 2', INK, 9) +
          L('M 12 8 Q 20 16 28 7', INK, 4) +
          ellipse(-8, 11, 7, 4, C.pink) +
          ellipse(48, 9, 7, 4, C.pink),
      ),
  },
  {
    id: 'fairy',
    name: 'Flower Crown',
    theme: 'fairy',
    frame: '164 94 272 113',
    color: C.pink,
    fit: 'crown',
    draw: ({ color }) =>
      [
        [196, 176, 1.3, -20, C.cream],
        [404, 176, 1.3, 20, C.cream],
        [246, 146, 1.45, -8, color],
        [354, 146, 1.45, 8, color],
        [300, 134, 1.75, 0, C.cream],
      ]
        .map(([x, y, s, r, c]) => at(+x, +y, +s, FLOWER(c as string), +r))
        .join(''),
  },
  {
    id: 'cat',
    name: 'Kitty Hood',
    theme: 'cat',
    frame: '90 49 420 313',
    color: C.black,
    fit: 'hood',
    draw: ({ color }) =>
      both(catEar(color)) +
      P(
        'M 128 352 C 96 340 92 280 110 220 C 128 130 210 88 300 88 C 390 88 472 130 490 220 C 508 280 504 340 472 352 C 456 340 446 322 446 292 C 446 214 390 186 300 186 C 210 186 154 214 154 292 C 154 322 144 340 128 352 Z',
        color,
        F(
          'M 128 352 C 122 300 110 200 300 166 C 490 200 478 300 472 352 C 456 340 446 322 446 292 C 446 214 390 186 300 186 C 210 186 154 214 154 292 C 154 322 144 340 128 352 Z',
          dk(color, 0.5),
        ) + F('M 420 110 C 500 160 510 260 480 352 H 520 V 100 Z', dk(color, 0.4)),
      ) +
      both(L('M 204 142 Q 220 160 238 140', C.cream, 6) + L('M 132 214 L 164 220 M 136 238 L 164 236', C.cream, 4)) +
      F('M 291 142 H 309 L 300 152 Z', C.pink) +
      L('M 288 160 Q 294 167 300 160 Q 306 167 312 160', C.cream, 4) +
      at(300, 84, 2.3, P(STAR(11, 0.52), C.gold, '', 2.2)) +
      at(418, 168, 1.45, SKULL(), 16),
  },
  {
    id: 'dog',
    name: 'Puppy Hood',
    theme: 'dog',
    frame: '54 84 492 272',
    color: '#A9714B',
    fit: 'hood',
    draw: ({ color }) =>
      hood(
        color,
        F('M 214 112 C 250 96 290 108 286 144 C 280 176 226 182 206 158 C 194 142 198 122 214 112 Z', C.cream) +
          L('M 246 142 v 5 M 354 142 v 5', INK, 11) +
          F('M 286 150 H 314 Q 312 164 300 166 Q 288 164 286 150 Z', INK) +
          L('M 290 174 Q 296 180 300 172 Q 304 180 310 174', INK, 3.5),
      ) + both(puppyEar(color)),
  },
  {
    id: 'gothic',
    name: 'Rose Crown',
    theme: 'gothic',
    frame: '151 88 301 128',
    color: '#C8453F',
    fit: 'crown',
    draw: ({ color }) =>
      [
        [182, 186, 1.5, -20, color],
        [420, 186, 1.5, 20, color],
        [222, 150, 1.8, -10, color],
        [378, 150, 1.8, 10, color],
        [268, 130, 1.4, 0, '#746B72'],
        [332, 130, 1.4, 0, '#746B72'],
      ]
        .map(([x, y, s, a, c]) => at(+x, +y, +s, ROSE(c as string), +a))
        .join('') + at(300, 124, 2, SKULL()),
    pins: earrings('#8E8590'),
  },
  {
    id: 'mermaid',
    name: 'Shell Crown',
    theme: 'mermaid',
    frame: '168 38 264 144',
    color: C.coral,
    fit: 'crown',
    draw: ({ color }) =>
      P('M 178 152 C 220 108 380 108 422 152 L 414 172 C 370 134 230 134 186 172 Z', C.cream) +
      [
        [206, 144, 0.95, -28],
        [394, 144, 0.95, 28],
      ]
        .map(([x, y, s, r]) => at(x, y, s * 1.5, P(STAR(12, 0.6), C.gold, '', 2.6), r))
        .join('') +
      at(
        300,
        96,
        4.4,
        P(SHELL, color, F('M 6 -20 H 20 V 14 H 4 Z', dk(color, 0.16)), 1) +
          L('M 0 8 L -8 -5 M 0 8 L -3 -8 M 0 8 L 3 -8 M 0 8 L 8 -5', dk(color, 0.4), 0.9),
      ) +
      [256, 344].map((x) => P(circ(x, 124, 9), C.cream)).join(''),
    pins: earrings(C.gold),
  },
  {
    id: 'unicorn',
    name: 'Unicorn Hood',
    theme: 'unicorn',
    frame: '93 -18 414 374',
    color: '#FBF3FA',
    fit: 'hood',
    draw: ({ color }) =>
      both(unicornEar(color)) +
      hood(color) +
      mane +
      P(
        'M 278 96 L 300 -8 L 322 96 Q 300 108 278 96 Z',
        C.gold,
        F('M 304 -10 H 330 V 110 H 308 Z', dk(C.gold, 0.15)) +
          L('M 276 80 L 324 62 M 280 56 L 320 40 M 286 32 L 314 20', dk(C.gold, 0.4), 4),
      ) +
      both(L('M 226 160 Q 240 174 254 160', INK, 5) + ellipse(206, 172, 11, 7, C.pink)),
  },
  {
    id: 'ballerina',
    name: 'Ballet Bow',
    theme: 'ballerina',
    frame: '206 66 188 112',
    color: '#F4A9B8',
    fit: 'crown',
    draw: ({ color }) =>
      at(
        300,
        122,
        1,
        P(
          'M -8 0 C -40 -40 -86 -34 -84 0 C -86 34 -40 38 -8 8 Z M 8 0 C 40 -40 86 -34 84 0 C 86 34 40 38 8 8 Z',
          color,
          L('M -12 2 L -56 -10 M -12 6 L -52 14 M 12 2 L 56 -10 M 12 6 L 52 14', dk(color, 0.35), 3.5),
        ) + P(circ(0, 3, 17, 19), lt(color, 0.2)),
      ) + at(300, 125, 1.05, F(HEART, C.coral)),
    pins: earrings(C.gold),
  },
  {
    id: 'hero',
    name: 'Hero Goggles',
    theme: 'hero',
    frame: '138 128 324 112',
    color: C.red,
    fit: 'band',
    draw: ({ color }) =>
      P('M 148 200 C 180 158 420 158 452 200 L 448 224 C 410 188 190 188 152 224 Z', color) +
      both(
        P(circ(244, 180, 37), C.cream, F(circ(256, 190, 37), dk(C.cream, 0.12))) +
          P(circ(244, 180, 24), C.blue, F('M 222 190 L 252 152 h 14 L 230 200 Z', lt(C.blue, 0.45))),
      ),
  },
  {
    id: 'bunny',
    name: 'Bunny Hood',
    theme: 'bunny',
    frame: '96 1 413 349',
    color: '#FFF6EE',
    fit: 'hood',
    draw: ({ color }) =>
      bunnyEars(color) +
      P(
        'M 134 340 C 104 330 98 280 114 222 C 132 134 212 96 300 96 C 388 96 468 134 486 222 C 502 280 496 330 466 340 C 452 330 446 316 446 292 C 446 214 390 188 300 188 C 210 188 154 214 154 292 C 154 316 148 330 134 340 Z',
        color,
        F(
          'M 134 340 C 126 300 112 206 300 170 C 488 206 474 300 466 340 C 452 330 446 316 446 292 C 446 214 390 188 300 188 C 210 188 154 214 154 292 C 154 316 148 330 134 340 Z',
          dk(color, 0.2),
        ) + F('M 430 130 C 500 180 504 270 476 340 H 520 V 110 Z', dk(color, 0.12)),
      ) +
      L('M 246 146 v 5 M 354 146 v 5', INK, 11) +
      F('M 291 148 H 309 L 300 158 Z', C.coral) +
      L('M 288 166 Q 294 172 300 165 Q 306 172 312 166', INK, 3.5) +
      both(ellipse(222, 162, 12, 7, C.pink)),
  },
  {
    id: 'pharaoh',
    name: 'Cobra Crown',
    theme: 'pharaoh',
    frame: '46 18 508 412',
    color: NILE.gold,
    fit: 'hood',
    draw: ({ color }) =>
      P(
        NEMES,
        color,
        both(
          L(
            'M 170 392 L 40 344 M 166 346 L 60 306 M 164 300 L 74 266 M 166 254 L 90 226 M 176 214 C 156 196 132 184 104 180 M 200 190 C 182 158 160 138 126 128 M 230 176 C 220 142 204 112 184 84',
            NILE.black,
            22,
          ),
        ) + F('M 454 80 C 490 200 500 300 470 420 H 560 V 80 Z', INK, 0.12),
      ) +
      // A bead chain over her fringe.
      L('M 216 200 Q 300 262 384 200', INK, 9) +
      `<path d="M 216 200 Q 300 262 384 200" fill="none" stroke="#F6D48E" stroke-width="5.5" stroke-dasharray="0.1 9"/>` +
      both(P(circ(254, 223, 8), NILE.coral, '', 3.5)) +
      at(300, 243, 1.15, ANKH(NILE.coral)) +
      P(
        'M 140 262 C 140 176 208 132 300 132 C 392 132 460 176 460 262 C 440 214 384 188 300 188 C 216 188 160 214 140 262 Z',
        lt(color, 0.12),
        F('M 400 140 L 420 230 L 470 270 V 140 Z', dk(color, 0.14)) +
          spread(STAR(11, 0.52), NILE.linen, [
            [194, 194, -20, 1.1],
            [406, 194, 20, 1.1],
            [242, 170, -10, 0.9],
            [358, 170, 10, 0.9],
          ]),
      ) +
      at(300, 172, 1.02, COBRA(color, NILE.teal, NILE.coral)) +
      both(
        at(
          128,
          334,
          1,
          P(circ(0, 0, 19), color) +
            P(circ(0, 0, 12), NILE.teal, F('M 0 -11 C 8 -2 6 8 0 13 C -6 8 -8 -2 0 -11 Z', NILE.linen), 3) +
            at(0, 44, 1.05, ANKH(NILE.coral)),
        ),
      ),
  },
  {
    id: 'anubis',
    name: 'Jackal Crown',
    theme: 'anubis',
    frame: '46 30 508 440',
    color: NILE.mint,
    fit: 'hood',
    draw: ({ color }) =>
      P(
        LAPPETS,
        color,
        both(
          L(
            'M 170 404 Q 130 412 80 400 M 170 364 Q 110 364 50 340 M 166 322 Q 110 318 40 290 M 164 280 Q 120 272 70 246 M 170 238 Q 140 222 90 206',
            '#F6C65B',
            18,
          ),
        ) + F('M 470 150 C 504 250 500 340 470 440 H 560 V 150 Z', INK, 0.12),
      ) +
      both(
        P(
          JACKAL_EAR,
          NILE.black,
          F('M 218 24 L 214 206 H 140 V 24 Z', color) +
            F('M 140 92 L 216 86 V 108 L 140 114 Z M 140 138 L 215 130 V 152 L 140 160 Z', NILE.coral) +
            F('M 140 20 H 240 V 62 L 140 72 Z', NILE.black) +
            L('M 238 74 C 248 98 256 118 262 140', lt(NILE.black, 0.25), 5),
        ),
      ) +
      P(
        'M 118 278 C 104 180 196 128 300 128 C 404 128 496 180 482 278 C 456 222 390 188 300 188 C 210 188 144 222 118 278 Z',
        '#F6C65B',
        F('M 400 130 L 424 226 L 490 290 V 130 Z', dk('#F6C65B', 0.12)),
      ) +
      P(circ(300, 158, 12), NILE.coral, '', 3.5) +
      both(
        at(224, 172, 1.25, F(HEART, NILE.coral), -14) +
          F(circ(262, 161, 5) + circ(183, 193, 5) + circ(156, 214, 4), NILE.coral),
      ) +
      P(
        'M 266 78 C 256 112 278 128 300 128 C 322 128 344 112 334 78 C 330 98 316 106 300 106 C 284 106 270 98 266 78 Z',
        '#F6C65B',
      ) +
      both(
        at(
          128,
          428,
          1,
          P('M -9 0 H 9 L 12 26 Q 0 34 -12 26 Z', NILE.black) +
            P('M -13 -8 H 13 V 4 H -13 Z', '#F6C65B') +
            at(0, -20, 1.1, P(HEART, NILE.coral, '', 3.4)),
        ),
      ),
  },
  {
    id: 'astro',
    name: 'Space Helmet',
    theme: 'astro',
    frame: '62 46 476 342',
    color: '#F4F6FA',
    fit: 'hood',
    draw: ({ color }) =>
      // Light on the glass.
      L('M 424 330 C 435 316 441 300 441 284 M 412 342 L 406 346', '#FFFFFF', 7) +
      L('M 398 106 L 424 66', INK, 10) +
      P(circ(426, 62, 12), C.coral) +
      P(
        'M 128 358 C 88 344 82 280 100 216 C 120 124 206 74 300 74 C 394 74 480 124 500 216 C 518 280 512 344 472 358 C 456 344 446 322 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 322 144 344 128 358 Z',
        color,
        F('M 430 90 C 506 160 512 270 482 360 H 530 V 80 Z', INK, 0.12) +
          L('M 140 350 C 126 300 118 204 300 172 C 482 204 474 300 460 350', '#9DB0CC', 13),
      ) +
      P(
        'M 192 148 C 214 104 386 104 408 148 C 404 172 356 162 300 162 C 244 162 196 172 192 148 Z',
        C.gold,
        F('M 180 150 C 240 138 360 138 420 150 V 180 H 180 Z', '#E8823F', 0.55) +
          L('M 224 130 C 240 122 262 118 282 118', '#FFF6EA', 7),
      ) +
      both(P(circ(100, 270, 25, 31), C.coral) + P(circ(98, 270, 12, 16), color)) +
      L('M 140 352 Q 300 402 460 352', INK, 26) +
      L('M 140 352 Q 300 402 460 352', '#9DB0CC', 17),
  },
  {
    id: 'skater',
    name: 'Skater Cap',
    theme: 'skater',
    frame: '112 56 376 196',
    color: '#4A4042',
    fit: 'hood',
    draw: ({ color }) =>
      P(
        SNUG,
        color,
        F('M 384 80 C 440 116 450 170 440 240 H 490 V 70 Z', INK, 0.18) +
          L(
            'M 300 74 V 200 M 222 90 C 196 124 188 164 190 206 M 378 90 C 404 124 412 164 410 206',
            lt(color, 0.2),
            3.5,
          ),
      ) +
      P(SNUG_BRIM, C.cream, checks(124, 168, 24, 5, 15, INK)) +
      P(circ(300, 74, 11, 8), C.coral) +
      at(300, 128, 1.9, SMILE()),
    pins: earrings(C.gold),
  },
  {
    id: 'snow',
    name: 'Snow Beanie',
    theme: 'snow',
    frame: '112 10 376 242',
    color: '#58ABA2',
    fit: 'hood',
    draw: ({ color }) =>
      P(
        'M 300 18 q 14 -8 22 4 q 16 0 16 15 q 12 10 2 22 q 2 15 -14 17 q -10 12 -26 4 q -16 8 -26 -4 q -16 -2 -14 -17 q -10 -12 2 -22 q 0 -15 16 -15 q 8 -12 22 -4 Z',
        C.cream,
        F('M 256 60 H 344 V 90 H 256 Z', dk(C.cream, 0.12)),
      ) +
      P(
        SNUG,
        color,
        L(
          'M 132 160 L 160 132 L 188 160 L 216 132 L 244 160 L 272 132 L 300 160 L 328 132 L 356 160 L 384 132 L 412 160 L 440 132 L 468 160',
          C.cream,
          9,
        ) + F('M 384 80 C 440 116 450 170 440 240 H 490 V 70 Z', INK, 0.13),
      ) +
      P(
        SNUG_BRIM,
        '#EE7FA4',
        L(
          'M 156 180 V 250 M 180 176 V 244 M 204 172 V 238 M 396 172 V 238 M 420 176 V 244 M 444 180 V 250',
          dk('#EE7FA4', 0.18),
          5,
        ),
      ) +
      P(
        'M 214 146 C 240 132 360 132 386 146 C 400 160 396 194 380 204 C 352 212 326 206 316 196 Q 300 186 284 196 C 274 206 248 212 220 204 C 204 194 200 160 214 146 Z',
        '#4A4042',
      ) +
      P(
        'M 226 156 C 250 144 350 144 374 156 C 384 168 380 186 370 192 C 350 198 330 194 320 186 Q 300 172 280 186 C 270 194 250 198 230 192 C 220 186 216 168 226 156 Z',
        '#8E6CB8',
        F('M 206 176 H 394 V 210 H 206 Z', '#F2B53F', 0.8) + F('M 240 200 L 268 140 h 18 L 258 200 Z', '#FFFFFF', 0.55),
      ),
  },
  {
    id: 'gothgirl',
    name: 'Mini Top Hat',
    theme: 'gothgirl',
    frame: '222 30 200 134',
    color: C.black,
    fit: 'crown',
    draw: ({ color }) =>
      at(
        322,
        126,
        0.9,
        P(
          'M -84 14 q -2 14 12 12 q 6 14 20 6 q 8 12 20 4 q 10 12 22 3 q 10 10 22 0 q 10 8 20 -4 q 12 6 20 -8 q 14 0 14 -13 Z',
          C.cream,
        ) +
          P(
            'M -92 8 C -84 -14 84 -14 92 8 C 84 28 -84 28 -92 8 Z',
            color,
            F('M -100 14 H 100 V 40 H -100 Z', INK, 0.25),
          ) +
          P(
            'M -46 4 C -40 -30 -48 -60 -55 -78 Q 0 -98 55 -78 C 48 -60 40 -30 46 4 Q 0 20 -46 4 Z',
            color,
            F('M 20 -110 H 70 V 20 H 24 C 34 -20 34 -60 20 -110 Z', INK, 0.3) +
              L('M -55 -78 Q 0 -60 55 -78', lt(color, 0.3), 4),
          ) +
          P('M -46 4 C -44 -8 -44 -16 -45 -26 Q 0 -12 45 -26 C 44 -16 44 -8 46 4 Q 0 20 -46 4 Z', '#8E6CB8') +
          at(0, -42, 1.05, P(BAT, '#CDB1DF', '', 2.6)) +
          at(-44, -4, 0.62, bow('#8E6CB8'), -14),
        9,
      ),
    pins: earrings('#8E8590'),
  },
  {
    id: 'zombie',
    name: 'Brain Hat',
    theme: 'zombie',
    frame: '112 66 376 186',
    color: '#F09BAE',
    fit: 'hood',
    draw: ({ color }) =>
      P(
        'M 146 224 C 124 208 128 176 144 168 C 136 142 158 120 180 122 C 188 96 218 86 238 98 C 256 76 286 78 300 92 C 314 78 344 76 362 98 C 382 86 412 96 420 122 C 442 120 464 142 456 168 C 472 176 476 208 454 224 Q 300 180 146 224 Z',
        color,
        F('M 384 80 C 440 116 450 170 440 240 H 490 V 70 Z', dk(color, 0.16)),
      ) +
      L(
        'M 300 94 C 292 124 308 146 300 182 M 238 100 C 252 112 250 128 236 134 C 218 142 220 160 238 164 C 254 168 262 156 276 162 M 182 124 C 196 128 200 142 190 152 C 178 162 188 180 204 180 M 266 104 C 280 116 276 134 262 140 M 362 100 C 348 112 350 128 364 134 C 382 142 380 160 362 164 C 346 168 338 156 324 162 M 418 124 C 404 128 400 142 410 152 C 422 162 412 180 396 180 M 334 104 C 320 116 324 134 338 140',
        dk(color, 0.42),
        4.5,
      ) +
      P(SNUG_BRIM, C.cream, L('M 126 214 Q 300 172 474 214', dk(C.cream, 0.16), 4)) +
      [
        [186, 210, -10],
        [262, 198, -4],
        [414, 210, 10],
      ]
        .map(([x, y, a]) => at(x, y, 1.15, STITCH(), a))
        .join(''),
  },
  {
    id: 'skeleton',
    name: 'Skull Hood',
    theme: 'skeleton',
    frame: '82 70 436 292',
    color: '#FFF8EE',
    fit: 'hood',
    draw: ({ color }) =>
      hood(
        color,
        both(
          P(
            'M 224 138 C 222 116 236 106 254 108 C 272 110 280 124 276 142 C 272 158 256 162 242 158 C 230 156 226 150 224 138 Z',
            INK,
          ),
        ) +
          at(250, 134, 0.95, F(HEART, C.pink)) +
          at(350, 134, 0.95, F(HEART, C.pink)) +
          F('M 300 146 L 292 160 H 308 Z', INK) +
          [236, 262, 288, 314, 340]
            .map((x, i) => P(`M ${x} ${[181, 175, 173, 175, 181][i]} h 24 v 15 q -12 8 -24 0 Z`, '#FFFFFF', '', 3.5))
            .join('') +
          at(410, 112, 0.95, bow(C.pink), 28),
      ),
  },
  {
    id: 'vampire',
    name: 'Bat Bow',
    theme: 'vampire',
    frame: '180 64 240 122',
    color: '#4A3A4C',
    fit: 'crown',
    draw: ({ color }) =>
      at(
        300,
        118,
        3.5,
        P(
          BAT,
          color,
          F('M -32 6 Q 0 -4 32 6 V 20 H -32 Z', INK, 0.2) + L('M -7 1 L -21 8 M 7 1 L 21 8', lt(color, 0.3), 1.1),
          1.35,
        ),
      ) + at(300, 132, 1.5, P(HEART, '#C8343F', F(circ(-4, -5, 2.4), '#FFFFFF', 0.8), 3)),
    pins: earrings('#C8343F'),
  },
  {
    id: 'dracula',
    name: 'Top Hat',
    theme: 'dracula',
    frame: '86 46 428 172',
    color: C.black,
    fit: 'brim',
    draw: ({ color }) =>
      P(
        'M 96 178 C 92 146 508 146 504 178 C 490 214 110 214 96 178 Z',
        color,
        F('M 80 186 Q 300 222 520 186 V 220 H 80 Z', INK, 0.35),
      ) +
      P(
        'M 190 168 C 188 136 182 102 174 74 Q 300 52 426 74 C 418 102 412 136 410 168 Q 300 188 190 168 Z',
        color,
        F('M 180 130 Q 300 152 420 130 V 190 H 180 Z', '#C8343F') +
          F('M 370 20 H 440 V 200 H 376 C 390 140 388 80 370 20 Z', INK, 0.28) +
          L('M 210 88 C 214 100 216 110 218 122', lt(color, 0.3), 7),
      ) +
      at(300, 158, 1.35, P(BAT, '#F2B53F', '', 2.8)),
  },
  {
    id: 'werewolf',
    name: 'Wolf Hood',
    theme: 'werewolf',
    frame: '80 24 440 350',
    color: '#8B7F88',
    fit: 'hood',
    draw: ({ color }) =>
      both(wolfEar(color)) +
      P(
        WOLF,
        color,
        F(
          'M 134 366 C 122 300 116 204 300 168 C 484 204 478 300 466 366 C 452 342 446 322 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 322 148 342 134 366 Z',
          dk(color, 0.42),
        ) +
          F('M 424 112 C 500 164 512 270 484 360 H 530 V 100 Z', dk(color, 0.16)) +
          F('M 300 92 L 282 122 L 292 118 L 288 136 L 300 126 L 312 136 L 308 118 L 318 122 Z', dk(color, 0.3)),
      ) +
      // Fierce little eyes, and a snout with two teeth over her fringe.
      both(P('M 214 130 L 262 146 C 258 164 226 166 214 130 Z', '#F6C945', F(circ(242, 151, 6), INK), 4)) +
      both(P('M 268 196 L 282 198 L 274 218 Z', '#FFFFFF', '', 3.5)) +
      P(
        'M 300 140 C 262 142 244 168 256 188 C 268 204 290 200 300 190 C 310 200 332 204 344 188 C 356 168 338 142 300 140 Z',
        lt(color, 0.6),
      ) +
      P(
        'M 280 148 Q 300 138 320 148 C 320 164 308 170 300 170 C 292 170 280 164 280 148 Z',
        INK,
        F(circ(292, 152, 4), '#FFFFFF', 0.7),
      ) +
      L('M 300 170 V 188', INK, 4),
  },
  {
    id: 'sugar',
    name: 'Fiesta Crown',
    theme: 'sugar',
    frame: '92 36 416 230',
    color: '#E8487F',
    fit: 'crown',
    draw: ({ color }) =>
      // Leaves, then the flowers, with the biggest in the middle.
      both(
        [
          [148, 232, -70],
          [160, 186, -48],
          [192, 148, -30],
          [232, 118, -20],
          [272, 100, -6],
        ]
          .map(([x, y, a]) =>
            at(
              x,
              y,
              1,
              P('M 0 14 C -15 2 -13 -16 0 -28 C 13 -16 15 2 0 14 Z', '#4FA56B', L('M 0 12 V -18', '#357A4E', 3)),
              a,
            ),
          )
          .join(''),
      ) +
      [
        [156, 226, 1.15, -30, '#8E5FC0'],
        [444, 226, 1.15, 30, '#8E5FC0'],
        [178, 190, 1.4, -20, '#F6A32D'],
        [422, 190, 1.4, 20, '#F6A32D'],
      ]
        .map(([x, y, s, r, c]) => at(+x, +y, +s, FLOWER(c as string, C.cream), +r))
        .join('') +
      both(at(212, 158, 1.75, ROSE(color), -14)) +
      both(at(254, 134, 1.45, FLOWER('#3FB5AC', C.gold), -8)) +
      at(300, 120, 2.3, ROSE(color)) +
      both(F(circ(196, 176, 3.5) + circ(234, 142, 3.5) + circ(275, 122, 3.5), C.cream)),
  },
  {
    id: 'clown',
    name: 'Jester Hat',
    theme: 'clown',
    frame: '70 14 460 212',
    color: '#F27FB2',
    fit: 'brim',
    hair: { style: 'splitBraids', color: '#F27FB2' },
    draw: ({ color }) => {
      const dark = against(color);
      const spots = [
        [122, 128, 9],
        [152, 104, 9],
        [166, 134, 9],
        [194, 106, 9],
        [212, 140, 9],
        [236, 116, 9],
        [232, 168, 9],
        [104, 162, 8],
      ];
      const stars = [
        [126, 128],
        [154, 108],
        [170, 136],
        [196, 106],
        [212, 142],
        [238, 124],
        [108, 158],
      ];
      return (
        jesterHorn(color, dots(spots, dark), POMPOM(C.cream)) +
        flip(jesterHorn(dark, spread(STAR(9), color, stars), POMPOM(color))) +
        P(
          'M 212 186 C 220 142 250 112 256 78 C 248 72 238 74 228 82 C 238 50 274 32 304 42 C 350 58 384 124 388 186 Z',
          C.cream,
          at(300, 110, 1, at(-300, -110, 1, diamonds(C.black, 30, 40, 180, 0, 420, 220)), 10) +
            F('M 322 30 H 400 V 190 H 350 C 356 130 348 70 322 30 Z', INK, 0.14),
        ) +
        at(224, 84, 1.05, FLOWER(color, C.cream)) +
        at(170, 146, 0.66, bow(dark), -12) +
        P(
          'M 122 168 Q 300 136 478 168 Q 486 188 482 208 Q 300 176 118 208 Q 114 188 122 168 Z',
          dark,
          F('M 110 198 Q 300 164 490 198 V 220 H 110 Z', INK, 0.3) + L('M 138 178 Q 220 162 296 161', lt(dark, 0.3), 5),
        ) +
        at(420, 184, 1.1, CLOWN_PIN(color), 8)
      );
    },
  },
  {
    id: 'dragon',
    name: 'Dragon Hood',
    theme: 'dragon',
    frame: '52 6 496 372',
    color: '#DB4A40',
    fit: 'hood',
    draw: ({ color }) =>
      both(P(DRAGON_MANE, '#3FA58E', F('M 150 366 L 118 330 L 124 290 L 104 250 L 150 190 Z', dk('#3FA58E', 0.2)))) +
      both(
        at(
          42,
          26,
          0.8,
          P(ANTLER, '#F2B53F', F('M 240 118 C 232 92 226 78 226 56 L 244 60 V 118 Z', dk('#F2B53F', 0.2)), 5.6),
        ),
      ) +
      hood(color) +
      // Gold scales around her face.
      L(
        'M 136 330 q 14 -8 12 -24 q 12 -10 6 -26 q 12 -12 8 -26 q 14 -8 14 -22 q 16 -4 20 -18 M 464 330 q -14 -8 -12 -24 q -12 -10 -6 -26 q -12 -12 -8 -26 q -14 -8 -14 -22 q -16 -4 -20 -18',
        '#F2B53F',
        5,
      ) +
      both(
        P(circ(232, 142, 25), '#FFF8EE', F(circ(238, 146, 13), INK) + F(circ(233, 140, 4.5), '#FFFFFF')) +
          P(
            'M 192 128 C 186 108 204 96 218 104 C 226 90 250 92 254 108 C 268 108 274 122 264 130 C 244 116 214 116 192 128 Z',
            '#FFF8EE',
          ),
      ) +
      both(P('M 262 200 L 280 203 L 272 224 Z', '#FFFFFF', '', 3.5)) +
      P(
        'M 300 144 C 268 138 238 164 246 188 C 252 206 284 208 300 200 C 316 208 348 206 354 188 C 362 164 332 138 300 144 Z',
        color,
        F('M 240 186 Q 300 208 360 186 V 220 H 240 Z', '#F2B53F'),
      ) +
      both(
        P(
          'M 266 176 C 260 162 272 154 282 160 C 292 166 286 180 276 180 Z',
          '#F2B53F',
          F(circ(275, 170, 4.5), INK),
          3.6,
        ),
      ) +
      both(L(WHISKER, INK, 11) + L(WHISKER, '#F2B53F', 4.6)) +
      at(300, 118, 1.7, P(FLAME, '#F2B53F', '', 2.6)) +
      P(circ(300, 122, 8), '#FFF8EE', '', 3.4),
  },
  {
    id: 'ivy',
    name: 'Flytrap Crown',
    theme: 'ivy',
    frame: '94 26 412 232',
    color: '#6FAE4E',
    fit: 'crown',
    draw: ({ color }) =>
      L(
        'M 150 240 C 158 176 214 128 300 124 C 386 128 442 176 450 240 M 214 146 C 200 130 206 116 212 106 M 386 146 C 400 130 394 116 388 106 M 300 124 V 96',
        INK,
        13,
      ) +
      L(
        'M 150 240 C 158 176 214 128 300 124 C 386 128 442 176 450 240 M 214 146 C 200 130 206 116 212 106 M 386 146 C 400 130 394 116 388 106 M 300 124 V 96',
        '#4E7F3B',
        6,
      ) +
      (
        [
          [150, 236, 1.15, 60, '#5B9A48'],
          [162, 200, 1.25, 42, '#8CC063'],
          [190, 168, 1.25, 26, color],
          [228, 146, 1.2, 12, '#C9695A'],
          [266, 134, 1.2, 4, '#8CC063'],
          [334, 134, 1.2, -4, color],
          [372, 146, 1.2, -12, '#8CC063'],
          [410, 168, 1.25, -26, '#5B9A48'],
          [438, 200, 1.25, -42, color],
          [450, 236, 1.15, -60, '#C9695A'],
        ] as [number, number, number, number, string][]
      )
        .map(([x, y, s, turn, c]) => at(x, y, s, IVY(c), turn))
        .join('') +
      both(P(circ(176, 222, 7), '#8E5FC0', '', 3) + P(circ(208, 178, 6.5), '#8E5FC0', '', 3)) +
      both(at(208, 98, 0.92, FLYTRAP(color), -16)) +
      at(300, 82, 1.25, FLYTRAP(color)) +
      both(P(circ(250, 128, 6.5), '#8E5FC0', '', 3)),
  },
  {
    id: 'bride',
    name: 'Bride Veil',
    theme: 'bride',
    frame: '56 84 488 400',
    color: '#F6F1E7',
    fit: 'crown',
    hair: { style: 'beehive', color: C.black },
    back: ({ color }) =>
      P(
        VEIL,
        color,
        both(F('M 186 130 C 130 200 116 330 130 480 H 190 C 170 340 190 220 230 140 Z', dk(color, 0.12))),
      ) + both(L('M 150 200 C 112 270 100 360 104 440 M 180 250 C 160 320 156 390 164 450', dk(color, 0.3), 3)),
    draw: ({ color }) =>
      P(
        'M 172 164 C 210 126 260 112 300 112 C 340 112 390 126 428 164 L 420 184 C 386 152 340 138 300 138 C 260 138 214 152 180 184 Z',
        color,
        F('M 172 184 C 214 144 260 130 300 130 C 340 130 386 144 428 184 V 200 H 172 Z', dk(color, 0.18)),
      ) +
      both(
        at(196, 156, 1.35, ROSE('#5B4C57'), -20) +
          at(228, 136, 1.05, IVY('#7E9A78'), 60) +
          at(250, 128, 1.5, ROSE('#A83A52'), -8),
      ) +
      at(300, 122, 1.9, ROSE('#5B4C57')),
  },
  {
    id: 'kimono',
    name: 'Flower Pins',
    theme: 'kimono',
    frame: '136 44 364 262',
    color: '#EE7F9B',
    fit: 'crown',
    hair: { style: 'kimonoBun', color: C.black },
    draw: ({ color }) => {
      const strand = (x: number, y: number, n: number) =>
        L(`M ${x} ${y} V ${y + n * 21}`, INK, 3) +
        [...Array(n)].map((_, i) => at(x, y + 16 + i * 21, 0.62, blossom(i % 2 ? '#FFF1F4' : color))).join('');
      return (
        // Two gold sticks through the roll on top.
        both(
          L('M 236 122 L 178 78', INK, 11) +
            L('M 236 122 L 178 78', C.gold, 5) +
            P(circ(174, 75, 11), '#D9574C', '', 3.6),
        ) +
        P(
          'M 246 128 C 252 96 348 96 354 128 Q 300 114 246 128 Z',
          C.gold,
          L('M 268 128 V 108 M 284 124 V 104 M 300 122 V 102 M 316 124 V 104 M 332 128 V 108', dk(C.gold, 0.35), 3),
        ) +
        strand(414, 178, 4) +
        strand(434, 182, 5) +
        strand(454, 178, 4) +
        at(182, 158, 1.5, blossom('#FFF1F4'), -12) +
        at(206, 134, 1.15, blossom(color), 14) +
        at(452, 166, 1.7, blossom('#FFF1F4'), 10) +
        at(382, 128, 1.45, blossom('#FFD98C'), -8) +
        at(418, 152, 2.35, blossom(color))
      );
    },
  },
  {
    id: 'nutcracker',
    name: 'Soldier Hat',
    theme: 'nutcracker',
    frame: '116 -14 368 258',
    color: '#D0433F',
    fit: 'brim',
    draw: ({ color }) =>
      // A feather, then the tall hat, then its shiny peak.
      P(
        'M 288 72 C 268 48 272 6 300 -8 C 328 6 332 48 312 72 Z',
        '#FFFDF6',
        F('M 256 46 Q 300 62 344 46 V 80 H 256 Z', '#3A4E86') +
          L('M 300 58 V 14 M 290 38 L 300 46 L 310 38 M 292 20 L 300 27 L 308 20', '#C9BBAE', 3),
      ) +
      P(
        'M 148 190 C 156 146 170 104 180 70 Q 300 46 420 70 C 430 104 444 146 452 190 Q 300 214 148 190 Z',
        color,
        F('M 150 40 H 450 V 88 Q 300 62 150 88 Z', C.gold) +
          F('M 130 162 Q 300 188 470 162 V 220 H 130 Z', C.gold) +
          F('M 380 40 H 480 V 220 H 404 C 408 150 396 96 380 40 Z', INK, 0.14),
      ) +
      both(L('M 186 104 C 194 156 242 168 272 140', INK, 10) + L('M 186 104 C 194 156 242 168 272 140', C.gold, 4.6)) +
      P(
        'M 134 184 C 190 206 410 206 466 184 C 480 206 462 226 430 226 Q 300 242 170 226 C 138 226 120 206 134 184 Z',
        '#3A3440',
        L('M 168 212 Q 230 222 292 222', '#7C7385', 6),
      ) +
      at(300, 122, 2.9, P(STAR(12, 0.5), C.gold, '', 1.9)) +
      P(circ(300, 122, 9), '#3FA58E', '', 3.4),
  },
  {
    id: 'lizard',
    name: 'Lizard Hood',
    theme: 'lizard',
    frame: '66 30 468 346',
    color: '#7CC36A',
    fit: 'hood',
    draw: ({ color }) => {
      const spot = '#F2A23C';
      return (
        // A crest over the top and a frill down each side.
        P(
          'M 176 156 L 164 102 L 206 122 L 210 68 L 252 100 L 270 48 L 300 88 L 330 48 L 348 100 L 390 68 L 394 122 L 436 102 L 424 156 Z',
          spot,
          F('M 150 160 Q 300 60 450 160 V 128 Q 300 40 150 128 Z', dk(spot, 0.2)),
        ) +
        both(
          P(
            'M 130 180 L 84 180 L 100 216 L 68 228 L 94 256 L 68 278 L 98 298 L 84 328 L 118 332 L 122 356 L 150 340 L 170 220 Z',
            spot,
            F('M 160 190 L 108 240 L 110 330 L 160 350 Z', dk(spot, 0.2)),
          ),
        ) +
        hood(
          color,
          both(
            F(circ(140, 226, 12) + circ(122, 272, 9) + circ(172, 184, 9) + circ(140, 306, 7), spot) +
              L(
                'M 236 112 q 8 9 16 0 M 252 100 q 8 9 16 0 M 156 246 q 8 9 16 0 M 116 306 q 8 9 16 0 M 142 262 q 8 9 16 0',
                dk(color, 0.32),
                3.5,
              ),
          ),
        ) +
        // Its forked tongue, then a long snout over her fringe.
        P('M 293 196 H 307 L 307 216 L 322 232 L 303 226 L 297 226 L 278 232 L 293 216 Z', '#EF7F96', '', 3.6) +
        P(
          'M 300 104 C 268 104 256 128 252 152 C 246 180 252 204 300 206 C 348 204 354 180 348 152 C 344 128 332 104 300 104 Z',
          lt(color, 0.22),
          F('M 240 178 Q 300 206 360 178 V 220 H 240 Z', '#F8F0B4') +
            F(circ(300, 122, 6) + circ(284, 136, 4.5) + circ(316, 136, 4.5), spot),
        ) +
        L('M 254 180 Q 300 206 346 180', INK, 4) +
        F(circ(284, 162, 4.5) + circ(316, 162, 4.5), INK) +
        both(
          P(
            'M 194 150 C 188 118 226 104 242 134 C 244 160 206 172 194 150 Z',
            '#FBE58E',
            F('M 219 112 C 230 128 230 148 219 164 C 208 148 208 128 219 112 Z', INK) +
              F(circ(213, 129, 4.5), '#FFFFFF'),
          ) + L('M 184 136 C 194 106 232 98 248 126', INK, 6),
        )
      );
    },
  },
  {
    id: 'leopard',
    name: 'Leopard Hood',
    theme: 'leopard',
    frame: '78 40 444 334',
    color: '#EEF2F8',
    fit: 'hood',
    draw: ({ color }) =>
      both(
        P(
          'M 118 196 C 90 162 88 108 122 82 C 160 56 212 76 226 116 Z',
          color,
          F('M 130 172 C 112 148 112 118 134 102 C 160 86 190 100 200 122 Z', '#F2B8C6') +
            L('M 140 164 L 146 138 M 160 146 L 164 120', '#FFFDF6', 7),
        ),
      ) +
      P(
        WOLF,
        color,
        F(
          'M 134 366 C 122 300 116 204 300 168 C 484 204 478 300 466 366 C 452 342 446 322 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 322 148 342 134 366 Z',
          dk(color, 0.2),
        ) +
          F('M 424 112 C 500 164 512 270 484 360 H 530 V 100 Z', dk(color, 0.09)) +
          rosettes('#69758C', [
            [300, 116, 0, 1.3],
            [250, 126, 60, 1.15],
            [350, 126, 200, 1.15],
            [204, 148, 120, 1.25],
            [396, 148, 300, 1.25],
            [160, 186, 30, 1.2],
            [440, 186, 250, 1.2],
            [130, 236, 160, 1.15],
            [470, 236, 20, 1.15],
            [122, 286, 90, 1],
            [478, 286, 220, 1],
            [128, 326, 10, 0.8],
            [472, 326, 130, 0.8],
          ]),
      ) +
      // A sleepy, happy face over her fringe.
      both(L('M 232 164 Q 246 178 262 166', INK, 5)) +
      P(
        'M 300 160 C 274 158 262 178 272 190 C 282 200 294 198 300 190 C 306 198 318 200 328 190 C 338 178 326 158 300 160 Z',
        '#FFFDF6',
      ) +
      P('M 288 160 H 312 Q 311 173 300 176 Q 289 173 288 160 Z', '#F08FA5', '', 3.6),
  },
  {
    id: 'crown-pinkP',
    name: 'Pink Crown',
    theme: 'pinkP',
    frame: '205 13 190 136',
    color: C.gold,
    fit: 'crown',
    draw: ({ color }) => crown(color, C.pink, F(HEART, C.coral)),
    pins:
      at(196, 186, 1.5, P(HEART, C.coral, '', 3), -14) +
      at(232, 154, 1.15, P(HEART, C.coral, '', 3.4), -8) +
      at(404, 186, 1.5, P(HEART, C.coral, '', 3), 14) +
      earrings(C.gold),
  },
  {
    id: 'crown-iceP',
    name: 'Ice Crown',
    theme: 'iceP',
    frame: '205 13 190 136',
    color: '#9CCDE4',
    fit: 'crown',
    draw: ({ color }) => crown(color, '#FFFFFF', FLAKE('#FFFFFF')),
    pins: at(198, 184, 1.7, FLAKE('#6FAACB')) + at(402, 184, 1.7, FLAKE('#6FAACB')) + earrings('#8FC1DC'),
  },
  {
    id: 'crown-fireP',
    name: 'Fire Crown',
    theme: 'fireP',
    frame: '205 13 190 136',
    color: C.gold,
    fit: 'crown',
    draw: ({ color }) => crown(color, '#D8483A', F(FLAME, '#D8483A')),
    pins:
      at(198, 182, 1.7, P(FLAME, C.gold, '', 2.4), -12) +
      at(402, 182, 1.7, P(FLAME, C.gold, '', 2.4), 12) +
      earrings(C.gold),
  },
  {
    id: 'crown-rainbowP',
    name: 'Rainbow Crown',
    theme: 'rainbowP',
    frame: '205 13 190 136',
    color: C.gold,
    fit: 'crown',
    draw: ({ color }) => crown(color, RAINBOW[3], F(HEART, RAINBOW[0])),
    pins: earrings(C.gold),
  },
  {
    id: 'crown-midnightP',
    name: 'Midnight Crown',
    theme: 'midnightP',
    frame: '205 13 190 136',
    color: C.lav,
    fit: 'crown',
    draw: ({ color }) => crown(color, C.gold, F(MOON, '#FFF6D8')),
    pins:
      [
        [190, 196, 1.5, -10],
        [226, 156, 1.1, 0],
        [410, 196, 1.5, 10],
        [374, 156, 1.1, 0],
      ]
        .map(([x, y, s, a]) => at(x, y, s, P(STAR(10, 0.52), C.gold, '', 2.4), a))
        .join('') + earrings(C.gold),
  },
  {
    id: 'crown-oceanP',
    name: 'Ocean Crown',
    theme: 'oceanP',
    frame: '205 13 190 136',
    color: '#5FB3C4',
    fit: 'crown',
    draw: ({ color }) => crown(color, C.cream, F(WAVE, '#FFFFFF')),
    pins:
      at(196, 186, 1.6, P(STAR(11, 0.55), C.coral, '', 2.4), -12) +
      at(404, 186, 1.6, P(STAR(11, 0.55), C.coral, '', 2.4), 12) +
      earrings(C.cream),
  },
];
