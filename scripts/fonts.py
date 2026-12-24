"""Cuts the two fonts of the site out of Mona Sans (SIL OFL 1.1).

Usage: python3 scripts/fonts.py path/to/MonaSans[wdth,wght].ttf
Needs fonttools and brotli. The licence reserves the name "Mona", so the cut files carry
the names EzPace Display and EzPace Text.
"""
import sys
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

LETTERS = "".join(map(chr, range(0x20, 0x7F))) + (
    "\u00a0§©«°±²·»×½éÓóĄąĆćĘęŁłŃńŚśŹźŻż–—‘’“”„…\u202f−←↑→↓≈≤≥"
)
FACES = {
    "EzPaceDisplay": {"wdth": 112, "wght": (600, 800)},
    "EzPaceText": {"wdth": 97, "wght": (400, 700)},
}
for name, axes in FACES.items():
    font = instantiateVariableFont(TTFont(sys.argv[1]), axes)
    options = Options()
    options.layout_features = ["kern", "liga", "calt", "tnum", "lnum", "case", "ccmp", "locl", "mark"]
    options.flavor = "woff2"
    cutter = Subsetter(options)
    cutter.populate(text=LETTERS)
    cutter.subset(font)
    for record in font["name"].names:
        if record.nameID in (1, 3, 4, 6, 16, 25):
            record.string = name
    font.flavor = "woff2"
    font.save(f"src/fonts/{name}-subset.woff2")
