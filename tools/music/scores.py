"""The tunes render.py plays on recorded instruments, written the same way as src/data/tunes.ts.

`A4` is a note, `-` a rest, `x` a hit, `C4+E4` two at once, and `A4:2` lasts two beats.
A part that is shorter than the tune goes round again until it fills it.
"""

STEPS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
CHORDS = {"": [0, 4, 7], "m": [0, 3, 7], "7": [0, 4, 7, 10]}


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
    return " ".join(words)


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

SCORES = {"castle": CASTLE, "cemetery": CEMETERY, "toybox": TOYBOX}
