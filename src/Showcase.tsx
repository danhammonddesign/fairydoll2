import { STAGE } from './art/body';
import { DollSvg } from './components/DollSvg';
import { SceneSvg } from './components/SceneSvg';
import { CATEGORIES, DEFAULT_OUTFIT, DOLLS, HATS, PANTS, THEMES, applyItem } from './data';
import type { Outfit } from './types';

const BARE: Outfit = {
  ...DEFAULT_OUTFIT,
  hat: 'none',
  shirt: 'none',
  pants: 'none',
  dress: 'none',
  accessory: 'none',
  makeup: 'none',
  shoes: 'none',
};

function Sheet({ id, looks, viewBox = STAGE }: { id: string; looks: [string, Outfit][]; viewBox?: string }) {
  return (
    <section id={id} className="bg-white p-3">
      <h2 className="mb-2 font-bold">{id}</h2>
      <div className="flex flex-wrap gap-2">
        {looks.map(([name, outfit], i) => (
          <div key={i} className="w-[170px]">
            <DollSvg outfit={outfit} viewBox={viewBox} className="h-[190px] w-full rounded bg-pink-50" />
            <div className="text-center text-xs">{name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Dev-only contact sheets: everything in the wardrobe, and the awkward combinations. */
export default function Showcase() {
  return (
    <div className="w-[1450px]">
      {CATEGORIES.filter((c) => c.id !== 'closet' && c.id !== 'scene').map((c) => (
        <div key={c.id}>
          <Sheet id={c.id} looks={c.items.map((item) => [item.name, applyItem(BARE, c.id, item.id)])} />
          <Sheet
            id={`${c.id}-buttons`}
            viewBox={c.thumb}
            looks={c.items.map((item) => [item.name, applyItem(BARE, c.id, item.id)])}
          />
        </div>
      ))}

      {/* Hair has to make room for every hat. */}
      {HATS.slice(1).map((hat) => (
        <Sheet
          key={hat.id}
          id={`hat-${hat.id}`}
          looks={DOLLS.map((d) => [d.name, { ...BARE, doll: d.id, dress: 'gown-pinkP', hat: hat.id }])}
        />
      ))}

      {/* Bottoms over shoes, under a top. */}
      <Sheet
        id="separates"
        looks={PANTS.slice(1).map((p, i) => [
          p.name,
          {
            ...BARE,
            doll: DOLLS[i % DOLLS.length].id,
            pants: p.id,
            shirt: p.theme!.endsWith('P') ? `top-${p.theme}` : p.theme!,
            shoes: 'hero',
          },
        ])}
      />
      <Sheet id="barefoot" looks={PANTS.map((p) => [p.name, { ...BARE, pants: p.id }])} />
      <Sheet
        id="costumes"
        looks={THEMES.map((t, i) => [t.name, applyItem({ ...BARE, doll: DOLLS[i].id }, 'costume', t.id)])}
      />

      <section id="places" className="bg-white p-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.find((c) => c.id === 'scene')!.items.map((s) => (
            <div key={s.id} className="w-[230px]">
              <SceneSvg scene={s.id} framed className="h-[306px] w-full rounded" />
              <div className="text-center text-xs">{s.name}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
