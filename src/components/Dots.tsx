import { useLayoutEffect, useRef } from 'react';
import { BUTTON_ICONS } from '../art/icons';
import { Icon } from './Icon';

interface Props {
  /** What is being coloured, for the labels: "Colour" or "Skin colour". */
  label: string;
  colors: { name: string; color: string }[];
  /** The colour it had to begin with, on the first dot. Any CSS background. */
  own: string;
  /** The colour picked, or null for its own. */
  value: string | null;
  /** Nothing on to colour yet: shown, but faded. */
  disabled?: boolean;
  onPick: (color: string | null) => void;
}

/** A row of paint dots. The first one puts the original colour back. */
export function Dots({ label, colors, own, value, disabled = false, onPick }: Props) {
  const row = useRef<HTMLDivElement>(null);

  // Start at the colour that's on, rather than leaving it off the end.
  useLayoutEffect(() => {
    const on = row.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row.current || !on) return;
    row.current.scrollLeft += on.getBoundingClientRect().right - row.current.getBoundingClientRect().right + 60;
  }, [own]);

  return (
    <div
      ref={row}
      className={`no-bar flex h-[var(--paint)] shrink-0 items-center gap-2 overflow-x-auto transition-opacity roomy:h-auto roomy:flex-wrap roomy:py-1 ${disabled ? 'opacity-40' : ''}`}
    >
      <Icon art={BUTTON_ICONS.paint} className="h-7 w-7 shrink-0 tablet:h-9 tablet:w-9" />
      {[{ name: '', color: null }, ...colors].map(({ name, color }) => (
        <button
          key={color ?? 'own'}
          onClick={() => onPick(color)}
          disabled={disabled}
          aria-label={color ? `${label} ${name}` : `Original ${label.toLowerCase()}`}
          aria-pressed={!disabled && value === color}
          className={`tap grid h-8 w-8 border-[3px] shrink-0 place-items-center rounded-full shadow tablet:h-12 tablet:w-12 ${
            !disabled && value === color ? 'border-pink-500' : 'border-white'
          }`}
          style={{ background: color ?? own }}
        >
          {!color && (
            <span className="grid h-5 w-5 place-items-center rounded-full bg-white/90 text-sm font-extrabold leading-none text-pink-500">
              ↺
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
