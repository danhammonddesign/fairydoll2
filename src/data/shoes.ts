import { C, INK, RAINBOW, dk } from '../art/palette';
import { F, L, P, at, circ } from '../art/ink';
import {
  BAT,
  PLANET,
  SMILE,
  checks,
  HEART,
  STAR,
  MOON,
  BOLT,
  PAW,
  SHELL,
  SKULL,
  FLAKE,
  FLAME,
  FLOWER,
} from '../art/motifs';
import { sneaker, platform, stomper, bunnyShoe, sock } from '../art/garments';
import type { Item } from '../types';

// Drawn at the feet's size, soles at y 641. Only the left shoe is drawn; the right
// one is its reflection (components/DollSvg.tsx).

export const SHOES: Item[] = [
  { id: 'none', name: 'Bare Feet', color: C.pink },
  {
    id: 'witch',
    name: 'Witch Boots',
    theme: 'witch',
    color: C.black,
    draw: ({ color }) => stomper(color, { strap: C.coral, sole: C.coral, badge: F(MOON, '#F8DE98') }),
  },
  {
    id: 'fairy',
    name: 'Flower Shoes',
    theme: 'fairy',
    color: '#7DA873',
    draw: ({ color }) =>
      platform(color, { sole: C.cream, strap: C.gold, badge: at(0, 0, 0.85, FLOWER(C.cream, C.coral, false)) }),
  },
  {
    id: 'cat',
    name: 'Paw Boots',
    theme: 'cat',
    color: C.black,
    draw: ({ color }) => stomper(color, { badge: at(0, -2, 1, F(PAW, C.pink)) }),
  },
  {
    id: 'dog',
    name: 'Puppy Boots',
    theme: 'dog',
    color: '#A9714B',
    draw: ({ color }) => stomper(color, { trim: C.cream, sole: dk(color, 0.35), badge: F(PAW, C.cream) }),
  },
  {
    id: 'gothic',
    name: 'Platform Boots',
    theme: 'gothic',
    color: '#463A44',
    draw: ({ color }) => stomper(color, { trim: '#C9B9C4', sole: '#6A5A66', badge: SKULL() }),
  },
  {
    id: 'mermaid',
    name: 'Shell Sneakers',
    theme: 'mermaid',
    color: C.coral,
    draw: ({ color }) => sneaker(color, { badge: at(0, -2, 0.95, P(SHELL, C.cream, '', 2.5)) }),
  },
  {
    id: 'unicorn',
    name: 'Unicorn Shoes',
    theme: 'unicorn',
    color: '#FFF3E4',
    draw: ({ color }) => sock(C.gold) + platform(color, { sole: C.lav, strap: C.lav, badge: F(STAR(10), C.gold) }),
  },
  {
    id: 'ballerina',
    name: 'Ballet Shoes',
    theme: 'ballerina',
    color: '#F4A9B8',
    draw: ({ color }) =>
      platform(color, { sole: '#FBE3DF', strap: C.cream, badge: at(0, 0, 1, F(HEART, C.coral)) }) +
      L('M 238 516 L 284 536 M 284 516 L 238 536', INK, 11) +
      L('M 238 516 L 284 536 M 284 516 L 238 536', color, 5),
  },
  {
    id: 'hero',
    name: 'Hero Sneakers',
    theme: 'hero',
    color: C.red,
    draw: ({ color }) => sock(C.cream) + sneaker(color, { stripe: C.blue, badge: at(0, -2, 0.9, F(BOLT, C.gold)) }),
  },
  {
    id: 'bunny',
    name: 'Bunny Slippers',
    theme: 'bunny',
    color: '#FFF6EE',
    draw: ({ color }) => bunnyShoe(color, C.pink, C.coral),
  },
  {
    id: 'pharaoh',
    name: 'Gold Sandals',
    theme: 'pharaoh',
    color: C.gold,
    draw: ({ color }) =>
      platform(color, { sole: '#FFF3DC', strap: '#3F6FB0', badge: P(circ(0, 0, 9), '#4DB6AC', '', 3) }),
  },
  {
    id: 'astro',
    name: 'Moon Boots',
    theme: 'astro',
    color: '#F4F6FA',
    draw: ({ color }) =>
      sock('#9DB0CC') + stomper(color, { trim: '#9DB0CC', strap: C.coral, sole: '#8B97A8', badge: PLANET(C.lav) }),
  },
  {
    id: 'skater',
    name: 'Skate Shoes',
    theme: 'skater',
    color: '#4A4042',
    draw: ({ color }) =>
      sock(C.cream) +
      sneaker(color, { print: checks(106, 540, 10, 6, 13, INK), stripe: C.coral, badge: at(0, -2, 0.8, SMILE()) }),
  },
  {
    id: 'snow',
    name: 'Snow Boots',
    theme: 'snow',
    color: '#8E6CB8',
    draw: ({ color }) =>
      stomper(color, { sole: '#58ABA2', badge: at(0, 0, 0.9, FLAKE(C.cream)) }) +
      P(
        'M 232 548 q -10 -12 2 -18 q 2 -12 16 -8 q 10 -8 20 0 q 14 -4 18 8 q 12 8 2 18 q -14 10 -28 4 q -18 6 -30 -4 Z',
        C.cream,
      ),
  },
  {
    id: 'gothgirl',
    name: 'Strap Boots',
    theme: 'gothgirl',
    color: C.black,
    draw: ({ color }) =>
      sock('#8E6CB8') + stomper(color, { strap: '#8E6CB8', sole: '#5B4C57', badge: at(-6, -4, 0.85, F(BAT, C.lav)) }),
  },
  {
    id: 'heels-pinkP',
    name: 'Pink Shoes',
    theme: 'pinkP',
    color: C.coral,
    draw: ({ color }) => platform(color, { strap: C.pink, badge: F(HEART, C.cream) }),
  },
  {
    id: 'heels-iceP',
    name: 'Ice Shoes',
    theme: 'iceP',
    color: '#8FC1DC',
    draw: ({ color }) =>
      platform(color, { sole: '#FFFFFF', strap: '#DDEFF7', badge: at(0, 0, 0.95, FLAKE('#FFFFFF')) }),
  },
  {
    id: 'heels-fireP',
    name: 'Fire Shoes',
    theme: 'fireP',
    color: '#CF4B3B',
    draw: ({ color }) => platform(color, { sole: C.gold, strap: '#F2A65A', badge: at(0, 1, 0.9, F(FLAME, C.gold)) }),
  },
  {
    id: 'heels-rainbowP',
    name: 'Rainbow Shoes',
    theme: 'rainbowP',
    color: C.cream,
    draw: ({ color }) =>
      platform(color, { sole: RAINBOW[4], strap: RAINBOW[0], badge: at(0, 0, 0.95, F(STAR(10), C.gold)) }),
  },
  {
    id: 'heels-midnightP',
    name: 'Midnight Boots',
    theme: 'midnightP',
    color: '#3D3A5E',
    draw: ({ color }) => stomper(color, { trim: C.gold, strap: C.lav, sole: '#8E86C4', badge: F(MOON, '#F6E7B8') }),
  },
  {
    id: 'heels-oceanP',
    name: 'Ocean Sneakers',
    theme: 'oceanP',
    color: '#4E97BE',
    draw: ({ color }) =>
      sock('#DDF0F4') +
      sneaker(color, {
        sole: '#FFF8EE',
        toe: '#DDF0F4',
        stripe: C.coral,
        badge: at(0, -2, 0.9, P(SHELL, C.cream, '', 2.5)),
      }),
  },
];
