import { playTune } from './music';

// Little chimes, and the switches for them and the music. Both are made on the spot with
// Web Audio, so there are no files to load. Off until the player switches them on from
// the speaker button; the choice is remembered.

type Note = [hz: number, start: number, length: number];

const SOUNDS = {
  tap: [[523, 0, 0.1]],
  wear: [
    [659, 0, 0.16],
    [880, 0.07, 0.24],
  ],
  takeOff: [
    [587, 0, 0.14],
    [440, 0.07, 0.22],
  ],
  paint: [
    [784, 0, 0.12],
    [988, 0.05, 0.16],
  ],
  sparkle: [
    [523, 0, 0.2],
    [659, 0.07, 0.2],
    [784, 0.14, 0.2],
    [1047, 0.21, 0.4],
  ],
  undo: [
    [660, 0, 0.12],
    [494, 0.08, 0.16],
  ],
  tada: [
    [784, 0, 0.16],
    [1047, 0.1, 0.18],
    [1319, 0.2, 0.45],
  ],
} satisfies Record<string, Note[]>;

const VOLUME = 0.16;

/** What can be switched on and off. */
export type SoundKind = 'music' | 'effects';
const KEYS: Record<SoundKind, string> = { music: 'dress-up-dolls:music', effects: 'dress-up-dolls:effects' };
/** From when there was one switch for both. */
const OLD_KEY = 'dress-up-dolls:sound';

let audio: AudioContext | undefined;
const on: Record<SoundKind, boolean> = { music: false, effects: false };
try {
  for (const kind of ['music', 'effects'] as const)
    on[kind] = (localStorage.getItem(KEYS[kind]) ?? localStorage.getItem(OLD_KEY)) === 'on';
} catch {
  // No storage: sound just starts off every time.
}

export const soundsOn = () => ({ ...on });

/** Where she is standing, for the music. */
let place = '';
/** Browsers only allow sound that a person started, so call this from a tap. */
function wake(): AudioContext {
  audio ??= new AudioContext();
  if (audio.state !== 'running' && !document.hidden) void audio.resume();
  return audio;
}
/** Play the music that goes with a place, once it is switched on. */
export function setPlace(id: string) {
  place = id;
  // Before the first tap there is nothing to play it on yet.
  if (on.music && audio) playTune(audio, place);
}
// The first tap after opening the game starts the music, if it was left on.
window.addEventListener('click', () => {
  if (!on.music) return;
  try {
    playTune(wake(), place);
  } catch {
    // Sound is a nicety; never let it break a tap.
  }
});
// Quiet when the game is put away, and carry on when it comes back.
document.addEventListener('visibilitychange', () => {
  if (!audio) return;
  if (document.hidden) void audio.suspend();
  else if (on.music || on.effects) void audio.resume();
});

/** Call from a tap, like `play`. */
export function setSound(kind: SoundKind, value: boolean) {
  on[kind] = value;
  if (kind === 'music') {
    try {
      if (value) playTune(wake(), place);
      else if (audio) playTune(audio, null);
    } catch {
      // Sound is a nicety; never let it break a tap.
    }
  }
  try {
    localStorage.setItem(KEYS[kind], value ? 'on' : 'off');
  } catch {
    // Not remembered, still works.
  }
}

/** Call from a tap: browsers only allow sound that a person started. */
export function play(name: keyof typeof SOUNDS) {
  if (!on.effects) return;
  try {
    const audio = wake();
    const now = audio.currentTime + 0.01;
    for (const [hz, start, length] of SOUNDS[name]) {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.type = 'triangle';
      tone.frequency.value = hz;
      // Quick soft start, then fade like a xylophone.
      volume.gain.setValueAtTime(0.0001, now + start);
      volume.gain.exponentialRampToValueAtTime(VOLUME, now + start + 0.012);
      volume.gain.exponentialRampToValueAtTime(0.0001, now + start + length);
      tone.connect(volume).connect(audio.destination);
      tone.start(now + start);
      tone.stop(now + start + length + 0.02);
    }
  } catch {
    // Sound is a nicety; never let it break a tap.
  }
}
