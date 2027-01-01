import { C, INK, RAINBOW, dk, lt } from '../art/palette';
import { F, L, P, at, both, circ, ellipse, spread } from '../art/ink';
import { FLAKE, FLAME, HEART, MOON, SKULL, STAR } from '../art/motifs';
import {
  antenna,
  balloon,
  bare,
  bats,
  block,
  boat,
  bunny,
  cactus,
  campfire,
  cloud,
  clouds,
  coral,
  cupcake,
  drift,
  falling,
  flutter,
  ghost,
  ground,
  gull,
  gum,
  house,
  jelly,
  kelp,
  kennel,
  kite,
  lamp,
  lolly,
  move,
  mush,
  owlOn,
  palm,
  pine,
  pumpkin,
  rising,
  scatter,
  shell,
  shoal,
  shootingStar,
  sign,
  sky,
  snowman,
  starfish,
  stars,
  sun,
  world,
  ringed,
  craters,
  tower,
  traffic,
  tree,
  tulip,
  unicorn,
  waves,
  whale,
  wide,
  windows,
  witch,
  fuji,
  redTower,
  pagoda,
  ramenSign,
  petal,
  cherryBranch,
  bullet,
  luckyCat,
  vending,
  grave,
  farGraves,
  railings,
  gateArch,
  pillar,
  raven,
  shyGhost,
  bonyHand,
  mist,
  harbourTowers,
  firework,
  junk,
  ferry,
  lantern,
  hongKongSign,
  panda,
  dimSum,
  pyramid,
  camel,
  sphinx,
  templeCat,
  sandDrift,
  nutcracker,
  jackInTheBox,
  teddy,
  giraffe,
  toyTrain,
  toyBlock,
  santaFlying,
  northernLights,
  christmasTree,
  candyCane,
  gingerbread,
  presents,
  northPole,
} from '../art/scenery';

/**
 * Places for the doll to stand. They are drawn on her own stage (soles at y = 641,
 * middle at x = 300), so the ground is always under her shoes, and they run far
 * past it so that any screen shape is filled.
 *
 * A phone shows roughly x -10 to 610 and y -130 to 800, and she hides most of the
 * middle of it: with long hair, everything from x 70 to 540 below y 160. So the
 * things that make a place what it is belong above her head (y 60 to 160, or
 * higher in the middle, between the buttons) and out at the sides.
 */
export interface Scene {
  id: string;
  name: string;
  draw: () => string;
}

const hearts = (n: number, c: string, secs: number) => rising(n, () => F(HEART, c), secs);

/** Curtains with a window behind them, looking out at the sky. */
const bedroomWindow = (x: number, view: string) =>
  P(`M ${x} 96 H ${x + 116} V 318 H ${x} Z`, '#BFE0EC', view) +
  L(`M ${x + 58} 96 V 318 M ${x} 206 H ${x + 116}`, INK, 11) +
  L(`M ${x + 58} 96 V 318 M ${x} 206 H ${x + 116}`, C.cream, 5) +
  L(`M ${x} 96 H ${x + 116} V 318 H ${x} Z`, C.cream, 4) +
  P(`M ${x - 14} 84 H ${x + 34} C ${x + 34} 170 ${x + 22} 240 ${x - 4} 322 H ${x - 18} Z`, C.pink) +
  P(`M ${x + 130} 84 H ${x + 82} C ${x + 82} 170 ${x + 94} 240 ${x + 120} 322 H ${x + 134} Z`, C.pink) +
  L(`M ${x - 26} 80 H ${x + 142}`, INK, 9);

const curtain =
  P(
    'M -1300 -900 H 128 V -10 C 120 120 110 260 60 360 C 90 440 100 540 96 612 H -1300 Z',
    '#D5695F',
    F(
      'M 20 -10 C 26 160 20 260 4 360 C 24 440 30 540 30 620 H 50 C 48 520 40 440 26 360 C 48 260 52 120 46 -10 Z M 82 -10 C 84 120 74 260 40 350 C 66 260 100 130 104 -10 Z',
      dk('#D5695F', 0.18),
    ),
    4,
  ) + P('M -1300 350 H 0 Q 34 372 70 350 L 66 372 Q 34 392 0 372 H -1300 Z', C.gold, '', 4);

/** A lump of lava thrown out of the volcano: how far across, how high, how big. */
const lava = (i: number, x: number, y: number, s: number) =>
  at(
    300 + x * 0.55,
    40 - y * 0.8,
    1,
    `<g class="erupt" style="--x:${x}px;--y:${-y}px;--ox:${-x * 0.55}px;--oy:${y * 0.8 + 50}px;animation-delay:${-i * 0.43}s">${F(circ(0, 0, 11 * s), i % 2 ? C.gold : C.coral)}</g>`,
  );

