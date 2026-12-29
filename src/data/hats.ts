import { C, INK, RAINBOW, dk, lt } from '../art/palette';
import { F, L, P, at, both, circ, ellipse } from '../art/ink';
import { HEART, STAR, MOON, SHELL, SKULL, FLAKE, FLAME, WAVE, FLOWER, ROSE } from '../art/motifs';
import type { Item } from '../types';

// Drawn at the head's size: eyes at y 286, fringe down to 243. `fit` is how the
// hair makes room; see art/hair.ts.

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
        'M 214 158 C 232 110 240 50 296 20 C 334 2 390 20 408 52 C 384 44 366 54 366 76 C 366 106 378 132 388 158 Z',
        color,
        F('M 340 0 C 330 60 344 120 352 170 H 420 V 0 Z', dk(color)),
      ) +
      P('M 216 150 C 222 134 226 124 228 112 C 270 128 330 128 370 112 C 374 128 380 140 386 152 Z', C.coral) +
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
