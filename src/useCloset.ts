import { useEffect, useRef, useState } from 'react';
import {
  combine,
  loadCloset,
  loadThrown,
  newSaved,
  openShelf,
  saveCloset,
  saveThrown,
  unpack,
  type Locker,
} from './data/closet';
import type { Outfit } from './types';

type Shelf = NonNullable<Awaited<ReturnType<typeof openShelf>>>;

/** The saved looks, kept in the browser and, on the play page, in its own storage too. */
export function useCloset() {
  const [closet, setCloset] = useState(loadCloset);
  const [thrown, setThrown] = useState(loadThrown);
  const [shelf, setShelf] = useState<Shelf | null>(null);
  /** What the page's storage holds, once it has really answered. */
  const [locker, setLocker] = useState<Locker | null>(null);
  /** Already sent on this visit. Anything that didn't make it is sent on the next one. */
  const sent = useRef(new Set<string>());

  useEffect(() => saveCloset(closet), [closet]);
  useEffect(() => saveThrown(thrown), [thrown]);

  useEffect(() => {
    let stop = () => {};
    let left = false;
    void openShelf().then((found) => {
      if (!found || left) return;
      setShelf(() => found);
      stop = found.onSnapshot(
        (snap) => {
          const held = unpack(snap);
          setCloset((mine) => combine(mine, loadThrown(), held));
          if (!snap.metadata.fromCache) setLocker(held);
        },
        // Out of reach: the browser's copy carries on.
        () => setShelf(null),
      );
    });
    return () => {
      left = true;
      stop();
    };
  }, []);

  // Send anything the page's storage doesn't have yet.
  useEffect(() => {
    if (!shelf || !locker) return;
    const send = (key: string, id: string, data: Record<string, unknown>) => {
      if (sent.current.has(key)) return;
      sent.current.add(key);
      const put = () => shelf.doc(id).set(data);
      put().catch(() => window.setTimeout(() => put().catch(() => {}), 2000 + Math.random() * 2000));
    };
    for (const { id, at, look } of closet) {
      if (!thrown.includes(id) && !locker.looks.some((held) => held.id === id)) send(id, id, { at, look });
    }
    for (const id of thrown) if (!locker.thrown.includes(id)) send(`${id} thrown`, id, { thrown: true });
  }, [shelf, locker, closet, thrown]);

  return {
    looks: closet.map(({ look }) => look),
    keep: (look: Outfit) => {
      const saved = newSaved(look);
      setCloset((all) => [saved, ...all]);
    },
    throwAway: (index: number) => {
      const { id } = closet[index];
      const ids = [...thrown, id];
      // Written down first, so that no late answer can put it back.
      saveThrown(ids);
      setThrown(ids);
      setCloset((all) => all.filter((saved) => saved.id !== id));
    },
  };
}
