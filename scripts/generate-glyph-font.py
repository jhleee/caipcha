"""Generate the benchmark-only cmap-remapped font used by NF-23.

The output is committed so production builds do not require fontTools. Pass an
alternative source TTF as argv[1] when the default Noto path is unavailable.
"""

from pathlib import Path
import sys

from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(
    "/usr/share/fonts/google-noto/NotoSans-Regular.ttf"
)
OUTPUT = ROOT / "public" / "glyph-remap.ttf"

# Source text QWUIOP-74 must paint as NECTAR-23. The hyphen maps to itself.
GLYPH_MAP = dict(zip("QWUIOP74", "NECTAR23"))

font = TTFont(SOURCE)
best_cmap = font.getBestCmap()
for table in font["cmap"].tables:
    if not table.isUnicode():
        continue
    for source_character, painted_character in GLYPH_MAP.items():
        table.cmap[ord(source_character)] = best_cmap[ord(painted_character)]

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
font.save(OUTPUT)
print(f"wrote {OUTPUT} ({OUTPUT.stat().st_size} bytes)")
