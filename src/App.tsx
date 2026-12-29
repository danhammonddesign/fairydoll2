import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { DollSvg } from './components/DollSvg';
import { Sparkles } from './components/Sparkles';
import {
  CATEGORIES,
  applyItem,
  dollOf,
  findItem,
  isWearable,
  loadOutfit,
  paintItem,
  paintOf,
  randomOutfit,
  saveOutfit,
  selectedId,
  themeOf,
} from './data';
import { PALETTE } from './art/palette';
import { STAGE } from './art/body';
import { savePicture } from './savePicture';
import type { CategoryId, Item, Outfit } from './types';

/** Fixed positions so the floating background never re-shuffles on render. */
const FLOATERS = [
  { e: '💖', x: 8, y: 14, s: 26, d: 0 },
  { e: '⭐', x: 84, y: 10, s: 22, d: 1.4 },
  { e: '🌸', x: 16, y: 74, s: 24, d: 2.2 },
  { e: '✨', x: 90, y: 62, s: 20, d: 0.8 },
  { e: '🦋', x: 6, y: 44, s: 22, d: 3 },
  { e: '💕', x: 92, y: 86, s: 20, d: 2.6 },
  { e: '⭐', x: 74, y: 34, s: 16, d: 1.9 },
  { e: '✨', x: 24, y: 30, s: 16, d: 3.4 },
];

/** How many taps Undo can take back. */
const UNDO_STEPS = 50;

/** Everything off, so the doll or her hair can be seen properly. */
const UNDRESSED = {
  hat: 'none',
  shirt: 'none',
  pants: 'none',
  dress: 'none',
  accessory: 'none',
  makeup: 'none',
  shoes: 'none',
};

/** The outfit drawn on one option button. */
function previewOf(outfit: Outfit, cat: CategoryId, item: Item): Outfit {
  const next = applyItem(outfit, cat, item.id);
  switch (cat) {
    case 'doll':
      return { ...next, ...UNDRESSED };
    case 'hair':
    case 'eyes':
      return { ...next, hat: 'none' };
    case 'shirt':
    case 'pants':
      return { ...next, dress: 'none' };
    case 'shoes':
      // Long skirts would hide the shoes being previewed.
      return { ...next, dress: 'none', pants: 'none' };
    default:
      return next;
  }
}

