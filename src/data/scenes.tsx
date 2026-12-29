import type { ReactNode } from 'react';
import { flower, heartPath, shell, snowflake, starPoints } from '../art/shapes';
import { RAINBOW_BANDS } from './themes';

/**
 * Places for the doll to stand. They are drawn in her own coordinates (feet at
 * y = 420, middle at x = 150) so the ground is always under her shoes, and they
 * run far past the stage so any screen shape is filled. A phone shows roughly
 * x -70 to 370; keep the interesting things in there, at her sides.
 *
 * Unlike the wardrobe these have no outlines, which is what keeps the doll in
 * front.
 */
export interface Scene {
  id: string;
  name: string;
  draw: () => ReactNode;
}

const LEFT = -700;
const RIGHT = 1000;
const TOP = -700;
const BOTTOM = 1100;

/** The whole backdrop in one soft fade. */
function Sky({ id, colors, from = -40, to = 360 }: { id: string; colors: string[]; from?: number; to?: number }) {
  return (
    <>
      <linearGradient id={`sky-${id}`} gradientUnits="userSpaceOnUse" x1={0} y1={from} x2={0} y2={to}>
        {colors.map((c, i) => (
          <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />
        ))}
      </linearGradient>
      <rect x={LEFT} y={TOP} width={RIGHT - LEFT} height={BOTTOM - TOP} fill={`url(#sky-${id})`} />
    </>
  );
}

/** Ground from `y` down, bulging up by `hill` in the middle. */
function Ground({ y, color, hill = 24 }: { y: number; color: string; hill?: number }) {
  return (
    <path d={`M ${LEFT} ${y + hill} Q 150 ${y - hill} ${RIGHT} ${y + hill} L ${RIGHT} ${BOTTOM} L ${LEFT} ${BOTTOM} Z`} fill={color} />
  );
}

/** Repeat something every `step`, off both edges, for wide screens. */
const across = (step: number, art: (x: number, i: number) => ReactNode, start = 0) => {
  const out: ReactNode[] = [];
  for (let i = Math.ceil((LEFT - start) / step); start + i * step <= RIGHT; i++) {
    out.push(<g key={i}>{art(start + i * step, Math.abs(i))}</g>);
  }
  return out;
};

/** The same art on her left and, flipped, on her right. */
const bothSides = (art: ReactNode) => (
  <>
    {art}
    <g transform="translate(300 0) scale(-1 1)">{art}</g>
  </>
);

function Cloud({ x, y, s = 1, color = '#FFFFFF' }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <ellipse cx={0} cy={0} rx={42} ry={16} />
      <circle cx={-14} cy={-10} r={16} />
      <circle cx={12} cy={-14} r={20} />
    </g>
  );
}

const clouds = (color = '#FFFFFF') => (
  <g opacity={0.85}>
    <Cloud x={-10} y={60} s={0.9} color={color} />
    <Cloud x={312} y={112} color={color} />
    <Cloud x={-170} y={130} color={color} />
    <Cloud x={470} y={40} s={1.2} color={color} />
    <Cloud x={60} y={-190} s={1.3} color={color} />
    <Cloud x={250} y={-330} color={color} />
  </g>
);

function Flower({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      <path d={flower(x, y, r)} fill={color} />
      <circle cx={x} cy={y} r={r * 0.36} fill="#FFE27A" />
    </g>
  );
}

function Tree({ x, y, h, color, trunk }: { x: number; y: number; h: number; color: string; trunk: string }) {
  return (
    <g>
      <rect x={x - h * 0.06} y={y - h * 0.4} width={h * 0.12} height={h * 0.42} fill={trunk} />
      <circle cx={x - h * 0.17} cy={y - h * 0.46} r={h * 0.2} fill={color} />
      <circle cx={x + h * 0.17} cy={y - h * 0.46} r={h * 0.2} fill={color} />
      <circle cx={x} cy={y - h * 0.68} r={h * 0.27} fill={color} />
    </g>
  );
}

function Pine({ x, y, h, color, snow }: { x: number; y: number; h: number; color: string; snow?: string }) {
  const tier = (top: number, w: number) => (
    <>
      <path d={`M ${x} ${top} L ${x + w} ${top + h * 0.42} L ${x - w} ${top + h * 0.42} Z`} fill={color} />
      {snow && <path d={`M ${x} ${top} L ${x + w * 0.4} ${top + h * 0.17} Q ${x} ${top + h * 0.24} ${x - w * 0.4} ${top + h * 0.17} Z`} fill={snow} />}
    </>
  );
  return (
    <g strokeLinejoin="round">
      <rect x={x - h * 0.05} y={y - h * 0.16} width={h * 0.1} height={h * 0.16} fill="#A87F6B" />
      {tier(y - h * 0.56, h * 0.32)}
      {tier(y - h * 0.78, h * 0.26)}
      {tier(y - h, h * 0.2)}
    </g>
  );
}

