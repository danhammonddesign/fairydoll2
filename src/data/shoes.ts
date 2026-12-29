import { C, INK, RAINBOW, dk } from '../art/palette';
import { F, L, P, at, both } from '../art/ink';
import { HEART, STAR, MOON, BOLT, PAW, SHELL, SKULL, FLAKE, FLAME, FLOWER } from '../art/motifs';
import { sneaker, platform, stomper, bunnyShoe, sock } from '../art/garments';
import type { Item } from '../types';

// Drawn at the feet's size, soles at y 641. Only the left shoe is drawn; the right
// one is its reflection.

export const SHOES: Item[] = [
  { id: 'none', name: 'Bare Feet', color: C.pink },
  {
    id: 'witch',
    name: 'Witch Boots',
    theme: 'witch',
    color: C.black,
    draw: ({ color }) => both(stomper(color, { strap: C.coral, sole: C.coral, badge: F(MOON, '#F8DE98') })),
  },
  {
    id: 'fairy',
    name: 'Flower Shoes',
    theme: 'fairy',
    color: '#7DA873',
    draw: ({ color }) =>
      both(platform(color, { sole: C.cream, strap: C.gold, badge: at(0, 0, 0.85, FLOWER(C.cream, C.coral, false)) })),
  },
  {
    id: 'cat',
    name: 'Paw Boots',
    theme: 'cat',
    color: C.black,
    draw: ({ color }) => both(stomper(color, { badge: at(0, -2, 1, F(PAW, C.pink)) })),
  },
  {
    id: 'dog',
    name: 'Puppy Boots',
    theme: 'dog',
    color: '#A9714B',
    draw: ({ color }) => both(stomper(color, { trim: C.cream, sole: dk(color, 0.35), badge: F(PAW, C.cream) })),
  },
  {
    id: 'gothic',
    name: 'Platform Boots',
    theme: 'gothic',
    color: '#463A44',
    draw: ({ color }) => both(stomper(color, { trim: '#C9B9C4', sole: '#6A5A66', badge: SKULL() })),
  },
  {
    id: 'mermaid',
    name: 'Shell Sneakers',
    theme: 'mermaid',
    color: C.coral,
    draw: ({ color }) => both(sneaker(color, { badge: at(0, -2, 0.95, P(SHELL, C.cream, '', 2.5)) })),
  },
  {
    id: 'unicorn',
    name: 'Unicorn Shoes',
    theme: 'unicorn',
    color: '#FFF3E4',
    draw: ({ color }) =>
      both(sock(C.gold) + platform(color, { sole: C.lav, strap: C.lav, badge: F(STAR(10), C.gold) })),
  },
  {
    id: 'ballerina',
    name: 'Ballet Shoes',
    theme: 'ballerina',
    color: '#F4A9B8',
    draw: ({ color }) =>
      both(
        platform(color, { sole: '#FBE3DF', strap: C.cream, badge: at(0, 0, 1, F(HEART, C.coral)) }) +
          L('M 238 516 L 284 536 M 284 516 L 238 536', INK, 11) +
          L('M 238 516 L 284 536 M 284 516 L 238 536', color, 5),
      ),
  },
  {
    id: 'hero',
    name: 'Hero Sneakers',
    theme: 'hero',
    color: C.red,
    draw: ({ color }) =>
      both(sock(C.cream) + sneaker(color, { stripe: C.blue, badge: at(0, -2, 0.9, F(BOLT, C.gold)) })),
  },
  {
    id: 'bunny',
    name: 'Bunny Slippers',
    theme: 'bunny',
    color: '#FFF6EE',
    draw: ({ color }) => both(bunnyShoe(color, C.pink, C.coral)),
  },
  {
    id: 'heels-pinkP',
    name: 'Pink Shoes',
    theme: 'pinkP',
    color: C.coral,
    draw: ({ color }) => both(platform(color, { strap: C.pink, badge: F(HEART, C.cream) })),
  },
  {
    id: 'heels-iceP',
    name: 'Ice Shoes',
    theme: 'iceP',
    color: '#8FC1DC',
    draw: ({ color }) =>
      both(platform(color, { sole: '#FFFFFF', strap: '#DDEFF7', badge: at(0, 0, 0.95, FLAKE('#FFFFFF')) })),
  },
  {
    id: 'heels-fireP',
    name: 'Fire Shoes',
    theme: 'fireP',
    color: '#CF4B3B',
    draw: ({ color }) =>
      both(platform(color, { sole: C.gold, strap: '#F2A65A', badge: at(0, 1, 0.9, F(FLAME, C.gold)) })),
  },
  {
    id: 'heels-rainbowP',
    name: 'Rainbow Shoes',
    theme: 'rainbowP',
    color: C.cream,
    draw: ({ color }) =>
      both(platform(color, { sole: RAINBOW[4], strap: RAINBOW[0], badge: at(0, 0, 0.95, F(STAR(10), C.gold)) })),
  },
  {
    id: 'heels-midnightP',
    name: 'Midnight Boots',
    theme: 'midnightP',
    color: '#3D3A5E',
    draw: ({ color }) =>
      both(stomper(color, { trim: C.gold, strap: C.lav, sole: '#8E86C4', badge: F(MOON, '#F6E7B8') })),
  },
  {
    id: 'heels-oceanP',
    name: 'Ocean Sneakers',
    theme: 'oceanP',
    color: '#4E97BE',
    draw: ({ color }) =>
      both(
        sock('#DDF0F4') +
          sneaker(color, {
            sole: '#FFF8EE',
            toe: '#DDF0F4',
            stripe: C.coral,
            badge: at(0, -2, 0.9, P(SHELL, C.cream, '', 2.5)),
          }),
      ),
  },
];
