import type { ReactNode } from 'react';

interface Props {
  name: string;
  on?: boolean;
  /** Bigger, for tabs with no paint row under them. */
  tall?: boolean;
  /** Small emoji in the corner, with a tooltip. */
  badge?: { emoji: string; name: string };
  onClick: () => void;
  children: ReactNode;
}

/** One option in the tray: a picture, its name, and a tick when it's on. */
export function Tile({ name, on = false, tall = false, badge, onClick, children }: Props) {
  return (
    <button
      onClick={onClick}
      aria-label={name}
      aria-pressed={on}
      className={`tap relative shrink-0 ${tall ? 'tile-tall' : 'tile'} rounded-2xl border-4 bg-gradient-to-b from-[#FBF1EA] to-[#F3E0D9] p-0.5 transition-colors ${
        on ? 'border-pink-400 shadow-md' : 'border-pink-100'
      }`}
    >
      {children}
      {badge && (
        <span
          className="absolute -top-1.5 -left-1.5 grid h-6 w-6 place-items-center rounded-full bg-white text-xs shadow ring-1 ring-pink-100"
          title={badge.name}
        >
          {badge.emoji}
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
