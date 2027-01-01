import { F, L, P, at, circ, ellipse } from './ink';
import {
  BONE_EDGE,
  BRAIN,
  bone,
  COBRA,
  CALAVERA,
  POMPOM,
  blossom,
  LITTLE_TREE,
  MRS_CLAUS,
  NUTCRACKER,
  GECKO,
  rosettes,
  TRIO,
  BAT,
  PLANET,
  SMILE,
  BOLT,
  FLAME,
  FLOWER,
  FLAKE,
  HEART,
  MOON,
  PAW,
  SHELL,
  SKULL,
  STAR,
  WAVE,
  bow,
  kitty,
  rainbowBadge,
  shellLines,
} from './motifs';
import { C, INK, dk, lt } from './palette';

// The menu's own pictures, in the same ink as the doll. They are seen very
// small, so they are simpler and their lines are much thicker.

/** Line width in the 100-wide icons. */
const W = 6;
const p = (d: string, fill: string, inside = '') => P(d, fill, inside, W);
const mirror = (art: string) => `<g transform="translate(100 0) scale(-1 1)">${art}</g>`;
const pair = (art: string) => art + mirror(art);

const SKIN = '#FFD8C6';
const HAIR = '#F09BB4';

/** Her face, from fringe to chin, for the icons with a doll in them. */
const littleFace =
  p('M 20 50 C 16 82 34 92 50 92 C 66 92 84 82 80 50 Z', SKIN) +
  pair(
    F(circ(35, 66, 9.5, 11), INK) + F(circ(38.5, 61.5, 3.2, 3.8), '#FFFBF4') + ellipse(26, 80, 5, 3, '#E8604F', 0.6),
  ) +
  L('M 46 81 Q 50 85 54 81', '#7A2F2C', 3.5);

