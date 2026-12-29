import type { ReactNode } from 'react';
import { THEME_ICONS } from '../art/icons';
import type { Theme } from '../data/themes';
import { Icon } from './Icon';

interface Props {
  name: string;
  on?: boolean;
  /** Bigger, for tabs with no paint row under them. */
  tall?: boolean;
  wide?: boolean;
  /** The costume it belongs to, shown as a small picture in the corner. */
  theme?: Theme;
  onClick: () => void;
  children: ReactNode;
}

/** One option in the tray: a picture, its name, and a tick when it's on. */
export function Tile({ name, on = false, tall = false, wide = false, theme, onClick, children }: Props) {
  return (
    <button
      onClick={onClick}
      aria-label={name}
      aria-pressed={on}
      className={`tap relative shrink-0 ${wide ? 'tile-tall tile-wide' : tall ? 'tile-tall' : 'tile'} rounded-2xl border-4 bg-gradient-to-b from-[#FBF1EA] to-[#F3E0D9] p-0.5 transition-colors ${
        on ? 'border-pink-400 shadow-md' : 'border-pink-100'
      }`}
    >
      {children}
      {theme && (
        <span
          className="absolute -top-1.5 -left-1.5 grid h-6 w-6 place-items-center rounded-full bg-white shadow ring-1 ring-pink-100"
          title={theme.name}
        >
          <Icon art={THEME_ICONS[theme.id]} className="h-[18px] w-[18px]" />
        </span>
      )}
      <span className="block truncate rounded-b-xl bg-white/70 text-[10px] tablet:text-[13px] font-bold text-pink-500">
        {name}
      </span>
      {on && (
        <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-pink-400 text-xs text-white shadow">
          ✓
        </span>
      )}
    </button>
  );
}
