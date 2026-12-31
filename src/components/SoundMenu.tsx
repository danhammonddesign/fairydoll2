import { useEffect, useRef } from 'react';
import { BUTTON_ICONS } from '../art/icons';
import type { SoundKind } from '../sounds';
import { Icon } from './Icon';

interface Props {
  on: Record<SoundKind, boolean>;
  onSwitch: (kind: SoundKind) => void;
  onClose: () => void;
}

const ROWS: { kind: SoundKind; label: string }[] = [
  { kind: 'music', label: 'Music' },
  { kind: 'effects', label: 'Sounds' },
];

/** Two switches that drop down from the speaker. A tap anywhere else puts them away. */
export function SoundMenu({ on, onSwitch, onClose }: Props) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    // The speaker beside it closes it by itself.
    const onPress = (e: PointerEvent) => !box.current?.parentElement?.contains(e.target as Node) && onClose();
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPress);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPress);
    };
  }, [onClose]);

  return (
    <div
      ref={box}
      role="group"
      aria-label="Sound menu"
      className="pop absolute top-full left-1/2 z-10 mt-2 flex w-56 -translate-x-1/2 flex-col gap-1 rounded-3xl bg-white p-2 shadow-xl ring-2 ring-pink-200"
    >
      {ROWS.map(({ kind, label }) => (
        <button
          key={kind}
          role="switch"
          aria-checked={on[kind]}
          onClick={() => onSwitch(kind)}
          className="tap flex h-14 items-center gap-3 rounded-2xl px-2 text-left text-lg font-extrabold text-pink-500"
        >
          <Icon art={BUTTON_ICONS[kind]} className={`h-9 w-9 ${on[kind] ? '' : 'opacity-40 grayscale'}`} />
          <span className="flex-1">{label}</span>
          <span
            className={`flex h-8 w-14 shrink-0 rounded-full p-1 transition-colors ${on[kind] ? 'bg-pink-400' : 'bg-[#D9CCC8]'}`}
          >
            <span
              className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${on[kind] ? 'translate-x-6' : ''}`}
            />
          </span>
        </button>
      ))}
    </div>
  );
}