/** One for each tab. */
export const TAB_ICONS = {
  doll:
    pair(p(circ(20, 22, 13), HAIR)) +
    p('M 14 46 C 8 66 12 82 8 92 H 30 L 50 60 L 70 92 H 92 C 88 82 92 66 86 46 Z', dk(HAIR, 0.3)) +
    littleFace +
    p(
      'M 13 56 C 8 24 28 12 50 12 C 72 12 92 24 87 56 Z',
      HAIR,
      F('M 68 8 C 86 20 84 40 78 60 H 96 V 8 Z', dk(HAIR, 0.15)),
    ) +
    L('M 38 55 V 40 M 62 55 V 40', dk(HAIR, 0.45), 4.5),
  hair: at(
    50,
    50,
    1,
    p('M -9 14 H 9 L 7 44 Q 0 50 -7 44 Z', C.gold) +
      p(
        'M -24 -24 C -24 -52 24 -52 24 -24 V 2 C 24 20 -24 20 -24 2 Z',
        C.pink,
        F('M 6 -60 H 30 V 30 H 10 Z', dk(C.pink, 0.15)),
      ) +
      p('M -13 -22 C -13 -38 13 -38 13 -22 V -2 C 13 8 -13 8 -13 -2 Z', '#FFF6EA') +
      F([-6, 6].flatMap((x) => [-24, -13, -2].map((y) => circ(x, y, 2.7))).join(' '), INK),
    38,
  ),
  eyes: pair(
    F('M 4 40 L 14 28 L 12 44 Z', INK) +
      p('M 6 54 C 6 34 18 26 28 26 C 40 26 47 38 47 54 C 47 70 38 78 27 78 C 14 78 6 68 6 54 Z', '#FFFBF4') +
      F(circ(29, 54, 12.5, 16), '#4F9CC9') +
      F('M 16.5 54 A 12.5 16 0 0 1 41.5 54 Z', '#211B1C') +
      F(circ(33, 47, 4, 4.8), '#FFFBF4') +
      L('M 6 48 C 8 32 18 25 28 25 C 39 25 46 34 47 46', INK, 9),
  ),
  costume:
    littleFace +
    p(
      'M 20 60 C 28 38 72 38 80 60 L 88 74 C 96 60 94 44 88 34 L 90 8 L 68 18 H 32 L 10 8 L 12 34 C 6 44 4 60 12 74 Z',
      C.black,
    ) +
    pair(F('M 17 17 L 28 23 L 18 32 Z', C.pink)) +
    F('M 45 30 H 55 L 50 36 Z', C.pink) +
    pair(L('M 30 29 Q 34 33 38 29', '#FFF6EA', 4)),
  scene:
    p('M 10 44 H 36 V 94 H 10 Z M 64 44 H 90 V 94 H 64 Z', '#8DB5AE') +
    p('M 30 58 H 38 V 50 H 46 V 58 H 54 V 50 H 62 V 58 H 70 V 94 H 30 Z', lt('#8DB5AE', 0.25)) +
    pair(p('M 5 44 L 23 14 L 41 44 Z', C.coral)) +
    p('M 40 94 V 80 A 10 10 0 0 1 60 80 V 94 Z', '#54484B') +
    pair(F('M 19 66 V 58 A 4 4 0 0 1 27 58 V 66 Z', '#FFF0B8')),
  hat:
    p(
      'M 26 72 C 34 44 38 16 60 8 C 76 4 88 14 88 24 C 78 20 70 26 71 36 C 72 50 76 62 80 72 Z',
      '#7F6299',
      F('M 62 0 C 56 30 60 60 66 80 H 96 V 0 Z', dk('#7F6299')),
    ) +
    p('M 27 70 L 31 56 Q 52 64 74 56 L 80 70 Z', C.coral) +
    p('M 4 78 C 12 64 88 64 96 78 C 84 92 16 92 4 78 Z', '#7F6299') +
    at(52, 65, 1, P(STAR(12, 0.55), C.gold, '', 4.5)),
  dress:
    pair(p('M 38 20 C 24 22 14 36 12 48 L 28 54 L 40 36 Z', lt(C.pink, 0.45))) +
    p(
      'M 36 16 Q 50 26 64 16 L 66 44 C 72 62 84 74 90 86 Q 80 96 70 89 Q 60 97 50 90 Q 40 97 30 89 Q 20 96 10 86 C 16 74 28 62 34 44 Z',
      C.pink,
      F('M 62 10 L 66 50 L 76 100 H 100 V 10 Z', dk(C.pink, 0.14)),
    ) +
    p('M 33 40 H 67 L 68 50 H 32 Z', C.gold) +
    at(50, 72, 1.1, F(HEART, '#FFF6EA')),
  shirt:
    p(
      'M 34 14 Q 50 28 66 14 L 80 20 L 96 48 L 80 58 L 74 48 L 78 88 Q 50 96 22 88 L 26 48 L 20 58 L 4 48 L 20 20 Z',
      '#8DB5AE',
      F(
        'M 0 40 L 24 62 L 18 70 L -6 54 Z M 100 40 L 76 62 L 82 70 L 106 54 Z M 10 80 Q 50 90 90 80 V 100 H 10 Z',
        dk('#8DB5AE', 0.22),
      ),
    ) +
    L('M 26 48 L 28 40 M 74 48 L 72 40', INK, 5) +
    at(50, 54, 1.45, F(STAR(11, 0.52), '#FFF6EA')),
  pants:
    p(
      'M 26 12 H 74 C 76 36 84 66 92 88 Q 74 96 57 90 L 50 46 L 43 90 Q 26 96 8 88 C 16 66 24 36 26 12 Z',
      '#6E9CC4',
      F(
        'M 66 8 C 66 40 74 70 78 100 H 100 V 8 Z M 0 80 Q 26 90 50 80 V 100 H 0 Z M 50 80 Q 74 90 100 80 V 100 H 50 Z',
        dk('#6E9CC4', 0.2),
      ),
    ) +
    p('M 25 10 H 75 L 76 24 H 24 Z', '#54484B') +
    P('M 43 9 H 57 V 25 H 43 Z', C.gold, '', 5) +
    at(26, 62, 0.8, F(STAR(11, 0.52), C.gold)),
  shoes:
    p(
      'M 50 24 C 60 16 82 16 92 26 V 76 H 10 C 4 48 26 38 44 44 Z',
      C.red,
      F('M 78 0 H 100 V 90 H 78 Z', dk(C.red, 0.16)),
    ) +
    p('M 9 78 C 4 56 18 48 34 52 L 38 78 Z', '#FFF6EA') +
    L('M 42 40 L 56 50 M 50 28 L 64 40', INK, 13) +
    L('M 42 40 L 56 50 M 50 28 L 64 40', '#FFF6EA', 6.5) +
    p('M 6 74 H 95 V 86 Q 95 92 88 92 H 14 Q 6 92 6 84 Z', '#FFF6EA') +
    at(78, 52, 0.8, F(STAR(11, 0.52), C.gold)),
  accessory:
    L('M 14 90 L 58 42', INK, 17) +
    L('M 14 90 L 58 42', C.pink, 7) +
    at(62, 36, 1, p(STAR(34, 0.55), C.gold, F('M 2 -40 H 40 V 40 H 14 Z', dk(C.gold, 0.14))), 14) +
    at(22, 22, 1, F(STAR(10, 0.35, 4), C.coral)) +
    at(88, 82, 1, F(STAR(10, 0.35, 4), '#5E9DB8')),
  makeup:
    p('M 34 46 V 24 C 40 8 62 4 66 14 V 46 Z', C.coral, F('M 56 0 H 76 V 60 H 56 Z', dk(C.coral, 0.18))) +
    p('M 28 44 H 72 V 62 H 28 Z', C.gold) +
    p('M 22 60 H 78 V 94 H 22 Z', '#7F6299', F('M 62 50 H 90 V 100 H 62 Z', dk('#7F6299', 0.2))),
};

