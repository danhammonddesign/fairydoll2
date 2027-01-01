import { C, INK, RAINBOW, against, bandsFor, dk, lt } from '../art/palette';
import { F, L, P, at, both, circ, drape, flare, spread } from '../art/ink';
import {
  braid,
  rosettes,
  blossom,
  CLOUD,
  IVY,
  ROSE,
  POMPOM,
  diamonds,
  CALAVERA,
  TEMPLE_CAT,
  FULL_MOON,
  plaid,
  BAT,
  PATCH,
  RIBS,
  STITCH,
  HEART,
  STAR,
  MOON,
  BOLT,
  PAW,
  SHELL,
  SKULL,
  skullFlat,
  FLAKE,
  FLAME,
  WAVE,
  FLOWER,
  PLANET,
  SMILE,
  bone,
  bow,
  checks,
} from '../art/motifs';
import {
  epaulettes,
  kimono,
  collar,
  shingles,
  treeDress,
  jesterSkirt,
  ruff,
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
  baggy,
  baggyShorts,
  band,
  sunCollar,
  snug,
  bellS,
  bangles,
  panel,
  NILE,
  fur,
} from '../art/garments';
import type { Item } from '../types';

// Drawn at the body's size: shoulders at y 377. Each brings its own sleeves, and
// `legs` are its stockings.

const OWN_PINK = '#F6B4C2';
const puffCloud = (x: number, y: number, s: number) =>
  at(x, y, s, F('M -48 14 C -58 -10 -28 -20 -20 -10 C -14 -36 18 -34 22 -10 C 42 -22 58 0 46 14 Z', '#FFFDF6'));

