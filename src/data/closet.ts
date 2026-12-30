import type { Outfit } from '../types';
import { mend, read, sameLook, write } from './index';

// The player's saved looks. They are always kept in the browser. On the claude.ai
// play page they are also kept in the page's own storage, because the browser's
// copy can go missing when the page is updated. See `openLocker`.

export interface Saved {
  id: string;
  /** When it was saved, for showing the newest first. */
  at: number;
  look: Outfit;
}

const CLOSET_KEY = 'dress-up-dolls:closet';
/** Looks that were thrown away, so that another copy can't bring them back. */
const THROWN_KEY = 'dress-up-dolls:thrown';

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
export const newSaved = (look: Outfit): Saved => ({ id: newId(), at: Date.now(), look });

/** Looks saved before they had ids are given one here. */
export function loadCloset(): Saved[] {
  const looks = read(CLOSET_KEY);
  if (!Array.isArray(looks)) return [];
  const now = Date.now();
  return looks
    .filter((saved) => saved && typeof saved === 'object')
    .map((saved, i) => ({
      id: typeof saved.id === 'string' ? saved.id : newId(),
      at: typeof saved.at === 'number' ? saved.at : now - i,
      look: mend(saved),
    }));
}
export const saveCloset = (closet: Saved[]) =>
  write(
    CLOSET_KEY,
    closet.map(({ id, at, look }) => ({ ...look, id, at })),
  );

export function loadThrown(): string[] {
  const ids = read(THROWN_KEY);
  return Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : [];
}
export const saveThrown = (ids: string[]) => write(THROWN_KEY, ids);

/** What the locker holds: looks, and the ids of ones that were thrown away. */
export interface Locker {
  looks: Saved[];
  thrown: string[];
}

/**
 * Put the two copies together. A look only goes when it was thrown away, never
 * because one copy is missing it.
 */
export function combine(closet: Saved[], thrown: string[], locker: Locker): Saved[] {
  const gone = new Set([...thrown, ...locker.thrown]);
  const theirs = locker.looks.filter(({ id }) => !gone.has(id));
  const held = new Set(theirs.map(({ id }) => id));
  const mine = closet.filter(
    ({ id, look }) => !gone.has(id) && !held.has(id) && !theirs.some((other) => sameLook(other.look, look)),
  );
  return [...theirs, ...mine].sort((a, b) => b.at - a.at);
}

// ------------------------------------------------------- the play page's storage

interface Snapshot {
  docs: { id: string; data(): Record<string, unknown> | undefined }[];
  metadata: { fromCache: boolean };
}
interface Shelf {
  doc(id: string): { set(data: Record<string, unknown>): Promise<void> };
  onSnapshot(next: (snap: Snapshot) => void, error: () => void): () => void;
}
interface Claude {
  use(name: 'db'): Promise<{ collection(path: string): Shelf } | null>;
  use(name: 'user'): Promise<{ id(): Promise<string | null> } | null>;
}

/** This player's own private shelf, or null anywhere but on the play page. */
export async function openShelf(): Promise<Shelf | null> {
  const claude = (window as { claude?: Partial<Claude> }).claude;
  if (!claude?.use) return null;
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const id = await user?.id();
    return db && id ? db.collection(`data/users/${id}`) : null;
  } catch {
    return null;
  }
}

export function unpack({ docs }: Snapshot): Locker {
  const locker: Locker = { looks: [], thrown: [] };
  for (const doc of docs) {
    const data = doc.data();
    if (data?.thrown) locker.thrown.push(doc.id);
    else if (data?.look) locker.looks.push({ id: doc.id, at: Number(data.at) || 0, look: mend(data.look) });
  }
  return locker;
}
