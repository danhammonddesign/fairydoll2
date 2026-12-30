import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Props {
  className: string;
  /** Drawn from the start, for the ones that are on screen when the tray opens. */
  now: boolean;
  children: ReactNode;
}

/** How far outside the tray a picture is got ready, so that it's there before it scrolls in. */
const AHEAD = '700px';

/** A picture that is only drawn while it is in the tray or close to it, so that a full closet stays quick. */
export function Nearby({ className, now, children }: Props) {
  const box = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(now);

  useEffect(() => {
    const watch = new IntersectionObserver((seen) => setNear(seen[seen.length - 1].isIntersecting), {
      root: box.current!.closest('.tiles'),
      rootMargin: AHEAD,
    });
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, []);

  return (
    <span ref={box} className={className}>
      {near && children}
    </span>
  );
}
