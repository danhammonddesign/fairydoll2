import type { Moment, Screen } from '../components/WholeScreen';
import { INK } from './palette';
import { dice } from './vines';

// Lightning that strikes what she is holding and splinters all over the screen.

interface Splinter {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  /** How far from the roses it starts and ends. */
  near: number;
  far: number;
  width: number;
}

/** From the start of the trick: when each strike lands. They are over a second apart, so that nothing flickers. */
const STRIKES = [0.14, 0.44];
/** How long a strike takes to splinter all the way. */
const SPREAD = 0.13;
/** When each starts to die away, and is gone. */
const FADES = [
  [0.4, 0.56],
  [0.7, 0.92],
];

/** Jagged, and forking as it goes. */
function crack(
  into: Splinter[],
  roll: () => number,
  unit: number,
  clear: (x: number, y: number) => { x: number; y: number },
  from: { x: number; y: number; far: number },
  way: number,
  length: number,
  width: number,
  forks: number,
) {
  let { x, y, far } = from;
  for (let gone = 0, i = 0; gone < length; i++) {
    const step = unit * (0.5 + roll() * 0.9);
    // Zig, then zag.
    const turn = way + (i % 2 ? 1 : -1) * (0.15 + roll() * 0.6);
    const to = clear(x + Math.cos(turn) * step, y + Math.sin(turn) * step);
    const slim = width * (1 - 0.65 * (gone / length));
    into.push({ ax: x, ay: y, bx: to.x, by: to.y, near: far, far: far + step, width: slim });
    [x, y, far, gone] = [to.x, to.y, far + step, gone + step];
    if (forks && roll() < 0.3) {
      const side = roll() < 0.5 ? -1 : 1;
      const rest = Math.max(unit * 2, (length - gone) * (0.25 + roll() * 0.4));
      crack(into, roll, unit, clear, { x, y, far }, way + side * (0.4 + roll() * 0.6), rest, slim * 0.68, forks - 1);
    }
  }
}