export const SCENES: Scene[] = [
  {
    id: 'plain',
    name: 'Dreamy',
    draw: () =>
      sky('#FBE6E6') +
      ellipse(300, 260, 330, 330, '#FDF2EE') +
      stars(
        [
          [150, 60, 0, 1.1],
          [300, -20, 0, 0.9],
          [446, 44, 10, 0.9],
          [576, 250, 0, 1],
          [22, 300, 0, 1],
          [-60, 120],
          [670, 90],
        ],
        '#F5CF86',
        12,
      ) +
      hearts(16, '#F3B0B4', 22) +
      clouds([
        [180, 118, 1.2, 80],
        [430, 104, 1.1, 95],
        [-160, 200, 1.2, 70],
        [760, 60, 1, 88],
      ]) +
      balloon(64, 178, 1, C.pink, C.cream) +
      balloon(546, 150, 0.72, C.lav, C.cream) +
      wide(cloud(40, 470, 1.9) + cloud(570, 450, 1.9)) +
      ground('#F4CDCB') +
      tulip(56, 664, 1.1, C.coral) +
      tulip(544, 664, 1.1, C.lav),
  },
  {
    id: 'castle',
    name: 'Castle',
    draw: () =>
      sky('#FBEDE6') +
      clouds(
        [
          [40, 70, 1.1, 90],
          [500, 30, 1.2, 100],
          [250, 140, 1, 80],
          [-180, 160, 1.2, 95],
          [800, 110, 1, 85],
        ],
        '#FFFFFF',
      ) +
      wide(F('M -10 610 V 520 C 60 470 140 480 190 530 H 410 C 460 480 540 470 610 520 V 610 Z', '#DCE5D3')) +
      tower(262, 76, 66, '#C6DAD3', '#E39C94') +
      tower(134, 62, 130, '#B9D1CA', '#E39C94') +
      tower(404, 62, 130, '#B9D1CA', '#E39C94') +
      F('M 80 610 V 330 h 30 v 22 h 30 v -22 h 30 v 22 h 260 v -22 h 30 v 22 h 30 v -22 h 30 V 610 Z', '#BBD4CC') +
      tower(8, 84, 236, '#A9C8C0', '#D98880', 3) +
      tower(508, 84, 236, '#A9C8C0', '#D98880', 3) +
      hearts(14, '#F0A3A5', 20) +
      ground('#F6D9CF') +
      cactus(56, 652, 0.95, C.pink) +
      cactus(544, 652, 0.95, C.pink),
  },
  {
    id: 'beach',
    name: 'Beach',
    draw: () =>
      sky('#D8ECEC') +
      sun(510, 128, 54) +
      clouds([
        [240, 70, 1.1, 85],
        [560, 206, 0.9, 70],
        [-140, 150, 1.2, 80],
        [780, 60, 1, 95],
      ]) +
      gull(150, 118, 1.2, 34) +
      gull(-120, 170, 1, 28) +
      gull(420, 60, 0.9, 40) +
      waves(400, '#BFDFE4', 9) +
      drift(578, at(578, 416, 1, move('rock', boat(C.coral), 2.4, 0, '--r:4deg')), 90) +
      waves(436, '#A9D3DC', 6, '#D8ECEC') +
      waves(500, '#84BECF', 4.5, '#C3E2E8') +
      waves(562, '#6DAFC4', 3.5, '#EAF6F6') +
      ground('#F1DDB8') +
      palm(6, 650, 1.35) +
      starfish(98, 672) +
      shell(544, 656),
  },
  {
    id: 'forest',
    name: 'Misty Forest',
    draw: () =>
      sky('#E3E2D3') +
      wide(
        bare(160, 1.2, '#CDD0BE', -1) +
          bare(446, 1.2, '#CDD0BE') +
          bare(40, 1.45, '#B3BAA3') +
          bare(566, 1.45, '#B3BAA3', -1),
      ) +
      bats([
        [110, 96, 1.1, 17],
        [470, 60, 0.9, -21],
        [560, 200, 0.8, -15],
        [-200, 20, 1, 19],
      ]) +
      owlOn(556, 226, 1, '#B3BAA3') +
      falling(
        16,
        (i) => F('M 0 -10 C 10 -6 10 6 0 12 C -10 6 -10 -6 0 -10 Z', ['#C99A6B', '#B4846A', '#A9AE86'][i % 3]),
        13,
      ) +
      clouds(
        [
          [40, 420, 3.2, 60],
          [560, 520, 3.4, 75],
          [-200, 540, 3, 66],
          [300, 330, 3, 85],
        ],
        '#F4F3EA',
        0.5,
      ) +
      ground('#AFB596') +
      tulip(50, 664, 1.25, '#C8453F') +
      tulip(92, 672, 0.95, '#463A44') +
      tulip(552, 664, 1.25, '#C8453F') +
      tulip(510, 672, 0.95, '#463A44'),
  },
  {
    id: 'garden',
    name: 'Bunny Meadow',
    draw: () =>
      sky('#F3EBD8') +
      sun(92, 122, 46, '#F6CF8A') +
      clouds([
        [430, 80, 1.2, 80],
        [190, 40, 0.9, 95],
        [-180, 180, 1.1, 75],
        [800, 130, 1.1, 88],
      ]) +
      wide(
        F('M 0 610 V 470 C 120 410 240 440 300 490 C 380 430 500 410 600 470 V 610 Z', '#D5E0BD') +
          tree(150, 1.2, '#C8D8B4') +
          tree(448, 1.2, '#C8D8B4') +
          tree(24, 1.75, '#B5CBA0') +
          tree(580, 2, '#AAC394'),
      ) +
      flutter([
        [500, 150, 1, 24, C.pink],
        [130, 230, 0.8, 30, C.lav],
        [-150, 110, 0.9, 27, C.gold],
      ]) +
      drift(556, at(556, 616, 1.05, move('hop', bunny, 0.62, 0, '--h:-34px')), 13) +
      ground('#A9C391') +
      mush(60, 654, 1.1, C.coral) +
      mush(106, 668, 0.7, C.pink) +
      mush(548, 660, 1.1, C.coral),
  },
  {
    id: 'sea',
    name: 'Under the Sea',
    draw: () =>
      sky('#CFE6E1') +
      move('twinkle', F('M 282 -900 H 338 L 90 610 H -40 Z', '#DDEFEA'), 3.4, 0, '--dim:0.35') +
      move(
        'twinkle',
        F('M 300 -900 H 330 L 500 610 H 360 Z M 560 -900 H 600 L 760 610 H 640 Z', '#DDEFEA'),
        4.6,
        2,
        '--dim:0.35',
      ) +
      drift(150, at(150, 86, 1.25, move('bob', whale('#A5CDD0'), 4, 0, '--h:18px')), 46, -420, 1000) +
      wide(
        kelp(16, 1.5, '#9CC7B4') + kelp(70, 1.1, '#AFD3C2') + kelp(540, 1.2, '#AFD3C2') + kelp(588, 1.6, '#9CC7B4'),
      ) +
      rising(24, () => L(circ(0, 0, 11), '#FFFFFF', 4), 10) +
      shoal([
        [60, 236, 1, 19, 1, C.gold],
        [540, 180, 0.9, 23, 0, C.coral],
        [580, 330, 0.7, 16, 0, C.lav],
        [-120, 400, 0.9, 21, 1, C.pink],
        [30, 470, 0.7, 14, 1, C.teal],
        [820, 100, 0.8, 26, 0, C.gold],
      ]) +
      at(566, 262, 1, move('bob', jelly('#EDB6CF'), 2.6, 0, '--h:34px')) +
      ground('#F1DCBA') +
      coral(56, 654, 1.1, C.coral) +
      coral(550, 654, 1.1, C.pink),
  },
  {
    id: 'snow',
    name: 'Snowy Day',
    draw: () =>
      sky('#C9DCEB') +
      clouds(
        [
          [90, 60, 1.4, 80],
          [480, 30, 1.5, 95],
          [-160, 120, 1.3, 85],
          [780, 90, 1.4, 90],
        ],
        '#E6F0F6',
      ) +
      wide(
        F('M -20 610 L 100 170 L 210 400 L 300 260 L 400 420 L 512 140 L 640 610 Z', '#AFC8DD') +
          F(
            'M 100 170 L 68 288 L 90 268 L 104 294 L 124 264 L 152 280 Z M 512 140 L 470 250 L 496 232 L 514 262 L 534 230 L 547 250 Z',
            '#FFFFFF',
          ) +
          pine(20, 1.75, '#86AFAC') +
          pine(110, 1.2, '#9BBFBC') +
          pine(500, 1.3, '#9BBFBC') +
          pine(576, 2.1, '#7BA6A3'),
      ) +
      falling(20, () => FLAKE('#FFFFFF', 2.8), 9) +
      falling(18, () => F(circ(0, 0, 5), '#FFFFFF'), 6.5, 40) +
      ground('#F4F7F8') +
      snowman(44, 664, 1.05),
  },
  {
    id: 'xmas',
    name: 'Christmas Land',
    draw: () =>
      sky('#2F3B73') +
      northernLights([
        [-60, '#7FE0B4', 7, 0],
        [70, '#B08CE8', 9, 4],
      ]) +
      stars(
        [
          [200, 40],
          [420, 30, 10, 0.8],
          [240, -90, 0, 0.8],
          [390, -110],
          [20, -60],
          [580, -80, 0, 0.8],
          [-90, 40],
          [-260, 130, 0, 0.8],
          [-400, 30],
          [740, 30],
          [880, 110, 0, 0.8],
          [1010, 20],
        ],
        '#FFF3C4',
      ) +
      // Santa flying past the moon.
      F(circ(300, 20, 104), '#FFF3C4', 0.16) +
      F(circ(300, 20, 80), '#FFF0BE') +
      F(circ(272, -8, 13) + circ(330, 6, 9) + circ(318, 56, 15) + circ(262, 44, 8), '#F2DB97') +
      drift(300, at(300, 34, 1, move('bob', santaFlying(0.52), 1.4, 0, '--h:9px')), 16, -700, 1300) +
      wide(
        F('M 0 470 Q 130 380 300 440 Q 470 380 600 470 V 620 H 0 Z', '#8FA6D6') +
          pine(60, 0.9, '#557FA0') +
          pine(160, 0.7, '#6690AE') +
          pine(440, 0.72, '#6690AE') +
          pine(540, 0.95, '#557FA0') +
          F('M 0 540 Q 150 480 300 520 Q 450 480 600 540 V 620 H 0 Z', '#C3D3EE'),
      ) +
      gingerbread(70, 1.1) +
      christmasTree(524, 1.05) +
      // More of the village, for wider screens.
      gingerbread(-420, 0.95, '#C98A5A', '#4E9B5C') +
      christmasTree(-190, 0.9) +
      gingerbread(830, 1, '#C98A5A', '#4E9B5C') +
      christmasTree(1050, 0.95) +
      falling(9, () => FLAKE('#FFFFFF', 2.8), 10) +
      // Snow in threes, which is less to move.
      falling(8, () => F(circ(0, 0, 5) + circ(74, 46, 4) + circ(-58, 88, 5.5), '#FFFFFF'), 7.5, 40) +
      ground('#F1F5FC') +
      F('M -1300 612 Q -900 636 -500 616 T 300 618 T 1100 616 T 1900 614 V 611 H -1300 Z', '#CBDAF0') +
      // A little train going round with the toys.
      L('M -1300 642 H 1900', '#8A5A3C', 5) +
      L([...Array(56)].map((_, i) => `M ${-600 + i * 32} 634 v 15`).join(' '), '#8A5A3C', 6) +
      drift(150, at(150, 642, 0.82, toyTrain), 17, -700, 1300) +
      candyCane(6, 700, 1.05) +
      candyCane(594, 700, 1.05, -1) +
      presents(540, 744, 1) +
      snowman(66, 758, 0.92) +
      northPole(-130, 716, 1.15) +
      presents(-260, 730, 1.1) +
      snowman(760, 720, 1.15) +
      candyCane(900, 712, 1.1, -1) +
      candyCane(-360, 712, 1.1),
  },
  {
    id: 'night',
    name: 'Night City',
    draw: () => {
      const [far, near, dark] = ['#6E67A0', '#4F4A7D', '#3C3863'];
      return (
        sky('#5A5590') +
        stars(
          [
            [200, 40, 0, 0.8],
            [300, -40],
            [420, 20, 10, 0.7],
            [560, 60],
            [470, 100, 0, 0.6],
            [20, 40, 0, 0.8],
            [180, 130, 0, 0.6],
            [-80, 70],
            [680, 40],
          ],
          '#FBEFC6',
        ) +
        ellipse(96, 168, 92, 92, '#FBE9B4', 0.16) +
        ellipse(96, 168, 66, 66, '#FBE9B4') +
        ellipse(74, 150, 13, 11, '#EBD494') +
        ellipse(118, 190, 17, 13, '#EBD494') +
        ellipse(112, 134, 8, 7, '#EBD494') +
        clouds(
          [
            [170, 196, 1.3, 46],
            [-160, 140, 1.2, 52],
            [560, 130, 1.4, 60],
            [330, 96, 1.1, 48],
          ],
          '#8C86BC',
          0.92,
        ) +
        wide(
          block(150, 92, 128, far) +
            windows(168, 150, 3, 3, 24, 38, near) +
            block(372, 84, 96, far) +
            windows(388, 118, 3, 3, 23, 38, near) +
            block(-6, 92, 330, near) +
            windows(12, 352, 3, 6, 25, 40, dark) +
            block(470, 60, 236, near) +
            windows(482, 256, 2, 8, 23, 40, dark) +
            block(522, 84, 172, '#47426F') +
            windows(536, 194, 3, 10, 24, 40, dark),
        ) +
        antenna(414, 96, far) +
        antenna(564, 172, '#47426F') +
        traffic([
          [40, 11, C.coral],
          [900, -14, C.gold],
        ]) +
        ground('#7F76AC') +
        lamp(34)
      );
    },
  },
  {
    id: 'rainbow',
    name: 'Rainbow Sky',
    draw: () =>
      sky('#DCEDF2') +
      clouds([
        [60, 44, 1, 85],
        [470, 20, 1.1, 95],
        [-160, 110, 1.1, 80],
        [800, 70, 1, 90],
      ]) +
      at(
        300,
        352,
        1,
        RAINBOW.map((c, i) => {
          const r = 292 - i * 25;
          return L(`M ${-r} 190 V 0 A ${r} ${r} 0 0 1 ${r} 0 V 190`, c, 26);
        }).join(''),
      ) +
      stars(
        [
          [58, 188, 0, 1.2],
          [548, 206, 0, 1.2],
          [196, 92, 0, 1.1],
          [412, 98, 10, 1.1],
          [16, 330, 0, 1],
          [584, 340, 0, 1],
        ],
        '#FFFFFF',
        13,
      ) +
      hearts(12, '#F5B3C2', 18) +
      wide(cloud(56, 520, 2.5) + cloud(548, 520, 2.5) + cloud(150, 570, 1.6) + cloud(450, 570, 1.6)) +
      ground('#F3DFE6') +
      at(60, 656, 1.3, P(HEART, RAINBOW[0], '', 3.2)) +
      at(540, 656, 1.3, P(STAR(11, 0.52), RAINBOW[1], '', 3.2)),
  },
  {
    id: 'candy',
    name: 'Candy Land',
    draw: () =>
      sky('#FBE3EC') +
      clouds(
        [
          [220, 70, 1.3, 80],
          [440, 30, 1.1, 92],
          [-170, 130, 1.2, 85],
          [790, 90, 1.3, 88],
        ],
        '#FFFFFF',
      ) +
      falling(22, (i) => L('M -7 0 H 7', [C.coral, C.teal, C.gold, C.lav, C.pink][i % 5], 6), 12) +
      wide(
        F('M 0 610 V 420 C 80 340 180 380 260 460 C 340 400 440 300 600 330 V 610 Z', '#F7C3D3') +
          F('M 0 610 V 520 C 100 450 220 490 300 540 C 400 470 520 460 600 500 V 610 Z', '#CBE4D6'),
      ) +
      cupcake(534, 344, 1.15) +
      ground('#F3D3B8') +
      lolly(150, 616, 1.5, C.gold, C.cream, 7) +
      lolly(50, 640, 2.35, C.coral, C.cream, 11) +
      lolly(566, 646, 1.35, C.teal, C.cream, 8) +
      gum(104, 666, 0.9, RAINBOW[2]) +
      gum(500, 668, 0.9, C.pink),
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    draw: () => {
      const bunting = [...Array(9)]
        .map((_, i) => {
          const y = [0, 10, 17, 21, 22, 21, 17, 10, 0][i] - 6;
          return at(
            32 + i * 66,
            y,
            1,
            move('rock', P('M -20 0 h 40 l -20 34 Z', RAINBOW[i % 5], '', 4), 1.8, i * 0.4, '--r:7deg'),
          );
        })
        .join('');
      return (
        sky('#E8DFF0') +
        wide([...Array(8)].map((_, i) => F(`M ${i * 80} -900 h 36 v 1460 h -36 Z`, '#EFE8F5')).join('') + bunting) +
        bedroomWindow(
          6,
          F(circ(36, 138, 17), '#F8DE98') +
            drift(76, cloud(76, 172, 0.8), 26, -60, 190) +
            drift(10, cloud(10, 262, 0.9), 34, -60, 190),
        ) +
        bedroomWindow(
          478,
          drift(520, cloud(520, 150, 0.9), 30, 410, 660) + drift(590, cloud(590, 250, 0.8), 24, 410, 660),
        ) +
        F('M -1300 556 H 1900 V 612 H -1300 Z', C.cream) +
        ground('#DDB28C') +
        ellipse(300, 652, 250, 32, '#F3B9C0') +
        ellipse(300, 652, 210, 24, '#F9D8DA') +
        P('M -60 610 V 430 Q -60 410 -36 410 H 60 Q 84 410 84 440 V 610 Z', '#B98A68') +
        P(
          'M -60 610 V 500 Q 60 470 128 506 V 610 Z',
          C.teal,
          spread(HEART, C.cream, [
            [30, 540],
            [80, 560],
            [40, 590],
            [104, 530, 0, 0.8],
          ]),
        ) +
        P('M -60 506 C 10 470 80 470 96 500 C 90 516 20 520 -60 516 Z', C.cream) +
        P('M 500 610 V 480 H 610 V 610 Z', '#B98A68', L('M 500 540 H 610', INK, 4)) +
        L('M 552 510 v 1 M 552 574 v 1', INK, 10) +
        move('twinkle', ellipse(556, 410, 74, 66, '#FBE7A8', 0.6), 2.4, 0, '--dim:0.4') +
        P('M 534 480 L 540 430 H 572 L 578 480 Z', C.lav) +
        P('M 520 430 L 536 384 H 576 L 592 430 Z', '#F8DE98')
      );
    },
  },
  {
    id: 'theatre',
    name: 'On Stage',
    draw: () => {
      const beam = (x: number, delay: number) =>
        at(x, -120, 1, move('rock', F('M -14 0 H 14 L 130 800 H -130 Z', '#FFF3C4', 0.5), 3.6, delay, '--r:13deg'));
      return (
        sky('#EBCFC0') +
        ellipse(300, 560, 330, 300, '#F7E2CF') +
        [
          [172, 122, C.gold],
          [236, 62, C.cream],
          [364, 58, C.cream],
          [430, 124, C.gold],
          [138, 250, C.cream],
          [462, 252, C.cream],
        ]
          .map(([x, y, c], i) =>
            at(
              +x,
              -60,
              1,
              move(
                'rock',
                L(`M 0 -200 V ${+y + 60}`, dk('#EBCFC0', 0.25), 3) +
                  at(0, +y + 60, 1.8, F(STAR(12, 0.52), c as string)),
                2.8,
                i * 0.9,
                '--r:3deg',
              ),
            ),
          )
          .join('') +
        beam(120, 0) +
        beam(480, 3.6) +
        both(curtain) +
        P('M -1250 -900 H 1850 V 34 ' + 'q -38.75 38 -77.5 0 '.repeat(40) + 'Z', '#D5695F', '', 4) +
        ground('#DDAE86') +
        L('M -1300 640 H 1900 M -1300 672 H 1900 M -1300 712 H 1900', '#C7946C', 3) +
        [...Array(21)]
          .map((_, i) => {
            const bulb = P(circ(-160 + i * 46, 702, 10), i % 2 ? '#FBE08E' : C.cream, '', 3.5);
            return move('twinkle', bulb, 0.7, (i % 2) * 0.7, '--dim:0.35');
          })
          .join('')
      );
    },
  },
  {
    id: 'city',
    name: 'Sunny City',
    draw: () => {
      const pale = '#F6F0E2';
      return (
        sky('#BFE0DC') +
        sun(98, 140, 46) +
        clouds([
          [230, 60, 1.2, 70],
          [470, 26, 1, 85],
          [-150, 190, 1.2, 65],
          [780, 120, 1.1, 78],
        ]) +
        wide(
          block(150, 88, 142, '#ABD0C9') +
            windows(166, 164, 3, 3, 24, 38, pale, '#F4B3A2') +
            block(376, 84, 104, '#ABD0C9') +
            windows(391, 126, 3, 3, 23, 38, pale, '#F4B3A2') +
            block(90, 70, 360, '#9CC4BD') +
            block(-6, 100, 290, '#86B2AC') +
            windows(14, 314, 3, 6, 27, 42, pale, '#F4B3A2') +
            block(456, 66, 260, '#9CC4BD') +
            windows(470, 282, 2, 7, 24, 42, pale, '#F4B3A2') +
            block(514, 92, 186, '#86B2AC') +
            windows(530, 210, 3, 9, 25, 42, pale, '#F4B3A2'),
        ) +
        traffic([
          [36, 10, C.coral],
          [980, -13, C.gold],
          [-420, 10, C.lav],
        ]) +
        F('M -1300 610 H 1900 V 1600 H -1300 Z', '#54484B') +
        L('M -1300 610 H 1900', INK, 3.5) +
        [...Array(27)]
          .map((_, i) => -1300 + i * 120)
          .map((x) => F(`M ${x + 8} 642 H ${x + 76} L ${x + 84} 684 H ${x - 2} Z`, '#F6EDE0'))
          .join('') +
        sign(562)
      );
    },
  },
  {
    id: 'japan',
    name: 'Japan City',
    draw: () => {
      const [far, near, dark] = ['#A78FC0', '#83719F', '#665788'];
      return (
        sky('#F6C6C4') +
        ellipse(300, 60, 210, 210, '#FAD8C8') +
        ellipse(300, 34, 118, 118, '#EC6F5C') +
        clouds(
          [
            [110, 40, 1.1, 80],
            [520, 170, 1.2, 92],
            [-170, 130, 1.3, 74],
            [800, 60, 1.1, 86],
          ],
          '#FFEDE6',
        ) +
        at(300, 30, 1, fuji('#8F86BF')) +
        wide(
          block(112, 84, 330, far) +
            windows(126, 352, 3, 5, 24, 40, near, '#FCE2A0') +
            block(404, 84, 300, far) +
            windows(418, 322, 3, 5, 24, 40, near, '#FCE2A0') +
            block(-12, 58, 268, near) +
            windows(6, 292, 1, 7, 24, 42, dark, '#FCE2A0') +
            block(566, 60, 330, near) +
            windows(580, 352, 1, 5, 24, 42, dark, '#FCE2A0'),
        ) +
        redTower(100, 1.08) +
        pagoda(530, 1.02) +
        ramenSign(17, 420, 1) +
        // The railway, on its viaduct.
        F('M -1300 548 H 1900 V 566 H -1300 Z', dark) +
        F([...Array(23)].map((_, i) => `M ${-1290 + i * 140} 560 h 24 v 54 h -24 Z`).join(' '), dark) +
        drift(330, at(330, 552, 1, bullet), 9, -1100, 1700) +
        ground('#B7A6C6') +
        luckyCat(48, 662, 0.98) +
        vending(562, 660, 0.98) +
        cherryBranch(566, 84, 1) +
        falling(16, () => petal, 11)
      );
    },
  },
  {
    id: 'hongkong',
    name: 'Hong Kong',
    draw: () => {
      const [far, near, dark] = ['#4A66A0', '#34508A', '#263C6E'];
      return (
        sky('#2F4A86') +
        ellipse(300, 470, 620, 330, '#5A6FB4', 0.6) +
        ellipse(300, 520, 480, 240, '#C77FB0', 0.35) +
        stars(
          [
            [40, 130, 0, 0.6],
            [250, 70, 0, 0.6],
            [470, 60, 10, 0.7],
            [-90, 80],
            [690, 60],
            [590, 170, 0, 0.6],
          ],
          '#FBEFC6',
        ) +
        firework(306, -10, 1.15, '#FF9EC4', 1.7) +
        firework(112, 108, 1, '#7FE0DA', 2.1) +
        firework(500, 116, 1.05, '#F9C55E', 1.9) +
        wide(F('M 0 610 V 330 C 90 260 170 230 260 250 C 360 180 470 210 600 300 V 610 Z', '#3A5490')) +
        wide(
          block(140, 44, 250, far) +
            windows(150, 270, 1, 6, 20, 40, near, '#FBD98A') +
            block(246, 60, 210, far) +
            windows(258, 230, 2, 7, 22, 40, near, '#FBD98A') +
            block(316, 46, 270, far) +
            windows(328, 290, 1, 6, 20, 40, near, '#FBD98A'),
        ) +
        harbourTowers +
        wide(
          block(-8, 60, 300, near) +
            windows(8, 322, 2, 5, 22, 38, dark, '#FF9EC4') +
            block(56, 58, 236, dark) +
            windows(70, 258, 2, 6, 22, 40, near, '#FBD98A') +
            block(476, 60, 270, dark) +
            windows(490, 292, 2, 6, 22, 40, near, '#7FE0DA') +
            block(540, 66, 208, near) +
            windows(554, 230, 2, 7, 24, 40, dark, '#FBD98A'),
        ) +
        waves(514, '#2C4C82', 7, '#6F92C9') +
        drift(560, at(560, 536, 0.92, move('bob', ferry, 1.7, 0, '--h:6px')), 24, 1020, -420) +
        waves(548, '#284574', 5, '#5C82BC') +
        drift(64, at(64, 574, 1.02, move('bob', junk, 2, 0, '--h:8px')), 30, -420, 1020) +
        waves(586, '#223B66', 4, '#5C82BC') +
        hongKongSign(16, 392, 1.02) +
        ground('#8A7FA6') +
        both(
          L('M -400 44 Q -230 104 -60 34 Q 50 100 176 0', INK, 4) +
            [
              [-230, 74, 0.9],
              [-10, 55, 0.86],
              [52, 65, 1],
              [116, 45, 0.86],
            ]
              .map(([x, y, s]) => lantern(x, y, s))
              .join(''),
        ) +
        panda(48, 664, 0.98) +
        dimSum(554, 660, 1.08)
      );
    },
  },
  {
    id: 'egypt',
    name: 'Egypt',
    draw: () =>
      sky('#A5D8DC') +
      ellipse(300, 470, 900, 330, '#FBE6BE', 0.75) +
      sun(150, 86, 48, '#F2A04E') +
      clouds(
        [
          [470, 60, 1.1, 95],
          [-140, 150, 1.2, 84],
          [800, 130, 1, 90],
        ],
        '#FFFDF6',
      ) +
      gull(236, 40, 1.2, 26) +
      gull(560, 150, 1, 32) +
      pyramid(-190, 250, 360, '#E6B673', '#C08A52') +
      pyramid(800, 270, 340, '#E6B673', '#C08A52') +
      pyramid(300, 6, 604) +
      // The gold point on top, catching the sun.
      F('M 300 6 L 268 41 H 310 Z', '#F9D65C') +
      F('M 300 6 L 310 41 L 332 40 Z', '#E0A93A') +
      stars([[300, 6, 0, 1.5]], '#FFF8E0') +
      pyramid(30, 306, 304, '#F1C98A', '#CF9A5E') +
      pyramid(586, 262, 348, '#F1C98A', '#CF9A5E') +
      wide(F('M 0 610 V 560 C 110 520 200 566 300 556 C 420 540 500 530 600 566 V 610 Z', '#E9BE80')) +
      drift(150, `<g transform="translate(150 612)">${move('bob', camel(), 0.7, 0, '--h:5px')}</g>`, 34, -420, 1020) +
      drift(
        20,
        `<g transform="translate(20 612) scale(0.8)">${move('bob', camel('#C98C54'), 0.6, 0.3, '--h:5px')}</g>`,
        34,
        -550,
        890,
      ) +
      ground('#F0CB8E') +
      sandDrift([
        [80, 676, 0.9, 13],
        [430, 690, 1, 16],
        [-200, 640, 1, 15],
        [760, 660, 1, 18],
      ]) +
      palm(4, 640, 0.98) +
      templeCat(76, 620, 1.7) +
      sphinx(548, 662, 1.05),
  },
  {
    id: 'toybox',
    name: 'Toy Box',
    draw: () => {
      const wood = '#B9794E';
      return (
        sky('#3F7D70') +
        wide([...Array(6)].map((_, i) => F(`M ${i * 100 + 25} -900 h 50 v 1510 h -50 Z`, '#478A7B')).join('')) +
        // The lid, standing open behind everything.
        P('M 66 340 V 36 Q 66 -24 126 -24 H 474 Q 534 -24 534 36 V 340 Z', dk(wood, 0.3)) +
        P('M 92 340 V 52 Q 92 2 142 2 H 458 Q 508 2 508 52 V 340 Z', '#8E3B46', '', 4) +
        stars(
          [
            [150, 40, 0, 0.8],
            [450, 40, 0, 0.8],
            [250, 26, 0, 0.6],
            [350, 26, 0, 0.6],
            [116, 130, 0, 0.7],
            [484, 130, 0, 0.7],
          ],
          C.gold,
        ) +
        // Everyone popping up out of the box.
        giraffe(560, 372, 1.24) +
        jackInTheBox(152, 270, 1.06) +
        move('bob', teddy(440, 118, 1.02, 230), 1.5, 0.4, '--h:10px') +
        at(
          44,
          336,
          1,
          move(
            'rock',
            P(
              'M -12 40 L -8 -60 C -30 -74 -36 -96 -36 -104 H 36 C 36 -96 30 -74 8 -60 L 12 40 Z',
              C.gold,
              F('M 4 -110 H 40 V 50 H 6 Z', dk(C.gold, 0.2)),
            ) +
              P('M -42 -114 H 42 V -100 H -42 Z', lt(C.gold, 0.35)) +
              P('M 8 -36 C 34 -36 44 -24 60 -36 V 2 C 44 14 34 2 8 4 Z', '#D0433F', F(circ(34, -16, 6), C.gold)),
            2,
            0,
            '--r:4deg',
          ),
        ) +
        P('M 6 330 H 594 V 612 H 6 Z', wood, L('M 6 400 H 594 M 6 470 H 594 M 6 540 H 594', dk(wood, 0.25), 4)) +
        P('M -8 316 H 608 V 352 H -8 Z', lt(wood, 0.18)) +
        P('M 6 352 H 48 V 612 H 6 Z M 552 352 H 594 V 612 H 552 Z', dk(wood, 0.18)) +
        // Shelves of toys for wider screens.
        both(
          P('M -420 300 H -60 V 322 H -420 Z', lt(wood, 0.1)) +
            toyBlock(-110, 300, '#D0433F', at(0, 0, 1, F(STAR(13, 0.5), C.gold))) +
            toyBlock(-164, 300, '#F2B53F', F(circ(0, 0, 11), '#3FA58E')) +
            toyBlock(-137, 249, '#5F9FD8', at(0, 0, 0.9, F(HEART, '#D0433F'))) +
            teddy(-270, 214, 0.86, 100, '#A97A9E'),
        ) +
        // Fairy lights along a green garland.
        L(
          'M -400 -10 Q -250 60 -100 -10 Q 50 60 200 -34 Q 300 -60 400 -34 Q 550 60 700 -10 Q 850 60 1000 -10',
          '#2C5C48',
          20,
        ) +
        L(
          'M -400 -10 Q -250 60 -100 -10 Q 50 60 200 -34 Q 300 -60 400 -34 Q 550 60 700 -10 Q 850 60 1000 -10',
          '#5B9A6B',
          9,
        ) +
        [
          [-340, 14],
          [-250, 26],
          [-160, 14],
          [-40, 16],
          [28, 27],
          [96, 16],
          [160, -14],
          [230, -42],
          [300, -46],
          [370, -42],
          [440, -14],
          [504, 16],
          [572, 27],
          [640, 16],
          [760, 14],
          [850, 26],
          [940, 14],
        ]
          .map(([x, y], i) =>
            move(
              'twinkle',
              P(circ(x, y + 12, 8.5, 10), ['#F6C945', '#EF7F96', '#7FC4E8', '#FFFDF6'][i % 4], '', 3.4),
              0.8,
              (i % 3) * 0.55,
              '--dim:0.45',
            ),
          )
          .join('') +
        ground('#D9A877') +
        L('M -1300 636 H 1900', '#8A5A3C', 5) +
        L([...Array(56)].map((_, i) => `M ${-600 + i * 32} 628 v 15`).join(' '), '#8A5A3C', 6) +
        drift(130, at(130, 636, 0.82, toyTrain), 19, -420, 1020) +
        nutcracker(-190, 668, 1, '#3A4E86', '#FFFDF6', 0.5) +
        nutcracker(790, 668, 1, '#D0433F', '#FFFDF6', 0.2) +
        nutcracker(42, 670, 0.98, '#D0433F', '#3A4E86') +
        nutcracker(558, 670, 0.98, '#3A4E86', '#D0433F', 0.35)
      );
    },
  },
  {
    id: 'village',
    name: 'Spooky Village',
    draw: () =>
      sky('#8E80B4') +
      ellipse(300, 210, 300, 300, '#A99BC6') +
      ellipse(300, 200, 246, 246, '#F8E7B4') +
      ellipse(130, 170, 22, 18, '#EED796') +
      ellipse(196, 60, 16, 13, '#EED796') +
      ellipse(470, 110, 26, 21, '#EED796') +
      stars(
        [
          [30, 60],
          [566, 40],
          [596, 250, 0, 0.7],
          [6, 220, 0, 0.7],
          [-90, 120],
          [690, 130],
        ],
        '#FBEFC6',
      ) +
      clouds(
        [
          [540, 170, 1.4, 70],
          [-120, 100, 1.5, 80],
          [240, 24, 1.2, 75],
        ],
        '#7A6CA2',
      ) +
      wide(
        F('M 0 610 V 500 C 120 440 220 470 300 520 C 400 460 500 450 600 500 V 610 Z', '#7A6CA2') +
          house(146, 0.95, '#6B5E92') +
          house(462, 0.95, '#6B5E92') +
          house(26, 1.35, '#5C5080') +
          house(576, 1.45, '#5C5080'),
      ) +
      bats([
        [28, 140, 1.2, 13],
        [500, 210, 1.1, -16],
        [420, 40, 1, -12],
        [-160, 160, 1.2, 15],
        [30, 300, 0.9, 11],
        [860, 120, 1.1, -14],
      ]) +
      drift(168, at(168, 84, 1.05, move('bob', witch, 1.7, 0, '--h:26px')), 15, -420, 1250) +
      at(562, 400, 1, move('bob', ghost, 1.9, 0, '--h:34px')) +
      ground('#A79CC0') +
      pumpkin(52, 654, 1.15) +
      pumpkin(546, 658, 1.2),
  },
  {
    id: 'cemetery',
    name: 'Cemetery',
    draw: () => {
      const iron = '#333B4F';
      return (
        sky('#55788C') +
        ellipse(118, 128, 150, 150, '#668A9B') +
        ellipse(118, 128, 78, 78, '#F6EFC8') +
        ellipse(92, 108, 14, 12, '#E6DCA8') +
        ellipse(142, 154, 18, 14, '#E6DCA8') +
        ellipse(140, 96, 8, 7, '#E6DCA8') +
        stars(
          [
            [250, 90, 0, 0.7],
            [400, 100, 10, 0.8],
            [480, 40],
            [566, 130, 0, 0.8],
            [-90, 40],
            [690, 90],
            [510, 200, 0, 0.7],
          ],
          '#F6EFC8',
        ) +
        clouds(
          [
            [200, 176, 1.2, 66],
            [500, 110, 1.3, 78],
            [-160, 210, 1.3, 72],
          ],
          '#7F9FAE',
          0.9,
        ) +
        bare(500, 0.95, '#3F5566', -1) +
        wide(
          F('M 0 610 V 440 C 110 380 210 420 300 470 C 390 410 500 390 600 450 V 610 Z', '#6C8F94') +
            farGraves(
              [
                [116, 424, 0.9, 0],
                [172, 432, 0.8, 1],
                [86, 474, 1.1, 1],
                [430, 438, 0.8, 0],
                [486, 428, 0.9, 1],
                [524, 474, 1.1, 0],
              ],
              '#4E6B78',
            ) +
            railings(506, iron),
        ) +
        bats([
          [420, 56, 1, -13],
          [-140, 150, 1.1, 15],
          [820, 190, 1, -17],
        ]) +
        drift(446, at(446, 140, 0.72, move('bob', ghost, 1.8, 0, '--h:36px')), 24, -420, 1080) +
        at(0, 14, 1, gateArch(iron)) +
        at(300, 20, 1.75, SKULL()) +
        ground('#86A384') +
        pillar(30, 264) +
        pillar(570, 264) +
        raven(34, 250, 0.92) +
        // A lantern on the other gatepost.
        move('twinkle', ellipse(570, 214, 52, 52, '#FBDD8A', 0.4), 1.4, 0, '--dim:0.45') +
        P('M 552 246 L 548 200 H 592 L 588 246 Z', '#FBDD8A') +
        at(570, 230, 1, move('swell', P(FLAME, '#EE8A4A', '', 2.6), 0.5, 0, '--k:0.85,1.15')) +
        P('M 542 202 L 570 176 L 598 202 Z M 546 252 V 242 H 594 V 252 Z', iron) +
        shyGhost(548, 640, 0.92) +
        grave(548, 662, 1.12, 0, '#A9B3BD', 3) +
        grave(40, 662, 1.02, 1, '#B4BCC2', -5) +
        bonyHand(96, 668, 0.8) +
        mist([
          [120, 604, 1.2, 44],
          [470, 616, 1.3, 52],
          [-240, 598, 1.3, 48],
          [800, 610, 1.2, 56],
        ])
      );
    },
  },
  {
    id: 'park',
    name: 'Puppy Park',
    draw: () =>
      sky('#DDEBDD') +
      clouds([
        [240, 60, 1.1, 75],
        [520, 90, 1.2, 88],
        [-160, 40, 1.1, 80],
        [790, 150, 1, 92],
      ]) +
      wide(F('M 0 610 V 450 C 80 400 160 420 220 480 C 300 420 420 400 600 440 V 610 Z', '#BCD3B4')) +
      tree(590, 2.1, '#9FC08E', '#9C8468') +
      tree(12, 1.5, '#AECB9D', '#9C8468') +
      kite(72, 142, 0.95) +
      flutter([
        [470, 130, 0.9, 26, C.lav],
        [-90, 210, 0.9, 31, C.coral],
      ]) +
      kennel(562, 1.15) +
      ground('#A9C68F') +
      at(
        76,
        668,
        1,
        P(
          'M -16 -4 C -24 -14 -36 -4 -28 2 C -36 8 -24 18 -16 8 H 16 C 24 18 36 8 28 2 C 36 -4 24 -14 16 -4 Z',
          C.cream,
        ),
      ) +
      ellipse(48, 640, 18, 4, INK, 0.15) +
      at(
        48,
        618,
        1,
        move(
          'hop',
          P(circ(0, 0, 20), C.coral, F('M -24 -4 Q 0 8 24 -4 V 6 Q 0 18 -24 6 Z', C.cream)),
          1.1,
          0,
          '--h:-90px',
        ),
      ),
  },
  {
    id: 'hills',
    name: 'Unicorn Hills',
    draw: () =>
      sky('#E3DBF4') +
      stars(
        [
          [170, 60, 0, 1.1],
          [300, -30],
          [440, 40, 0, 0.9],
          [560, 110, 10, 1.1],
          [30, 60],
          [110, 150, 0, 0.8],
          [-80, 120],
          [680, 60],
        ],
        '#FFFFFF',
        12,
      ) +
      at(
        -20,
        390,
        1,
        RAINBOW.map((c, i) =>
          L(`M ${-(190 - i * 17)} 0 A ${190 - i * 17} ${190 - i * 17} 0 0 1 ${190 - i * 17} 0`, c, 18),
        ).join(''),
      ) +
      shootingStar(470, 96, '#FFFFFF', 7) +
      shootingStar(210, 70, '#FFFFFF', 9, 4) +
      clouds([
        [330, 90, 1.2, 80],
        [-140, 60, 1.1, 90],
        [780, 180, 1.2, 85],
      ]) +
      wide(F('M 0 610 V 400 C 90 350 190 400 260 480 C 330 420 440 330 600 330 V 610 Z', '#CFC2EC')) +
      at(546, 340, 1, move('rock', unicorn(0, 0, 0.85), 2.2, 0, '--r:2deg')) +
      at(40, 384, 1, move('rock', unicorn(0, 0, 0.62, -1), 1.8, 1, '--r:3deg')) +
      wide(cloud(40, 520, 1.6) + cloud(572, 510, 1.7)) +
      ground('#C7DDB9') +
      tulip(56, 662, 1.1, C.gold) +
      tulip(544, 662, 1.1, C.pink),
  },
  {
    id: 'volcano',
    name: 'Volcano',
    draw: () =>
      sky('#F8E2CB') +
      clouds(
        [
          [60, 40, 1.3, 70],
          [540, 60, 1.4, 80],
          [-160, 130, 1.3, 75],
          [800, 20, 1.2, 85],
        ],
        '#EBC9B4',
      ) +
      wide(F('M -40 610 L 60 400 L 170 610 Z M 430 610 L 540 390 L 660 610 Z', '#E3BBA4')) +
      at(300, 84, 1, move('swell', ellipse(0, 0, 150, 92, '#F9BE7C', 0.55), 0.9)) +
      [0, 1, 2, 3, 4, 5, 6, 7]
        .map((i) =>
          lava(
            i,
            [-190, 160, -110, 220, -240, 100, -150, 190][i],
            [70, 100, 130, 60, 40, 140, 105, 85][i],
            [1.2, 1, 1.3, 1.1, 0.9, 1.1, 0.8, 1.3][i],
          ),
        )
        .join('') +
      F('M -70 610 C 40 480 130 260 190 92 H 410 C 470 260 560 480 670 610 Z', '#C98F7C') +
      F('M 330 92 H 410 C 470 260 560 480 670 610 H 520 C 430 420 360 240 330 92 Z', dk('#C98F7C', 0.12)) +
      move(
        'twinkle',
        F(
          'M 190 92 H 410 C 424 134 440 176 458 220 C 476 262 512 300 520 352 C 524 382 494 384 486 356 C 476 322 452 300 436 262 C 424 296 400 290 392 252 C 380 300 350 300 340 250 C 326 320 284 320 272 250 C 262 300 230 296 216 256 C 200 300 150 330 128 392 C 118 420 84 414 92 380 C 104 330 142 280 156 200 C 170 164 180 128 190 92 Z',
          C.coral,
        ),
        1.4,
        0,
        '--dim:0.82',
      ) +
      F('M 190 92 Q 300 124 410 92 Q 300 72 190 92 Z', C.gold) +
      rising(20, () => F(FLAME, '#F2A65A'), 9) +
      ground('#D9A98A') +
      campfire(56, 656) +
      campfire(546, 656),
  },
  {
    id: 'moon',
    name: 'Full Moon',
    draw: () =>
      sky('#5B5A8C') +
      ellipse(300, 232, 312, 312, '#6D6B9E') +
      ellipse(300, 232, 268, 268, '#F6E7B8') +
      ellipse(100, 206, 28, 24, '#EAD79F') +
      ellipse(66, 280, 14, 12, '#EAD79F') +
      ellipse(196, 62, 24, 18, '#EAD79F') +
      ellipse(414, 52, 30, 22, '#EAD79F') +
      ellipse(512, 176, 22, 19, '#EAD79F') +
      ellipse(536, 300, 16, 14, '#EAD79F') +
      ellipse(300, -4, 13, 9, '#EAD79F') +
      stars(
        [
          [24, 60],
          [82, 10, 10, 0.8],
          [576, 50],
          [520, -10, 0, 0.8],
          [6, 400, 0, 0.8],
          [596, 410, 0, 0.8],
          [-90, 150],
          [700, 170],
          [300, -80, 0, 0.8],
        ],
        '#F6E7B8',
      ) +
      shootingStar(500, 24, '#FFF8E8', 8) +
      shootingStar(20, 120, '#FFF8E8', 11, 5) +
      clouds(
        [
          [60, 340, 1.7, 60],
          [560, 240, 1.5, 72],
          [-180, 170, 1.4, 66],
          [260, 110, 1.3, 78],
        ],
        '#8A88B8',
        0.92,
      ) +
      bats([[-120, 130, 1, 22]], '#474674') +
      wide(F('M 0 610 V 500 C 80 450 160 480 240 540 C 340 470 480 460 600 510 V 610 Z', '#474674')) +
      ground('#3F3E66') +
      at(60, 656, 1.3, P(STAR(12, 0.52), C.gold, '', 3)) +
      at(540, 656, 1.3, P(MOON, C.gold, '', 3)),
  },
  {
    id: 'space',
    name: 'Outer Space',
    draw: () => {
      const dust = (n: number, r: number, c: string, o: number) =>
        F(
          [...Array(n)]
            .map((_, i) =>
              circ(
                Math.round(scatter(i + r * 90, 0.618) * 600),
                Math.round(-260 + scatter(i + r * 90, 0.7549) * 860),
                r,
              ),
            )
            .join(''),
          c,
          o,
        );
      return (
        sky('#2B2A5E') +
        // The Milky Way, then stars and stars and stars.
        wide(
          F(
            'M 0 330 C 120 250 200 60 340 10 C 440 -30 520 -110 600 -230 V -40 C 540 60 440 120 380 190 C 280 310 160 460 0 520 Z',
            '#4A3F82',
            0.75,
          ) +
            F(
              'M 0 390 C 130 300 230 120 350 60 C 450 10 540 -60 600 -160 V -100 C 540 0 440 70 370 130 C 260 230 140 390 0 450 Z',
              '#7A5BA6',
              0.5,
            ) +
            dust(46, 1.7, '#CFCBFF', 0.75) +
            dust(26, 2.8, '#FFF8E8', 0.85),
        ) +
        stars(
          [
            [170, 86],
            [402, 96, 10, 0.9],
            [28, 190, 0, 0.9],
            [574, 262, 10, 0.9],
            [20, 470],
            [580, 508, 0, 0.8],
            [244, 74, 0, 0.6],
            [466, 66, 0, 0.6],
            [300, -70, 0, 0.8],
            [120, -90, 0, 0.8],
            [496, -96],
            [-110, 60],
            [-180, 330, 0, 0.8],
            [720, 40],
            [760, 300, 0, 0.8],
          ],
          '#FFE9A8',
        ) +
        shootingStar(440, 30, '#FFF8E8', 9) +
        shootingStar(150, 40, '#FFF8E8', 12, 6) +
        // A big striped world, a ringed one, and a blue one like ours.
        at(
          76,
          126,
          1,
          move(
            'bob',
            world(
              64,
              '#F2A97E',
              F(
                'M -80 -44 Q 0 -30 80 -48 V -30 Q 0 -12 80 -28 L -80 -26 Z M -80 26 Q 0 42 80 22 V 40 Q 0 58 -80 44 Z',
                '#D9774F',
              ) +
                F('M -80 -8 Q 0 8 80 -10 V 8 Q 0 24 -80 10 Z', '#FBD9A6') +
                ellipse(20, 20, 15, 9, '#C85C4A'),
            ),
            7,
            0,
            '--h:8px',
          ),
        ) +
        at(
          526,
          128,
          1,
          move(
            'bob',
            at(
              0,
              0,
              1,
              ringed(
                46,
                '#B79AE0',
                '#F6C65B',
                F('M -60 -18 Q 0 -6 60 -20 V -8 Q 0 6 -60 -6 Z M -60 14 Q 0 26 60 10 V 18 Q 0 34 -60 24 Z', '#9676C8'),
              ),
              -18,
            ),
            8,
            3,
            '--h:10px',
          ),
        ) +
        at(
          572,
          392,
          1,
          move(
            'bob',
            world(
              44,
              '#5FB2DE',
              F(
                'M -44 -14 C -34 -34 -10 -40 2 -30 C 10 -20 -6 -14 -10 -2 C -16 12 -34 8 -44 0 Z M 12 0 C 24 -10 40 -6 46 4 V 24 C 30 34 16 26 14 16 Z M -20 24 C -8 18 4 26 0 40 H -22 Z',
                '#7CC48B',
              ) +
                F('M -40 14 Q -20 6 -4 14 Q -18 20 -40 20 Z M 4 -20 Q 22 -28 38 -18 Q 22 -12 4 -14 Z', '#FFFFFF', 0.85),
            ),
            9,
            5,
            '--h:8px',
          ),
        ) +
        // Moons.
        at(
          300,
          22,
          1,
          world(
            25,
            '#E9E4F2',
            craters(
              [
                [-9, -6, 6],
                [7, 5, 7],
                [-4, 13, 3.5],
                [10, -11, 3],
              ],
              '#C6BFDB',
            ),
          ),
        ) +
        at(
          30,
          356,
          1,
          move(
            'bob',
            world(
              27,
              '#F4DFA6',
              craters(
                [
                  [-9, -8, 6],
                  [6, 8, 7],
                  [9, -10, 3.5],
                  [-10, 11, 3],
                ],
                '#DEC27F',
              ),
            ),
            6,
            2,
            '--h:9px',
          ),
        ) +
        at(158, 50, 1, world(9, '#8FD6CC')) +
        at(
          592,
          214,
          1,
          world(
            13,
            '#F08FA8',
            craters(
              [
                [-3, -3, 3],
                [4, 4, 2.5],
              ],
              '#D56F8C',
            ),
          ),
        ) +
        at(-190, 180, 1, world(48, '#7CC4B8', F('M -60 -12 Q 0 4 60 -14 V 2 Q 0 20 -60 6 Z', '#5BA79B'))) +
        at(
          800,
          170,
          1,
          world(
            58,
            '#EE8FA9',
            craters(
              [
                [-20, -14, 12],
                [14, 12, 15],
                [20, -24, 7],
              ],
              '#D26F8D',
            ),
          ),
        ) +
        // She stands on a little moon of her own.
        P('M -1300 640 C -500 616 0 606 300 606 C 600 606 1100 616 1900 640 V 1600 H -1300 Z', '#A9A3CC', '', 3.5) +
        craters(
          [
            [52, 640, 26],
            [552, 646, 30],
            [300, 664, 22],
            [-150, 652, 34],
            [760, 654, 36],
          ],
          '#8B84B4',
        )
      );
    },
  },
];

export const sceneOf = (id: string): Scene => SCENES.find((s) => s.id === id) ?? SCENES[0];