/** The round buttons, and little pictures for messages. */
export const BUTTON_ICONS = {
  menu: L('M 16 24 H 84 M 16 50 H 84 M 16 76 H 84', INK, 21) + L('M 16 24 H 84 M 16 50 H 84 M 16 76 H 84', C.pink, 9),
  close: L('M 24 24 L 76 76 M 76 24 L 24 76', INK, 23) + L('M 24 24 L 76 76 M 76 24 L 24 76', C.pink, 10),
  undo:
    L('M 36 14 L 14 36 L 36 58 M 14 36 H 58 A 24 24 0 0 1 58 84 H 34', INK, 24) +
    L('M 36 14 L 14 36 L 36 58 M 14 36 H 58 A 24 24 0 0 1 58 84 H 34', C.pink, 11),
  // An empty hanger: nothing on.
  closet:
    L('M 24 88 V 95 M 76 88 V 95', INK, 11) +
    p(
      'M 14 20 Q 14 10 24 10 H 76 Q 86 10 86 20 V 88 H 14 Z',
      '#C98F68',
      F('M 68 0 H 100 V 100 H 68 Z', dk('#C98F68', 0.15)),
    ) +
    L('M 50 10 V 88', INK, W) +
    pair(at(31.5, 42, 1.15, F(HEART, '#FFF6EA'))) +
    L('M 42 60 V 67 M 58 60 V 67', INK, 6),
  // An eraser, with the line it has just rubbed out.
  reset:
    L('M 8 90 H 26 M 74 90 H 92', INK, 7) +
    at(
      50,
      48,
      1,
      p(
        'M -36 -20 H 34 Q 42 -20 42 -12 V 12 Q 42 20 34 20 H -36 Q -46 20 -46 10 V -10 Q -46 -20 -36 -20 Z',
        C.pink,
        F('M -50 8 H 50 V 24 H -50 Z', dk(C.pink, 0.16)),
      ) +
        p(
          'M -8 -20 H 34 Q 42 -20 42 -12 V 12 Q 42 20 34 20 H -8 Z',
          '#6E9CC4',
          F('M -8 8 H 50 V 24 H -8 Z', dk('#6E9CC4', 0.2)) + F('M 6 -30 H 14 V 30 H 6 Z', '#FFF6EA'),
        ),
      -42,
    ),
  music:
    L('M 34 78 V 22 L 82 12 V 68', INK, 19) +
    p('M 34 22 L 82 12 V 28 L 34 38 Z', C.pink) +
    L('M 34 78 V 26 M 82 68 V 16', C.pink, 8) +
    p(circ(24, 79, 14, 11), C.pink) +
    p(circ(72, 69, 14, 11), C.pink),
  // A little bell, ringing.
  effects:
    p(
      'M 50 10 C 26 12 24 36 22 58 L 14 72 H 86 L 78 58 C 76 36 74 12 50 10 Z',
      C.gold,
      F('M 58 0 H 100 V 80 H 66 C 70 50 66 24 58 0 Z', dk(C.gold, 0.15)),
    ) +
    p('M 39 76 H 61 Q 60 90 50 90 Q 40 90 39 76 Z', C.coral) +
    L('M 12 24 Q 4 36 7 50 M 88 24 Q 96 36 93 50', INK, 7),
  dice:
    p('M 50 8 L 88 28 V 70 L 50 92 L 12 70 V 28 Z', '#FFF6EA') +
    F('M 50 50 L 88 28 V 70 L 50 92 Z', INK, 0.12) +
    L('M 12 28 L 50 50 L 88 28 M 50 50 V 92', INK, W) +
    ellipse(50, 28.5, 8, 5, C.coral) +
    F(circ(25, 47, 4.6, 5.6) + ' ' + circ(38, 71, 4.6, 5.6), INK) +
    F(circ(62, 74, 4, 5) + ' ' + circ(69, 60, 4, 5) + ' ' + circ(76, 46, 4, 5), INK),
  save:
    p(
      'M 12 18 Q 12 11 19 11 H 72 L 89 28 V 82 Q 89 89 82 89 H 19 Q 12 89 12 82 Z',
      '#5E9DB8',
      F('M 74 0 H 100 V 100 H 74 Z', dk('#5E9DB8', 0.15)),
    ) +
    p('M 30 11 H 66 V 36 H 30 Z', '#E9DCD5') +
    F('M 52 16 H 60 V 30 H 52 Z', INK) +
    p('M 25 54 H 76 V 89 H 25 Z', '#FFF6EA') +
    at(50.5, 72, 1.2, F(HEART, C.coral)),
  paint:
    p(
      'M 50 12 C 78 12 94 30 92 50 C 90 66 74 62 66 66 C 56 72 68 84 56 89 C 34 94 8 78 8 52 C 8 28 28 12 50 12 Z',
      '#E3B07E',
    ) +
    P(circ(32, 36, 8), C.coral, '', 4) +
    P(circ(56, 28, 8), C.gold, '', 4) +
    P(circ(76, 42, 7.5), '#9DB58A', '', 4) +
    P(circ(26, 60, 8), '#5E9DB8', '', 4),
  bin:
    p('M 20 30 H 80 L 74 90 H 26 Z', '#CDB1DF', F('M 62 20 H 90 V 100 H 60 Z', dk('#CDB1DF', 0.15))) +
    L('M 40 44 L 42 76 M 60 44 L 58 76', INK, W) +
    p('M 38 20 V 10 H 62 V 20', 'none') +
    p('M 12 18 H 88 V 32 H 12 Z', '#CDB1DF'),
  heart: at(50, 54, 3.6, P(HEART, C.coral, F('M 5 -14 H 16 V 12 H 3 Z', dk(C.coral, 0.15)), 1.8)),
  star: at(50, 53, 1, p(STAR(42, 0.55), C.gold)),
};