function Tower({ x, top, w, wall, roof }: { x: number; top: number; w: number; wall: string; roof: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={top} width={w} height={350 - top} fill={wall} />
      <path d={`M ${x - w * 0.68} ${top + 3} L ${x} ${top - w * 1.35} L ${x + w * 0.68} ${top + 3} Z`} fill={roof} />
      <path d={`M ${x} ${top - w * 1.3} v -20 l 18 7 l -18 7`} fill="#FF8FB1" stroke="#C98FB4" strokeWidth={2} />
      <path d={`M ${x - 7} ${top + 42} v -13 a 7 8 0 0 1 14 0 v 13 Z`} fill="#A98BC9" />
    </g>
  );
}

function Lollipop({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      <rect x={x - 4} y={y} width={8} height={360 - y} rx={4} fill="#FFFFFF" />
      <circle cx={x} cy={y} r={r} fill={color} />
      <path
        d={`M ${x} ${y} a ${r * 0.22} ${r * 0.22} 0 0 1 ${r * 0.44} 0 a ${r * 0.44} ${r * 0.44} 0 0 1 ${-r * 0.88} 0 a ${r * 0.62} ${r * 0.62} 0 0 1 ${r * 1.24} 0`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={r * 0.17}
        strokeLinecap="round"
      />
    </g>
  );
}

function Fish({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -14 0 L -28 -11 L -28 11 Z" fill={color} />
      <ellipse cx={0} cy={0} rx={18} ry={12} fill={color} />
      <path d="M 1 -11 Q 7 0 1 11" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.75} />
      <circle cx={10} cy={-3} r={2.4} fill="#5A4453" />
    </g>
  );
}

