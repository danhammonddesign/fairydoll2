import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Closet } from './components/Closet';
import { DollSvg } from './components/DollSvg';
import { SceneSvg } from './components/SceneSvg';
import { Sparkles } from './components/Sparkles';
import { Tile } from './components/Tile';
import {
  CATEGORIES,
  CLOSET_SIZE,
  applyItem,
  dollOf,
  findItem,
  isWearable,
  loadCloset,
  loadOutfit,
  lookFrom,
  paintItem,
  paintOf,
  randomOutfit,
  sameLook,
  saveCloset,
  saveOutfit,
  selectedId,
  themeOf,
  wearLook,
} from './data';
import { PALETTE } from './art/palette';
import { PICTURE } from './art/body';
import { savePicture } from './savePicture';
import { play, setSound, soundOn } from './sounds';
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

/** The round buttons in the top corners. */
const CORNER =
  'tap grid h-12 w-12 place-items-center rounded-full bg-white/90 text-xl shadow-lg ring-2 ring-pink-200 tablet:h-16 tablet:w-16 tablet:text-3xl';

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
  const [closet, setCloset] = useState(loadCloset);
  const [loud, setLoud] = useState(soundOn);
  const stageRef = useRef<SVGSVGElement>(null);
  const sceneRef = useRef<SVGSVGElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const cheerTimer = useRef<number | undefined>(undefined);

  const category = CATEGORIES.find((c) => c.id === active)!;
  const chosenId = active === 'closet' ? undefined : selectedId(outfit, active);

  /** The worn item in this tab, if it is something that can be repainted. */
  const worn = isWearable(active) && outfit[active] !== 'none' ? findItem(active, outfit[active]) : undefined;
  const paint = isWearable(active) ? paintOf(outfit, active) : undefined;

  useEffect(() => saveOutfit(outfit), [outfit]);
  useEffect(() => saveCloset(closet), [closet]);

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
  function change(next: Outfit, at: CategoryId, sound: Parameters<typeof play>[0]) {
    if (JSON.stringify(next) === JSON.stringify(outfit)) {
      play('tap');
      return;
    }
    play(sound);
    setGame({ outfit: next, past: [...past, outfit].slice(-UNDO_STEPS) });
    if (sound !== 'takeOff') setBurst((b) => ({ id: (b?.id ?? 0) + 1, at }));
  }

  function choose(item: Item) {
    const whole = active === 'costume' || active === 'doll' || active === 'scene';
    change(applyItem(outfit, active, item.id), active, item.id === 'none' ? 'takeOff' : whole ? 'sparkle' : 'wear');
  }

  function undo() {
    if (!past.length) return;
    play('undo');
    setGame({ outfit: past[past.length - 1], past: past.slice(0, -1) });
    setRolls((n) => n + 1);
  }

  function repaint(color: string | null) {
    if (isWearable(active)) change(paintItem(outfit, active, color), active, 'paint');
  }

  function surprise() {
    change(randomOutfit(outfit), 'costume', 'sparkle');
    setRolls((n) => n + 1);
    flash('Ta-da! ✨');
  }

  function keepLook() {
    if (closet.some((look) => sameLook(look, outfit))) {
      play('tap');
      flash('Already in here! 💖');
    } else if (closet.length >= CLOSET_SIZE) {
      play('tap');
      flash('The closet is full!');
    } else {
      play('tada');
      setCloset([lookFrom(outfit), ...closet]);
      setRolls((n) => n + 1);
      flash('In the closet! 💖');
    }
  }

  function toggleSound() {
    setSound(!loud);
    setLoud(!loud);
    play('tada');
  }

  function flash(msg: string) {
    setCheer(msg);
    window.clearTimeout(cheerTimer.current);
    cheerTimer.current = window.setTimeout(() => setCheer(null), 1600);
  }

  async function save() {
    if (!stageRef.current || !sceneRef.current) return;
    const result = await savePicture([sceneRef.current, stageRef.current], PICTURE, `${dollOf(outfit).name}-dressup.png`);
    if (result === 'saved') {
      play('tada');
      flash('Saved! 💾');
    }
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
    <div className="h-[100dvh] w-full flex flex-col side:flex-row bg-[#FFEAF4] overflow-hidden">
      {/* ---------------------------------------------------------------- stage */}
      <main className="relative pt-[env(safe-area-inset-top)] flex-1 min-h-0 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFE3F1] via-[#F6E6FF] to-[#E4F4FF]">
        <SceneSvg
          ref={sceneRef}
          scene={outfit.scene}
          className="pointer-events-none absolute inset-0 h-full w-full p-3 pt-[calc(0.75rem+env(safe-area-inset-top))] roomy:p-6 roomy:pt-[calc(1.5rem+env(safe-area-inset-top))] tablet:p-6 tablet:pt-[calc(1.5rem+env(safe-area-inset-top))]"
        />
        {outfit.scene === 'plain' && (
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
        )}

        <div className="absolute top-[max(0.75rem,env(safe-area-inset-top))] left-[max(0.75rem,env(safe-area-inset-left))] z-10 flex gap-2">
          <button
            onClick={undo}
            disabled={!past.length}
            aria-label="Undo"
            className={`${CORNER} transition-opacity disabled:opacity-40`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-pink-500 tablet:h-8 tablet:w-8" aria-hidden>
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
          <button
            onClick={toggleSound}
            aria-label="Sound"
            aria-pressed={loud}
            className={CORNER}
          >
            {loud ? '🔊' : '🔇'}
          </button>
        </div>

        <div className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 z-10 flex gap-2">
          <button
            onClick={surprise}
            aria-label="Surprise me with a random outfit"
            className={CORNER}
          >
            🎲
          </button>
          <button
            onClick={save}
            aria-label="Save a picture of your doll"
            className={CORNER}
          >
            💾
          </button>
        </div>

        <div className="sway relative h-full w-full">
          <DollSvg ref={stageRef} outfit={outfit} className="alive h-full w-full p-3 roomy:p-6 tablet:p-6 drop-shadow-xl" />
          {burst && (
            <Sparkles
              key={burst.id}
              at={burst.at}
              className="pointer-events-none absolute inset-0 h-full w-full p-3 roomy:p-6 tablet:p-6"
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
      <section className="shrink-0 side:w-[min(440px,50vw)] side:h-full bg-white/95 shadow-[0_-8px_24px_rgba(255,150,190,0.25)] side:shadow-[-8px_0_24px_rgba(255,150,190,0.2)] flex flex-col gap-2 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] side:pr-[max(0.75rem,env(safe-area-inset-right))]">
        {/* categories */}
        <div className="no-bar flex gap-2 shrink-0 overflow-x-auto roomy:grid roomy:grid-cols-7 roomy:gap-1.5 roomy:overflow-visible">
          {CATEGORIES.map((c) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                aria-pressed={on}
                onClick={(e) => {
                  play('tap');
                  setActive(c.id);
                  // Swiped-past tabs pull themselves back into view when tapped.
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }}
                className={`tap flex w-[74px] shrink-0 flex-col items-center justify-center rounded-2xl px-1 py-1.5 transition-colors tablet:w-[96px] tablet:py-2.5 roomy:w-auto roomy:px-0 ${
                  on ? 'bg-pink-400 text-white shadow-md' : 'bg-pink-50 text-pink-400'
                }`}
              >
                <span className="text-2xl leading-none tablet:text-4xl">{c.emoji}</span>
                <span className="mt-1 text-[11px] font-extrabold uppercase tracking-wide tablet:text-[13px] roomy:text-[10px] roomy:tracking-normal">{c.label}</span>
              </button>
            );
          })}
        </div>

        {/* options */}
        <div
          key={active}
          ref={optionsRef}
          className="no-bar tiles flex gap-2 overflow-x-auto py-1 side:grid side:min-h-0 side:auto-rows-min side:content-start side:gap-3 side:flex-1 side:overflow-y-auto"
        >
          {active === 'closet' ? (
            <Closet
              looks={closet}
              outfit={outfit}
              onKeep={keepLook}
              onWear={(look) => change(wearLook(outfit, look), 'closet', 'sparkle')}
              onThrowAway={(index) => {
                play('takeOff');
                setCloset(closet.filter((_, i) => i !== index));
              }}
            />
          ) : (
            category.items.map((item, i) => (
              <Tile
                key={item.id}
                name={item.name}
                on={item.id === chosenId}
                tall={tall}
                badge={themeOf(item.theme)}
                onClick={() => choose(item)}
              >
                {active === 'scene' ? (
                  <SceneSvg scene={item.id} framed className="pic-photo w-full rounded-t-xl" />
                ) : (
                  <DollSvg
                    outfit={previews[i]}
                    viewBox={category.thumb}
                    className={`w-full ${active === 'costume' ? 'pic-body' : tall ? 'pic-tall' : 'pic'}`}
                  />
                )}
              </Tile>
            ))
          )}
        </div>

        {/* colours */}
        {!tall && (
          <div className="no-bar flex h-[var(--paint)] shrink-0 items-center gap-2 overflow-x-auto">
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
                    className={`tap grid h-9 w-9 tablet:h-12 tablet:w-12 shrink-0 place-items-center rounded-full border-4 ${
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