export function storm({ canvas, pen, w, h, sharp, onScreen, k }: Screen): Moment {
  const roll = dice(11);
  const roses = onScreen(430, 352);
  const unit = Math.sqrt(w * h) / 15;
  const reach = Math.hypot(Math.max(roses.x, w - roses.x), Math.max(roses.y, h - roses.y));
  /** Her face stays clear of it. */
  const face = { ...onScreen(300, 385), rx: 112 * k, ry: 84 * k };
  const clear = (x: number, y: number) => {
    const inside = Math.hypot((x - face.x) / face.rx, (y - face.y) / face.ry) || 1;
    return inside < 1 ? { x: face.x + (x - face.x) / inside, y: face.y + (y - face.y) / inside } : { x, y };
  };

  const strikes = STRIKES.map((_, n) => {
    const splinters: Splinter[] = [];
    const arms = n ? 11 : 9;
    for (let i = 0; i < arms; i++) {
      const way = ((i + n * 0.5 + (roll() - 0.5) * 0.5) / arms) * Math.PI * 2;
      crack(splinters, roll, unit, clear, { ...roses, far: 0 }, way, reach * 1.35, n ? 8 : 7, 2);
    }
    const seen = splinters.filter(
      ({ ax, ay, bx, by }) =>
        Math.max(ax, bx) > 0 && Math.min(ax, bx) < w && Math.max(ay, by) > 0 && Math.min(ay, by) < h,
    );
    // The bolt itself, from the top of the screen down to the roses.
    const bolt: Splinter[] = [];
    let [x, y] = [roses.x + (n ? -0.3 : 0.12) * w, -20];
    const top = y;
    for (let i = 1; i <= 7; i++) {
      const down = i / 7;
      const off = i === 7 ? 0 : (i % 2 ? 1 : -1) * unit * (0.5 + roll() * 0.6);
      const [bx, by] = [x + (roses.x - x) * (1 / (8 - i)) + off, top + (roses.y - top) * down];
      bolt.push({ ax: x, ay: y, bx, by, near: (i - 1) / 7, far: down, width: n ? 15 : 13 });
      [x, y] = [bx, by];
    }
    return { bolt, splinters: seen, whole: undefined as HTMLCanvasElement | undefined };
  });

  /** Every piece between two lengths, a layer at a time so that joins have no lines across them. */
  const strike = (pieces: Splinter[], near: number, far: number, thin: number, on = pen) => {
    const paths = new Map<number, Path2D>();
    for (const s of pieces) {
      if (s.near >= far || s.far <= near) continue;
      const size = Math.max(1, Math.round(s.width * 1.5) / 1.5);
      let path = paths.get(size);
      if (!path) paths.set(size, (path = new Path2D()));
      const from = Math.max(0, (near - s.near) / (s.far - s.near));
      const to = Math.min(1, (far - s.near) / (s.far - s.near));
      path.moveTo(s.ax + (s.bx - s.ax) * from, s.ay + (s.by - s.ay) * from);
      path.lineTo(s.ax + (s.bx - s.ax) * to, s.ay + (s.by - s.ay) * to);
    }
    for (const [color, extra, alpha] of [
      ['#A48BF2', 20, 0.28],
      ['#C9B8FF', 11, 0.4],
      [INK, 4.5, 1],
      ['#FFF3B8', 0, 1],
    ] as const) {
      on.strokeStyle = color;
      on.globalAlpha = alpha;
      for (const [size, path] of paths) {
        on.lineWidth = size * thin + extra * Math.min(1, thin * 1.4);
        on.stroke(path);
      }
    }
    on.globalAlpha = 1;
  };
  const wash = (fill: string | CanvasGradient, alpha: number) => {
    if (alpha <= 0) return;
    pen.globalAlpha = Math.min(1, alpha);
    pen.fillStyle = fill;
    pen.fillRect(0, 0, w, h);
    pen.globalAlpha = 1;
  };
  // Dark everywhere but around the roses.
  const dark = pen.createRadialGradient(roses.x, roses.y, unit * 2, roses.x, roses.y, reach);
  dark.addColorStop(0, 'rgba(43, 31, 66, 0.35)');
  dark.addColorStop(0.4, 'rgba(43, 31, 66, 0.8)');
  dark.addColorStop(1, 'rgba(43, 31, 66, 0.92)');

  return (t) => {
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.lineCap = pen.lineJoin = 'round';
    wash(dark, Math.min(1, t / (STRIKES[0] * 0.8), (0.98 - t) / 0.12));
    strikes.forEach((one, n) => {
      const { bolt, splinters } = one;
      const since = (t - STRIKES[n]) / SPREAD;
      const fade = Math.max(0, (t - FADES[n][0]) / (FADES[n][1] - FADES[n][0]));
      if (since <= 0 || fade >= 1) return;
      // It goes out from the roses, and that is also how it dies away.
      const far = reach * 1.7 * Math.min(1, since) ** 0.8;
      if (since < 1 || fade) strike(splinters, reach * 1.7 * fade ** 1.5, far, 1 - fade * 0.6);
      else {
        // It holds still for a while, so one picture of it will do.
        if (!one.whole) {
          one.whole = document.createElement('canvas');
          one.whole.width = canvas.width;
          one.whole.height = canvas.height;
          const on = one.whole.getContext('2d')!;
          on.scale(sharp, sharp);
          on.lineCap = on.lineJoin = 'round';
          strike(splinters, 0, far, 1, on);
        }
        pen.drawImage(one.whole, 0, 0, w, h);
      }
      // A few beads of light running outwards.
      const bead = ((since * 0.55) % 1) * reach * 1.3;
      pen.strokeStyle = '#FFFFFF';
      pen.lineWidth = 6;
      pen.beginPath();
      for (const s of splinters)
        if (since > 1 && !fade && s.width > 2 && s.near < bead && s.far > bead) {
          pen.moveTo(s.ax, s.ay);
          pen.lineTo(s.bx, s.by);
        }
      pen.stroke();
      // The bolt lasts for a moment.
      const left = 1 - Math.max(0, (since - 2) / 0.8);
      if (left > 0) strike(bolt, 0, Math.min(1, since * 6), left);
    });
    // One soft flash with each strike.
    STRIKES.forEach((at, n) => t > at && wash('#EDE6FF', (n ? 0.3 : 0.55) * (1 - (t - at) / 0.1)));
  };
}