export const SCENES: Scene[] = [
  {
    id: 'plain',
    name: 'Dreamy',
    draw: () => <Sky id="plain" colors={['#FFE3F1', '#F6E6FF', '#E4F4FF']} to={440} />,
  },

  {
    id: 'castle',
    name: 'Castle',
    draw: () => (
      <g>
        <Sky id="castle" colors={['#BFE3FF', '#FFE3F1', '#FFF1DC']} />
        {clouds()}
        <Ground y={300} color="#CDEBC0" hill={14} />
        <Tower x={80} top={86} w={48} wall="#F4DDF0" roof="#C9A5E8" />
        <Tower x={220} top={86} w={48} wall="#F4DDF0" roof="#C9A5E8" />
        <rect x={-6} y={210} width={312} height={140} fill="#FBEAF6" />
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={-6 + i * 32.6} y={196} width={18} height={16} fill="#FBEAF6" />
        ))}
        <Tower x={-2} top={150} w={58} wall="#FFF3FA" roof="#FF9FC4" />
        <Tower x={302} top={150} w={58} wall="#FFF3FA" roof="#FF9FC4" />
        <Ground y={338} color="#A9DDA0" hill={8} />
        <path d="M 118 334 L 182 334 C 200 380 260 420 340 1100 L -40 1100 C 40 420 100 380 118 334 Z" fill="#FBE6BE" />
        {across(74, (x, i) => (
          <Flower x={x} y={i % 2 ? 372 : 388} r={7} color={i % 3 ? '#FF9FC4' : '#FFFFFF'} />
        ), 4)}
      </g>
    ),
  },

  {
    id: 'beach',
    name: 'Beach',
    draw: () => (
      <g>
        <Sky id="beach" colors={['#9FDCFF', '#D9F3FF', '#FFF6DC']} to={270} />
        <circle cx={268} cy={44} r={34} fill="#FFE27A" />
        <circle cx={268} cy={44} r={46} fill="#FFE27A" opacity={0.3} />
        {clouds()}
        <rect x={LEFT} y={236} width={RIGHT - LEFT} height={160} fill="#6FCDE6" />
        <rect x={LEFT} y={290} width={RIGHT - LEFT} height={100} fill="#8FDDEC" />
        {across(66, (x, i) => (
          <path d={`M ${x} ${i % 2 ? 258 : 276} q 11 -9 22 0 q 11 9 22 0`} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        ))}
        <path d={`M ${LEFT} 336 ${'q 40 -16 80 0 t 80 0 '.repeat(11)} L ${RIGHT} ${BOTTOM} L ${LEFT} ${BOTTOM} Z`} fill="#FFFFFF" />
        <path d={`M ${LEFT} 346 ${'q 40 -16 80 0 t 80 0 '.repeat(11)} L ${RIGHT} ${BOTTOM} L ${LEFT} ${BOTTOM} Z`} fill="#FFE7B8" />
        {/* palm */}
        <path d="M -28 372 C -20 300 -14 240 14 186" fill="none" stroke="#C9986B" strokeWidth={13} strokeLinecap="round" />
        {[[-62, 178], [-40, 128], [20, 118], [70, 142], [74, 200]].map(([x, y]) => (
          <path key={x} d={`M 14 184 Q ${(14 + x) / 2 - 4} ${Math.min(y, 184) - 26} ${x} ${y} Q ${(14 + x) / 2} ${(184 + y) / 2 + 2} 14 184 Z`} fill="#6CC58A" />
        ))}
        <circle cx={8} cy={190} r={7} fill="#A87350" />
        <circle cx={21} cy={192} r={7} fill="#A87350" />
        {/* parasol */}
        <path d="M 306 218 L 296 384" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
        <path d="M 234 250 C 246 190 356 184 376 244 Q 352 232 330 246 Q 304 232 282 248 Q 258 236 234 250 Z" fill="#FF9FC4" />
        <path d="M 282 248 C 286 220 296 204 307 203 C 320 204 328 222 330 246 Q 304 232 282 248 Z" fill="#FFF3FA" />
        <polygon points={starPoints(38, 412, 14)} fill="#FF9E6D" />
        <path d={shell(262, 412, 14)} fill="#FFC9DA" stroke="#E58FB0" strokeWidth={2} strokeLinejoin="round" />
      </g>
    ),
  },

  {
    id: 'forest',
    name: 'Forest',
    draw: () => (
      <g>
        <Sky id="forest" colors={['#D8F5E3', '#F3FBD9']} />
        {across(86, (x, i) => <Tree x={x} y={322} h={i % 2 ? 250 : 290} color="#BFE6C4" trunk="#D3C3A8" />, 20)}
        <Ground y={310} color="#B4E0AE" hill={10} />
        {across(330, (x) => (
          <>
            <Tree x={x} y={366} h={320} color="#8FD19A" trunk="#B98F6E" />
            <Tree x={x - 78} y={350} h={230} color="#A5DBA0" trunk="#C39E7D" />
          </>
        ), -14)}
        <Ground y={350} color="#97D08F" hill={8} />
        {bothSides(
          <g>
            <path d="M 26 404 q -3 -18 1 -28 h 14 q 4 10 1 28 Z" fill="#FFF6E8" />
            <path d="M 6 380 C 8 348 60 348 62 380 Q 34 388 6 380 Z" fill="#FF7F8E" />
            <circle cx={24} cy={368} r={5} fill="#FFFFFF" />
            <circle cx={42} cy={366} r={4} fill="#FFFFFF" />
            <circle cx={34} cy={377} r={3} fill="#FFFFFF" />
          </g>,
        )}
        {across(58, (x, i) => (
          <path d={`M ${x} ${i % 2 ? 432 : 396} q -2 -14 -8 -18 M ${x} ${i % 2 ? 432 : 396} v -20 M ${x} ${i % 2 ? 432 : 396} q 2 -14 8 -18`} fill="none" stroke="#74BB74" strokeWidth={4} strokeLinecap="round" />
        ), 10)}
      </g>
    ),
  },

  {
    id: 'garden',
    name: 'Garden',
    draw: () => (
      <g>
        <Sky id="garden" colors={['#AEE2FF', '#E9F8FF']} />
        <circle cx={34} cy={34} r={30} fill="#FFE27A" />
        <Cloud x={300} y={70} />
        <Cloud x={-160} y={110} />
        <Cloud x={480} y={120} s={1.2} />
        <Ground y={296} color="#BDE8A9" hill={16} />
        <rect x={LEFT} y={286} width={RIGHT - LEFT} height={10} fill="#FFFFFF" />
        <rect x={LEFT} y={326} width={RIGHT - LEFT} height={10} fill="#FFFFFF" />
        {across(32, (x) => <path d={`M ${x} 356 V 270 l 10 -13 l 10 13 V 356 Z`} fill="#FFFFFF" stroke="#E4E9F2" strokeWidth={2} />)}
        <Ground y={350} color="#9ED98E" hill={4} />
        {across(44, (x, i) => {
          const y = 336 - (i % 3) * 17;
          return (
            <>
              <path d={`M ${x} 386 V ${y} M ${x} 372 q 12 -3 15 -14`} fill="none" stroke="#6CBF73" strokeWidth={5} strokeLinecap="round" />
              <Flower x={x} y={y} r={16} color={['#FF9FC4', '#FFFFFF', '#C79BFF', '#FF9E6D'][i % 4]} />
            </>
          );
        }, -3)}
        {across(62, (x, i) => <Flower x={x} y={i % 2 ? 410 : 432} r={7} color={i % 3 ? '#FFFFFF' : '#FFD1E1'} />, 12)}
      </g>
    ),
  },

  {
    id: 'sea',
    name: 'Under the Sea',
    draw: () => (
      <g>
        <Sky id="sea" colors={['#A5E9F2', '#6FC8E8', '#5AA9DC']} to={420} />
        {[-60, 60, 190, 320].map((x) => (
          <path key={x} d={`M ${x} ${TOP} h 46 L ${x - 60} 380 h -70 Z`} fill="#FFFFFF" opacity={0.13} />
        ))}
        {across(170, (x, i) => (
          <>
            <path d={`M ${x} 380 c -22 -34 18 -56 -4 -92 c -14 -26 12 -44 4 -74`} fill="none" stroke="#5CC7A0" strokeWidth={13} strokeLinecap="round" />
            <path d={`M ${x + 24} 380 c 16 -26 -12 -44 4 -76`} fill="none" stroke="#7FDDB2" strokeWidth={11} strokeLinecap="round" />
            <Fish x={x + 40} y={i % 2 ? 96 : 40} s={0.9} color={i % 2 ? '#FF9E6D' : '#FFD166'} />
          </>
        ), -36)}
        {bothSides(
          <path d="M 62 384 V 326 M 62 356 Q 40 352 40 326 M 62 344 Q 82 340 80 316 M 40 340 Q 28 336 28 322" fill="none" stroke="#FF8FA8" strokeWidth={12} strokeLinecap="round" />,
        )}
        <Ground y={372} color="#FFE9C2" hill={8} />
        {[[24, 206, 9], [36, 176, 5], [276, 236, 7], [290, 196, 11], [268, 160, 5], [250, 20, 7], [60, 2, 6]].map(([x, y, r]) => (
          <circle key={`${x}`} cx={x} cy={y} r={r} fill="#FFFFFF" fillOpacity={0.25} stroke="#FFFFFF" strokeWidth={2.4} />
        ))}
        <polygon points={starPoints(28, 418, 13)} fill="#FF9FC4" />
        <path d={shell(270, 418, 14)} fill="#E3CCFF" stroke="#A98BD9" strokeWidth={2} strokeLinejoin="round" />
      </g>
    ),
  },

  {
    id: 'snow',
    name: 'Snowy Day',
    draw: () => (
      <g>
        <Sky id="snow" colors={['#B7D9F7', '#E4F1FF']} />
        {across(260, (x) => (
          <>
            <path d={`M ${x - 150} 340 L ${x} 120 L ${x + 150} 340 Z`} fill="#A9C6E8" />
            <path d={`M ${x} 120 L ${x + 41} 180 L ${x + 18} 170 L ${x} 190 L ${x - 20} 170 L ${x - 41} 180 Z`} fill="#FFFFFF" />
          </>
        ), 20)}
        <Ground y={316} color="#EAF4FF" hill={14} />
        {across(330, (x) => (
          <>
            <Pine x={x} y={372} h={210} color="#7FB8A8" snow="#FFFFFF" />
            <Pine x={x - 84} y={352} h={150} color="#95C8B9" snow="#FFFFFF" />
          </>
        ), -8)}
        <Ground y={364} color="#FFFFFF" hill={8} />
        {across(76, (x, i) => (
          <path d={snowflake(x, [30, 120, 210, 70][i % 4], 9)} fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
        ), 28)}
        {across(110, (x, i) => <ellipse cx={x} cy={i % 2 ? 404 : 430} rx={26} ry={5} fill="#DCEBFA" />, 20)}
      </g>
    ),
  },

  {
    id: 'night',
    name: 'Starry Night',
    draw: () => (
      <g>
        <Sky id="night" colors={['#7F7AC8', '#B79BDD', '#F0BFDD']} />
        <circle cx={262} cy={52} r={58} fill="#FFF6CF" opacity={0.25} />
        <circle cx={262} cy={52} r={38} fill="#FFF3BF" />
        <circle cx={250} cy={44} r={7} fill="#F3E19A" />
        <circle cx={274} cy={64} r={5} fill="#F3E19A" />
        {across(47, (x, i) => (
          <>
            <polygon points={starPoints(x, [14, 128, 66, 190, 100][i % 5], i % 3 ? 5 : 9)} fill="#FFF3BF" />
            <circle cx={x + 20} cy={[-60, 84, 160, 30][i % 4]} r={2.4} fill="#FFFFFF" />
            <polygon points={starPoints(x + 8, [-120, -240, -180][i % 3], 7)} fill="#FFF3BF" />
          </>
        ), 12)}
        <Ground y={286} color="#A58BCB" hill={26} />
        {across(330, (x) => <Tree x={x} y={350} h={190} color="#8D78BC" trunk="#75639F" />, 0)}
        <Ground y={344} color="#8C7CC2" hill={10} />
        {across(64, (x, i) => <circle cx={x} cy={i % 2 ? 372 : 414} r={4} fill="#FFF3BF" opacity={0.85} />, 26)}
      </g>
    ),
  },

  {
    id: 'rainbow',
    name: 'Rainbow Sky',
    draw: () => (
      <g>
        <Sky id="rainbow" colors={['#A9DCFF', '#E8F6FF']} />
        {RAINBOW_BANDS.map((c, i) => (
          <circle key={c} cx={150} cy={300} r={236 - i * 17} fill="none" stroke={c} strokeWidth={17.6} opacity={0.8} />
        ))}
        {across(92, (x, i) => <Cloud x={x} y={i % 2 ? 330 : 346} s={1.5} color="#F4F0FF" />, 12)}
        <Ground y={372} color="#FFFFFF" hill={0} />
        {across(84, (x, i) => <Cloud x={x} y={i % 2 ? 376 : 386} s={1.4} />, -20)}
        {across(130, (x, i) => <Cloud x={x} y={i % 2 ? 422 : 436} s={1.1} color="#F1EDFF" />, 20)}
        <path d={heartPath(16, 40, 13)} fill="#FF9FC4" />
        <path d={heartPath(286, 24, 10)} fill="#FFC2D4" />
        <polygon points={starPoints(276, 78, 9)} fill="#FFE27A" />
        <polygon points={starPoints(46, 4, 8)} fill="#FFE27A" />
      </g>
    ),
  },

  {
    id: 'candy',
    name: 'Candy Land',
    draw: () => (
      <g>
        <Sky id="candy" colors={['#FFD6E8', '#FFF0F6', '#E6F7FF']} />
        {clouds('#FFFFFF')}
        <Ground y={286} color="#CDF0E4" hill={28} />
        {across(330, (x) => (
          <>
            <Lollipop x={x} y={196} r={42} color="#FF8FB1" />
            <Lollipop x={x - 74} y={246} r={32} color="#8FD6F5" />
            <Lollipop x={x + 52} y={270} r={24} color="#C79BFF" />
          </>
        ), -2)}
        <Ground y={344} color="#FFC2D9" hill={10} />
        <path d={`M ${LEFT} 356 ${'q 17 24 34 0 '.repeat(50)} L ${RIGHT} 330 L ${LEFT} 330 Z`} fill="#FFFFFF" opacity={0.75} />
        {across(27, (x, i) => (
          <rect x={x} y={[388, 424, 404, 438, 414][i % 5]} width={14} height={5} rx={2.5} fill={RAINBOW_BANDS[i % 6]} transform={`rotate(${(i * 47) % 180} ${x + 7} ${410})`} />
        ))}
      </g>
    ),
  },

  {
    id: 'bedroom',
    name: 'Bedroom',
    draw: () => (
      <g>
        <rect x={LEFT} y={TOP} width={RIGHT - LEFT} height={BOTTOM - TOP} fill="#FFE9F2" />
        {across(48, (x) => <rect x={x} y={TOP} width={24} height={1060} fill="#FFDFEC" />)}
        {/* bunting */}
        <path d={`M ${LEFT} 8 ${'q 85 40 170 0 '.repeat(10)}`} fill="none" stroke="#FFFFFF" strokeWidth={4} />
        {across(34, (x, i) => {
          const t = (((x - LEFT) % 170) + 170) % 170 / 170;
          const y = 8 + 80 * t * (1 - t);
          return <path d={`M ${x - 11} ${y} h 22 l -11 20 Z`} fill={['#FF9FC4', '#BFE8FF', '#FFF0A8', '#C9F0D6'][i % 4]} />;
        }, 14)}
        {/* window */}
        <rect x={-62} y={92} width={104} height={124} rx={10} fill="#FFFFFF" />
        <rect x={-53} y={101} width={86} height={106} rx={5} fill="#BFE6FF" />
        <Cloud x={-14} y={150} s={0.7} />
        <path d="M -10 101 V 207 M -53 154 H 33" stroke="#FFFFFF" strokeWidth={6} />
        <path d="M -74 84 H 54 C 50 130 44 160 26 176 C 36 140 34 110 26 92 H -46 C -54 110 -56 140 -46 176 C -64 160 -70 130 -74 84 Z" fill="#C9A5E8" />
        {/* shelf */}
        <rect x={252} y={196} width={120} height={9} rx={4} fill="#D9A97F" />
        <rect x={264} y={160} width={12} height={36} fill="#FF9FC4" />
        <rect x={278} y={152} width={12} height={44} fill="#8FD6F5" />
        <rect x={292} y={164} width={12} height={32} fill="#FFD166" />
        <circle cx={330} cy={182} r={14} fill="#D9A97F" />
        <circle cx={330} cy={162} r={11} fill="#D9A97F" />
        <circle cx={321} cy={153} r={5} fill="#D9A97F" />
        <circle cx={339} cy={153} r={5} fill="#D9A97F" />
        <path d={heartPath(306, 100, 20)} fill="#FF9FC4" />
        {/* floor and rug */}
        <rect x={LEFT} y={350} width={RIGHT - LEFT} height={BOTTOM} fill="#F0CFA6" />
        <rect x={LEFT} y={340} width={RIGHT - LEFT} height={12} fill="#FFFFFF" />
        {[384, 424, 470, 530, 610, 720].map((y) => <rect key={y} x={LEFT} y={y} width={RIGHT - LEFT} height={3} fill="#E2BC8E" />)}
        <ellipse cx={150} cy={416} rx={150} ry={30} fill="#FFFFFF" />
        <ellipse cx={150} cy={416} rx={136} ry={25} fill="#E3CCFF" />
        <ellipse cx={150} cy={416} rx={104} ry={18} fill="#F4EAFF" />
      </g>
    ),
  },

  {
    id: 'theatre',
    name: 'On Stage',
    draw: () => (
      <g>
        <Sky id="theatre" colors={['#8E6BB5', '#C79BD9']} />
        <path d={`M 110 ${TOP} H 190 L 300 420 H 0 Z`} fill="#FFF6CF" opacity={0.3} />
        {across(58, (x, i) => <polygon points={starPoints(x, [110, 190, 60, 250][i % 4], 8)} fill="#FFF0A8" opacity={0.8} />, 34)}
        <rect x={LEFT} y={350} width={RIGHT - LEFT} height={BOTTOM} fill="#E3AE7E" />
        {across(70, (x) => <path d={`M ${x} 350 L ${150 + (x - 150) * 2.6} ${BOTTOM}`} stroke="#CF9766" strokeWidth={3} />, 10)}
        <ellipse cx={150} cy={416} rx={150} ry={28} fill="#FFF6CF" opacity={0.55} />
        {bothSides(
          <g>
            <path d={`M ${LEFT} ${TOP} H 46 C 52 120 34 250 -6 392 H ${LEFT} Z`} fill="#F0628A" />
            {[20, -20, -60, -110, -170, -240, -320].map((x) => (
              <path key={x} d={`M ${x} ${TOP} C ${x + 4} 120 ${x - 14} 260 ${x - 42} 392`} fill="none" stroke="#D44A74" strokeWidth={7} />
            ))}
            <path d="M -40 262 Q 0 282 40 250" fill="none" stroke="#FFD166" strokeWidth={9} strokeLinecap="round" />
          </g>,
        )}
        <path d={`M ${LEFT} ${TOP} H ${RIGHT} V 6 ${'q -42.5 46 -85 0 '.repeat(20)} Z`} fill="#F0628A" />
        <path d={`M ${RIGHT} 6 ${'q -42.5 46 -85 0 '.repeat(20)}`} fill="none" stroke="#FFD166" strokeWidth={6} />
      </g>
    ),
  },
];

export const sceneOf = (id: string): Scene => SCENES.find((s) => s.id === id) ?? SCENES[0];
