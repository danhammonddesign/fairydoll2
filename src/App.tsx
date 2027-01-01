import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Closet } from './components/Closet';
import { useCloset } from './useCloset';
import { Confetti } from './components/Confetti';
import { DollSvg } from './components/DollSvg';
import { Dots } from './components/Dots';
import { Icon } from './components/Icon';
import { ItemSvg } from './components/ItemSvg';
import { KeepFirst } from './components/KeepFirst';
import { Menu, MenuItem } from './components/Menu';
import { SceneSvg } from './components/SceneSvg';
import { Sparkles } from './components/Sparkles';
import { Tile } from './components/Tile';
import { WholeScreen, isBehindHer } from './components/WholeScreen';
import { trickOf, type Trick } from './data/tricks';
import {
  CATEGORIES,
  CLOSET_SIZE,
  EYE_COLORS,
  HAIR_COLORS,
  SKIN_COLORS,
  applyItem,
  dollOf,
  dollPaintOf,
  findItem,
  isWearable,
  loadOutfit,
  lookFrom,
  paintDoll,
  paintItem,
  paintOf,
  randomOutfit,
  sameLook,
  saveOutfit,
  selectedId,
  takeAllOff,
  themeOf,
  wearLook,
  type DollLook,
  type DollPart,
} from './data';
import { PALETTE, RAINBOW, against } from './art/palette';
import { GRAIN } from './art/grain';
import { BUTTON_ICONS, TAB_ICONS } from './art/icons';
import { play, playTrick, setPlace, setSound, soundsOn, type SoundKind } from './sounds';
import type { CategoryId, Item, Outfit } from './types';

/** Effects drawn over the doll, at the same size as her. */
const OVER_DOLL = 'pointer-events-none absolute inset-0 h-full w-full p-3 roomy:p-6 tablet:p-6';

/** How long the cheer in index.css takes, confetti and all. */
const PARTY_MS = 2600;

/** How many taps Undo can take back. */
const UNDO_STEPS = 50;

const PAINTS = PALETTE.map((color) => ({ name: color, color }));

/** Tabs whose dots colour the doll herself. */
const PART_OF: Partial<Record<CategoryId, DollPart>> = { doll: 'skin', hair: 'hair', eyes: 'eyes' };
const DOLL_COLORS = {
  skin: { label: 'Skin colour', colors: SKIN_COLORS },
  hair: { label: 'Hair colour', colors: HAIR_COLORS },
  eyes: { label: 'Eye colour', colors: EYE_COLORS },
};

/** What the first dot shows: the colour she came with. */
function ownColor(part: DollPart, doll: DollLook): string {
  if (part === 'skin') return doll.naturalSkin;
  if (part === 'eyes') return doll.naturalEye;
  if (doll.hairStyle === 'splitBraids')
    return `linear-gradient(90deg, ${doll.naturalHair} 50%, ${against(doll.naturalHair)} 50%)`;
  return doll.hairStyle === 'rainbow' ? `conic-gradient(${[...RAINBOW, RAINBOW[0]].join()})` : doll.naturalHair;
}

const bigDoll = () => document.querySelector('main svg.alive');

