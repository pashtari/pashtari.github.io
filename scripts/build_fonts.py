#!/usr/bin/env python3
"""Cut the Latin Extended-A letters of Inter into one small file.

The site serves Inter's Latin file as it ships in @fontsource-variable/inter.
Names such as Pižurica and Skłodowska need a few letters beyond it. The
package's Latin Extended file has them, with a great deal else (85 kB); this
keeps only Latin Extended-A, across the whole weight axis. Inter is licensed
under the SIL Open Font License 1.1, which permits modified versions; the
licence sits next to the file.

Only needed when Inter is updated:

    pip install fonttools brotli
    python scripts/build_fonts.py
"""

from __future__ import annotations

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2"
OUT = ROOT / "src/assets/fonts/inter-latin-ext-a.woff2"

# Keep in step with `unicodeRange` in astro.config.mjs.
UNICODES = range(0x0100, 0x0180)


def main() -> None:
    font = TTFont(SOURCE)
    options = subset.Options()
    options.layout_features = ["*"]
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]  # keep copyright and licence
    options.notdef_outline = True
    options.hinting = False
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=UNICODES)
    subsetter.subset(font)

    font.flavor = "woff2"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    font.save(OUT)
    print(f"{OUT.name}  {OUT.stat().st_size / 1000:.1f} kB  {font['maxp'].numGlyphs} glyphs")


if __name__ == "__main__":
    main()