/** The badge for each costume; see data/themes.ts. Drawn about 0,0. */
const tiny = (art: string, scale = 1) => at(50, 50, 3.3 * scale, art);
export const THEME_ICONS: Record<string, string> = {
  witch: TAB_ICONS.hat,
  fairy: tiny(FLOWER('#F09BAE'), 0.78),
  cat: at(50, 58, 2, kitty(C.black)),
  dog: at(50, 52, 3.6, L(PAW, INK, 3.6) + F(PAW, '#C08A5E')),
  gothic: tiny(SKULL(), 0.95),
  mermaid: tiny(P(SHELL, C.coral, shellLines(C.coral), 2)),
  unicorn: p(
    'M 30 90 L 50 6 L 70 90 Q 50 98 30 90 Z',
    C.gold,
    L('M 26 78 L 74 62 M 32 56 L 70 42 M 38 34 L 64 24', dk(C.gold, 0.4), 6),
  ),
  ballerina: at(50, 50, 1, bow(C.pink).replaceAll('stroke-width="4"', `stroke-width="${W}"`)),
  hero: tiny(P(BOLT, C.gold, '', 2)),
  bunny:
    pair(p('M 42 44 C 22 30 20 6 32 4 C 44 6 48 26 48 42 Z', '#FFF6EE', L('M 35 16 Q 38 28 42 36', C.pink, 8))) +
    p('M 16 66 C 16 46 32 38 50 38 C 68 38 84 46 84 66 C 84 86 68 94 50 94 C 32 94 16 86 16 66 Z', '#FFF6EE') +
    F(circ(36, 64, 4.5, 6) + ' ' + circ(64, 64, 4.5, 6), INK) +
    F('M 45 72 H 55 L 50 78 Z', C.coral),
  pharaoh: at(50, 92, 0.66, COBRA('#D9A95B', '#4FB3AE', '#EF7373')),
  anubis:
    p('M 16 58 C 14 34 22 14 32 4 L 47 36 H 53 L 68 4 C 78 14 86 34 84 58 L 66 72 L 58 94 H 42 L 34 72 Z', '#3A3032') +
    F('M 26 46 C 24 32 28 22 32 16 L 40 38 Z M 74 46 C 76 32 72 22 68 16 L 60 38 Z', '#8CCFBB') +
    F('M 26 54 L 44 58 L 38 66 Z M 74 54 L 56 58 L 62 66 Z', '#F6C65B') +
    F('M 43 84 H 57 L 50 91 Z', '#EF7373'),
  astro: tiny(PLANET('#8E86C4'), 0.6),
  skater: tiny(SMILE()),
  snow:
    p(
      'M 14 66 C 12 34 30 22 50 22 C 70 22 88 34 86 66 Z',
      '#58ABA2',
      L('M 20 48 L 32 38 L 44 48 L 56 38 L 68 48 L 80 38', C.cream, 7),
    ) +
    p('M 10 62 H 90 V 84 H 10 Z', '#EE7FA4') +
    p(circ(50, 18, 12), C.cream),
  gothgirl: at(50, 46, 1.55, P(BAT, '#6B4B94', '', 3.4) + F(circ(-3, 4, 1.8) + circ(3, 4, 1.8), C.cream)),
  zombie: at(50, 51, 2.35, BRAIN('#F09BAE')),
  skeleton: at(50, 50, 1.22, BONE_EDGE + bone(C.cream), 45) + at(50, 50, 1.22, BONE_EDGE + bone(C.cream), -45),
  vampire:
    p('M 8 42 C 22 26 38 22 50 32 C 62 22 78 26 92 42 C 82 72 66 82 50 82 C 34 82 18 72 8 42 Z', '#C8343F') +
    p('M 22 46 Q 50 38 78 46 Q 66 64 50 64 Q 34 64 22 46 Z', '#4A2030') +
    p('M 31 45 L 45 43 L 39 62 Z M 69 45 L 55 43 L 61 62 Z', '#FFFFFF'),
  dracula:
    p('M 24 14 H 76 L 70 72 H 30 Z', C.black, F('M 26 52 H 80 V 66 H 26 Z', '#C8343F')) +
    p('M 8 72 Q 50 62 92 72 V 84 Q 50 94 8 84 Z', C.black),
  werewolf:
    p(
      'M 10 8 L 38 26 H 62 L 90 8 L 88 50 L 94 62 L 82 66 L 76 80 L 50 94 L 24 80 L 18 66 L 6 62 L 12 50 Z',
      '#8B7F88',
    ) +
    F('M 50 50 C 34 56 28 72 50 88 C 72 72 66 56 50 50 Z', C.cream) +
    F('M 26 42 L 44 50 L 40 58 L 28 54 Z M 74 42 L 56 50 L 60 58 L 72 54 Z', '#F6C945') +
    F('M 41 64 H 59 L 50 74 Z', INK),
  dragon:
    P('M 30 30 L 14 8 L 34 16 L 40 4 L 46 26 Z M 70 30 L 86 8 L 66 16 L 60 4 L 54 26 Z', '#F2B53F', '', 5) +
    p('M 50 22 C 24 22 12 42 20 62 C 26 82 40 92 50 92 C 60 92 74 82 80 62 C 88 42 76 22 50 22 Z', '#DB4A40') +
    P(circ(35, 46, 9) + circ(65, 46, 9), '#FFF8EE', F(circ(37, 47, 4.5) + circ(63, 47, 4.5), INK), 4.5) +
    P('M 30 68 C 36 58 64 58 70 68 C 68 82 32 82 30 68 Z', '#F2B53F', F(circ(43, 69, 3) + circ(57, 69, 3), INK), 4.5),
  ivy: at(50, 38, 2.1, TRIO('#6FAE4E')),
  kimono: at(50, 54, 2.25, blossom()),
  nutcracker: at(50, 51, 1.12, NUTCRACKER()),
  lizard: at(48, 52, 1.7, GECKO('#7CC36A')),
  claus: at(50, 54, 1.75, MRS_CLAUS),
  tree: at(50, 53, 2.05, LITTLE_TREE('#4E9B5C')),
  leopard:
    P(circ(22, 26, 14) + circ(78, 26, 14), '#DDE4EE', F(circ(23, 28, 6.5) + circ(77, 28, 6.5), '#F2B8C6'), 5) +
    p('M 50 18 C 20 18 10 44 16 62 C 22 84 38 90 50 90 C 62 90 78 84 84 62 C 90 44 80 18 50 18 Z', '#EEF2F8') +
    rosettes('#69758C', [
      [50, 30, 0, 0.8],
      [30, 40, 80, 0.7],
      [70, 40, 200, 0.7],
    ]) +
    F(circ(36, 57, 4.5) + circ(64, 57, 4.5), INK) +
    F('M 43 65 H 57 L 50 73 Z', '#F08FA5') +
    L('M 40 77 Q 45 82 50 77 Q 55 82 60 77', INK, 4),
  bride:
    p('M 20 92 C 8 60 18 6 50 6 C 82 6 92 60 80 92 Z', C.black) +
    F(
      'M 28 84 L 22 62 L 32 54 L 24 38 L 38 14 L 40 34 L 34 44 L 40 58 Z M 72 84 L 78 62 L 68 54 L 76 38 L 62 14 L 60 34 L 66 44 L 60 58 Z',
      '#FFF8EE',
    ) +
    P('M 32 92 V 60 Q 50 46 68 60 V 92 Q 50 100 32 92 Z', '#CFE3BE', '', 5) +
    F(circ(42, 74, 3.6) + circ(58, 74, 3.6), INK) +
    L('M 44 86 H 56', '#7A2740', 5),
  clown:
    at(20, 40, 1.35, POMPOM(C.black)) +
    at(80, 40, 1.35, POMPOM('#F27FB2')) +
    p(circ(50, 54, 31, 34), '#FFF8EE') +
    F('M 35 28 L 44 46 L 35 66 L 26 46 Z', INK) +
    F('M 65 28 L 74 46 L 65 66 L 56 46 Z', '#F27FB2') +
    P(circ(50, 58, 7), '#F27FB2', '', 4) +
    L('M 33 70 Q 50 86 67 70', INK, 5.5),
  sugar: at(50, 53, 3.1, CALAVERA()),
  pinkP: tiny(P(HEART, C.coral, '', 2)),
  iceP: tiny(FLAKE(INK, 6) + FLAKE('#A9D3E6', 2.8)),
  fireP: at(50, 57, 3, P(FLAME, '#E9774B', '', 2)),
  rainbowP: at(50, 56, 3.1, rainbowBadge()),
  midnightP: tiny(P(MOON, '#F6D77A', '', 2)),
  oceanP: tiny(P(WAVE, '#5FB3C4', '', 2)),
};
