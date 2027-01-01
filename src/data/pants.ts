import { C, INK, RAINBOW, bandsFor, dk, lt, against } from '../art/palette';
import { F, L, P, at, both, circ, drape, spread } from '../art/ink';
import {
  rosettes,
  bow,
  CLOUD,
  ROSE,
  IVY,
  POMPOM,
  diamonds,
  CALAVERA,
  TEMPLE_CAT,
  FULL_MOON,
  PATCH,
  STITCH,
  BAT,
  FLAKE,
  JINGLE,
  PLANET,
  HEART,
  STAR,
  MOON,
  BOLT,
  PAW,
  SHELL,
  SKULL,
  FLOWER,
  bone,
  bowFlat,
  checks,
  emblem,
} from '../art/motifs';
import { jesterSkirt, scallops, band, skirtOf, skirt, tier, baggy, baggyShorts, snug, NILE } from '../art/garments';
import { PRINCESSES } from './themes';
import type { Item } from '../types';

// Drawn at the body's size, waist at y 450. Skirts, shorts and pants flare out over
// the shoes; only leggings and tights are snug.

const CREASE = F('M 338 440 C 350 480 370 520 378 590 H 430 V 440 Z M 276 502 H 300 V 590 H 266 Z', INK, 0.12);
/** Hem and lower pattern of each princess's skirt. */
const SKIRTS: Record<string, { hem: 'scallop' | 'spike' | 'round'; pattern?: (pale: string) => string }> = {
  pinkP: { hem: 'scallop' },
  iceP: { hem: 'spike' },
  fireP: {
    hem: 'spike',
    pattern: (pale) =>
      F(
        'M 190 545 V 506 C 214 492 222 502 230 486 C 242 508 254 506 264 490 C 276 512 288 508 300 488 C 312 508 324 512 336 490 C 346 506 358 508 370 486 C 378 502 386 492 412 506 V 545 Z',
        pale,
      ),
  },
  rainbowP: {
    hem: 'round',
    pattern: () =>
      RAINBOW.slice(0, 3)
        .map((c, i) => F(`M 190 ${496 + i * 10} Q 300 ${512 + i * 10} 410 ${496 + i * 10} V 550 H 190 Z`, c))
        .join(''),
  },
  midnightP: { hem: 'round' },
  oceanP: {
    hem: 'scallop',
    pattern: (pale) => F('M 190 545 V 502 q 17 -15 33 0 t 33 0 t 33 0 t 33 0 t 33 0 t 36 0 V 545 Z', pale),
  },
};

