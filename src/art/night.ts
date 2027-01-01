import type { Moment, Screen } from '../components/WholeScreen';
import { INK } from './palette';
import { dice } from './vines';

// Darkness that opens out of her parasol over the whole screen, and folds away into
// it again. It goes behind her, so that she and whatever is flying about stay bright.

/** When it has opened all the way, starts to close, and is gone. */
const OPEN = 0.24;
const CLOSE = [0.8, 0.97];
const SCALLOPS = 16;

export function night({ pen, w, h, sharp, onScreen, k }: Screen): Moment {
  const roll = dice(23);
  const parasol = onScreen(420, 250);
  const reach = Math.hypot(Math.max(parasol.x, w - parasol.x), Math.max(parasol.y, h - parasol.y));
  const her = onScreen(300, 300);
  // A little lighter around her, like moonlight.
  const dark = pen.createRadialGradient(her.x, her.y, 120 * k, her.x, her.y, 520 * k);
  dark.addColorStop(0, 'rgba(98, 76, 146, 0.86)');
  dark.addColorStop(0.45, 'rgba(50, 37, 82, 0.9)');
  dark.addColorStop(1, 'rgba(22, 15, 38, 0.95)');

  // Spread evenly enough that there are no bare patches.
  const gap = Math.sqrt((w * h) / 46);
  const stars: { x: number; y: number; size: number; beat: number }[] = [];
  for (let y = gap / 2; y < h; y += gap)
    for (let x = gap / 2; x < w; x += gap)
      stars.push({
        x: x + (roll() - 0.5) * gap * 0.9,
        y: y + (roll() - 0.5) * gap * 0.9,
        size: 3 + roll() * 6,
        beat: roll() * Math.PI * 2,
      });

  /** The edge of a parasol this big, seen from above. */
  const edge = (r: number, turn: number) => {
    const path = new Path2D();
    const spot = (i: number, out: number): [number, number] => {
      const way = (i / SCALLOPS) * Math.PI * 2 + turn;
      return [parasol.x + Math.cos(way) * r * out, parasol.y + Math.sin(way) * r * out];
    };
    path.moveTo(...spot(0, 1));
    // Curving in between its points, like the wings of a bat.
    for (let i = 0; i < SCALLOPS; i++) path.quadraticCurveTo(...spot(i + 0.5, 0.84), ...spot(i + 1, 1));
    path.closePath();
    return path;
  };

  return (t) => {
    const opening = Math.min(1, Math.max(0, (t - 0.05) / (OPEN - 0.05)));
    const closing = Math.min(1, Math.max(0, (t - CLOSE[0]) / (CLOSE[1] - CLOSE[0])));
    const size = (1 - (1 - opening) ** 2) * (1 - closing ** 2);
    if (size <= 0) return;
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.save();
    if (size < 1) {
      const shape = edge(reach * 1.25 * size, t * 2.5);
      pen.lineJoin = 'round';
      for (const [color, width] of [
        [INK, 20],
        ['#8E6CB8', 11],
      ] as const) {
        pen.strokeStyle = color;
        pen.lineWidth = width;
        pen.stroke(shape);
      }
      pen.clip(shape);
    }
    pen.fillStyle = dark;
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = '#F6E7B8';
    for (const star of stars) {
      const s = star.size * (0.7 + 0.3 * Math.sin(t * 16 + star.beat));
      pen.beginPath();
      pen.moveTo(star.x, star.y - s);
      pen.quadraticCurveTo(star.x, star.y, star.x + s, star.y);
      pen.quadraticCurveTo(star.x, star.y, star.x, star.y + s);
      pen.quadraticCurveTo(star.x, star.y, star.x - s, star.y);
      pen.quadraticCurveTo(star.x, star.y, star.x, star.y - s);
      pen.fill();
    }
    pen.restore();
  };
}
