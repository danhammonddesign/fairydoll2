import { useEffect, useRef } from 'react';
import { night } from '../art/night';
import { overgrowth } from '../art/overgrowth';
import { storm } from '../art/storm';

/** What a trick that fills the screen has to draw on. */
export interface Screen {
  canvas: HTMLCanvasElement;
  pen: CanvasRenderingContext2D;
  /** Its size, and how many dots there are to each of those. */
  w: number;
  h: number;
  sharp: number;
  /** Where something on her stage (see STAGE) is on the screen, and how much smaller things are there. */
  onScreen: (x: number, y: number) => { x: number; y: number };
  k: number;
}
/** Draws one moment of it: `t` goes from 0 to 1, and `now` is in ms. */
export type Moment = (t: number, now: number) => void;

const EFFECTS = { ivy: overgrowth, storm, night };
export type ScreenEffect = keyof typeof EFFECTS;

/** Whether it goes over everything but her. App.tsx lifts her above it. */
export const isBehindHer = (effect?: ScreenEffect) => effect === 'night';

/** Enough dots to look sharp, and few enough for an old phone. */
const DOTS = 1_300_000;

interface Props {
  effect: ScreenEffect;
  /** The colour of her extra. */
  color: string;
  ms: number;
  /** The drawing of her that it comes out of. */
  doll: () => Element | null;
}

/** A trick that fills the whole screen. Taps go straight through. */
export function WholeScreen({ effect, color, ms, doll }: Props) {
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
    const draw = EFFECTS[effect]({ canvas, pen, w, h, sharp, onScreen, k }, color);

    let over = false;
    const start = performance.now();
    const frame = (now: number) => {
      pen.setTransform(1, 0, 0, 1, 0, 0);
      pen.clearRect(0, 0, canvas.width, canvas.height);
      const t = (now - start) / ms;
      if (over || t >= 1) return;
      draw(Math.max(0, t), now);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    return () => {
      over = true;
    };
  }, [effect, color, ms, doll]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none fixed inset-0 h-full w-full ${isBehindHer(effect) ? 'z-10' : 'z-30'}`}
    />
  );
}
