// Little chimes made on the spot with Web Audio, so there are no files to load.
// Off until the player taps the speaker; the choice is remembered.

type Note = [hz: number, start: number, length: number];

const SOUNDS = {
  tap: [[523, 0, 0.1]],
  wear: [[659, 0, 0.16], [880, 0.07, 0.24]],
  takeOff: [[587, 0, 0.14], [440, 0.07, 0.22]],
  paint: [[784, 0, 0.12], [988, 0.05, 0.16]],
  sparkle: [[523, 0, 0.2], [659, 0.07, 0.2], [784, 0.14, 0.2], [1047, 0.21, 0.4]],
  undo: [[660, 0, 0.12], [494, 0.08, 0.16]],
  tada: [[784, 0, 0.16], [1047, 0.1, 0.18], [1319, 0.2, 0.45]],
} satisfies Record<string, Note[]>;

const KEY = 'dress-up-dolls:sound';
const VOLUME = 0.16;

let audio: AudioContext | undefined;
let on = false;
try {
  on = localStorage.getItem(KEY) === 'on';
} catch {
  // No storage: sound just starts off every time.
}

export const soundOn = () => on;

export function setSound(value: boolean) {
  on = value;
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    // Not remembered, still works.
  }
}

/** Call from a tap: browsers only allow sound that a person started. */
export function play(name: keyof typeof SOUNDS) {
  if (!on) return;
  try {
    audio ??= new AudioContext();
    if (audio.state !== 'running') void audio.resume();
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
