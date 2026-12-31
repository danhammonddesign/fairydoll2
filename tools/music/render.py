"""Plays the tunes in scores.py on recordings of real instruments and saves them for the game.

    python3 tools/music/render.py [place ...]

Needs numpy, ffmpeg, and copies of two free (CC0) collections beside this repository:

    git clone --depth 1 https://github.com/sgossner/VCSL        ../sgossner/vcsl
    git clone --depth 1 https://github.com/sgossner/VSCO-2-CE   ../sgossner/vsco-2-ce

Each tune is saved as src/recordings/<place>.mp3. The end runs on into the start, so any
stretch as long as the tune can go round for ever without a gap; see src/music.ts.
"""

import itertools
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path

import numpy as np

from samples import RATE, VCSL, VSCO, cents_off, read
from scores import SCORES, pitch

OUT = Path(__file__).resolve().parents[2] / "src" / "recordings"
# How much of the start is repeated after the end. MP3 players trim or add a little at each end.
SPARE = 0.5
# As loud as the tunes that are played live.
LOUDNESS = 0.112


@dataclass
class Voice:
    home: Path
    files: str
    # Both collections call middle C "C3", except where this is 0.
    raised: int = 12
    # Keys, bows and breath stop when the note does, as written; the rest ring for this long at most.
    ring: float | None = None
    fade: float = 0.12
    # Where it sits: -1 is left, 1 is right.
    side: float = 0.0
    # How many times as much hall as the others.
    far: float = 1.0
    # Notes above this many Hz are softened.
    mellow: float | None = None


BAND = {
    "harpsichord": [Voice(VCSL, "Chordophones/Zithers/Harpsichord, English/Sustains/Normal/*.wav", fade=0.16)],
    "flute": [Voice(VSCO, "Woodwinds/Flute/susvib/*.wav", fade=0.2, side=0.3, far=1.4)],
    "violins": [Voice(VSCO, "Strings/Violin Section/susVib/*_v1.wav", fade=0.45, side=-0.45, far=1.3)],
    "violas": [Voice(VSCO, "Strings/Viola Section/susvib/*_v1_1.wav", fade=0.45, side=0.35, far=1.3)],
    "pluckedCellos": [Voice(VSCO, "Strings/Cello Section/pizzT/*_v1_RR*.wav", ring=1.6, fade=0.5, side=0.25)],
    "pluckedViolins": [Voice(VSCO, "Strings/Violin Section/Pizz/*_v1_rr*.wav", ring=0.7, fade=0.2, side=-0.35)],
    # The quiet ones, "_p", take over a second to swell up.
    "violin": [
        Voice(VSCO, "Strings/Solo Violin/Arco Vib/*_f.wav", raised=0, fade=0.22, side=-0.1, far=1.2, mellow=4500)
    ],
    "shiveringViolins": [Voice(VSCO, "Strings/Violin Section/Trem/*_v1.wav", fade=0.8, side=-0.4, far=1.5)],
    "organ": [Voice(VCSL, "Aerophones/Edge-blown Aerophones/Pipe Organ/Quiet/*.wav", fade=0.35, side=0.15)],
    "organPedal": [Voice(VCSL, "Aerophones/Edge-blown Aerophones/Pipe Organ/Quiet Pedal/*.wav", fade=0.35)],
    "bell": [Voice(VCSL, "Idiophones/Struck Idiophones/Tubular Bells 1/*_p*_rr*.wav", ring=9, fade=4, side=0.4, far=1.4)],
    "glockenspiel": [
        Voice(VCSL, "Idiophones/Struck Idiophones/Glockenspiel/glock_medium*.wav", ring=2.5, fade=1.2, side=0.5)
    ],
    # Nobody recorded a celesta for these collections. It's steel bars struck with felt, which is
    # what a vibraphone and a glockenspiel make together.
    "celesta": [
        Voice(VCSL, "Idiophones/Struck Idiophones/Vibraphone/Soft Mallets/*_v2_*.wav", ring=0.9, fade=0.7),
        Voice(VCSL, "Idiophones/Struck Idiophones/Glockenspiel/glock_medium*.wav", ring=0.7, fade=0.6, mellow=7000),
    ],
    "bassoon": [Voice(VSCO, "Woodwinds/Bassoon/stac/*rr1*.wav", ring=0.7, fade=0.2, side=0.3)],
    "trumpet": [Voice(VSCO, "Brass/Trumpet/stac/*_v2_rr*.wav", ring=0.9, fade=0.3, side=0.35, far=1.6)],
    "horn": [Voice(VSCO, "Brass/F Horn/stac/*_v2_rr*.wav", ring=0.9, fade=0.3, side=-0.4, far=1.8)],
    "piccolo": [Voice(VSCO, "Woodwinds/Piccolo/Stac/*.wav", ring=0.5, fade=0.15, side=-0.25, far=1.5)],
    "snare": [
        Voice(VCSL, "Membranophones/Struck Membranophones/Snare Drum, Rope Tension/Low/*_low_sn_*_vl2_*.wav", ring=0.7, fade=0.3, side=-0.2, far=1.5)
    ],
    "bassDrum": [
        Voice(VCSL, "Membranophones/Struck Membranophones/Bass Drum 1/*_v3_*.wav", ring=1.4, fade=0.8, side=0.1)
    ],
    "sleighBells": [Voice(VCSL, "Idiophones/Struck Idiophones/Sleigh Bells/Sleighbells_Hit_*.wav", ring=0.8, fade=0.4, side=-0.5)],
    "triangle": [Voice(VCSL, "Idiophones/Struck Idiophones/Triangles/Triangle1_Hit_v1_*.wav", ring=3, fade=1.5, side=0.55)],
}
# How loud each voice of a pair is.
BLEND = {"celesta": [0.8, 0.5]}


