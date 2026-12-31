import { TUNES, pitch, type Tune } from './data/tunes';
import { BAND, hall, weather, type Instrument } from './instruments';

// Plays the tune that goes with a place, over and over, fading from one to the next.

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

let playing: { place: string; end: (fade: number) => void } | null = null;

/** Start the tune for a place, or stop with null. Asking for the one that's on changes nothing. */
export function playTune(audio: AudioContext, place: string | null) {
  if (playing?.place === place) return;
  playing?.end(place ? FADE : 0.2);
  playing = null;
  const tune = place && TUNES[place];
  if (!tune) return;

  const start = audio.currentTime + 0.12;
  const volume = new GainNode(audio, { gain: 0 });
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(VOLUME, start + FADE);
  volume.connect(audio.destination);
  const band = perform(audio, volume, tune, start);
  const hand = () => band.until(audio.currentTime + AHEAD, audio.currentTime);
  hand();
  const timer = window.setInterval(hand, EVERY);
  playing = {
    place,
    end(fade) {
      window.clearInterval(timer);
      const now = audio.currentTime;
      const level = volume.gain.value;
      volume.gain.cancelScheduledValues(now);
      volume.gain.setValueAtTime(level, now);
      volume.gain.setTargetAtTime(0, now, fade / 4);
      window.setTimeout(
        () => {
          band.stop();
          volume.disconnect();
        },
        fade * 1000 + 100,
      );
    },
  };
}