export default function App() {
  /** What she's wearing, and the looks before it for Undo. */
  const [{ outfit, past }, setGame] = useState(() => ({ outfit: loadOutfit(), past: [] as Outfit[] }));
  const [active, setActive] = useState<CategoryId>('doll');
  const [cheer, setCheer] = useState<string | null>(null);
  /** The latest burst of stars; a new id plays it again. */
  const [burst, setBurst] = useState<{ id: number; at: CategoryId } | null>(null);
  /** Bumped by Surprise and Undo, so the tray also moves to the new pick. */
  const [rolls, setRolls] = useState(0);
  const stageRef = useRef<SVGSVGElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const cheerTimer = useRef<number | undefined>(undefined);

  const category = CATEGORIES.find((c) => c.id === active)!;
  const chosenId = selectedId(outfit, active);

  /** The worn item in this tab, if it is something that can be repainted. */
  const worn = isWearable(active) && outfit[active] !== 'none' ? findItem(active, outfit[active]) : undefined;
  const paint = isWearable(active) ? paintOf(outfit, active) : undefined;

  useEffect(() => saveOutfit(outfit), [outfit]);

  // Open each tab at the thing she's wearing instead of back at the start.
  useLayoutEffect(() => {
    const tray = optionsRef.current;
    const on = tray?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!tray || !on) return;
    const t = tray.getBoundingClientRect();
    const o = on.getBoundingClientRect();
    tray.scrollLeft += o.left + o.width / 2 - (t.left + t.width / 2);
    tray.scrollTop += o.top + o.height / 2 - (t.top + t.height / 2);
  }, [active, rolls]);

  /** Every change goes through here, so that all of them can be undone. */
  function change(next: Outfit, at: CategoryId, sparkle = true) {
    if (JSON.stringify(next) === JSON.stringify(outfit)) return;
    setGame({ outfit: next, past: [...past, outfit].slice(-UNDO_STEPS) });
    if (sparkle) setBurst((b) => ({ id: (b?.id ?? 0) + 1, at }));
  }

  function undo() {
    if (!past.length) return;
    setGame({ outfit: past[past.length - 1], past: past.slice(0, -1) });
    setRolls((n) => n + 1);
  }

  function repaint(color: string | null) {
    if (isWearable(active)) change(paintItem(outfit, active, color), active);
  }

  function surprise() {
    change(randomOutfit(outfit), 'costume');
    setRolls((n) => n + 1);
    flash('Ta-da! ✨');
  }

  function flash(msg: string) {
    setCheer(msg);
    window.clearTimeout(cheerTimer.current);
    cheerTimer.current = window.setTimeout(() => setCheer(null), 1600);
  }

  async function save() {
    if (!stageRef.current) return;
    const result = await savePicture(stageRef.current, STAGE, `${dollOf(outfit).name}-dressup.png`);
    if (result === 'saved') flash('Saved! 💾');
    if (result === 'failed') flash('Could not save 😢');
  }

  const previews = useMemo(
    () => category.items.map((item) => previewOf(outfit, active, item)),
    [outfit, active, category],
  );

  // Tabs without a paint row use that space for bigger pictures, so the tray
  // is the same height everywhere and the doll never jumps.
  const tall = !isWearable(active);

  return (
    <div className="h-[100dvh] w-full flex flex-col md:flex-row bg-[#FFEAF4] overflow-hidden">
      {/* ---------------------------------------------------------------- stage */}
      <main className="relative pt-[env(safe-area-inset-top)] flex-1 min-h-0 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFE3F1] via-[#F6E6FF] to-[#E4F4FF]">
        <div className="pointer-events-none absolute inset-0">
          {FLOATERS.map((f, i) => (
            <span
              key={i}
              className="absolute float-soft select-none opacity-70"
              style={{
                left: `${f.x}%`,
                top: `${f.y}%`,
                fontSize: f.s,
                animationDelay: `${f.d}s`,
              }}
            >
              {f.e}
            </span>
          ))}
        </div>

        <button
          onClick={undo}
          disabled={!past.length}
          aria-label="Undo"
          className="tap absolute top-[max(0.75rem,env(safe-area-inset-top))] left-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-xl shadow-lg ring-2 ring-pink-200 transition-opacity disabled:opacity-40"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-pink-500" aria-hidden>
            <path
              d="M 9 4 L 4 9 L 9 14 M 4 9 H 14 A 5.5 5.5 0 0 1 14 20 H 9"
              fill="none"
              stroke="currentColor"
              strokeWidth={3.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 z-10 flex gap-2">
          <button
            onClick={surprise}
            aria-label="Surprise me with a random outfit"
            className="tap grid h-12 w-12 place-items-center rounded-full bg-white/90 text-xl shadow-lg ring-2 ring-pink-200"
          >
            🎲
          </button>
          <button
            onClick={save}
            aria-label="Save a picture of your doll"
            className="tap grid h-12 w-12 place-items-center rounded-full bg-white/90 text-xl shadow-lg ring-2 ring-pink-200"
          >
            💾
          </button>
        </div>

        <div className="sway relative h-full w-full">
          <DollSvg ref={stageRef} outfit={outfit} className="alive h-full w-full p-3 md:p-6 drop-shadow-xl" />
          {burst && (
            <Sparkles
              key={burst.id}
              at={burst.at}
              className="pointer-events-none absolute inset-0 h-full w-full p-3 md:p-6"
            />
          )}
        </div>

        {cheer && (
          <div className="pop absolute top-1/4 left-1/2 -translate-x-1/2 z-20 rounded-full bg-white/95 px-6 py-2 text-xl font-extrabold text-pink-500 shadow-lg ring-2 ring-pink-200">
            {cheer}
          </div>
        )}
      </main>

      {/* ----------------------------------------------------------------- tray */}
      <section className="shrink-0 md:w-[440px] md:h-full bg-white/95 shadow-[0_-8px_24px_rgba(255,150,190,0.25)] md:shadow-[-8px_0_24px_rgba(255,150,190,0.2)] flex flex-col gap-2 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {/* categories */}
        <div className="no-bar flex gap-2 overflow-x-auto md:grid md:grid-cols-6 md:gap-1.5 md:overflow-visible">
          {CATEGORIES.map((c) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                aria-pressed={on}
                onClick={(e) => {
                  setActive(c.id);
                  // Swiped-past tabs pull themselves back into view when tapped.
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }}
                className={`tap flex w-[74px] shrink-0 flex-col items-center justify-center rounded-2xl px-1 py-1.5 transition-colors md:w-auto ${
                  on ? 'bg-pink-400 text-white shadow-md' : 'bg-pink-50 text-pink-400'
                }`}
              >
                <span className="text-2xl leading-none">{c.emoji}</span>
                <span className="mt-1 text-[11px] font-extrabold uppercase tracking-wide md:text-[10px] md:tracking-normal">{c.label}</span>
              </button>
            );
          })}
        </div>

        {/* options */}
        <div
          key={active}
          ref={optionsRef}
          className="no-bar flex gap-2 overflow-x-auto py-1 md:grid md:grid-cols-4 md:auto-rows-min md:content-start md:gap-3 md:flex-1 md:overflow-y-auto"
        >
          {category.items.map((item, i) => {
            const on = item.id === chosenId;
            return (
              <button
                key={item.id}
                onClick={() => change(applyItem(outfit, active, item.id), active, item.id !== 'none')}
                aria-label={item.name}
                aria-pressed={on}
                className={`tap relative shrink-0 ${tall ? 'w-[104px]' : 'w-[84px]'} md:w-full rounded-2xl border-4 bg-gradient-to-b from-[#FFF6FB] to-[#F3ECFF] p-0.5 transition-colors ${
                  on ? 'border-pink-400 shadow-md' : 'border-pink-100'
                }`}
              >
                <DollSvg
                  outfit={previews[i]}
                  viewBox={category.thumb}
                  className={`w-full ${tall ? 'h-[126px]' : 'h-[74px]'} ${active === 'costume' ? 'md:h-[150px]' : 'md:h-[92px]'}`}
                />
                {themeOf(item.theme) && (
                  <span
                    className="absolute -top-1.5 -left-1.5 grid h-6 w-6 place-items-center rounded-full bg-white text-xs shadow ring-1 ring-pink-100"
                    title={themeOf(item.theme)!.name}
                  >
                    {themeOf(item.theme)!.emoji}
                  </span>
                )}
                <span className="block truncate rounded-b-xl bg-white/70 text-[10px] font-bold text-pink-500">
                  {item.name}
                </span>
                {on && (
                  <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-pink-400 text-xs text-white shadow">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* colours */}
        {!tall && (
          <div className="no-bar flex h-11 shrink-0 items-center gap-2 overflow-x-auto">
            {worn && (
              <>
                <span className="shrink-0 text-lg" aria-hidden>
                  🎨
                </span>
                {/* First dot puts the item's own colour back. */}
                {[null, ...PALETTE].map((c) => (
                  <button
                    key={c ?? 'own'}
                    onClick={() => repaint(c)}
                    aria-label={c ? `Colour ${c}` : 'Original colour'}
                    aria-pressed={(paint ?? null) === c}
                    className={`tap grid h-9 w-9 shrink-0 place-items-center rounded-full border-4 ${
                      (paint ?? null) === c ? 'border-pink-500' : 'border-white'
                    } shadow`}
                    style={{ backgroundColor: c ?? worn.color }}
                  >
                    {!c && (
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-white/90 text-sm font-extrabold leading-none text-pink-500">
                        ↺
                      </span>
                    )}
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
