"""Draws the splash logo: lettering outlines into index.html, and the seamless band of stacked meat that turns on the spit."""
import re
from pathlib import Path

import numpy as np
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).parent.parent
FONT = TTFont("/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf")
TILE = (200, 260)
rng = np.random.default_rng(4)


def lettering(text, width, baseline, spacing, left=0):
    glyphs, names, unit = FONT.getGlyphSet(), FONT.getBestCmap(), FONT["head"].unitsPerEm
    advances = [glyphs[names[ord(c)]].width / unit for c in text]
    size = width / (sum(advances) + spacing * (len(text) - 1))
    x, paths = left, []
    for c, advance in zip(text, advances):
        pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}")
        glyphs[names[ord(c)]].draw(TransformPen(pen, (size / unit, 0, 0, -size / unit, x, baseline)))
        paths.append(pen.getCommands())
        x += (advance + spacing) * size
    return paths


def wave(amplitude, count=5):
    x = np.linspace(0, TILE[0], 81)
    return x, sum(rng.normal(0, amplitude / k**0.6) * np.sin(2 * np.pi * (k * x / TILE[0] + rng.uniform())) for k in range(1, count + 1))


def meat():
    w, h = TILE
    shapes = [f'<rect width="{w}" height="{h}" fill="#3a130a"/>']
    y = -6
    while y < h + 8:
        thick = rng.uniform(9, 15)
        x, top = wave(1.3)
        _, bottom = wave(1.3)
        tone = rng.choice(["#a4461f", "#8e3819", "#b9562a", "#7c2e14", "#c4652f"])
        upper = [f"{a:.1f} {y + b:.1f}" for a, b in zip(x, top)]
        lower = [f"{a:.1f} {y + thick - 1.6 + b:.1f}" for a, b in zip(x, bottom)]
        shapes.append(f'<path fill="{tone}" d="M{"L".join(upper)}L{"L".join(lower[::-1])}Z"/>')
        shapes.append(f'<path fill="none" stroke="#f0a35c" stroke-opacity=".55" stroke-width="1.5" d="M{"L".join(f"{a:.1f} {y + 2.2 + b:.1f}" for a, b in zip(x, top))}"/>')
        for _ in range(3):
            cx, long = rng.uniform(18, w - 18), rng.uniform(8, 17)
            shapes.append(f'<ellipse cx="{cx:.1f}" cy="{y + thick * 0.55:.1f}" rx="{long:.1f}" ry="{thick * 0.20:.1f}" fill="{rng.choice(["#4a190c", "#dc8443", "#5a2010"])}" fill-opacity=".6"/>')
        y += thick
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{"".join(shapes)}</svg>'


(ROOT / "public" / "spit.svg").write_text(meat())
page = ROOT / "index.html"
html = page.read_text()
byline = lettering("by Joshua Swanson", 196, 284, 0.07, 102)
outlines = {"name": lettering("DÖNER", 400, 172, 0.02), "kind": lettering("SIMULATOR", 400, 232, 0.36), "by": byline[:3], "maker": byline[3:]}
for name, paths in outlines.items():
    html = re.sub(rf'(<path class="{name}" d=")[^"]*', lambda m: m[1] + "".join(paths), html)
size = 34
for c in "0123456789%":
    advance = FONT.getGlyphSet()[FONT.getBestCmap()[ord(c)]].width / FONT["head"].unitsPerEm
    outline = lettering(c, advance * size, 0, 0)[0]
    html = re.sub(rf'(<path id="count{ord(c)}")[^/]*/>', lambda m: f'{m[1]} data-advance="{advance * size:.1f}" d="{outline}" />', html)
page.write_text(html)
