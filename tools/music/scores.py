"""The tunes render.py plays on recorded instruments, written the same way as src/data/tunes.ts.

`A4` is a note, `-` a rest, `x` a hit, `C4+E4` two at once, and `A4:2` lasts two beats.
A part that is shorter than the tune goes round again until it fills it.
"""

import re
from pathlib import Path

STEPS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
CHORDS = {"": [0, 4, 7], "m": [0, 3, 7], "7": [0, 4, 7, 10], "m7": [0, 3, 7, 10], "maj7": [0, 4, 7, 11]}


def pitch(name):
    """Middle C, C4, is 60."""
    bend = {"#": 1, "b": -1}.get(name[1], 0)
    return STEPS[name[0]] + bend + 12 * (int(name[-1]) + 1)


def comp(chords, pattern, low):
    """Each chord in turn with the same pattern; the numbers pick notes from the bottom of it up."""
    words = []
    for chord in chords.split():
        root = chord[:2] if chord[1:2] in ("#", "b") else chord[:1]
        tones = CHORDS[chord[len(root) :]]
        floor = pitch(low)
        base = floor + (pitch(root + "4") - floor) % 12
        for word in pattern.split():
            picks, _, beats = word.partition(":")
            notes = [base + tones[int(i) % len(tones)] + 12 * (int(i) // len(tones)) for i in picks.split("+") if i != "-"]
            names = "+".join(NAMES[n % 12] + str(n // 12 - 1) for n in notes) or "-"
            words.append(f"{names}:{beats}" if beats else names)
    return " ".join(words) + " "


# The game has a simpler version of every tune, for when it can't fetch the recording. The
# melodies and chords are taken from there, so that there's only one copy of them.
GAME = (Path(__file__).resolve().parents[2] / "src" / "data" / "tunes.ts").read_text()


def game(place):
    """What each part of a tune in the game plays: its notes, or the chords it's made of."""
    block = re.search(rf"^  {place}: \{{$(.*?)^  \}},$", GAME, re.S | re.M)[1]
    return [(a or b or c) + " " for a, b, c in re.findall(r"notes:\s*(?:`([^`]*)`|'([^']*)'|comp\(\s*'([^']*)')", block)]


def up(notes, steps):
    """The same notes so many semitones higher, or lower."""

    def move(found):
        n = pitch(found[0]) + steps
        return NAMES[n % 12] + str(n // 12 - 1)

    return re.sub(r"[A-G][#b]?\d", move, notes)


def rest(beats):
    return f" -:{beats} | "


def half(notes):
    """Quavers: every note that doesn't say lasts half a beat."""
    return " ".join(word if ":" in word or word == "|" else word + ":.5" for word in notes.split())


def times(count, notes):
    return " ".join([notes] * count)


def pad(chords, beats, vol, low="C3", after=""):
    """Long soft chords for the strings, spread out so no two sections play the same note."""
    return [
        ("cellos", vol, after + comp(chords, f"0:{beats}", low)),
        ("violas", vol, after + comp(chords, f"2:{beats}", low)),
        ("violins", vol, after + comp(chords, f"4:{beats}", low)),
    ]


# ------------------------------------------------------------------ the castle
# Minuet in G, by Christian Petzold, both halves.

MINUET_HIGH = """
  D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 |
  C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | F#4 G4:.5 A4:.5 B4:.5 G4:.5 | A4:3 |
  D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 |
  C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | A4 B4:.5 A4:.5 G4:.5 F#4:.5 | G4:3 |
  B5 G5:.5 A5:.5 B5:.5 G5:.5 | A5 D5:.5 E5:.5 F#5:.5 D5:.5 | G5 E5:.5 F#5:.5 G5:.5 D5:.5 | C#5 B4:.5 C#5:.5 A4 |
  A4:.5 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:.5 | G5 F#5 E5 | F#5 A4 C#5 | D5:3 |
  D5 G4:.5 F#4:.5 G4 | E5 G4:.5 F#4:.5 G4 | D5 C5 B4 | A4:.5 G4:.5 F#4:.5 G4:.5 A4 |
  D4:.5 E4:.5 F#4:.5 G4:.5 A4:.5 B4:.5 | C5 B4 A4 | B4:.5 D5:.5 G4 F#4 | G4:3"""
MINUET_LOW = """
  G3+B3+D4:2 A3 | B3:3 | C4:3 | B3:3 | A3:3 | G3:3 | D4 B3 G3 | D4 D3:.5 C4:.5 B3:.5 A3:.5 |
  B3:2 A3 | G3 B3 G3 | C4:3 | B3 C4:.5 B3:.5 A3:.5 G3:.5 | A3:2 F#3 | G3:2 B3 | C4 D4 D3 | G3:2 G2 |
  G3:3 | F#3:3 | E3 G3 E3 | A3:2 A2 | A3:3 | B3 D4 C#4 | D4 F#3 A3 | D4 D3 C4 |
  B3 D4 B3 | C4 E4 C4 | B3 A3 G3 | D4:2 D3 | D3:3 | F#3 E3 F#3 | G3 B2 D3 | G3 D3 G2"""

CASTLE = {
    "speed": 112,
    "room": 1.9,
    "echo": 0.3,
    "parts": [
        ("harpsichord", 1.0, MINUET_HIGH),
        ("harpsichord", 0.6, MINUET_LOW),
        (
            "flute",
            0.62,
            """-:24 | B5:3 | B5:2 D6 | C6:3 | B5:3 | A5:3 | G5:3 | F#5:3 | G5:3 |
            D6:3 | A5:3 | B5:3 | A5:3 | E5:3 | B5 A5 G5 | F#5:2 E5 | F#5:3 |
            -:3 | C6:3 | B5 A5 G5 | F#5:3 | A5:3 | A5 G5 F#5 | G5:2 A5 | B5:3""",
        ),
        (
            "violins",
            0.34,
            """-:24 | G4:3 | G4:3 | G4:3 | G4:3 | A4:3 | G4:3 | F#4:3 | G4:3 |
            G4:3 | F#4:3 | G4:3 | E4:3 | E4:3 | G4 F#4 E4 | F#4:2 E4 | F#4:3 |
            G4:3 | G4:3 | G4:3 | F#4:3 | F#4:3 | A4 G4 F#4 | G4:2 F#4 | G4:3""",
        ),
        (
            "violas",
            0.34,
            """-:24 | D4:3 | D4:3 | E4:3 | D4:3 | C4:3 | D4:3 | D4:3 | D4:3 |
            D4:3 | D4:3 | B3:3 | C#4:3 | C#4:3 | B3 D4 C#4 | D4:2 C#4 | D4:3 |
            D4:3 | E4:3 | D4:3 | D4:3 | C4:3 | C4:3 | B3:2 C4 | B3:3""",
        ),
        (
            "pluckedCellos",
            0.6,
            comp("G G C G Am G D D G G C G Am G D G", "0:3", "G2")
            + "| G2:3 | F#2:3 | E2:3 | A2:3 | A2:3 | B2:2 A2 | D3:2 A2 | D3 A2 D2"
            + "| G2 D3 B2 | C3 G2 E2 | G2 D3 B2 | D3 A2 D2 | D3 A2 F#2 | D3 C3 D3 | D3 D3 D2 | G2:3",
        ),
    ],
}

# ---------------------------------------------------------------- the cemetery

GRAVES = "Cm Cm Ab G Cm Fm G Cm"
CEMETERY = {
    "speed": 60,
    "room": 3.6,
    "echo": 0.55,
    "parts": [
        (
            "violin",
            0.8,
            """G4:3 Eb4 | C4:4 | C4:2 Eb4:2 | D4:3 B3 | Eb4:2 G4:2 | Ab4:3 F4 | D4:2 B3:2 | C4:4 |
            G5:3 Eb5 | C5:4 | C5:2 Eb5:2 | D5:3 B4 | Eb5:2 G5:2 | Ab5:3 F5 | D5:2 B4:2 | C5:4""",
        ),
        ("organ", 0.42, comp(GRAVES, "0+2+3+4:4", "F2")),
        ("organPedal", 0.5, "-:32 |" + comp(GRAVES, "0:4", "F2")),
        ("shiveringViolins", 0.3, "-:32 | C5+Eb5:8 | C5+Eb5:4 | B4+D5:4 | C5+Eb5:4 | C5+F5:4 | B4+D5:4 | C5+Eb5:4"),
        ("pluckedCellos", 0.6, comp(GRAVES, "0:2 2 -", "F2")),
        ("bell", 0.75, "C4:16"),
        (
            "glockenspiel",
            0.36,
            """-:6 G6:.5 Ab6:.5 G6 | -:6 D6:.5 Eb6:.5 D6 | -:6 C6:.5 Db6:.5 C6 | -:6 G6:.5 Eb6:.5 C6 |
            -:6 G6:.5 Ab6:.5 G6 | -:6 D6:.5 Eb6:.5 D6 | -:6 C6:.5 Db6:.5 C6 | -:6 G6:.5 Eb6:.5 C6""",
        ),
    ],
}

# ----------------------------------------------------------------- the toy box
# Dance of the Sugar Plum Fairy, from The Nutcracker by Tchaikovsky, with toy soldiers marching in.

SUGAR_PLUM = """
  -:1.5 G6:.25 E6:.25 | G6:.5 F#6:.5 D#6:.5 E6:.5 | D6:.25 D6:.25 D6:.5 C#6:.25 C#6:.25 C#6:.5 | C6:.25 C6:.25 C6:.5 B5:.25 E6:.25 C6:.25 E6:.25 |
  B5:1.5 G6:.25 E6:.25 | G6:.5 F#6:.5 D#6:.5 E6:.5 | D6:.25 D6:.25 D6:.5 C#6:.25 C#6:.25 C#6:.5 | C6:.25 C6:.25 C6:.5 B5:.25 E6:.25 C6:.25 E6:.25 |
  B5:.5 G5:.25 G5:.25 B5:.5 D6:.5 | E6:.5 D6:.25 C6:.25 B5 | C6:.5 A5:.25 A5:.25 C6:.5 E6:.5 | D6:.5 C6:.25 B5:.25 A5 |
  B5:.5 G5:.25 G5:.25 B5:.5 D6:.5 | E6:.5 F#6:.25 G6:.25 E6 | F#6:.5 E6:.25 D#6:.25 F#6:.5 A5:.5 | B5:2"""
TOYS = "Em Em Em B7 G A7 Am Em Em Em Em B7 G A7 Am Em G G C G Am Am D7 D7 G G C Em B7 B7 Em B7"
MARCH = "x:.5 x:.25 x:.25 x " * 7 + "x x"

TOYBOX = {
    "speed": 84,
    "room": 1.3,
    "echo": 0.22,
    "parts": [
        ("celesta", 1.0, SUGAR_PLUM),
        ("pluckedCellos", 0.75, comp(TOYS, "0:.5 -:.5", "E2")),
        ("pluckedViolins", 0.5, comp(TOYS, "-:.5 1+2:.5", "E3")),
        ("bassoon", 0.5, "-:32 |" + comp(TOYS, "0:.5 2:.5", "E2")),
        (
            "trumpet",
            0.7,
            """-:16 | D4:.5 D4:.25 D4:.25 G4 | C4 D4 | E4:.5 E4:.25 E4:.25 A4 | F#4 D4 |
            D4:.5 D4:.25 D4:.25 G4 | C4 E4 | D#4 F#4 | E4 D#4""",
        ),
        (
            "horn",
            0.6,
            """-:16 | B3:.5 B3:.25 B3:.25 D4 | G3 B3 | C4:.5 C4:.25 C4:.25 E4 | A3 A3 |
            B3:.5 B3:.25 B3:.25 D4 | G3 B3 | A3 D#4 | B3 B3""",
        ),
        ("piccolo", 0.3, "-:48 |" + " ".join(SUGAR_PLUM.split("|")[8:])),
        ("snare", 0.6, "-:16 |" + MARCH),
        ("bassDrum", 0.8, "-:16 |" + "x:2 " * 8),
        ("sleighBells", 0.24, "-:32 |" + "x " * 32),
        ("triangle", 0.25, "x:8"),
    ],
}

# --------------------------------------------------------------- everywhere else


def plain():
    tune, chords, _ = game("plain")
    return 96, 1.8, 0.35, [
        ("musicBox", 1.4, tune + rest(48)),
        ("flute", 0.7, rest(48) + tune),
        ("musicBox", 0.4, rest(48) + comp(chords, "5:1 4 5", "C4") * 2),
        ("harp", 0.4, half(comp(chords, "0 2 3 4 3 2", "C3"))),
        *pad(chords, 3, 0.2),
    ]


def beach():
    tune, chords, *_ = game("beach")
    return 108, 1.0, 0.18, [
        ("marimba", 1.1, tune + rest(32) + tune),
        ("musicBox", 0.35, tune + rest(32) + tune),
        ("ocarina", 0.75, rest(32) + tune + rest(32)),
        ("ocarina", 0.4, rest(64) + "E5:4 | E5:2 C5:2 | F5:4 | D5:2 B4:2 | G5:4 | E5:4 | A5:2 F5:2 | D5:2 B4:2"),
        ("ukulele", 0.22, comp(chords, "0 1+2+3:.5 1+2+3 1+2+3:.5 1+2+3", "G3")),
        ("doubleBass", 0.75, comp(chords, "0:1.5 0:.5 2 2", "E2")),
        ("shaker", 0.25, half("x x x x")),
        ("congas", 0.42, "-:1.5 x:1.5 x:.5 x:.5"),
        ("lowConga", 0.57, "x:2.5 x:1.5"),
        ("windChimes", 0.12, "x:32"),
    ]


def forest():
    tune, chords, *_ = game("forest")
    return 74, 2.6, 0.45, [
        ("flute", 0.85, tune + rest(32)),
        ("oboe", 0.95, rest(32) + tune),
        ("flute", 0.35, rest(32) + "D6:4 | C6:4 | B5:4 | A5:4 | F5:4 | A5:4 | G5:4 | A5:4"),
        ("harp", 0.45, half(comp(chords, "0 2 3 4 5 4 3 2", "C3"))),
        *pad(chords, 4, 0.24),
        ("horns", 0.24, rest(32) + comp(chords, "3:4", "C3")),
        ("bird", 0.17, "-:6 x:5 x:5"),
    ]


def garden():
    tune, chords, *_ = game("garden")
    return 126, 1.0, 0.18, [
        ("highRecorder", 0.7, tune + rest(32) + tune),
        ("clarinet", 0.95, rest(32) + tune + rest(32)),
        ("xylophone", 0.4, rest(64) + up(tune, 12)),
        ("pluckedCellos", 0.8, comp(chords, "0 - 2 -", "C3")),
        ("pluckedViolins", 0.35, comp(chords, "- 2+3+4 - 2+3+4", "C3")),
        ("bassoon", 0.4, rest(32) + times(2, comp(chords, "0 - 2 -", "C3"))),
        ("shaker", 0.22, "- x"),
        ("woodblock", 0.2, rest(32) + "x:.5 x:.5 x " * 32),
        ("bird", 0.17, "-:11 x:5"),
    ]


def sea():
    tune, chords, *_ = game("sea")
    return 66, 3.0, 0.45, [
        ("vibraphone", 0.95, tune + rest(32)),
        ("handChimes", 0.95, rest(32) + tune),
        ("flute", 0.5, rest(32) + "C5:4 | B4:4 | A4:4 | B4:4 | E5:4 | D5:4 | C5:4 | D5:4"),
        ("harp", 0.5, half(comp(chords, "0 2 3 4 5 4 3 2", "E3"))),
        ("bowedVibraphone", 0.2, comp(chords, "1:4", "E4")),
        *pad(chords, 4, 0.24, "E3"),
        ("bubble", 0.18, "-:3 x:5"),
        ("bellTree", 0.1, "x:16"),
    ]


def snow():
    tune, chords, *_ = game("snow")
    return 108, 1.8, 0.32, [
        ("celesta", 0.95, tune + rest(48)),
        ("flute", 0.8, rest(48) + tune),
        ("celesta", 0.35, rest(48) + half(comp(chords, "- 5 4 5 - 4", "E3"))),
        ("pluckedCellos", 0.75, comp(chords, "0 - -", "E2")),
        ("pluckedViolins", 0.5, comp(chords, "- 2+3 2+3", "E3")),
        *pad(chords, 3, 0.22, "E3", rest(48)),
        ("sleighBells", 0.2, "x x:.5 x:.5 x"),
        ("triangle", 0.2, "x:12"),
    ]


def xmas():
    tune, chords, *_ = game("xmas")
    bars = tune.split("|")
    jingle, again, deck = ("|".join(part) + " " for part in (bars[:8], bars[8:16], bars[16:]))
    halves = chords.split()
    one, two = " ".join(halves[:32]), " ".join(halves[32:])
    return 152, 1.6, 0.28, [
        ("celesta", 0.9, up(jingle, 12) + rest(96)),
        ("glockenspiel", 0.3, rest(32) + up(again, 12) + rest(64)),
        ("violins", 0.85, rest(32) + again + rest(64)),
        ("flute", 0.8, rest(32) + up(again, 12) + rest(64)),
        ("singingTrumpet", 0.62, rest(64) + deck),
        ("glockenspiel", 0.34, rest(64) + up(deck, 12)),
        ("horns", 0.32, comp(one, "1+2:2", "G3") + comp(two, "1+2:2", "G3")),
        ("pluckedCellos", 0.75, comp(chords, "0 2", "G2")),
        ("pluckedViolins", 0.4, comp(chords, "- 2+3", "G3")),
        ("harp", 0.3, rest(64) + half(comp(two, "0 2 3 4", "G3"))),
        ("sleighBells", 0.34, "x x:.5 x:.5"),
        ("triangle", 0.2, "x:8"),
        ("snare", 0.2, rest(64) + "x:.5 x:.25 x:.25 x " * 32),
        ("bassDrum", 0.5, rest(64) + "x:4 " * 16),
        ("bell", 0.22, "G4:32 | D5:32 | G4:32 | D5:32"),
    ]


def night():
    tune, chords, *_ = game("night")
    return 84, 1.4, 0.22, [
        ("saxophone", 0.8, up(tune, -12) + rest(32)),
        ("piano", 1.5, rest(32) + tune),
        ("saxophone", 0.3, rest(32) + "F4:4 | F4:4 | G4:4 | E4:4 | A4:4 | F4:4 | E4:4 | E4:4"),
        ("piano", 0.28, comp(chords, "1+2+3:1.5 1+2+3:2.5", "G3")),
        ("doubleBass", 0.85, comp(chords, "0:1.5 0:.5 2 3", "E2")),
        ("cymbal", 0.17, "x x:.66 x:.34"),
        ("hiHat", 0.22, "- x"),
        ("cajonLow", 0.48, "x:2.5 x:1.5"),
    ]


def rainbow():
    tune, chords, *_ = game("rainbow")
    return 120, 1.2, 0.22, [
        ("musicBox", 1.2, tune + rest(32) + tune),
        ("highRecorder", 0.7, rest(32) + tune + rest(32)),
        ("glockenspiel", 0.3, rest(64) + up(tune, 12)),
        ("marimba", 0.36, half(comp(chords, "0 2 3 4 3 2 4 3", "A3"))),
        ("ukulele", 0.18, rest(32) + times(2, comp(chords, "- 1+2+3 - 1+2+3:.5 1+2+3:.5", "A3"))),
        ("doubleBass", 0.75, comp(chords, "0 0 2 0", "E2")),
        ("claps", 0.26, "- x"),
        ("tambourine", 0.2, rest(32) + "x:.5 x:.5 " * 64),
        ("bellTree", 0.12, "x:32"),
    ]


def candy():
    tune, chords, *_ = game("candy")
    return 132, 0.8, 0.15, [
        ("xylophone", 0.95, tune + rest(32) + tune),
        ("clarinet", 0.8, rest(32) + tune + rest(32)),
        ("piccolo", 0.4, rest(64) + up(tune, 12)),
        ("tuba", 0.8, comp(chords, "0 - 2 -", "G2")),
        ("ukulele", 0.22, comp(chords, "- 1+2+3 - 1+2+3", "G3")),
        ("woodblock", 0.27, "x - x x:.5 x:.5"),
        ("snare", 0.51, rest(32) + "- x " * 32),
        ("triangle", 0.15, "x:8"),
    ]


def bedroom():
    tune, chords, _ = game("bedroom")
    return 78, 1.8, 0.32, [
        ("musicBox", 1.4, tune + rest(48)),
        ("violinSolo", 0.6, rest(48) + tune),
        ("musicBox", 0.3, rest(48) + comp(chords, "- 5 4", "F3")),
        ("harp", 0.5, comp(chords, "0 2 3", "F2")),
        *pad(chords, 3, 0.2, "F3"),
    ]


def theatre():
    tune, chords, *_ = game("theatre")
    return 138, 1.2, 0.2, [
        ("clarinet", 0.85, tune + rest(64)),
        ("mutedTrumpet", 0.95, rest(32) + up(tune, -12) + rest(32)),
        ("clarinet", 0.6, rest(64) + tune),
        ("singingTrumpet", 0.5, rest(64) + up(tune, -12)),
        ("trombone", 0.4, rest(64) + comp(chords, "0:1.5 1:.5 2 1", "G2") * 2),
        ("tuba", 0.7, comp(chords, "0 - 2 -", "G2")),
        ("oldPiano", 0.24, comp(chords, "- 1+2+3 - 1+2+3", "G3")),
        ("hiHat", 0.19, "x x:.66 x:.34"),
        ("snare", 0.34, "- x"),
        ("tambourine", 0.24, rest(64) + "- x " * 16),
        ("cymbal", 0.35, "x:32"),
    ]


def city():
    tune, chords, *_ = game("city")
    return 116, 0.9, 0.16, [
        ("recorder", 0.8, tune + rest(64)),
        ("oldPiano", 1.5, rest(32) + tune + rest(32)),
        ("violinSolo", 0.65, rest(64) + tune),
        ("xylophone", 0.35, rest(64) + tune),
        ("ukulele", 0.2, comp(chords, "0 1+2+3:.5 1+2+3 1+2+3:.5 1+2+3", "G3")),
        ("doubleBass", 0.8, comp(chords, "0:1.5 0:.5 2 0", "E2")),
        ("cajonLow", 0.64, "x - x:.5 x:.5 -"),
        ("cajonHigh", 0.33, "- x"),
        ("claps", 0.21, rest(32) + "- x " * 32),
        ("shaker", 0.22, "x:.5 x:.5"),
    ]


def japan():
    tune, low, flute, *_ = game("japan")
    return 74, 2.4, 0.38, [
        ("zither", 1.0, tune),
        ("zither", 0.42, low),
        ("breathyRecorder", 0.4, flute),
        ("frameDrum", 0.52, "x:7 x:.5 x:.5"),
        ("woodblock", 0.2, "-:3 x:4 x"),
        ("fingerCymbals", 0.08, "x:28"),
    ]


def hongkong():
    tune, flute, chords, *_ = game("hongkong")
    return 88, 1.7, 0.3, [
        ("brightZither", 1.0, tune + rest(56)),
        # The way it's sung: high and sweet, on two strings.
        ("violinSolo", 0.75, rest(56) + tune),
        ("flute", 0.36, flute + rest(56)),
        ("zither", 0.4, half(comp(chords, "0 2 3 5 3 2 3 5", "F2"))),
        ("woodblock", 0.22, "x - x:.5 x:.5 -"),
        ("gong", 0.16, "x:28"),
        ("tomLow", 0.26, "x -"),
        ("fingerCymbals", 0.08, rest(56) + "x:4 " * 14),
        *pad(chords, 4, 0.18, "F3", rest(56)),
    ]


def egypt():
    tune, low, *_ = game("egypt")
    return 98, 1.5, 0.28, [
        ("oud", 1.0, tune + rest(32) + tune),
        ("oboe", 0.8, rest(32) + tune + rest(32)),
        ("violins", 1.4, rest(64) + tune),
        ("cellos", 0.4, rest(64) + up(tune, -24)),
        ("oud", 0.32, low),
        ("recorder", 0.4, "-:12 | B5:2 G#5:2 | E5:4 | -:4 | A5:3 F5 | G#5:4 | -:32 | -:32"),
        # The belly dancer's beat: doum, tek, tek, doum, tek.
        ("darbukaLow", 1.0, half("x - - - x - - -")),
        ("darbukaHigh", 0.45, half("- x - x - - x -")),
        ("frameDrum", 0.52, rest(32) + "x:4 " * 16),
        ("tambourine", 0.24, "- x"),
        ("fingerCymbals", 0.08, "x:4"),
    ]


def village():
    tune, chords, *_ = game("village")
    return 112, 1.8, 0.3, [
        ("xylophone", 0.95, tune + rest(32) + tune),
        ("clarinet", 0.8, rest(32) + up(tune, -12) + rest(32)),
        ("glockenspiel", 0.2, rest(64) + up(tune, 12)),
        ("bassoon", 0.75, comp(chords, "0 - 2 -", "B2")),
        ("pluckedViolins", 0.38, comp(chords, "- 1+2+3 - 1+2+3", "B3")),
        ("pluckedCellos", 0.6, comp(chords, "0 - 2 -", "E2")),
        ("saw", 0.7, "-:12 | F#5:2 B5:2 | -:12 | A5:2 F#5:2"),
        ("shiveringViolins", 0.24, rest(64) + "E5:8 | E5:4 | D#5:4 | E5:8 | E5:4 | F#5:4"),
        ("woodblock", 0.34, "x"),
    ]


def park():
    tune, chords, *_ = game("park")
    return 132, 0.7, 0.13, [
        ("harmonica", 0.8, tune + rest(32) + tune),
        ("violinSolo", 0.75, rest(32) + tune + rest(32)),
        ("piccolo", 0.3, rest(64) + up(tune, 12)),
        ("banjo", 0.5, half(comp(chords, "0 2 3 4 2 3 4 2", "G3"))),
        ("tuba", 0.75, comp(chords, "0 - 2 -", "G2")),
        ("ukulele", 0.25, comp(chords, "- 1+2+3 - 1+2+3", "G3")),
        ("claps", 0.23, "- x"),
        ("woodblock", 0.24, half("x - x x")),
        ("tambourine", 0.2, rest(64) + "x:.5 x:.5 " * 32),
    ]


def hills():
    tune, chords, _ = game("hills")
    return 90, 2.4, 0.38, [
        ("handChimes", 0.85, tune + rest(48)),
        ("violinSolo", 0.75, rest(48) + tune),
        ("handChimes", 0.35, rest(48) + comp(chords, "5:2 4 5:1.5 4:.5 3", "D4")),
        ("harp", 0.5, half(comp(chords, "0 2 3 4 5 4", "F#2"))),
        ("pluckedCellos", 0.5, comp(chords, "0:3", "F#2")),
        *pad(chords, 3, 0.28, "F#3"),
        ("bird", 0.11, rest(9) + "x:15"),
    ]


def volcano():
    tune, chords, *_ = game("volcano")
    return 118, 1.6, 0.25, [
        ("trombone", 0.95, up(tune, -12) + rest(64)),
        ("singingTrumpet", 0.9, rest(32) + tune + rest(32)),
        ("horns", 0.3, rest(32) + comp(chords, "3+4:4", "D2") * 2),
        ("trombone", 0.7, rest(64) + up(tune, -12)),
        ("singingTrumpet", 0.7, rest(64) + tune),
        ("marimba", 0.5, half(comp(chords, "0 2 3 2 4 2 3 2", "A3"))),
        ("doubleBass", 0.7, comp(chords, "0 0:.5 0:.5 0 2", "E2")),
        ("cellos", 0.35, rest(32) + comp(chords, "0:.5 0:.5 0 0 2", "D2") * 2),
        ("tomLow", 0.78, "x:1.5 x:.5 x x"),
        ("tomHigh", 0.52, "- x:.5 x:.5 - x:.5 x:.5"),
        ("bassDrum", 0.6, "x:4"),
        ("shaker", 0.25, "x:.5 x:.5"),
        ("gong", 0.2, "x:32"),
    ]


def space():
    tune, chords, _, twinkle = game("space")
    return 72, 4.0, 0.5, [
        ("vibraphone", 0.9, tune + rest(32)),
        ("handChimes", 0.8, rest(32) + tune),
        ("horns", 0.4, rest(32) + "G4:4 | F#4:4 | E4:4 | D4:4 | G4:4 | A4:4 | G4:4 | F#4:4"),
        ("harp", 0.42, half(comp(chords, "0 1 2 3 4 3 2 1", "G2"))),
        ("bowedVibraphone", 0.26, comp(chords, "2:4", "F3")),
        *pad(chords, 4, 0.22, "F3"),
        ("glockenspiel", 0.2, "-:3 D6:.25 F#6:.25 A6:.25 F#6:.25 | -:4 | -:2 B5:.25 E6:.25 G6:.25 B6:.25 -:1 | -:4"),
        ("windChimes", 0.1, "x:32"),
    ]


def moon():
    tune, chords, *_ = game("moon")
    return 64, 3.2, 0.42, [
        ("handChimes", 0.9, tune + rest(32)),
        ("flute", 0.75, rest(32) + tune),
        ("handChimes", 0.35, rest(32) + comp(chords, "- 5 - 4", "F4") * 2),
        ("harp", 0.55, comp(chords, "0 2 4 5", "F2")),
        ("wineGlasses", 0.2, "E5:4 | E5:4 | E5:4 | D5:4"),
        *pad(chords, 4, 0.24, "F3"),
        ("cricket", 0.05, "x:2"),
    ]


SCORES = {"castle": CASTLE, "cemetery": CEMETERY, "toybox": TOYBOX}
for make in (
    [plain, beach, forest, garden, sea, snow, xmas, night, rainbow, candy, bedroom, theatre]
    + [city, japan, hongkong, egypt, village, park, hills, volcano, space, moon]
):
    speed, room, echo, parts = make()
    SCORES[make.__name__] = {"speed": speed, "room": room, "echo": echo, "parts": parts}
