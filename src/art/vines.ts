// Ivy that grows from one spot until it covers everything, worked out before it is drawn.
// Every bit of it knows how far along the vine it is, so growing backwards is only a
// matter of counting down.

export interface Point {
  x: number;
  y: number;
  /** How far along the vine it is from the root. */
  far: number;
}
export interface Leaf extends Point {
  turn: number;
  size: number;
  /** Which picture. */
  kind: number;
}
export interface Ivy {
  vines: { points: Point[]; width: number }[];
  /** Nearest the root first. */
  leaves: Leaf[];
  /** The tips of the longest vines. */
  buds: Leaf[];
  /** How far the furthest tip is. */
  reach: number;
}
interface Oval {
  x: number;
  y: number;
  rx: number;
  ry: number;
}

/** The same numbers every time. */
export function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** How many patches of light the ivy grows towards: enough to cover any screen. */
const LIGHTS = 300;

/**
 * Patches of light are scattered all over, and the ivy grows towards whichever are
 * nearest until it has reached them all. It leaves `clear` alone, which is her face.
 */
export function growIvy(w: number, h: number, root: { x: number; y: number }, clear: Oval): Ivy {
  const roll = dice(7);
  const gap = Math.sqrt((w * h) / LIGHTS);
  const step = gap * 0.5;
  const inside = (x: number, y: number) => Math.hypot((x - clear.x) / clear.rx, (y - clear.y) / clear.ry);

  interface Node extends Point {
    from: number;
    /** How much grows from it. */
    load: number;
  }
  const nodes: Node[] = [{ ...root, far: 0, from: -1, load: 0 }];
  const lights: { x: number; y: number; near: number; d: number }[] = [];
  const cols = Math.ceil(w / gap);
  const rows = Math.ceil(h / gap);
  for (let i = 0; i < cols * rows; i++) {
    const x = ((i % cols) + 0.1 + roll() * 0.8) * (w / cols);
    const y = (Math.floor(i / cols) + 0.1 + roll() * 0.8) * (h / rows);
    if (inside(x, y) > 1.1) lights.push({ x, y, near: 0, d: Math.hypot(x - root.x, y - root.y) });
  }

  for (let round = 0; round < 400 && lights.length; round++) {
    const pull = new Map<number, [number, number]>();
    for (const l of lights) {
      const n = nodes[l.near];
      const p = pull.get(l.near) ?? [0, 0];
      p[0] += (l.x - n.x) / l.d;
      p[1] += (l.y - n.y) / l.d;
      pull.set(l.near, p);
    }
    const first = nodes.length;
    for (const [i, [px, py]] of pull) {
      const n = nodes[i];
      // A little to one side each time, so that it wanders.
      const way = Math.atan2(py, px) + (roll() - 0.5) * 0.9;
      let x = n.x + Math.cos(way) * step;
      let y = n.y + Math.sin(way) * step;
      const k = inside(x, y);
      if (k < 1) {
        x = clear.x + (x - clear.x) / (k || 1);
        y = clear.y + (y - clear.y) / (k || 1);
      }
      nodes.push({ x, y, far: n.far + step, from: i, load: 0 });
    }
    for (let i = lights.length - 1; i >= 0; i--) {
      const l = lights[i];
      for (let j = first; j < nodes.length; j++) {
        const d = Math.hypot(l.x - nodes[j].x, l.y - nodes[j].y);
        if (d < l.d) [l.near, l.d] = [j, d];
      }
      if (l.d < gap * 0.62) lights.splice(i, 1);
    }
  }

  // Follow the heaviest shoot at every fork; the others start vines of their own.
  for (let i = nodes.length - 1; i > 0; i--) nodes[nodes[i].from].load += nodes[i].load + 1;
  const shoots = nodes.map(() => [] as number[]);
  for (let i = 1; i < nodes.length; i++) shoots[nodes[i].from].push(i);
  for (const list of shoots) list.sort((a, b) => nodes[b].load - nodes[a].load);
  const vines: Ivy['vines'] = [];
  const tips: Leaf[] = [];
  const starts: [from: number, first: number][] = shoots[0].map((i) => [0, i]);
  for (let next = starts.pop(); next; next = starts.pop()) {
    const [from, first] = next;
    const points: Point[] = [nodes[from]];
    let last = from;
    for (let i: number | undefined = first; i !== undefined; i = shoots[i][0]) {
      points.push(nodes[i]);
      for (const other of shoots[i].slice(1)) starts.push([i, other]);
      last = i;
    }
    vines.push({ points, width: gap * Math.min(0.17, 0.07 + nodes[first].load * 0.0012) });
    if (points.length > 5) tips.push({ ...nodes[last], turn: 0, size: gap * 1.5, kind: 0 });
  }

  const leaves: Leaf[] = nodes.slice(1).map((n, i) => {
    const before = nodes[n.from];
    const side = i % 2 ? 1 : -1;
    const way = Math.atan2(n.y - before.y, n.x - before.x) + side * (0.7 + roll() * 0.7);
    return {
      x: n.x + Math.cos(way) * gap * 0.2,
      y: n.y + Math.sin(way) * gap * 0.2,
      far: n.far,
      // The picture hangs point down.
      turn: way - Math.PI / 2,
      size: gap * (0.72 + roll() * 0.42),
      kind: Math.floor(roll() * 10),
    };
  });
  leaves.sort((a, b) => a.far - b.far);
  const buds = tips
    .sort((a, b) => b.far - a.far)
    .filter((t) => t.x > gap && t.x < w - gap && t.y > gap && t.y < h - gap);
  return {
    vines,
    leaves,
    buds: buds.slice(0, 9).map((b, i) => ({ ...b, turn: (i % 3) * 0.35 - 0.35 })),
    reach: Math.max(...nodes.map((n) => n.far)),
  };
}
