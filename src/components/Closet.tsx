import { useState } from 'react';
import { PICTURE } from '../art/body';
import { dollOf, sameLook } from '../data';
import type { Outfit } from '../types';
import { BUTTON_ICONS } from '../art/icons';
import { DollSvg } from './DollSvg';
import { Icon } from './Icon';
import { Nearby } from './Nearby';
import { SceneSvg } from './SceneSvg';
import { Tile } from './Tile';

interface Props {
  looks: Outfit[];
  outfit: Outfit;
  onKeep: () => void;
  onWear: (look: Outfit) => void;
  onThrowAway: (index: number) => void;
}

const FRAME = 'pic-photo w-full';

/** The player's saved looks, newest first, after a button to save this one. */
export function Closet({ looks, outfit, onKeep, onWear, onThrowAway }: Props) {
  /** Look waiting for "yes, throw it away", so one stray tap can't lose it. */
  const [asking, setAsking] = useState<Outfit | null>(null);

  return (
    <>
      <Tile name="Save this look" tall onClick={onKeep}>
        <span className={`${FRAME} grid place-items-center`}>
          <span className="grid h-16 w-16 place-items-center rounded-full bg-pink-400 text-4xl font-extrabold leading-none text-white shadow-md">
            +
          </span>
        </span>
      </Tile>

      {looks.map((look, i) => (
        <div key={`${looks.length - i}-${look.doll}`} className="relative flex shrink-0">
          <Tile name={dollOf(look).name} tall on={sameLook(look, outfit)} onClick={() => onWear(look)}>
            <Nearby className={`${FRAME} relative block overflow-hidden rounded-t-xl`} now={i < 8}>
              <SceneSvg scene={look.scene} framed className="absolute inset-0 h-full w-full" />
              <DollSvg outfit={look} viewBox={PICTURE} className="absolute inset-0 h-full w-full" />
            </Nearby>
          </Tile>

          {asking === look ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl bg-white/90">
              <button
                onClick={() => {
                  setAsking(null);
                  onThrowAway(i);
                }}
                aria-label={`Throw away ${dollOf(look).name}'s look`}
                className="tap grid h-12 w-12 place-items-center rounded-full bg-pink-100 shadow ring-2 ring-pink-300"
              >
                <Icon art={BUTTON_ICONS.bin} className="h-8 w-8" />
              </button>
              <button
                onClick={() => setAsking(null)}
                className="tap h-11 rounded-full bg-pink-400 px-4 text-sm font-extrabold text-white shadow"
              >
                Keep it
              </button>
            </div>
          ) : (
            <button
              onClick={() => setAsking(look)}
              aria-label={`Remove ${dollOf(look).name}'s look`}
              className="absolute -top-1 -left-1 grid h-10 w-10 place-items-start"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-sm font-extrabold text-pink-400 shadow ring-1 ring-pink-200">
                ✕
              </span>
            </button>
          )}
        </div>
      ))}
    </>
  );
}
