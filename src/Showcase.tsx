import { STAGE } from './art/body';
import { EYE_STYLES, type EyeStyleId } from './art/eyes';
import { BUTTON_ICONS, TAB_ICONS, THEME_ICONS } from './art/icons';
import { DollSvg } from './components/DollSvg';
import { Icon } from './components/Icon';
import { ItemSvg } from './components/ItemSvg';
import { SceneSvg } from './components/SceneSvg';
import { CATEGORIES, DEFAULT_OUTFIT, DOLLS, HATS, PANTS, SHIRTS, SKIN_COLORS, THEMES, applyItem, dollOf } from './data';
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

function Sheet({
  id,
  looks,
  viewBox = STAGE,
  happy,
}: {
  id: string;
  looks: [string, Outfit][];
  viewBox?: string;
  happy?: boolean;
}) {
  return (
    <section id={id} className="bg-white p-3">
      <h2 className="mb-2 font-bold">{id}</h2>
      <div className="flex flex-wrap gap-2">
        {looks.map(([name, outfit], i) => (
          <div key={i} className="w-[170px]">
            <DollSvg outfit={outfit} viewBox={viewBox} happy={happy} className="h-[190px] w-full rounded bg-pink-50" />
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
      <section id="icons" className="flex flex-wrap gap-3 bg-pink-50 p-3">
        {[...Object.entries(TAB_ICONS), ...Object.entries(BUTTON_ICONS), ...Object.entries(THEME_ICONS)].map(
          ([name, art]) => (
            <div key={name} className="w-[90px] text-center text-xs">
              <Icon art={art} className="h-[84px] w-full" />
              <Icon art={art} className="mx-auto h-[28px] w-[28px]" />
              {name}
            </div>
          ),
        )}
      </section>

      <Sheet
        id="skins"
        looks={SKIN_COLORS.map((s, i) => [
          s.name,
          {
            ...BARE,
            shirt: i % 3 ? 'none' : 'cat',
            doll: DOLLS[i % 16].id,
            paints: { [`skin:${DOLLS[i % 16].id}`]: s.color },
          },
        ])}
      />
      <Sheet
        id="eyes-on"
        viewBox="100 140 400 330"
        looks={Object.entries(EYE_STYLES).map(([id, { name }], i) => [
          name,
          { ...BARE, doll: DOLLS[i % 16].id, eyeStyles: { [DOLLS[i % 16].id]: id as EyeStyleId } },
        ])}
      />
      {CATEGORIES.filter((c) => c.id !== 'scene').map((c) => (
        <div key={c.id}>
          <Sheet id={c.id} looks={c.items.map((item) => [item.name, applyItem(BARE, c.id, item.id)])} />
          <section id={`${c.id}-buttons`} className="flex flex-wrap gap-2 bg-white p-3">
            {c.items.map((item) => (
              <div key={item.id} data-item={`${c.id}:${item.id}`} className="w-[130px] text-center text-xs">
                <ItemSvg
                  category={c}
                  item={item}
                  color={item.color}
                  doll={dollOf(applyItem(BARE, c.id, item.id))}
                  className="h-[114px] w-full rounded bg-pink-50"
                />
                {item.name}
              </div>
            ))}
          </section>
        </div>
      ))}

      <section id="wigs" className="flex flex-wrap gap-2 bg-white p-3">
        {DOLLS.map((d) => (
          <div key={d.id} data-item={`wig:${d.hairStyle}`} className="w-[130px] text-center text-xs">
            <ItemSvg
              category={CATEGORIES.find((c) => c.id === 'hair')!}
              item={{ id: d.hairStyle, name: d.name, color: '' }}
              color=""
              doll={dollOf({ ...BARE, doll: d.id })}
              className="h-[157px] w-full rounded bg-pink-50"
            />
            {d.name}
          </div>
        ))}
      </section>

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
      {/* Hands in the air, with every sleeve and everything she can hold. */}
      <Sheet
        id="cheer"
        happy
        looks={[
          ...THEMES.map((t, i): [string, Outfit] => [
            t.name,
            applyItem({ ...BARE, doll: DOLLS[i % DOLLS.length].id }, 'costume', t.id),
          ]),
          ['Bare', BARE],
          ...SHIRTS.slice(1).map((s): [string, Outfit] => [s.name, { ...BARE, shirt: s.id, pants: 'cat' }]),
        ]}
      />
      <Sheet id="barefoot" looks={PANTS.map((p) => [p.name, { ...BARE, pants: p.id }])} />
      <Sheet
        id="costumes"
        looks={THEMES.map((t, i) => [
          t.name,
          applyItem({ ...BARE, doll: DOLLS[i % DOLLS.length].id }, 'costume', t.id),
        ])}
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
