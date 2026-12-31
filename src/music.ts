import { TUNES, pitch, type Tune } from './data/tunes';
import { BAND, hall, weather, type Instrument } from './instruments';

// Plays the tune that goes with a place, over and over, fading from one to the next.
// Each has a recording made with real instruments. If it can't be fetched, the band in
// instruments.ts plays a simpler version live.

interface Note {
  by: Instrument;
  /** Seconds from the start of the tune. */
  at: number;
  secs: number;
  hz: number;
  vol: number;
}
export interface Score {
  notes: Note[];
  /** Seconds before it goes round again. */
  long: number;
  /** Beats in each part, as written. */
  beats: number[];
}

/** Turn the text into notes in order, with the short parts repeated to fill the tune. */
export function scoreOf({ speed, parts }: Tune): Score {
  const beat = 60 / speed;
  const read = parts.map(({ notes, step = 1 }) => {
    let at = 0;
    const list = notes
      .split(/[\s|]+/)
      .filter(Boolean)
      .map((word) => {
        const [names, length] = word.split(':');
        const beats = length ? +length : step;
        const note = { at, beats, names: names === '-' ? [] : names.split('+') };
        at += beats;
        return note;
      });
    return { list, beats: at };
  });
  const beats = Math.max(...read.map((part) => part.beats));
  const notes: Note[] = [];
  read.forEach((part, i) => {
    const { by, vol } = parts[i];
    for (let from = 0; from < beats - 0.01; from += part.beats) {
      for (const { at, beats: length, names } of part.list) {
        for (const name of names) {
          const hz = name === 'x' ? 0 : 440 * 2 ** ((pitch(name) - 69) / 12);
          notes.push({ by, at: (from + at) * beat, secs: length * beat, hz, vol });
        }
      }
    }
  });
  notes.sort((a, b) => a.at - b.at);
  return { notes, long: beats * beat, beats: read.map((part) => part.beats) };
}

/** Get the band ready for a tune. `until` plays everything up to that time. */
export function perform(ctx: BaseAudioContext, out: AudioNode, tune: Tune, start: number) {
  const { notes, long } = scoreOf(tune);
  const stage = new GainNode(ctx, { gain: tune.level ?? 1 });
  const room = hall(ctx);
  stage.connect(out);
  stage
    .connect(room)
    .connect(new GainNode(ctx, { gain: (tune.echo ?? 0.3) * 0.5 }))
    .connect(out);
  const calm = tune.weather && weather(ctx, stage, tune.weather, start);
  let next = 0;
  let round = start;
  return {
    until(time: number, now = 0) {
      for (;;) {
        const { by, at, secs, hz, vol } = notes[next];
        const t = round + at;
        if (t >= time) return;
        // If the phone was busy, skip what was missed instead of playing it all at once.
        if (t >= now) BAND[by](ctx, stage, t, hz, secs, vol);
        next += 1;
        if (next === notes.length) {
          next = 0;
          round += long;
        }
      }
    },
    stop() {
      calm?.();
      stage.disconnect();
      room.disconnect();
    },
  };
}

const VOLUME = 0.55;
const FADE = 1.2;
/** How far ahead notes are handed over, and how often. */
const AHEAD = 0.9;
const EVERY = 300;
/** Seconds to wait for a recording before playing the tune without it. */
const PATIENCE = 6;

/** Play a tune on the instruments made here. Gives back a way to stop it. */
function live(audio: AudioContext, out: AudioNode, tune: Tune): () => void {
  const band = perform(audio, out, tune, audio.currentTime + 0.12);
  const hand = () => band.until(audio.currentTime + AHEAD, audio.currentTime);
  hand();
  const timer = window.setInterval(hand, EVERY);
  return () => {
    window.clearInterval(timer);
    band.stop();
  };
}

/** Where each place's recording ends up. */
const FILES = import.meta.glob<string>('./recordings/*.mp3', { eager: true, query: '?url', import: 'default' });
/** Only the last one is kept: unpacked, a minute of music takes up 20 MB. */
let unpacked: { file: string; sound: AudioBuffer } | undefined;
async function load(audio: AudioContext, file: string): Promise<AudioBuffer> {
  if (unpacked?.file === file) return unpacked.sound;
  const answer = await fetch(file);
  if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
  const sound = await audio.decodeAudioData(await answer.arrayBuffer());
  unpacked = { file, sound };
  return sound;
}

/** Play a recording round and round. Its end carries on into its start, so there's no gap. */
function recorded(audio: AudioContext, out: AudioNode, tune: Tune, sound: AudioBuffer): () => void {
  const long = (tune.recorded! * 60) / tune.speed;
  // Stay clear of the very end, where some browsers add a moment of silence.
  const loopStart = Math.max(0, (sound.duration - long) / 2);
  const source = new AudioBufferSourceNode(audio, { buffer: sound, loop: true, loopStart, loopEnd: loopStart + long });
  source.connect(out);
  source.start();
  const outside = new GainNode(audio, { gain: tune.level ?? 1 });
  outside.connect(out);
  const calm = tune.weather && weather(audio, outside, tune.weather, audio.currentTime);
  return () => {
    calm?.();
    outside.disconnect();
    source.stop();
    source.disconnect();
  };
}

let playing: { place: string; end: (fade: number) => void } | null = null;

/** Start the tune for a place, or stop with null. Asking for the one that's on changes nothing. */
export function playTune(audio: AudioContext, place: string | null) {
  if (playing?.place === place) return;
  playing?.end(place ? FADE : 0.2);
  playing = null;
  const tune = place && TUNES[place];
  if (!tune) return;

  const volume = new GainNode(audio, { gain: 0 });
  volume.connect(audio.destination);
  let stop: (() => void) | undefined;
  let over = false;
  const begin = (start: () => () => void) => {
    if (stop || over) return;
    const now = audio.currentTime;
    volume.gain.setValueAtTime(0, now);
    volume.gain.linearRampToValueAtTime(VOLUME, now + FADE);
    stop = start();
  };
  const withoutIt = () => begin(() => live(audio, volume, tune));
  let wait: number | undefined;
  const file = tune.recorded && FILES[`./recordings/${place}.mp3`];
  if (file) {
    wait = window.setTimeout(withoutIt, PATIENCE * 1000);
    load(audio, file)
      .then((sound) => begin(() => recorded(audio, volume, tune, sound)))
      .catch(withoutIt);
  } else {
    withoutIt();
  }
  playing = {
    place,
    end(fade) {
      over = true;
      window.clearTimeout(wait);
      const now = audio.currentTime;
      const level = volume.gain.value;
      volume.gain.cancelScheduledValues(now);
      volume.gain.setValueAtTime(level, now);
      volume.gain.setTargetAtTime(0, now, fade / 4);
      window.setTimeout(
        () => {
          stop?.();
          volume.disconnect();
        },
        fade * 1000 + 100,
      );
    },
  };
}