/** A spider's web, spreading down from her waist. */
const WEB = L(
  'M 300 380 V 540 M 300 380 L 240 540 M 300 380 L 360 540 M 300 380 L 190 510 M 300 380 L 410 510 M 236 452 Q 252 470 270 462 Q 286 476 300 466 Q 314 476 330 462 Q 348 470 364 452 M 216 478 Q 236 500 258 492 Q 280 508 300 496 Q 320 508 342 492 Q 364 500 384 478',
  '#CDB1DF',
  3,
);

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
              `<g transform="translate(${300 + (x - 300) * 0.7} 440) rotate(${-r * 0.95}) scale(1 ${1.2 - Math.abs(r) / 180})">${P('M 0 0 C -30 30 -26 66 0 92 C 26 66 30 30 0 0 Z', Math.abs(x - 300) % 64 ? lt(color, 0.22) : color, L('M 0 10 V 84', dk(color, 0.35), 3))}</g>`,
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
    hem: 'short',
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
    id: 'pharaoh',
    name: 'Nile Gown',
    theme: 'pharaoh',
    color: NILE.linen,
    hand: 'overShort',
    draw: ({ color, skin }) =>
      drape(
        // Two long drapes that part in the middle, over a darker lining.
        P(flare(HEMS.round, 372, 512, 0.1), dk(color, 0.2)) +
          P(
            flare(
              'M 270 372 H 330 C 350 420 398 470 414 516 Q 384 534 344 524 C 338 490 326 452 312 420 H 288 C 274 452 262 490 256 524 Q 216 534 186 516 C 202 470 250 420 270 372 Z',
              372,
              512,
              0.2,
            ),
            color,
            sheen +
              both(L('M 262 420 C 250 456 230 490 204 526 M 276 424 C 264 460 252 494 240 530', dk(color, 0.17), 4)) +
              L('M 262 384 L 330 410 M 258 396 L 312 418 M 270 376 L 340 402', dk(color, 0.17), 3.5),
          ) +
          panel(NILE.black, NILE.gold) +
          at(300, 454, 0.72, L('M 0 -18 q 9 5 0 10 t 0 10 t 0 10 t 0 8', NILE.gold, 5)) +
          at(300, 490, 0.8, F(TEMPLE_CAT, NILE.gold)) +
          P(
            'M 256 410 Q 300 422 344 410 L 350 430 Q 300 444 250 430 Z',
            NILE.black,
            L('M 262 404 L 256 440 M 278 408 L 274 444 M 322 408 L 326 444 M 338 404 L 344 440', NILE.gold, 6),
          ),
      ) +
      bangles(skin, NILE.gold, NILE.teal, true) +
      sunCollar([NILE.teal, NILE.linen, NILE.coral, NILE.teal, NILE.black]) +
      at(300, 443, 1, P(circ(0, 0, 17, 12), NILE.gold, '', 3.8) + P(circ(0, 0, 10, 6.5), NILE.teal, '', 2.6)),
  },
  {
    id: 'anubis',
    name: 'Jackal Gown',
    theme: 'anubis',
    color: NILE.linen,
    hand: 'overShort',
    draw: ({ color, skin }) =>
      drape(
        P(flare(HEMS.round, 372, 512, 0.14), dk(color, 0.2)) +
          // Wrapped over to one side.
          P(
            flare('M 270 372 L 300 372 L 292 508 Q 240 520 194 500 C 206 466 250 420 270 372 Z', 372, 512, 0.2),
            color,
            L('M 262 420 C 250 456 232 486 210 510', dk(color, 0.17), 4),
          ) +
          P(
            flare(
              'M 280 372 H 330 C 350 420 398 470 412 520 Q 378 540 344 524 C 316 512 296 486 288 452 Z',
              372,
              512,
              0.2,
            ),
            color,
            sheen +
              L('M 304 424 C 320 462 346 494 384 516 M 324 420 C 338 450 360 478 396 500', dk(color, 0.17), 4) +
              L('M 280 390 L 340 402 M 280 404 L 340 414', dk(color, 0.17), 3.5),
          ) +
          panel('#F6C65B', '#F6C65B', 286) +
          at(287, 452, 0.85, F(HEART, NILE.coral)) +
          at(286, 473, 0.62, L('M 0 0 C -13 -12 -8 -23 0 -23 C 8 -23 13 -12 0 0 V 17 M -11 3 H 11', NILE.black, 6)) +
          at(286, 498, 0.72, F(TEMPLE_CAT, NILE.black)) +
          P('M 256 410 Q 300 422 344 410 L 348 424 Q 300 438 252 424 Z', NILE.coral),
      ) +
      bangles(skin, '#F6C65B', '#F6C65B', true) +
      sunCollar([NILE.mint, NILE.coral], '#F6C65B'),
  },
  {
    id: 'astro',
    name: 'Space Suit',
    theme: 'astro',
    color: '#F4F6FA',
    hem: 'slouch',
    hand: 'long',
    draw: ({ color, skin, shoes }) =>
      baggy(color, '', { shoes, cuff: '#9DB0CC' }) +
      bellL(skin, color, C.coral) +
      loose(color, L('M 268 380 C 262 420 250 450 236 480 M 332 380 C 338 420 350 450 364 480', C.coral, 6), {
        band: '#9DB0CC',
      }) +
      P(
        'M 268 418 H 332 Q 338 418 338 424 V 452 Q 338 458 332 458 H 268 Q 262 458 262 452 V 424 Q 262 418 268 418 Z',
        '#5E7FB0',
      ) +
      P(circ(276, 432, 5), C.coral, '', 2.6) +
      P(circ(292, 432, 5), C.gold, '', 2.6) +
      P(circ(276, 447, 5), '#8CCDB6', '', 2.6) +
      P(circ(292, 447, 5), C.cream, '', 2.6) +
      at(318, 438, 0.85, PLANET(C.lav)) +
      P('M 246 372 Q 300 404 354 372 L 346 396 Q 300 418 254 396 Z', '#9DB0CC'),
  },
  {
    id: 'skater',
    name: 'Skater Dress',
    theme: 'skater',
    color: '#4DB6AC',
    hand: 'overShort',
    legs: () => [C.cream, C.coral],
    draw: ({ color, skin }) =>
      drape(
        loose(
          color,
          F('M 160 482 Q 300 510 440 482 V 550 H 160 Z', C.cream) +
            // Follows the curve of the hem.
            [...Array(22)]
              .map((_, i) => {
                const x = 190 + i * 11;
                const y = 496 - ((x - 300) / 110) ** 2 * 14;
                return checks(x, y + (i % 2) * 11, 1, 3, 11, INK);
              })
              .join(''),
          { long: true },
        ),
      ) +
      overS(skin, C.cream, color) +
      at(300, 436, 1.9, SMILE()) +
      P('M 252 374 Q 300 404 348 374 L 340 392 Q 300 412 260 392 Z', C.cream),
  },
  {
    id: 'snow',
    name: 'Snow Suit',
    theme: 'snow',
    color: '#8E6CB8',
    hem: 'slouch',
    hand: 'long',
    draw: ({ color, skin, shoes }) =>
      baggy(
        color,
        spread(STAR(7, 0.4, 6), C.cream, [
          [226, 503],
          [374, 503],
        ]),
        { shoes, cuff: '#58ABA2' },
      ) +
      bellL(skin, lt(color, 0.32), '#58ABA2') +
      loose(
        color,
        F('M 180 430 L 260 446 L 300 424 L 340 446 L 420 430 V 456 L 340 472 L 300 450 L 260 472 L 180 456 Z', C.gold) +
          F(
            'M 180 418 L 260 434 L 300 412 L 340 434 L 420 418 V 430 L 340 446 L 300 424 L 260 446 L 180 430 Z',
            '#EE7FA4',
          ),
      ) +
      L('M 300 396 V 484', INK, 4.5) +
      P('M 295 412 H 305 V 428 H 295 Z', C.cream, '', 3) +
      band('#4A4042', at(300, 462, 1, P('M -9 -9 h 18 v 18 h -18 Z', C.gold, '', 3.5))) +
      fur(C.cream),
  },
  {
    id: 'gothgirl',
    name: 'Lace Dress',
    theme: 'gothgirl',
    color: C.black,
    hand: 'overShort',
    legs: () => ['#4A4042', '#8E6CB8'],
    draw: ({ color, skin }) =>
      drape(
        P(flare(HEMS.scallop, 372, 512, 0.26), C.cream) +
          at(0, -14, 1, P(flare(HEMS.scallop, 372, 512, 0.22), '#8E6CB8', sheen)) +
          at(0, -30, 1, P(flare(HEMS.scallop, 372, 512, 0.14), color, sheen + WEB)),
      ) +
      overS(skin, color, '#8E6CB8') +
      P('M 268 384 H 332 L 336 440 Q 300 452 264 440 Z', '#8E6CB8', F('M 322 380 H 346 V 460 H 326 Z', INK, 0.14)) +
      L('M 286 398 L 314 410 L 286 422 L 314 434 M 314 398 L 286 410 L 314 422 L 286 434', C.cream, 3.5) +
      P('M 252 374 q 12 14 24 12 q 12 12 24 5 q 12 7 24 -5 q 12 2 24 -12 l -6 -8 q -42 26 -84 0 Z', C.cream) +
      at(300, 384, 0.55, bow(color)),
  },
  {
    id: 'zombie',
    name: 'Tattered Dress',
    theme: 'zombie',
    color: '#8797BE',
    hand: 'overShort',
    legs: () => [C.cream, '#A8CF98'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'flame',
        sash: '#77658C',
        sleeve: lt(color, 0.22),
        trim: '#A8CF98',
        inside:
          at(250, 474, 1.15, PATCH(C.pink), -14) +
          at(352, 490, 1.05, PATCH('#A8CF98'), 12) +
          at(302, 468, 1.05, STITCH(), 80) +
          F('M 288 500 Q 300 492 316 500 Q 306 510 290 508 Z', dk(color, 0.45)),
      }) + at(300, 393, 0.8, STITCH(), -12),
  },
  {
    id: 'skeleton',
    name: 'Bones Dress',
    theme: 'skeleton',
    color: C.black,
    hand: 'overLong',
    legs: () => [C.black, C.cream],
    draw: ({ color, skin }) =>
      hoodie(skin, color, C.cream, at(300, 438, 1.05, RIBS('#FFF8EE')) + at(300, 484, 0.6, bone('#FFF8EE'))),
  },
  {
    id: 'vampire',
    name: 'Vampire Gown',
    theme: 'vampire',
    color: '#A82C42',
    hand: 'overLong',
    legs: () => ['#4A3A4C'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'witch',
        long: true,
        sash: '#3B3233',
        sleeve: '#4A3A4C',
        trim: color,
        inside:
          F('M 276 410 H 324 L 346 540 H 254 Z', '#4A3A4C') +
          spread(BAT, '#4A3A4C', [
            [224, 484, -10, 0.7],
            [378, 484, 10, 0.7],
          ]) +
          spread(HEART, color, [
            [300, 448, 0, 0.8],
            [300, 474, 0, 0.95],
            [300, 502, 0, 1.1],
          ]),
      }) +
      P('M 246 370 L 300 398 L 354 370 L 362 392 L 326 402 L 300 424 L 274 402 L 238 392 Z', '#3B3233') +
      at(300, 406, 0.9, P(HEART, '#F0617A', '', 3)),
  },
  {
    id: 'dracula',
    name: 'Dracula Suit',
    theme: 'dracula',
    color: C.black,
    hem: 'slouch',
    hand: 'long',
    draw: ({ color, skin, shoes }) =>
      baggy(color, L('M 224 486 C 206 520 200 540 196 580 M 376 486 C 394 520 400 540 404 580', '#C8343F', 6), {
        shoes,
      }) +
      bellL(skin, color, C.cream) +
      loose(
        color,
        F('M 270 370 H 330 L 348 500 H 252 Z', '#C8343F') +
          F('M 280 370 H 320 L 300 438 Z', C.cream) +
          L('M 270 377 L 300 438 L 330 377 M 262 418 L 246 500 M 338 418 L 354 500', INK, 3.5),
      ) +
      F(circ(300, 452, 3.6) + circ(300, 470, 3.6), C.gold) +
      at(300, 390, 0.62, bow(C.black)) +
      both(P('M 256 372 L 270 370 L 292 396 L 268 416 Z', color)) +
      at(300, 424, 0.62, P(STAR(13, 0.7, 8), C.gold, '', 4) + F(circ(0, 0, 5), '#C8343F')),
  },
  {
    id: 'werewolf',
    name: 'Howl Dress',
    theme: 'werewolf',
    color: '#C94B48',
    hand: 'overLong',
    legs: () => ['#8B7F88'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'witch',
        long: true,
        sash: '#5B4C57',
        sleeve: color,
        trim: '#A79CA4',
        inside: plaid('#4A3338'),
      }) +
      fur('#A79CA4') +
      at(300, 446, 1.05, FULL_MOON()),
  },
  {
    id: 'sugar',
    name: 'Fiesta Dress',
    theme: 'sugar',
    color: C.black,
    hem: 'leggings',
    hand: 'short',
    legs: () => [C.cream, C.black],
    draw: ({ color, skin }) =>
      // Short and full, to show off her stripy leggings.
      snug(C.cream, '', C.black) +
      bellS(skin, color, '#3FB5AC') +
      `<g transform="translate(0 44.6) scale(1 0.88)">` +
      P(
        'M 236 450 H 364 C 378 466 392 482 402 494 Q 386 514 367 500 Q 350 517 333 504 Q 316 520 300 505 Q 284 520 267 504 Q 250 517 233 500 Q 214 514 198 494 C 208 482 222 466 236 450 Z',
        '#E8487F',
        L(
          'M 244 478 L 234 506 M 272 484 L 267 512 M 300 486 V 514 M 328 484 L 333 512 M 356 478 L 366 506',
          dk('#E8487F', 0.3),
          3,
        ),
      ) +
      loose(
        color,
        F('M 200 464 Q 300 488 400 464 V 510 H 200 Z', '#3FB5AC') + L('M 200 464 Q 300 488 400 464', C.cream, 4),
      ) +
      both(
        at(250, 452, 0.72, FLOWER('#F6A32D', C.cream, false)) + F(circ(272, 420, 3) + circ(262, 434, 2.4), '#3FB5AC'),
      ) +
      P(
        'M 252 373 Q 300 398 348 373 L 366 398 Q 356 412 342 405 Q 332 419 317 411 Q 300 424 283 411 Q 268 419 258 405 Q 244 412 234 398 Z',
        '#E8487F',
        L('M 244 392 Q 300 420 356 392', C.cream, 3.5),
      ) +
      at(300, 440, 1.5, CALAVERA()) +
      '</g>',
  },
  {
    id: 'clown',
    name: 'Jester Dress',
    theme: 'clown',
    color: '#F27FB2',
    hand: 'overShort',
    hem: 'leggings',
    legs: () => [C.cream, C.black],
    draw: ({ color, skin }) =>
      // A short skirt, to show off her stripy leggings.
      snug(C.cream, '', C.black) +
      at(0, -2, 1, jesterSkirt(color)) +
      overS(skin, against(color), color) +
      P(
        'M 268 374 H 332 C 338 396 344 416 348 436 Q 300 448 252 436 C 256 416 262 396 268 374 Z',
        color,
        diamonds(against(color), 24, 32, 160, 366),
      ) +
      at(0, -16, 1, band(against(color), at(300, 460, 0.8, POMPOM(C.cream)))) +
      ruff(C.cream, color),
  },
  {
    id: 'dragon',
    name: 'Dragon Dress',
    theme: 'dragon',
    color: '#DB4A40',
    hand: 'overLong',
    legs: () => ['#F2B53F'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'scallop',
        long: true,
        sash: '#3FA58E',
        sleeve: color,
        trim: '#F2B53F',
        seams: true,
        inside:
          scallops(428, 6, dk(color, 0.3)) +
          // A dragon's gold tummy.
          P(
            'M 276 370 H 324 C 330 420 342 480 350 545 H 250 C 258 480 270 420 276 370 Z',
            '#F2B53F',
            L(
              'M 240 436 Q 300 448 360 436 M 240 458 Q 300 470 360 458 M 240 480 Q 300 492 360 480 M 240 502 Q 300 514 360 502',
              dk('#F2B53F', 0.3),
              3.5,
            ),
          ),
      }) +
      collar('#3FA58E') +
      at(300, 424, 1.15, CLOUD(C.cream)),
  },
  {
    id: 'ivy',
    name: 'Ivy Dress',
    theme: 'ivy',
    color: '#6FAE4E',
    hand: 'overShort',
    legs: () => ['#7A5B45'],
    draw: ({ color, skin }) =>
      drape(P(flare(HEMS.round, 372, 512, 0.1), '#3F6B34')) +
      shingles(
        [
          [544, 136, 8, 1.4],
          [517, 120, 7, 1.4],
          [488, 98, 6, 1.4],
          [458, 74, 5, 1.35],
        ],
        color,
      ) +
      overS(skin, '#5B9A48', color) +
      shingles(
        [
          [424, 40, 4, 1.15],
          [396, 46, 5, 1.1],
        ],
        color,
      ) +
      at(300, 448, 1.1, FLOWER('#B48AD0', C.gold)) +
      both(P(circ(272, 452, 5.5), '#8E5FC0', '', 2.8)),
  },
  {
    id: 'bride',
    name: 'Monster Gown',
    theme: 'bride',
    color: '#F6F1E7',
    hand: 'overLong',
    legs: () => ['#CFE3BE'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'witch',
        long: true,
        sash: '#A83A52',
        sleeve: color,
        trim: dk(color, 0.2),
        inside: L(
          'M 240 390 L 360 380 M 236 400 L 364 398 M 220 446 L 390 462 M 200 474 L 350 490 M 260 508 L 410 488',
          dk(color, 0.3),
          3,
        ),
      }) +
      at(248, 474, 0.95, STITCH(INK, 3), -24) +
      at(352, 500, 1, STITCH(INK, 3), 18) +
      at(300, 430, 1.25, ROSE('#5B4C57')) +
      both(at(277, 432, 0.7, IVY('#7E9A78', 3.4), 70)),
  },
  {
    id: 'kimono',
    name: 'Flower Kimono',
    theme: 'kimono',
    color: '#EE7F9B',
    hand: 'overLong',
    legs: () => ['#FFF6EA'],
    draw: ({ color, skin }) =>
      kimono(skin, color, {
        trim: '#7A4E8F',
        obi: '#F2C35B',
        bead: P(circ(0, 0, 6.5), '#D9574C', '', 3),
        print:
          at(226, 512, 1.25, blossom('#FFF1F4')) +
          at(250, 484, 0.75, blossom('#FFD98C'), 20) +
          at(316, 494, 1.15, blossom('#FFF1F4'), 30) +
          at(352, 518, 1.3, blossom('#FFD98C'), 10) +
          at(348, 476, 0.8, blossom('#FFF1F4'), 50) +
          at(296, 520, 0.8, blossom('#FFD98C')),
        sleevePrint: at(182, 520, 1.05, blossom('#FFF1F4'), 12) + at(212, 506, 0.6, blossom('#FFD98C')),
      }),
  },
  {
    id: 'nutcracker',
    name: 'Soldier Dress',
    theme: 'nutcracker',
    color: '#D0433F',
    hand: 'overLong',
    legs: () => ['#FFFDF6'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'round',
        long: true,
        sash: '#FFFDF6',
        sleeve: color,
        trim: '#3A4E86',
        seams: true,
        inside:
          F('M 160 494 Q 300 536 440 494 V 560 H 160 Z', '#3A4E86') +
          L('M 160 492 Q 300 534 440 492', C.gold, 7) +
          braid([438, 458, 478], C.gold, 32),
      }) +
      P('M 288 401 H 312 V 425 H 288 Z', C.gold, F('M 295 408 H 305 V 418 H 295 Z', dk(C.gold, 0.4)), 3.6) +
      epaulettes() +
      collar('#3A4E86') +
      L('M 262 392 Q 300 410 338 392', C.gold, 4),
  },
  {
    id: 'lizard',
    name: 'Lizard Dress',
    theme: 'lizard',
    color: '#7CC36A',
    hand: 'overLong',
    legs: () => ['#F2A23C'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'round',
        long: true,
        sash: '#F2A23C',
        sleeve: color,
        trim: '#F2A23C',
        seams: true,
        inside:
          F(
            circ(236, 484, 9) +
              circ(222, 514, 7) +
              circ(250, 452, 6) +
              circ(366, 484, 9) +
              circ(382, 512, 7) +
              circ(350, 452, 6),
            '#F2A23C',
          ) +
          P(
            'M 276 370 H 324 C 330 420 340 480 346 545 H 254 C 260 480 270 420 276 370 Z',
            '#F8F0B4',
            L(
              'M 240 440 Q 300 452 360 440 M 240 462 Q 300 474 360 462 M 240 484 Q 300 496 360 484 M 240 506 Q 300 518 360 506',
              '#D8C878',
              4,
            ),
          ),
      }) + collar('#F2A23C'),
  },
  {
    id: 'leopard',
    name: 'Leopard Dress',
    theme: 'leopard',
    color: '#EEF2F8',
    hand: 'overLong',
    legs: () => ['#69758C'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'scallop',
        long: true,
        sash: '#8CC4E4',
        sleeve: color,
        trim: '#69758C',
        inside: rosettes('#69758C', [
          [300, 446, 0, 0.95],
          [262, 456, 70],
          [338, 456, 200],
          [240, 488, 130],
          [282, 486, 20],
          [322, 490, 260],
          [362, 488, 80],
          [222, 518, 10],
          [262, 518, 220],
          [302, 522, 110],
          [342, 518, 40],
          [380, 516, 170],
        ]),
      }) +
      fur('#FFFDF6') +
      at(300, 412, 1.05, FLAKE('#5FA8D3')),
  },

  {
    id: 'tree',
    name: 'Christmas Tree',
    theme: 'tree',
    color: '#4E9B5C',
    hand: 'overShort',
    legs: () => ['#FFFDF6', '#D9504C'],
    draw: ({ color, skin }) => drape(treeDress(color)) + overS(skin, lt(color, 0.12), '#FFFDF6') + fur('#FFFDF6'),
  },

  {
    id: 'claus',
    name: 'Claus Dress',
    theme: 'claus',
    color: '#D0433F',
    hand: 'overLong',
    legs: () => ['#FFFDF6'],
    draw: ({ color, skin }) =>
      gown(skin, color, {
        hem: 'round',
        long: true,
        sash: '#3A3440',
        sleeve: color,
        trim: '#FFFDF6',
        seams: true,
        inside:
          F('M 160 492 Q 300 532 440 492 V 560 H 160 Z', '#FFFDF6') +
          L('M 160 490 Q 300 530 440 490', INK, 4) +
          // Her baking apron, with a heart on the pocket.
          P(
            'M 272 412 H 328 C 336 440 346 462 352 482 q -8 12 -17 3 q -9 11 -18 2 q -8 10 -17 1 q -9 9 -17 -1 q -9 9 -18 -2 q -9 9 -17 -3 C 254 462 264 440 272 412 Z',
            '#FFFDF6',
            F('M 322 400 H 360 V 500 H 338 C 336 460 330 430 322 400 Z', INK, 0.09),
          ) +
          P('M 284 444 H 316 V 462 Q 300 474 284 462 Z', '#F8DAD6', '', 3) +
          at(300, 456, 0.62, F(HEART, '#D0433F')),
      }) +
      P('M 288 403 H 312 V 426 H 288 Z', C.gold, F('M 295 410 H 305 V 419 H 295 Z', '#3A3440'), 3.6) +
      fur('#FFFDF6'),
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
