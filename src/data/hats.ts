import { C, INK, RAINBOW, dk, lt } from '../art/palette';
import { F, L, P, at, both, circ, ellipse } from '../art/ink';
import {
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

const wolfEar = (c: string) =>
  P(
    'M 122 216 C 102 150 104 84 128 34 C 148 48 164 58 176 74 L 178 62 C 202 78 222 96 236 116 C 180 130 142 168 122 216 Z',
    c,
    F('M 142 160 C 132 118 134 88 142 66 C 168 82 190 100 202 120 C 178 130 156 144 142 160 Z', '#C98A94') +
      F('M 142 164 L 150 128 L 158 148 L 168 124 L 174 140 L 190 122 L 204 122 L 150 176 Z', lt(c, 0.45)),
  );
const WOLF =
  'M 134 366 L 124 340 L 104 344 L 110 316 L 90 308 L 104 284 L 92 262 L 110 246 C 118 140 206 92 300 92 C 394 92 482 140 490 246 L 508 262 L 496 284 L 510 308 L 490 316 L 496 344 L 476 340 L 466 366 C 452 342 446 322 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 322 148 342 134 366 Z';

/** The pharaoh's deep blue. */
const LAPIS = '#3F6FB0';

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
    name: 'Pharaoh Crown',
    theme: 'pharaoh',
    frame: '72 78 456 350',
    color: C.gold,
    fit: 'hood',
    draw: ({ color }) =>
      both(
        P(
          'M 126 318 C 108 344 100 382 104 420 H 170 C 176 384 172 348 158 314 Z',
          color,
          L('M 90 346 H 190 M 90 374 H 190 M 90 402 H 190', LAPIS, 11),
        ),
      ) +
      P(
        'M 136 344 C 96 336 78 300 92 250 C 108 150 200 92 300 92 C 400 92 492 150 508 250 C 522 300 504 336 464 344 C 452 330 446 314 446 292 C 446 214 390 187 300 187 C 210 187 154 214 154 292 C 154 314 148 330 136 344 Z',
        color,
        [176, 202, 228]
          .map((r) => L(`M ${300 - r} 350 V 292 A ${r} ${r - 41} 0 0 1 ${300 + r} 292 V 350`, LAPIS, 11))
          .join('') + F('M 440 110 C 506 170 512 270 484 350 H 530 V 100 Z', INK, 0.12),
      ) +
      L('M 156 256 C 170 208 226 178 300 178 C 374 178 430 208 444 256', INK, 25) +
      L('M 156 256 C 170 208 226 178 300 178 C 374 178 430 208 444 256', '#F7CE62', 16) +
      at(
        300,
        158,
        1.35,
        P(
          'M -6 16 C -5 6 -15 2 -15 -10 C -15 -24 -7 -30 0 -30 C 7 -30 15 -24 15 -10 C 15 2 5 6 6 16 Z',
          '#4DB6AC',
          F('M -5 20 V -8 H 5 V 20 Z', C.gold) + L('M -5 -4 H 5 M -5 3 H 5 M -5 10 H 5', INK, 1.8),
          3.4,
        ) +
          F(circ(-5, -18, 2.4) + circ(5, -18, 2.4), INK) +
          L('M -3 -12 Q 0 -9 3 -12', INK, 2),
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
