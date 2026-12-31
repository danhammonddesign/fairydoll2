import { useEffect, useRef } from 'react';
import { FLYTRAP, IVY } from '../art/motifs';
import { INK, dk, lt } from '../art/palette';
import { growIvy, type Point } from '../art/vines';

/** Turn a drawing into a picture that can be stamped hundreds of times over. */
function stamp(art: string, size: number): Promise<HTMLCanvasElement> {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-42 -42 84 84"><g stroke-linejoin="round" stroke-linecap="round">${art}</g></svg>`;
  return new Promise((done, fail) => {
    const image = new Image(size, size);
    image.onload = () => {
      const picture = document.createElement('canvas');
      picture.width = picture.height = size;
      picture.getContext('2d')!.drawImage(image, 0, 0, size, size);
      done(picture);
    };
    image.onerror = fail;
    image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  });
}

const ease = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k));
/** From the start of the trick: when it sets off, covers everything, turns back, and has gone. */
const GROW = [0.08, 0.46, 0.6, 0.95];
/** Pictures are kept of the ivy at this many stages, so that only its newest part has to be drawn. */
const STAGES = 12;
/** Enough dots to look sharp, and few enough for an old phone. */
const DOTS = 1_300_000;

/**
 * Ivy that grows out of her wand and all over the screen, and then back into it.
 * Taps go straight through. `doll` is the drawing of her that it grows from.
 */
export function Overgrowth({ color, ms, doll }: { color: string; ms: number; doll: () => Element | null }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const pen = canvas.getContext('2d');
    const her = doll();
    if (!pen || !her || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { width: w, height: h } = canvas.getBoundingClientRect();
    const sharp = Math.min(2, devicePixelRatio, Math.sqrt(DOTS / (w * h)));
    canvas.width = Math.round(w * sharp);
    canvas.height = Math.round(h * sharp);

    // Where things on her stage (see STAGE) are on the screen.
    const box = her.getBoundingClientRect();
    const pad = getComputedStyle(her);
    const k = Math.min(
      (her.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight)) / 580,
      (her.clientHeight - parseFloat(pad.paddingTop) - parseFloat(pad.paddingBottom)) / 665,
    );
    const onScreen = (x: number, y: number) => ({
      x: box.left + box.width / 2 + (x - 300) * k,
      y: box.top + box.height / 2 + (y - 332.5) * k,
    });
    const ivy = growIvy(w, h, onScreen(424, 380), { ...onScreen(300, 385), rx: 112 * k, ry: 84 * k });

    const leafSize = Math.ceil(ivy.leaves[0].size * 2 * sharp);
    let leaves: HTMLCanvasElement[] = [];
    let trap: HTMLCanvasElement | undefined;
    let over = false;
    void Promise.all(
      [color, lt(color, 0.22), dk(color, 0.14), '#C9695A'].map((c) =>
        stamp(`<g transform="scale(1.9)">${IVY(c, 2.6)}</g>`, leafSize),
      ),
    ).then(
      (all) => (leaves = all),
      () => {},
    );
    void stamp(FLYTRAP(color), leafSize * 2).then(
      (one) => (trap = one),
      () => {},
    );

    /** The part of a vine between two lengths, without corners. */
    const line = (on: CanvasRenderingContext2D, points: Point[], near: number, far: number) => {
      let started = false;
      const to = (p: Point, bend?: Point) => {
        if (!started) on.moveTo(p.x, p.y);
        else if (bend) on.quadraticCurveTo(bend.x, bend.y, p.x, p.y);
        else on.lineTo(p.x, p.y);
        started = true;
      };
      const middle = (a: Point, b: Point, k = 0.5): Point => ({
        x: a.x + (b.x - a.x) * k,
        y: a.y + (b.y - a.y) * k,
        far: a.far + (b.far - a.far) * k,
      });
      for (let i = 1; i < points.length && points[i - 1].far < far; i++) {
        const [a, b, c] = [points[i - 1], points[i], points[i + 1]];
        if (b.far < near) continue;
        if (!started) to(i === 1 ? a : middle(a, b));
        if (b.far > far) to(middle(a, b, Math.max(started && i > 1 ? 0.5 : 0, (far - a.far) / (b.far - a.far))));
        else if (c && c.far <= far) to(middle(b, c), b);
        else to(b);
      }
    };
    const put = (on: CanvasRenderingContext2D, picture: HTMLCanvasElement, at: Point, turn: number, size: number) => {
      on.save();
      on.translate(at.x, at.y);
      on.rotate(turn);
      on.drawImage(picture, -size / 2, -size / 2, size, size);
      on.restore();
    };
    /** How long a leaf takes to open, as a stretch of vine. */
    const opening = ivy.reach * 0.09;
    /** Everything that grows between two lengths. In a picture that is kept, all its leaves are open. */
    const paint = (on: CanvasRenderingContext2D, near: number, far: number, kept = false) => {
      on.lineCap = on.lineJoin = 'round';
      const vines = ivy.vines.filter(({ points }) => points[0].far < far && points[points.length - 1].far >= near);
      // All the outlines first, so that forks have no lines across them.
      for (const [style, extra] of [
        [INK, 4.5],
        [dk(color, 0.3), 0],
      ] as const) {
        on.strokeStyle = style;
        for (const v of vines) {
          on.beginPath();
          line(on, v.points, near, far);
          on.lineWidth = v.width + extra;
          on.stroke();
        }
      }
      for (const leaf of ivy.leaves) {
        if (leaf.far <= near) continue;
        if (leaf.far > far) break;
        const open = kept ? 1 : Math.min(1, (far - leaf.far) / opening);
        // One in ten has started to turn red.
        const picture = leaves[leaf.kind === 9 ? 3 : leaf.kind % 3];
        put(on, picture, leaf, leaf.turn, leaf.size * 1.25 * open * (1.5 - 0.5 * open));
      }
    };

    /** The ivy as it is at the end of each stage. */
    const stages: HTMLCanvasElement[] = [];
    const ends = (stage: number) => (stage * ivy.reach) / STAGES;
    const keep = () => {
      const picture = document.createElement('canvas');
      picture.width = canvas.width;
      picture.height = canvas.height;
      const on = picture.getContext('2d')!;
      if (stages.length) on.drawImage(stages[stages.length - 1], 0, 0);
      on.scale(sharp, sharp);
      paint(on, ends(stages.length), ends(stages.length + 1), true);
      stages.push(picture);
    };

    const start = performance.now();
    const draw = (now: number) => {
      const t = (now - start) / ms;
      pen.setTransform(1, 0, 0, 1, 0, 0);
      pen.clearRect(0, 0, canvas.width, canvas.height);
      if (over || t >= 1) return;
      const [set, full, back, gone] = GROW;
      const far = (ivy.reach + opening) * ease(t < back ? (t - set) / (full - set) : (gone - t) / (gone - back));
      if (far > 0 && leaves.length) {
        const stage = Math.min(STAGES, Math.max(0, Math.floor(((far - opening) / ivy.reach) * STAGES + 1e-6)));
        while (stages.length < stage) keep();
        if (stage) pen.drawImage(stages[stage - 1], 0, 0);
        pen.setTransform(sharp, 0, 0, sharp, 0, 0);
        if (stage < STAGES) paint(pen, ends(stage), far);
        if (trap)
          for (const [i, bud] of ivy.buds.entries()) {
            const open = Math.min(1, (far - bud.far) / opening);
            if (open > 0) put(pen, trap, bud, bud.turn + Math.sin(now / 200 + i * 2) * 0.16, bud.size * 1.25 * open);
          }
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
    return () => {
      over = true;
    };
  }, [color, ms, doll]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
