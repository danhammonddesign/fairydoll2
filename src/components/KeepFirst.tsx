import { useEffect, useRef } from 'react';
import { PICTURE } from '../art/body';
import type { Outfit } from '../types';
import { DollSvg } from './DollSvg';
import { SceneSvg } from './SceneSvg';

interface Props {
  outfit: Outfit;
  /** No room left in the closet, so this one can't be saved. */
  full: boolean;
  onSave: () => void;
  onSwitch: () => void;
  onCancel: () => void;
}

const BUTTON = 'tap h-12 w-full rounded-full px-5 text-lg font-extrabold shadow';

/** Asks before a doll that isn't in the closet is swapped for one that is. */
export function KeepFirst({ outfit, full, onSave, onSwitch, onCancel }: Props) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = box.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={box}
      aria-labelledby="keep-first"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      // Only the dimmed part around the box is the dialog itself.
      onClick={(e) => e.target === e.currentTarget && onCancel()}
      className="m-auto max-h-[96dvh] w-[min(20rem,90vw)] rounded-3xl bg-[#FCF6EF] p-0 shadow-2xl ring-4 ring-pink-200 backdrop:bg-[#5B3A44]/50 side:w-[min(30rem,90vw)] roomy:w-80"
    >
      <div className="pop flex flex-col items-center gap-3 p-4 text-center side:flex-row roomy:flex-col">
        <span className="pic-photo relative block w-36 shrink-0 overflow-hidden rounded-2xl ring-2 ring-pink-200">
          <SceneSvg scene={outfit.scene} framed className="absolute inset-0 h-full w-full" />
          <DollSvg outfit={outfit} viewBox={PICTURE} className="absolute inset-0 h-full w-full" />
        </span>
        <div className="flex w-full flex-col items-center gap-2">
          <h2 id="keep-first" className="text-2xl font-extrabold leading-tight text-pink-500">
            {full ? 'Your closet is full!' : 'Save this doll first?'}
          </h2>
          <p className="mb-1 text-base font-bold leading-snug text-[#8A6A66]">
            {full ? "This doll isn't saved. Throw a look away to make room for her." : "She isn't in your closet yet."}
          </p>
          {full ? (
            <button onClick={onCancel} className={`${BUTTON} bg-pink-400 text-white`}>
              Go back
            </button>
          ) : (
            <button onClick={onSave} className={`${BUTTON} bg-pink-400 text-white`}>
              Yes, save her
            </button>
          )}
          <button onClick={onSwitch} className={`${BUTTON} bg-white text-pink-500 ring-2 ring-pink-200`}>
            {full ? 'Change anyway' : "No, don't save"}
          </button>
          {!full && (
            <button onClick={onCancel} className="tap h-11 px-5 text-base font-extrabold text-[#8A6A66]">
              Go back
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
