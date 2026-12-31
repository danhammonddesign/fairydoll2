import { useEffect, useRef, type ReactNode } from 'react';
import { BUTTON_ICONS } from '../art/icons';
import { Icon } from './Icon';

/** A slim strip that slides in from the left, under the button that opens it. A tap anywhere else puts it away. */
export function Menu({
  open,
  nudge,
  onToggle,
  onClose,
  children,
}: {
  open: boolean;
  /** Give the button a wiggle. */
  nudge: boolean;
  onToggle: () => void;
  onClose: () => void;
  children: ReactNode;
}) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const onPress = (e: PointerEvent) => !box.current?.contains(e.target as Node) && onClose();
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPress);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPress);
    };
  }, [open, onClose]);

  return (
    <nav ref={box} aria-label="Menu">
      <button
        onClick={onToggle}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className={`menu-button tap absolute z-40 grid place-items-center rounded-full bg-white/90 shadow-lg ring-2 ring-pink-200 ${nudge ? 'nudge' : ''}`}
      >
        <Icon art={open ? BUTTON_ICONS.close : BUTTON_ICONS.menu} className="h-[56%] w-[56%]" />
      </button>
      {/* `inert` keeps the keyboard out of it while it's tucked away. */}
      <div inert={!open} className={`menu no-bar ${open ? '' : 'menu-away'}`}>
        {children}
      </div>
    </nav>
  );
}

/** A picture with its name underneath. With `on` it's a switch. */
export function MenuItem({
  icon,
  label,
  hint,
  on,
  pressed,
  disabled,
  onClick,
}: {
  icon: keyof typeof BUTTON_ICONS;
  label: string;
  /** What it does, for screen readers. Starts with the label. */
  hint?: string;
  on?: boolean;
  pressed?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  const isSwitch = on !== undefined;
  return (
    <button
      role={isSwitch ? 'switch' : undefined}
      aria-checked={on}
      aria-pressed={pressed}
      aria-label={hint ?? label}
      disabled={disabled}
      onClick={onClick}
      className={`tap flex h-14 shrink-0 flex-col items-center justify-center rounded-2xl transition-opacity disabled:opacity-40 tablet:h-20 ${
        pressed ? 'bg-pink-400 text-white' : 'bg-pink-50 text-pink-500'
      }`}
    >
      <span className="flex items-center gap-1">
        <Icon
          art={BUTTON_ICONS[icon]}
          className={`${isSwitch ? 'h-6 w-6 tablet:h-8 tablet:w-8' : 'h-8 w-8 tablet:h-11 tablet:w-11'} ${on === false ? 'opacity-50 grayscale' : ''}`}
        />
        {isSwitch && (
          <span className={`flex w-7 rounded-full p-0.5 transition-colors ${on ? 'bg-pink-400' : 'bg-[#CDBEB9]'}`}>
            <span
              className={`h-3 w-3 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-3' : ''}`}
            />
          </span>
        )}
      </span>
      <span className="text-[10.5px] font-extrabold uppercase leading-tight tablet:text-[13px]">{label}</span>
    </button>
  );
}