@dataclass
class Take:
    """One recording, ready to play."""

    wave: np.ndarray
    # The note it really sounds, in semitones; None for drums.
    note: float | None
    # Seconds before the note is properly under way.
    slow: float


def loudness(wave):
    """Of the loudest tenth of a second in the first second and a half."""
    size = RATE // 10
    power = (wave[: RATE * 3 // 2] ** 2).mean(axis=1)
    count = max(1, len(power) // size)
    return max(np.sqrt(power[i * size : (i + 1) * size].mean()) for i in range(count))


def takes(voice):
    found = []
    for path in sorted(voice.home.glob(voice.files)):
        wave = read(path)
        wave = wave / loudness(wave) * 0.1
        name = re.search(r"(?:^|_)([A-G]#?-?\d)(?=[_.])", path.name)
        note = None
        slow = 0.0
        if name:
            midi = pitch(name[1]) + voice.raised
            note = midi + cents_off(wave, midi) / 100
        if voice.ring is None:
            step = RATE // 100
            power = np.sqrt((wave[:RATE] ** 2).mean(axis=1)[: RATE // step * step].reshape(-1, step).mean(axis=1))
            slow = min(0.14, float(np.argmax(power > 0.5 * np.median(power[30:]))) / 100)
        found.append(Take(wave, note, slow))
    if not found:
        raise SystemExit(f"No recordings at {voice.home / voice.files}")
    return found


def pick(found, midi, turn):
    """The recording nearest the note, taking turns when there are several of it."""
    if found[0].note is None:
        return found[turn % len(found)]
    nearest = min(round(abs(take.note - midi)) for take in found)
    choice = [take for take in found if round(abs(take.note - midi)) == nearest]
    return choice[turn % len(choice)]


def stretch(wave, speed, length):
    """Play a recording faster or slower, reading smoothly between its points."""
    at = np.arange(length) * speed + 1
    at = at[at < len(wave) - 3]
    i = at.astype(int)
    f = (at - i)[:, None]
    a, b, c, d = wave[i - 1], wave[i], wave[i + 1], wave[i + 2]
    return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))


def sweep(wave, shape):
    """Turn each frequency up or down: `shape` says how much."""
    size = len(wave)
    return np.fft.irfft(np.fft.rfft(wave, axis=0) * shape(np.fft.rfftfreq(size, 1 / RATE))[:, None], size, axis=0)


def beats_of(notes):
    at = 0.0
    for word in re.split(r"[\s|]+", notes.strip()):
        names, _, beats = word.partition(":")
        length = float(beats) if beats else 1.0
        yield at, length, [] if names == "-" else names.split("+")
        at += length


def hall(seconds, dice):
    """What a clap sounds like in a room this echoey: a few early bounces, then a wash that dulls as it dies."""
    size = int(RATE * seconds * 1.2)
    t = np.arange(size) / RATE
    wash = np.zeros((size, 2))
    edges = [60, 250, 1000, 3000, 7000, 12000]
    for low, high, share in zip(edges, edges[1:], (0.8, 1, 0.85, 0.6, 0.35)):
        hiss = sweep(dice.standard_normal((size, 2)), lambda hz: ((hz >= low) & (hz < high)).astype(float))
        wash += hiss * 10 ** (-3 * t / (seconds * share))[:, None]
    wash *= np.clip((t - 0.018) / 0.03, 0, 1)[:, None]
    wash /= np.sqrt((wash**2).sum(axis=0))
    for _ in range(7):
        wash[int(RATE * dice.uniform(0.009, 0.05)), dice.integers(2)] += dice.uniform(0.1, 0.25)
    return wash


def play(place):
    score = SCORES[place]
    dice = np.random.default_rng(7)
    beat = 60 / score["speed"]
    parts = [(by, vol, list(beats_of(notes))) for by, vol, notes in score["parts"]]
    lengths = [notes[-1][0] + notes[-1][1] for _, _, notes in parts]
    beats = max(lengths)
    size = round(beats * beat * RATE)
    dry = np.zeros((size, 2))
    wet = np.zeros((size, 2))
    levels = []
    for (by, vol, notes), length in zip(parts, lengths):
        if abs(beats / length - round(beats / length)) > 1e-6:
            raise SystemExit(f"{place}: {by} is {length} beats, which doesn't fit into {beats}")
        mine = np.zeros((size, 2))
        for voice, share in zip(BAND[by], BLEND.get(by, [1])):
            found = takes(voice)
            layer = np.zeros((size, 2))
            turn = 0
            for go, (at, long, names) in itertools.product(range(round(beats / length)), notes):
                start = go * length + at
                # People lean on the beat, and never play two notes quite alike.
                push = (1 if start % 1 < 0.01 else 0.88) * dice.uniform(0.92, 1.04)
                for name in names:
                    midi = None if name == "x" else pitch(name)
                    take = pick(found, midi, turn)
                    turn += 1
                    speed = 2 ** ((midi - take.note) / 12) if midi else 1
                    if voice.ring is None:
                        secs = long * beat + voice.fade
                    else:
                        secs = voice.ring
                    sound = stretch(take.wave, speed, int((secs + take.slow) * RATE))
                    fade = min(len(sound), int(voice.fade * RATE))
                    sound[-fade:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fade)))[:, None]
                    late = dice.normal(0, 0.004) - take.slow
                    first = round((start * beat + late) * RATE)
                    # Whatever runs past the end comes round to the start.
                    np.add.at(layer, np.arange(first, first + len(sound)) % size, sound * push)
            if voice.mellow:
                layer = sweep(layer, lambda hz: 1 / np.sqrt(1 + (hz / voice.mellow) ** 4))
            layer *= vol * share * np.array([1 - max(0, voice.side) * 0.6, 1 + min(0, voice.side) * 0.6])
            mine += layer
            wet += layer * voice.far
        dry += mine
        levels.append((by, heard(mine)))
    room = np.zeros((size, 2))
    bounce = hall(score["room"], dice)
    room[: len(bounce)] = bounce
    # Wrapped round, like the notes.
    echo = np.fft.irfft(np.fft.rfft(wet, axis=0) * np.fft.rfft(room, axis=0), size, axis=0)
    mix = sweep(dry + echo * score["echo"], lambda hz: 1 / np.sqrt(1 + (38 / np.maximum(hz, 1)) ** 6))
    mix *= LOUDNESS / heard(mix)
    # Round off the few highest peaks.
    top = np.abs(mix)
    mix = np.where(top > 0.6, np.sign(mix) * (0.6 + 0.35 * np.tanh((top - 0.6) / 0.35)), mix)
    print(f"{place}: {beats:g} beats, {size / RATE:.4f} s, peak {np.abs(mix).max():.2f}, {(top > 0.6).mean():.3%} rounded off")
    total = heard(dry)
    print("   ", ", ".join(f"{by} {level / total:.2f}" for by, level in levels))
    return mix


def heard(wave):
    """How loud it seems on a phone, which can't play low notes: the louder half, above 350 Hz."""
    # Two of Web Audio's highpass filters, which the tunes played live were evened out with.
    mono = sweep(
        wave.mean(axis=1)[:, None],
        lambda hz: (hz / 350) ** 4 / ((1 - (hz / 350) ** 2) ** 2 + (hz / 350) ** 2 / 1.259),
    )[:, 0]
    size = RATE // 10
    power = np.sort((mono[: len(mono) // size * size] ** 2).reshape(-1, size).mean(axis=1))
    return float(np.sqrt(power[len(power) // 2 :].mean()))


def save(place, mix):
    OUT.mkdir(parents=True, exist_ok=True)
    long = np.concatenate([mix, mix[: int(SPARE * RATE)]])
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(RATE), "-i", "-"]
        + ["-c:a", "libmp3lame", "-b:a", "112k", "-joint_stereo", "1", "-map_metadata", "-1", str(OUT / f"{place}.mp3")],
        input=long.astype(np.float32).tobytes(),
        check=True,
    )
    print(f"    {(OUT / f'{place}.mp3').stat().st_size / 1000:.0f} kB")


if __name__ == "__main__":
    for name in sys.argv[1:] or SCORES:
        save(name, play(name))