export default function App() {
  /** What she's wearing, and the looks before it for Undo. */
  const [{ outfit, past }, setGame] = useState(() => ({ outfit: loadOutfit(), past: [] as Outfit[] }));
  const [active, setActive] = useState<CategoryId>('doll');
  /** The closet opens over whichever tab was last used. */
  const [closetOpen, setClosetOpen] = useState(false);
  const [cheer, setCheer] = useState<{ text: string; icon: keyof typeof BUTTON_ICONS } | null>(null);
  /** The latest burst of stars; a new id plays it again. */
  const [burst, setBurst] = useState<{ id: number; at: CategoryId } | null>(null);
  /** Set while she jumps for joy; a new number starts it again. */
  const [party, setParty] = useState<number | null>(null);
  /** Her trick, while she's doing it. Anything new on her puts a stop to it. */
  const [show, setShow] = useState<{ outfit: Outfit; trick: Trick } | null>(null);
  const trick = !party && show?.outfit === outfit ? show.trick : undefined;
  /** Bumped by Surprise and Undo, so the tray also moves to the new pick. */
  const [rolls, setRolls] = useState(0);
  const closet = useCloset();
  const [sounds, setSounds] = useState(soundsOn);
  const [menuOpen, setMenuOpen] = useState(false);
  /** The saved look she tapped while the doll she was dressing isn't saved. */
  const [waiting, setWaiting] = useState<Outfit | null>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const partyTimer = useRef<number | undefined>(undefined);
  const cheerTimer = useRef<number | undefined>(undefined);
  const trickTimer = useRef<number | undefined>(undefined);

  const category = CATEGORIES.find((c) => c.id === active)!;
  const chosenId = selectedId(outfit, active);

  /** The worn item in this tab, if it is something that can be repainted. */
  const worn = isWearable(active) && outfit[active] !== 'none' ? findItem(active, outfit[active]) : undefined;
  const doll = dollOf(outfit);
  const part = PART_OF[active];
  const bare = sameLook(outfit, takeAllOff(outfit));

  useEffect(() => saveOutfit(outfit), [outfit]);
  useEffect(() => setPlace(outfit.scene), [outfit.scene]);

  // Open each tab at the thing she's wearing instead of back at the start.
  useLayoutEffect(() => {
    const tray = optionsRef.current;
    const on = tray?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!tray || !on) return;
    const t = tray.getBoundingClientRect();
    const o = on.getBoundingClientRect();
    tray.scrollLeft += o.left + o.width / 2 - (t.left + t.width / 2);
    tray.scrollTop += o.top + o.height / 2 - (t.top + t.height / 2);
  }, [active, closetOpen, rolls]);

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

  /** Back to just the doll, with nothing on. */
  function reset() {
    change(takeAllOff(outfit), 'doll', 'takeOff');
    setRolls((n) => n + 1);
  }

  function repaint(color: string | null) {
    if (part) change(paintDoll(outfit, part, color), active, 'paint');
    else if (isWearable(active)) change(paintItem(outfit, active, color), active, 'paint');
  }

  function surprise() {
    change(randomOutfit(outfit), 'costume', 'sparkle');
    setRolls((n) => n + 1);
    flash('Ta-da!', 'star');
  }

  /** Put this look in the closet, for the save button and the closet's own +. */
  function keepLook() {
    if (closet.looks.some((look) => sameLook(look, outfit))) {
      play('tap');
      flash('Already saved!', 'closet');
    } else if (closet.looks.length >= CLOSET_SIZE) {
      play('tap');
      // Open it, so she can throw one away.
      setClosetOpen(true);
      flash('The closet is full!', 'closet');
    } else {
      celebrate();
      closet.keep(lookFrom(outfit));
      setRolls((n) => n + 1);
      flash('In your closet!', 'closet');
    }
  }

  /** Swap to a look from the closet. */
  function putOn(look: Outfit) {
    change(wearLook(outfit, look), 'costume', 'sparkle');
    setWaiting(null);
  }

  /** The same, but first ask about a doll that would be lost. One with nothing changed has nothing to lose. */
  function pickLook(look: Outfit) {
    const untouched = takeAllOff({ ...outfit, paints: {}, hairdos: {}, eyeStyles: {} });
    if (sameLook(outfit, untouched) || closet.looks.some((saved) => sameLook(saved, outfit))) {
      putOn(look);
    } else {
      play('tap');
      setWaiting(look);
    }
  }

  function flipSound(kind: SoundKind) {
    setSound(kind, !sounds[kind]);
    setSounds(soundsOn());
    play(kind === 'effects' ? 'tada' : 'tap');
  }

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  function flash(text: string, icon: keyof typeof BUTTON_ICONS) {
    setCheer({ text, icon });
    window.clearTimeout(cheerTimer.current);
    cheerTimer.current = window.setTimeout(() => setCheer(null), 1600);
  }

  /** Hands in the air and confetti, for a doll that's been saved. */
  function celebrate() {
    play('tada');
    setParty((n) => (n ?? 0) + 1);
    window.clearTimeout(partyTimer.current);
    partyTimer.current = window.setTimeout(() => setParty(null), PARTY_MS);
  }

  /** She was tapped: whatever extra she has on does its trick. More taps wait for the end of it. */
  function perform() {
    if (trick || party) return;
    const next = trickOf(outfit.accessory);
    playTrick(next.sound);
    setShow({ outfit, trick: next });
    window.clearTimeout(trickTimer.current);
    trickTimer.current = window.setTimeout(() => setShow(null), next.ms);
  }

  /** What tapping each option would give, for the pictures on the buttons. */
  const previews = useMemo(
    () => category.items.map((item) => applyItem(outfit, active, item.id)),
    [outfit, active, category],
  );

  // Tabs without a paint row use that space for bigger pictures, so the tray
  // is the same height everywhere and the doll never jumps.
  const tall = !isWearable(active) && !part;

  return (
    <div className="h-[100dvh] w-full flex flex-col side:flex-row bg-[#F7E3DD] overflow-hidden relative">
      <Menu
        open={menuOpen}
        nudge={!!party}
        onToggle={() => {
          play('tap');
          setMenuOpen(!menuOpen);
        }}
        onClose={closeMenu}
      >
        <MenuItem icon="undo" label="Undo" disabled={!past.length} onClick={undo} />
        <MenuItem icon="reset" label="Erase" hint="Erase: take everything off" disabled={bare} onClick={reset} />
        <MenuItem icon="dice" label="Surprise" hint="Surprise me with a random outfit" onClick={surprise} />
        {/* These two carry on elsewhere, so the menu gets out of the way. */}
        <MenuItem
          icon="save"
          label="Save"
          hint="Save to your closet"
          onClick={() => {
            closeMenu();
            keepLook();
          }}
        />
        <MenuItem
          icon="closet"
          label="Closet"
          pressed={closetOpen}
          onClick={() => {
            play('tap');
            closeMenu();
            setClosetOpen(!closetOpen);
          }}
        />
        <MenuItem icon="music" label="Music" on={sounds.music} onClick={() => flipSound('music')} />
        <MenuItem icon="effects" label="Sounds" on={sounds.effects} onClick={() => flipSound('effects')} />
      </Menu>

      {/* ---------------------------------------------------------------- stage */}
      <main className="relative pt-[env(safe-area-inset-top)] flex-1 min-h-0 flex items-center justify-center overflow-hidden bg-[#F2D3CE]">
        <SceneSvg
          scene={outfit.scene}
          className="live pointer-events-none absolute inset-0 h-full w-full p-3 pt-[calc(0.75rem+env(safe-area-inset-top))] roomy:p-6 roomy:pt-[calc(1.5rem+env(safe-area-inset-top))] tablet:p-6 tablet:pt-[calc(1.5rem+env(safe-area-inset-top))]"
        />

        <div className={`sway relative h-full w-full ${isBehindHer(trick?.screen) ? 'z-20' : ''}`}>
          {party && <Confetti key={`back${party}`} behind className={OVER_DOLL} />}
          <DollSvg
            // A new cheer starts from the beginning.
            key={`doll${party ?? ''}`}
            outfit={outfit}
            happy={!!party}
            trick={trick}
            className="alive overflow-visible h-full w-full p-3 roomy:p-6 tablet:p-6 drop-shadow-xl"
          />
          {party && <Confetti key={`front${party}`} className={OVER_DOLL} />}
          {burst && <Sparkles key={`burst${burst.id}`} at={burst.at} className={OVER_DOLL} />}
        </div>

        {/* Just her part of the stage, so that taps on the sky do nothing. */}
        <button
          aria-label="Tap her for a trick"
          onClick={perform}
          className="absolute inset-y-0 left-1/2 aspect-[2/3] h-full max-w-full -translate-x-1/2 rounded-3xl"
        />

        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: GRAIN }} aria-hidden />

        {cheer && (
          <div className="pop absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 whitespace-nowrap rounded-full bg-white/95 px-6 py-2 text-xl font-extrabold text-pink-500 shadow-lg ring-2 ring-pink-200">
            {cheer.text}
            <Icon art={BUTTON_ICONS[cheer.icon]} className="h-7 w-7" />
          </div>
        )}
      </main>

      {/* ----------------------------------------------------------------- tray */}
      <section className="shrink-0 side:w-[min(440px,50vw)] side:h-full bg-[#FCF6EF] shadow-[0_-8px_24px_rgba(150,90,80,0.18)] side:shadow-[-8px_0_24px_rgba(150,90,80,0.15)] flex flex-col gap-2 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] side:pr-[max(0.75rem,env(safe-area-inset-right))]">
        {/* categories */}
        <div className="no-bar flex gap-2 shrink-0 overflow-x-auto roomy:grid roomy:grid-cols-6 roomy:gap-1.5 roomy:overflow-visible">
          {CATEGORIES.map((c) => {
            const on = !closetOpen && c.id === active;
            return (
              <button
                key={c.id}
                aria-pressed={on}
                onClick={(e) => {
                  play('tap');
                  setActive(c.id);
                  setClosetOpen(false);
                  // Swiped-past tabs pull themselves back into view when tapped.
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }}
                className={`tap flex w-[74px] shrink-0 flex-col items-center justify-center rounded-2xl px-1 py-1.5 transition-colors tablet:w-[96px] tablet:py-2.5 roomy:w-auto roomy:px-0 ${
                  on ? 'bg-pink-400 text-white shadow-md' : 'bg-pink-50 text-pink-400'
                }`}
              >
                <Icon art={TAB_ICONS[c.id]} className="h-8 w-8 tablet:h-12 tablet:w-12" />
                <span className="mt-1 text-[11px] font-extrabold uppercase tracking-wide tablet:text-[13px] roomy:text-[10px] roomy:tracking-normal">
                  {c.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* colours */}
        {!closetOpen && part && (
          <Dots
            key={`${active}-${outfit.doll}`}
            {...DOLL_COLORS[part]}
            own={ownColor(part, doll)}
            value={dollPaintOf(outfit, part) ?? null}
            onPick={repaint}
          />
        )}
        {!closetOpen && isWearable(active) && (
          <Dots
            label="Colour"
            colors={PAINTS}
            own={worn?.color ?? '#FFF8EE'}
            value={paintOf(outfit, active) ?? null}
            disabled={!worn}
            onPick={repaint}
          />
        )}

        {/* options */}
        <div
          key={closetOpen ? 'closet' : active}
          ref={optionsRef}
          className="no-bar tiles flex gap-2 overflow-x-auto py-1 side:grid side:min-h-0 side:auto-rows-min side:content-start side:gap-3 side:flex-1 side:overflow-y-auto"
        >
          {closetOpen ? (
            <Closet
              looks={closet.looks}
              outfit={outfit}
              onKeep={keepLook}
              onWear={pickLook}
              onThrowAway={(index) => {
                play('takeOff');
                closet.throwAway(index);
              }}
            />
          ) : (
            category.items.map((item, i) => (
              <Tile
                key={item.id}
                name={item.name}
                on={item.id === chosenId}
                tall={tall}
                wide={active === 'eyes'}
                theme={themeOf(item.theme)}
                onClick={() => choose(item)}
              >
                {active === 'scene' ? (
                  <SceneSvg scene={item.id} framed className="pic-photo w-full rounded-t-xl" />
                ) : active === 'doll' || active === 'costume' ? (
                  <DollSvg
                    outfit={active === 'doll' ? takeAllOff(previews[i]) : previews[i]}
                    viewBox={category.frame}
                    className={`w-full ${active === 'costume' ? 'pic-body' : 'pic'}`}
                  />
                ) : (
                  <ItemSvg
                    category={category}
                    item={item}
                    color={isWearable(active) ? (paintOf(previews[i], active) ?? item.color) : item.color}
                    doll={dollOf(previews[i])}
                    className={`w-full ${active === 'makeup' ? 'rounded-t-xl' : ''} ${tall ? 'pic-tall' : 'pic'}`}
                  />
                )}
              </Tile>
            ))
          )}
        </div>
      </section>

      {trick?.screen && (
        <WholeScreen
          effect={trick.screen}
          color={paintOf(outfit, 'accessory') ?? findItem('accessory', outfit.accessory)!.color}
          ms={trick.ms}
          doll={bigDoll}
        />
      )}

      {waiting && (
        <KeepFirst
          outfit={outfit}
          full={closet.looks.length >= CLOSET_SIZE}
          onSave={() => {
            closet.keep(lookFrom(outfit));
            putOn(waiting);
            flash('Saved!', 'closet');
          }}
          onSwitch={() => putOn(waiting)}
          onCancel={() => setWaiting(null)}
        />
      )}
    </div>
  );
}
