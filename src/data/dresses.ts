import { C, INK, RAINBOW, bandsFor, dk, lt } from '../art/palette';
import { F, L, P, at, both, circ, drape, flare, spread } from '../art/ink';
import { HEART, STAR, MOON, BOLT, PAW, SHELL, SKULL, skullFlat, FLAKE, FLAME, WAVE, FLOWER, bone } from '../art/motifs';
import {
  bellL,
  overL,
  overS,
  stripesS,
  loose,
  scallops,
  HEMS,
  sheen,
  gown,
  hoodie,
  tier,
  baggyShorts,
} from '../art/garments';
import type { Item } from '../types';

// Drawn at the body's size: shoulders at y 377. Each brings its own sleeves, and
// `legs` are its stockings.

const OWN_PINK = '#F6B4C2';
const puffCloud = (x: number, y: number, s: number) =>
  at(x, y, s, F('M -48 14 C -58 -10 -28 -20 -20 -10 C -14 -36 18 -34 22 -10 C 42 -22 58 0 46 14 Z', '#FFFDF6'));

export const DRESSES: Item[] = [
  { id: 'none', name: 'No Dress', color: C.pink },
  {
    id: 'witch',
    name: 'Witch Dress',
    theme: 'witch',
    color: '#7F6299',
    hand: 'overLong',
    legs: () => [C.cream, C.black],
    draw: ({ color, skin }) =>
      drape(
        P(
          flare(HEMS.witch, 372, 512, 0.2),
          color,
          sheen +
            spread(
              MOON,
              '#F8DE98',
              [
                [266, 448, -10],
                [352, 478, 10],
                [246, 494, 0, 0.8],
              ],
              1,
            ) +
            spread(STAR(9), '#F8DE98', [
              [314, 448, 8],
              [298, 494, 0, 0.9],
              [334, 506, 0, 0.6],
            ]),
        ),
      ) +
      overL(skin, color, C.coral) +
      P('M 258 374 Q 300 398 342 374 L 352 392 L 328 404 L 300 396 L 272 404 L 248 392 Z', C.cream) +
      at(300, 402, 1, P(circ(0, 0, 8), C.gold, '', 3.5)),
  },
  {
    id: 'fairy',
    name: 'Fairy Dress',
    theme: 'fairy',
    color: C.sage,
    hand: 'overShort',
    draw: ({ color, skin }) =>
      drape(
        [
          [204, -42],
          [396, 42],
          [236, -24],
          [364, 24],
          [268, -10],
          [332, 10],
          [300, 0],
        ]
          .map(
            ([x, r], i) =>
              `<g transform="translate(${300 + (x - 300) * 0.7} 440) rotate(${-r * 0.95})">${P('M 0 0 C -30 30 -26 66 0 92 C 26 66 30 30 0 0 Z', Math.abs(x - 300) % 64 ? lt(color, 0.22) : color, L('M 0 10 V 84', dk(color, 0.35), 3))}</g>`,
          )
          .join('') +
          P(
            'M 262 376 L 338 376 C 344 400 358 424 374 448 Q 300 472 226 448 C 242 424 256 400 262 376 Z',
            color,
            F('M 330 370 H 370 V 470 H 346 Z', dk(color)),
          ),
        372,
        1.2,
        1.22,
      ) +
      overS(skin, lt(color, 0.3), '#F6DCE6') +
      at(300, 418, 1.3, FLOWER(C.cream, C.gold)),
  },
  {
    id: 'cat',
    name: 'Kitty Dress',
    theme: 'cat',
    color: C.black,
    hand: 'overLong',
    legs: () => [C.cream, C.pink],
    draw: ({ color, skin }) =>
      drape(
        loose(color, '', { long: true, band: lt(color, 0.14) }) +
          L('M 262 510 L 270 482 H 330 L 338 510', lt(color, 0.35), 3.5),
      ) +
      overL(skin, color, lt(color, 0.14)) +
      at(300, 440, 2.2, F(PAW, C.pink)) +
      P('M 250 372 Q 300 402 350 372 L 340 396 Q 300 416 260 396 Z', lt(color, 0.14)),
  },
  {
    id: 'dog',
    name: 'Puppy Dress',
    theme: 'dog',
    color: '#A9714B',
    hand: 'overLong',
    legs: () => [C.cream, C.coral],
    draw: ({ color, skin }) => hoodie(skin, color, C.cream, at(300, 452, 1.35, bone(C.cream))),
  },
  {
    id: 'gothic',
    name: 'Gothic Gown',
    theme: 'gothic',
    color: '#463A44',
    hand: 'overLong',
    legs: () => [C.cream, '#463A44'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        long: true,
        trim: '#C8453F',
        sash: '#C8453F',
        sleeve: lt(color, 0.12),
        inside:
          F('M 160 500 C 240 530 360 530 440 500 V 550 H 160 Z', '#C8453F') +
          [
            [262, 452, -10],
            [318, 458, 8],
            [232, 496, -8, 0.9],
            [288, 500, 0, 0.9],
            [346, 498, 10, 0.9],
          ]
            .map(([x, y, a, k = 1]) => at(x, y, 1.05 * k, skullFlat(C.cream, color), a))
            .join(''),
      }) + at(300, 392, 1.05, SKULL()),
  },
  {
    id: 'mermaid',
    name: 'Mermaid Gown',
    theme: 'mermaid',
    color: '#7FBFA8',
    hand: 'overShort',
    draw: ({ color, skin }) =>
      drape(
        P(
          flare(HEMS.mermaid, 372, 520, 0.14),
          color,
          scallops(424, 6, dk(color, 0.4)) +
            F('M 160 484 C 240 506 360 506 440 484 V 540 H 160 Z', lt(color, 0.35)) +
            F('M 340 372 C 356 430 372 470 372 540 H 440 V 372 Z', INK, 0.12),
        ) +
          L('M 218 488 C 260 502 340 502 382 488', INK, 4) +
          L('M 236 500 L 226 514 M 270 504 L 266 516 M 330 504 L 334 516 M 364 500 L 374 514', dk(color, 0.4), 3),
        372,
        1.15,
        1.2,
      ) +
      overS(skin, lt(color, 0.4), C.pink) +
      both(
        at(280, 396, 1.55, P(SHELL, C.pink, L('M 0 8 L -6 -6 M 0 8 V -8 M 0 8 L 6 -6', dk(C.pink, 0.35), 1.6), 2.6)),
      ),
  },
  {
    id: 'unicorn',
    name: 'Unicorn Dress',
    theme: 'unicorn',
    color: C.lav,
    hand: 'overLong',
    draw: ({ color, skin }) =>
      hoodie(
        skin,
        color,
        undefined,
        at(
          300,
          468,
          1,
          [0, 1, 2, 3, 4]
            .map((i) => L(`M ${-38 + i * 7} 0 A ${38 - i * 7} ${36 - i * 7} 0 0 1 ${38 - i * 7} 0`, RAINBOW[i], 7.4))
            .join('') +
            puffCloud(-34, 4, 0.38) +
            puffCloud(34, 4, 0.38),
        ),
      ),
  },
  {
    id: 'ballerina',
    name: 'Ballet Dress',
    theme: 'ballerina',
    color: '#F4A9B8',
    hand: 'overShort',
    draw: ({ color, skin }) =>
      drape(tier(502, 118, lt(color, 0.35)) + tier(486, 106, lt(color, 0.15)) + tier(472, 92, color), 440, 1.3, 1.5) +
      overS(skin, lt(color, 0.4), C.cream) +
      P(
        'M 262 378 L 280 392 Q 300 402 320 392 L 338 378 L 344 456 Q 300 470 256 456 Z',
        color,
        F('M 326 370 H 360 V 470 H 332 Z', dk(color)),
      ) +
      L('M 278 398 L 322 440 M 322 398 L 278 440', C.cream, 6) +
      P('M 254 446 Q 300 460 346 446 L 348 460 Q 300 474 252 460 Z', C.gold),
  },
  {
    id: 'hero',
    name: 'Hero Outfit',
    theme: 'hero',
    color: C.red,
    hand: 'short',
    draw: ({ color, skin }) =>
      baggyShorts(C.blue) +
      stripesS(skin, C.cream, color) +
      loose(color, '', { band: C.blue }) +
      at(
        300,
        428,
        1,
        P(circ(0, 0, 22), C.gold) + at(0, 0, 1.25, F(BOLT, C.cream)) + at(0, 0, 1.25, L(BOLT, INK, 2.6)),
      ) +
      P('M 250 376 C 280 394 320 394 350 376 L 342 394 Q 300 410 258 394 Z', C.gold),
  },
  {
    id: 'bunny',
    name: 'Bunny Outfit',
    theme: 'bunny',
    color: C.sage,
    hand: 'long',
    draw: ({ color, skin }) =>
      drape(
        P(
          'M 250 460 H 350 L 384 510 Q 358 526 340 514 Q 320 530 300 516 Q 280 530 260 514 Q 242 526 216 510 Z',
          C.coral,
          F('M 340 450 H 380 V 540 H 344 Z', dk(C.coral)),
        ),
        450,
        1.4,
        1.5,
      ) +
      bellL(skin, color, C.cream) +
      loose(color, '', { band: C.cream }) +
      at(
        300,
        428,
        1.35,
        P('M -9 -8 C -2 -13 6 -12 10 -8 C 10 4 4 16 0 24 C -5 16 -10 4 -9 -8 Z', '#EE8A4A', '', 3) +
          L('M 0 -11 V -21 M -1 -11 L -8 -19 M 1 -11 L 8 -19', '#4F6B42', 4),
      ) +
      P('M 250 374 Q 300 402 350 374 L 340 396 Q 300 414 260 396 Z', '#FFF6EE'),
  },
  {
    id: 'gown-pinkP',
    name: 'Pink Gown',
    theme: 'pinkP',
    color: C.pink,
    hand: 'overShort',
    legs: () => ['#FFF6EA', C.coral],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        trim: C.cream,
        seams: true,
        inside: spread(
          HEART,
          C.cream,
          [
            [268, 440, -8],
            [318, 466, 6],
            [250, 492, -6],
            [356, 496, 8],
            [300, 408, 0, 0.8],
          ],
          1.05,
        ),
      }),
  },
  {
    id: 'gown-iceP',
    name: 'Ice Gown',
    theme: 'iceP',
    color: '#A9D3E6',
    hand: 'overLong',
    legs: () => ['#FFFFFF', '#A9D3E6'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        long: true,
        trim: '#FFFFFF',
        hem: 'spike',
        sash: '#FFFFFF',
        sleeve: '#DDEFF7',
        inside:
          F('M 284 410 L 262 550 H 338 L 316 410 Z', '#DDEFF7') +
          [
            [240, 470],
            [362, 474],
            [222, 504, 0, 0.8],
            [380, 506, 0, 0.8],
          ]
            .map(([x, y, a = 0, k = 1]) => at(x, y, k, FLAKE('#FFFFFF'), a))
            .join('') +
          at(300, 462, 1.1, FLAKE('#6FAACB')) +
          at(300, 500, 0.9, FLAKE('#6FAACB')),
      }),
  },
  {
    id: 'gown-fireP',
    name: 'Fire Gown',
    theme: 'fireP',
    color: '#E9774B',
    hand: 'overShort',
    legs: () => [C.cream, C.coral],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        trim: C.gold,
        hem: 'flame',
        sleeve: '#F2A65A',
        inside:
          F(
            'M 160 540 V 500 C 200 480 214 490 222 470 C 236 496 252 494 262 474 C 276 500 288 494 300 470 C 312 494 324 500 338 474 C 348 494 364 496 378 470 C 386 490 400 480 440 500 V 550 Z',
            C.gold,
          ) +
          at(262, 446, 1, F(FLAME, C.gold)) +
          at(320, 450, 1.1, F(FLAME, C.gold)),
      }),
  },
  {
    id: 'gown-rainbowP',
    name: 'Rainbow Gown',
    theme: 'rainbowP',
    color: OWN_PINK,
    hand: 'overShort',
    legs: () => [C.cream, RAINBOW[3]],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        trim: RAINBOW[0],
        sleeve: C.cream,
        inside: bandsFor(color, OWN_PINK)
          .map((c, i) => F(`M 170 ${430 + i * 20} Q 300 ${452 + i * 20} 430 ${430 + i * 20} V 560 H 170 Z`, c))
          .join(''),
      }),
  },
  {
    id: 'gown-midnightP',
    name: 'Midnight Gown',
    theme: 'midnightP',
    color: '#3D3A5E',
    hand: 'overLong',
    legs: () => ['#E4DDF2', '#6D68A6'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        long: true,
        trim: C.gold,
        hem: 'round',
        sleeve: C.lav,
        inside:
          F('M 170 496 Q 300 536 430 496 V 560 H 170 Z', C.lav) +
          spread(
            MOON,
            '#F6E7B8',
            [
              [262, 452, -10],
              [348, 470, 10],
            ],
            1.1,
          ) +
          spread(STAR(9), '#F6E7B8', [
            [306, 446],
            [234, 488, 0, 0.8],
            [300, 486, 10, 0.9],
            [372, 496, 0, 0.6],
          ]),
      }),
  },
  {
    id: 'gown-oceanP',
    name: 'Ocean Gown',
    theme: 'oceanP',
    color: '#4E97BE',
    hand: 'overShort',
    draw: ({ color, skin }) =>
      gown(skin, color, {
        trim: '#7CBBD6',
        hem: 'scallop',
        sash: C.cream,
        sleeve: '#DDF0F4',
        inside:
          F('M 140 560 V 486 q 20 -20 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 V 560 Z', '#7CBBD6') +
          F('M 140 560 V 510 q 20 -18 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 V 560 Z', '#DDF0F4') +
          at(262, 450, 1.1, F(WAVE, '#DDF0F4')) +
          at(326, 452, 1.1, F(WAVE, '#DDF0F4')),
      }) + [276, 288, 300, 312, 324].map((x, i) => P(circ(x, 378 + [0, 5, 7, 5, 0][i], 6), C.cream, '', 2.6)).join(''),
  },
];