export const PANTS: Item[] = [
  { id: 'none', name: 'No Pants', color: C.pink },
  {
    id: 'witch',
    name: 'Witch Skirt',
    theme: 'witch',
    color: '#7F6299',
    draw: ({ color }) =>
      skirt(
        'spike',
        color,
        spread(STAR(9), '#F8DE98', [
          [262, 484],
          [330, 492, 8],
        ]) +
          spread(MOON, '#F8DE98', [
            [296, 498],
            [356, 504, 0, 0.7],
            [234, 506, 0, 0.7],
          ]),
      ) + band(C.coral, at(300, 462, 1, P('M -9 -9 h 18 v 18 h -18 Z', C.gold, '', 3.5))),
  },
  {
    id: 'fairy',
    name: 'Petal Skirt',
    theme: 'fairy',
    color: C.sage,
    draw: ({ color }) =>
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
              `<g transform="translate(${300 + (x - 300) * 0.45} 452) rotate(${-r * 0.8}) scale(1 ${1.24 - Math.abs(r) / 150})">${P('M 0 0 C -26 24 -22 54 0 76 C 22 54 26 24 0 0 Z', i % 3 ? color : lt(color, 0.22), L('M 0 10 V 68', dk(color, 0.35), 3))}</g>`,
          )
          .join(''),
        450,
        1.42,
        1.45,
      ) + band(C.pink, at(300, 462, 0.95, FLOWER(C.cream))),
  },
  {
    id: 'cat',
    name: 'Paw Leggings',
    theme: 'cat',
    frame: '205 436 190 110',
    color: C.black,
    legs: (color) => [color],
    draw: ({ color }) => snug(color, at(263, 506, 1, F(PAW, C.pink)) + at(337, 506, 1, F(PAW, C.pink))) + band(C.pink),
  },
  {
    id: 'dog',
    name: 'Puppy Shorts',
    theme: 'dog',
    color: '#A9714B',
    hem: 'short',
    draw: ({ color }) =>
      baggyShorts(
        color,
        F('M 180 520 Q 245 544 300 526 Q 355 544 420 520 V 560 H 180 Z', C.cream) + at(346, 498, 1.25, F(PAW, C.cream)),
      ) + band(dk(color, 0.25), at(300, 462, 0.55, bone(C.cream))),
  },
  {
    id: 'gothic',
    name: 'Lace Mini',
    theme: 'gothic',
    color: '#463A44',
    draw: ({ color }) =>
      skirt(
        'scallop',
        color,
        F('M 200 498 Q 300 522 400 498 V 540 H 200 Z', '#C8453F') + L('M 206 502 Q 300 524 394 502', C.cream, 3),
      ) + band('#C8453F', at(300, 462, 1, SKULL())),
  },
  {
    id: 'mermaid',
    name: 'Scale Skirt',
    theme: 'mermaid',
    color: '#7FBFA8',
    draw: ({ color }) =>
      skirtOf(
        'M 254 450 H 346 C 352 474 358 486 364 496 C 384 502 396 506 402 524 C 370 532 336 520 300 528 C 264 520 230 532 198 524 C 204 506 216 502 236 496 C 242 486 248 474 254 450 Z',
        color,
        scallops(458, 3, dk(color, 0.4)) +
          F('M 190 498 Q 300 516 410 498 V 540 H 190 Z', lt(color, 0.35)) +
          L('M 236 497 Q 300 510 364 497', INK, 4),
        1.32,
        1.45,
      ) + band(C.pink, at(300, 462, 1, P(SHELL, C.cream, '', 2.8))),
  },
  {
    id: 'unicorn',
    name: 'Star Tutu',
    theme: 'unicorn',
    color: C.lav,
    draw: ({ color }) =>
      drape(
        tier(508, 106, lt(color, 0.7)) +
          tier(494, 98, lt(color, 0.38)) +
          tier(480, 88, color) +
          spread(STAR(8), C.gold, [
            [262, 470],
            [300, 476],
            [338, 470],
          ]),
        446,
        1.32,
        1.5,
      ) + band(RAINBOW[0], L('M 252 460 Q 300 472 348 460', RAINBOW[1], 4)),
  },
  {
    id: 'ballerina',
    name: 'Tutu',
    theme: 'ballerina',
    color: '#F4A9B8',
    draw: ({ color }) =>
      drape(tier(508, 112, lt(color, 0.4)) + tier(494, 102, lt(color, 0.18)) + tier(480, 90, color), 446, 1.32, 1.5) +
      band(C.gold),
  },
  {
    id: 'hero',
    name: 'Hero Leggings',
    theme: 'hero',
    frame: '205 436 190 110',
    color: C.blue,
    legs: (color) => [color],
    draw: ({ color }) =>
      snug(color, L('M 246 470 V 545 M 354 470 V 545', C.gold, 9)) +
      band(C.gold, at(300, 462, 1, P(circ(0, 0, 11), C.red, '', 3.5) + at(0, 0, 0.62, F(BOLT, C.cream)))),
  },
  {
    id: 'bunny',
    name: 'Fluffy Shorts',
    theme: 'bunny',
    color: '#FFF6EE',
    hem: 'short',
    draw: ({ color }) =>
      P(
        'M 252 450 H 348 C 364 474 392 498 402 518 q 4 16 -12 18 q -12 10 -24 3 q -14 10 -28 1 q -16 6 -28 -6 L 300 502 L 290 534 q -12 12 -28 6 q -14 9 -28 -1 q -12 7 -24 -3 q -16 -2 -12 -18 C 208 498 236 474 252 450 Z',
        color,
        CREASE,
      ) + band(C.pink, both(at(284, 466, 1, P(bowFlat, C.coral, '', 3)))),
  },
  {
    id: 'pharaoh',
    name: 'Nile Kilt',
    theme: 'pharaoh',
    color: NILE.linen,
    draw: ({ color }) =>
      skirt(
        'round',
        color,
        // The drapes part in front, with the lining showing between them.
        F('M 284 446 H 316 C 332 474 342 500 350 550 H 250 C 258 500 268 474 284 446 Z', dk(color, 0.2)) +
          both(
            L('M 284 446 C 268 474 258 500 250 550', INK, 4) +
              L('M 262 450 C 252 480 236 506 214 540 M 250 456 C 238 480 222 498 200 514', dk(color, 0.17), 4),
          ),
      ) +
      drape(
        P(
          'M 285 452 H 315 L 324 518 Q 300 528 276 518 Z',
          NILE.black,
          L('M 285 448 L 276 522 M 315 448 L 324 522', NILE.gold, 9) +
            F('M 260 511 Q 300 521 340 511 V 540 H 260 Z', NILE.gold),
        ) + at(300, 492, 0.85, F(TEMPLE_CAT, NILE.gold)),
        450,
        1.1,
        1.42,
      ) +
      P(
        'M 254 446 Q 300 458 346 446 L 350 464 Q 300 477 250 464 Z',
        NILE.black,
        L('M 262 440 V 474 M 278 444 V 478 M 322 444 V 478 M 338 440 V 474', NILE.gold, 6),
      ) +
      at(300, 464, 1, P(circ(0, 0, 16, 11), NILE.gold, '', 3.8) + P(circ(0, 0, 9, 6), NILE.teal, '', 2.6)),
  },
  {
    id: 'anubis',
    name: 'Wrap Skirt',
    theme: 'anubis',
    color: NILE.linen,
    draw: ({ color }) =>
      skirt(
        'round',
        color,
        F('M 262 446 H 300 C 304 486 316 510 346 550 H 240 Z', dk(color, 0.2)) +
          L('M 300 446 C 304 486 316 510 346 550', INK, 4) +
          L('M 318 452 C 326 482 344 506 372 536 M 334 452 C 344 474 364 494 392 510', dk(color, 0.17), 4) +
          L('M 256 456 C 246 482 230 504 212 520', dk(color, 0.17), 4),
      ) +
      drape(
        P('M 266 452 H 298 L 302 520 Q 278 528 254 518 Z', '#F6C65B') +
          at(281, 474, 0.85, F(HEART, NILE.coral)) +
          at(279, 499, 0.8, F(TEMPLE_CAT, NILE.black)),
        450,
        1.1,
        1.42,
      ) +
      band(NILE.coral, at(282, 462, 1, P(circ(0, 0, 10), '#F6C65B', '', 3.5))),
  },
  {
    id: 'astro',
    name: 'Space Pants',
    theme: 'astro',
    color: '#EE8A4A',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(color, at(257, 500, 1, F(STAR(10), '#F7CE62')) + L('M 342 474 L 352 491', dk(color, 0.35), 4), {
        shoes,
        cuff: C.cream,
      }) + band('#9DB0CC', at(300, 462, 0.9, PLANET(C.lav))),
  },
  {
    id: 'skater',
    name: 'Ripped Jeans',
    theme: 'skater',
    color: '#6E9CC4',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(
        color,
        F(
          'M 243 503 Q 260 494 280 504 Q 277 519 260 520 Q 246 516 243 503 Z M 320 489 Q 336 481 353 490 Q 350 503 336 503 Q 324 500 320 489 Z',
          C.cream,
        ) +
          L('M 245 509 H 279 M 249 515 H 274 M 322 494 H 351', lt(color, 0.35), 3) +
          L('M 252 462 Q 262 482 240 486 M 348 462 Q 338 480 360 486', dk(color, 0.35), 3),
        { shoes },
      ) +
      L('M 264 466 C 258 498 232 496 237 472', INK, 8) +
      L('M 264 466 C 258 498 232 496 237 472', '#D9DDE6', 3.5) +
      P('M 254 446 Q 300 458 346 446 L 350 462 Q 300 475 250 462 Z', C.cream, checks(248, 444, 14, 4, 8, INK)) +
      at(300, 462, 1, P('M -9 -8 h 18 v 16 h -18 Z', C.gold, '', 3.5)),
  },
  {
    id: 'snow',
    name: 'Snow Pants',
    theme: 'snow',
    color: '#58ABA2',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(color, at(257, 498, 1, FLAKE(C.cream)) + L('M 342 472 L 352 490', INK, 4), { shoes, cuff: '#8E6CB8' }) +
      band('#EE7FA4', at(300, 462, 1, P('M -9 -9 h 18 v 18 h -18 Z', C.cream, '', 3.5))),
  },
  {
    id: 'gothgirl',
    name: 'Web Skirt',
    theme: 'gothgirl',
    color: '#8E6CB8',
    draw: ({ color }) =>
      skirtOf(
        'M 254 450 H 346 C 362 474 386 496 398 518 Q 380 536 360 524 Q 340 540 320 527 Q 300 541 280 527 Q 260 540 240 524 Q 220 536 202 518 C 214 496 238 474 254 450 Z',
        C.cream,
      ) +
      skirt(
        'scallop',
        C.black,
        L(
          'M 300 440 V 540 M 300 440 L 256 540 M 300 440 L 344 540 M 300 440 L 212 530 M 300 440 L 388 530 M 246 484 Q 262 498 278 490 Q 290 500 300 494 Q 310 500 322 490 Q 338 498 354 484 M 228 504 Q 248 520 270 512 Q 286 524 300 516 Q 314 524 330 512 Q 352 520 372 504',
          color,
          3.2,
        ),
      ) +
      band(color, at(300, 463, 0.8, P(BAT, C.black, '', 3.2))),
  },
  {
    id: 'zombie',
    name: 'Ragged Pants',
    theme: 'zombie',
    color: '#77658C',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(
        color,
        at(255, 497, 0.8, PATCH('#A8CF98'), -14) +
          F('M 321 492 Q 336 483 353 493 Q 348 506 331 504 Z', C.cream) +
          L('M 323 495 H 352 M 327 501 H 348', dk(color, 0.2), 2.5) +
          at(352, 514, 0.7, STITCH(), 20),
        { shoes, ragged: true },
      ) +
      band('#A97B52') +
      at(300, 461, 0.62, STITCH(C.cream, 4), 8),
  },
  {
    id: 'skeleton',
    name: 'Leg Bones',
    theme: 'skeleton',
    frame: '205 436 190 110',
    color: C.black,
    legs: (color) => [color],
    draw: ({ color }) =>
      snug(
        color,
        both(at(262, 508, 0.62, bone('#FFF8EE'), 94)) +
          F(
            'M 268 466 C 280 460 292 468 300 474 C 308 468 320 460 332 466 C 336 480 322 490 312 486 L 300 494 L 288 486 C 278 490 264 480 268 466 Z',
            '#FFF8EE',
          ) +
          F(circ(284, 475, 4) + circ(316, 475, 4), color),
      ) + band(C.cream),
  },
  {
    id: 'vampire',
    name: 'Bat Skirt',
    theme: 'vampire',
    color: '#4A3A4C',
    draw: ({ color }) =>
      skirtOf(
        'M 254 450 H 346 C 362 474 388 496 400 516 Q 384 540 362 522 Q 344 544 322 524 L 300 534 L 278 524 Q 256 544 238 522 Q 216 540 200 516 C 212 496 238 474 254 450 Z',
        '#A82C42',
      ) +
      skirt(
        'spike',
        color,
        spread(BAT, '#D8596E', [
          [252, 496, -10, 0.62],
          [300, 484, 0, 0.7],
          [348, 496, 10, 0.62],
        ]),
      ) +
      band('#A82C42', at(300, 462, 0.85, P(HEART, '#F0617A', '', 3.2))),
  },
  {
    id: 'dracula',
    name: 'Suit Pants',
    theme: 'dracula',
    color: C.black,
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(
        color,
        L('M 254 462 C 244 494 236 522 232 580 M 346 462 C 356 494 364 522 368 580', '#C8343F', 8) +
          L('M 275 470 C 269 506 264 536 262 580 M 325 470 C 331 506 336 536 338 580', lt(color, 0.25), 3),
        { shoes },
      ) + band('#C8343F', at(300, 462, 1, P('M -9 -8 h 18 v 16 h -18 Z', C.gold, '', 3.5))),
  },
  {
    id: 'werewolf',
    name: 'Shredded Jeans',
    theme: 'werewolf',
    color: '#56719A',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy('#A79CA4', '', { shoes }) +
      baggy(
        color,
        // Fur showing through the knees.
        both(
          P(
            'M 242 499 L 251 492 L 259 497 L 268 490 L 279 497 L 273 507 L 277 514 L 263 512 L 256 519 L 249 510 L 240 509 Z',
            '#A79CA4',
            L('M 253 500 L 256 507 M 264 498 L 266 505', dk('#A79CA4', 0.35), 2.6),
            3,
          ),
        ),
        { shoes, ragged: true },
      ) +
      band('#5B4C57', at(300, 462, 0.85, FULL_MOON())),
  },
  {
    id: 'sugar',
    name: 'Stripy Leggings',
    theme: 'sugar',
    frame: '205 436 190 110',
    color: C.black,
    legs: (color) => [C.cream, color],
    draw: ({ color }) => snug(C.cream, '', color) + band('#E8487F', at(300, 463, 0.8, CALAVERA())),
  },
  {
    id: 'clown',
    name: 'Clown Pants',
    theme: 'clown',
    color: '#F27FB2',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(color, diamonds(against(color), 30, 42, 160, 452), { shoes, cuff: against(color) }) +
      band(C.black, at(300, 462, 0.8, POMPOM(C.cream))),
  },
  {
    id: 'dragon',
    name: 'Dragon Pants',
    theme: 'dragon',
    color: '#DB4A40',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(color, scallops(478, 6, dk(color, 0.3)), { shoes, cuff: '#F2B53F' }) +
      band('#3FA58E', at(300, 462, 0.8, CLOUD(C.cream))),
  },
  {
    id: 'ivy',
    name: 'Vine Leggings',
    theme: 'ivy',
    frame: '205 436 190 110',
    color: '#8A6A50',
    legs: (color) => [color],
    draw: ({ color }) =>
      snug(
        color,
        L(
          'M 236 484 C 256 494 276 484 296 470 M 236 514 C 256 522 274 512 292 500 M 364 484 C 344 494 324 484 304 470 M 364 514 C 344 522 326 512 308 500',
          '#5B9A48',
          6,
        ),
      ) +
      both(at(258, 490, 0.62, IVY('#8CC063', 4), 20) + at(272, 517, 0.55, IVY('#6FAE4E', 4), -24)) +
      band('#4E7F3B') +
      [262, 281, 300, 319, 338]
        .map((x, i) => at(x, 462 + (i % 4 ? 2 : 0), 0.72, IVY(i % 2 ? '#8CC063' : '#6FAE4E', 4)))
        .join(''),
  },
  {
    id: 'bride',
    name: 'Bandage Legs',
    theme: 'bride',
    frame: '205 436 190 110',
    color: '#F6F1E7',
    legs: (color) => [color],
    draw: ({ color }) =>
      snug(
        color,
        L(
          'M 236 474 L 300 484 M 236 492 L 296 484 M 236 502 L 296 512 M 236 526 L 290 518 M 364 474 L 300 482 M 364 496 L 304 486 M 364 502 L 304 514 M 364 528 L 310 520',
          dk(color, 0.32),
          3,
        ),
      ) + band('#5B4C57', at(300, 463, 0.85, ROSE('#A83A52'))),
  },
  {
    id: 'kimono',
    name: 'Hakama',
    theme: 'kimono',
    color: '#7A4E8F',
    draw: ({ color }) =>
      skirt(
        'round',
        color,
        L(
          'M 270 452 L 240 545 M 286 452 L 272 548 M 300 452 V 552 M 314 452 L 328 548 M 330 452 L 360 545',
          dk(color, 0.4),
          4,
        ),
      ) +
      band('#FFF6EA') +
      at(300, 464, 0.52, bow('#FFF6EA')),
  },
  {
    id: 'nutcracker',
    name: 'Parade Pants',
    theme: 'nutcracker',
    color: '#D0433F',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(
        color,
        both(L('M 257 456 C 250 482 243 506 240 566', INK, 15) + L('M 257 456 C 250 482 243 506 240 566', C.gold, 8)),
        {
          shoes,
          cuff: '#3A4E86',
        },
      ) + band('#FFFDF6', P('M 288 449 H 312 V 471 H 288 Z', C.gold, '', 3.6)),
  },
  {
    id: 'lizard',
    name: 'Lizard Legs',
    theme: 'lizard',
    frame: '205 436 190 110',
    color: '#7CC36A',
    legs: (color) => [color],
    draw: ({ color }) =>
      snug(
        color,
        both(
          F(
            circ(258, 478, 7) +
              circ(276, 492, 5) +
              circ(256, 504, 6) +
              circ(274, 516, 5) +
              circ(284, 472, 5) +
              circ(260, 526, 5),
            '#F2A23C',
          ),
        ),
      ) + band('#F2A23C'),
  },
  {
    id: 'leopard',
    name: 'Spotty Flares',
    theme: 'leopard',
    color: '#EEF2F8',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(
        color,
        rosettes('#69758C', [
          [262, 482, 0, 0.85],
          [234, 494, 80, 0.9],
          [264, 512, 200, 0.85],
          [232, 526, 140, 0.9],
          [338, 482, 60, 0.85],
          [366, 494, 260, 0.9],
          [336, 512, 100, 0.85],
          [368, 526, 20, 0.9],
        ]),
        { shoes, cuff: '#8CC4E4' },
      ) + band('#8CC4E4', at(300, 461, 0.8, FLAKE('#FFFDF6'))),
  },

  {
    id: 'tree',
    name: 'Candy Tights',
    theme: 'tree',
    frame: '205 436 190 110',
    color: '#D9504C',
    legs: (color) => ['#FFFDF6', color],
    draw: ({ color }) => snug('#FFFDF6', '', color) + band('#4E9B5C', at(300, 463, 0.95, JINGLE())),
  },

  {
    id: 'claus',
    name: 'Apron Skirt',
    theme: 'claus',
    color: '#D0433F',
    draw: ({ color }) =>
      skirt(
        'round',
        color,
        F('M 180 498 Q 300 528 420 498 V 560 H 180 Z', '#FFFDF6') +
          L('M 180 496 Q 300 526 420 496', INK, 3.6) +
          P(
            'M 276 440 H 324 C 330 464 338 478 342 490 q -7 9 -14 2 q -7 9 -14 1 q -7 8 -14 0 q -7 8 -14 0 q -7 8 -14 -1 q -7 7 -14 -2 C 262 478 270 464 276 440 Z',
            '#FFFDF6',
          ) +
          at(300, 480, 0.55, F(HEART, '#D0433F')),
      ) +
      band('#3A3440', P('M 288 449 H 312 V 471 H 288 Z', C.gold, F('M 295 456 H 305 V 464 H 295 Z', '#3A3440'), 3.6)),
  },
  {
    id: 'jesterskirt',
    name: 'Jester Skirt',
    theme: 'clown',
    color: '#F27FB2',
    legs: () => [C.cream, C.black],
    draw: ({ color }) =>
      snug(C.cream, '', C.black) +
      at(0, 10, 1, jesterSkirt(color)) +
      band(against(color), at(300, 462, 0.8, POMPOM(C.cream))),
  },
  {
    id: 'starflares',
    name: 'Star Flares',
    theme: 'unicorn',
    color: '#6E9CC4',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(
        color,
        spread(STAR(12, 0.52), C.gold, [
          [256, 498, -10],
          [342, 508, 12],
        ]) +
          spread(STAR(12, 0.52), C.pink, [
            [276, 546, 8, 0.7],
            [324, 552, -8, 0.7],
          ]),
        { shoes, cuff: C.cream },
      ) + band(dk(color, 0.25), at(300, 462, 1, P(HEART, C.coral, '', 3))),
  },
  {
    id: 'skullbaggies',
    name: 'Skull Baggies',
    theme: 'gothic',
    color: '#8A9A68',
    frame: '205 436 190 166',
    hem: 'slouch',
    draw: ({ color, shoes }) =>
      baggy(
        color,
        [
          [236, 500, 1],
          [272, 534, 0.8],
          [330, 528, 0.9],
          [322, 484, 0.7],
          [384, 526, 0.8],
          [214, 526, 0.7],
        ]
          .map(([x, y, k]) =>
            at(
              x,
              y,
              k,
              F(
                'M -16 4 C -22 -10 -8 -16 0 -10 C 10 -18 22 -8 14 2 C 18 14 0 16 -4 10 C -10 14 -16 10 -16 4 Z',
                dk(color, 0.2),
              ),
            ),
          )
          .join(''),
        { shoes },
      ) +
      at(344, 506, 1, SKULL()) +
      band('#463A44', at(300, 462, 1, P('M -9 -9 h 18 v 18 h -18 Z', C.gold, '', 3.5))),
  },
  {
    id: 'witchtights',
    name: 'Spell Tights',
    theme: 'witch',
    frame: '205 436 190 110',
    color: '#7F6299',
    legs: (color) => [C.cream, color],
    draw: ({ color }) => snug(C.cream, '', color) + band('#463A44', at(300, 462, 1, P(STAR(11, 0.52), C.gold, '', 3))),
  },
  {
    id: 'rainbowskirt',
    name: 'Stripy Skirt',
    theme: 'rainbowP',
    color: RAINBOW[0],
    draw: ({ color }) =>
      skirt(
        'round',
        C.cream,
        bandsFor(color, RAINBOW[0])
          .map((c, i) => F(`M 190 ${466 + i * 12} Q 300 ${486 + i * 12} 410 ${466 + i * 12} V 550 H 190 Z`, c))
          .join(''),
      ) + band(C.gold),
  },
  ...PRINCESSES.map((p): Item => ({
    id: `skirt-${p.id}`,
    name: `${p.short} Skirt`,
    theme: p.id,
    color: p.color,
    draw: ({ color }) => {
      const { hem, pattern } = SKIRTS[p.id];
      const pale = color === p.color ? (p.id === 'fireP' ? C.gold : p.pale) : lt(color, 0.5);
      const low = !pattern;
      return (
        skirt(
          hem,
          color,
          (pattern ? pattern(pale) : F('M 200 500 Q 300 526 400 500 V 545 H 200 Z', pale)) +
            [
              [258, 486],
              [300, 492],
              [342, 486],
            ]
              .map(([x, y]) =>
                at(x, low ? y : y - 7, 0.95, p.emblem === 'rainbow' ? F(HEART, C.cream) : emblem(p.emblem, p.mark)),
              )
              .join(''),
        ) + band(p.trim)
      );
    },
  })),
];
