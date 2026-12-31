import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

from make_signs import OUT, font, save
from wc_tags import TILE_SIZE, WC_TAGS

local = np.random.default_rng(36)
STROKES = {
    "A": (0.62, [[(0.0, 1.0), (0.14, 0.5), (0.34, 0.0), (0.46, 0.5), (0.58, 1.06)], [(-0.02, 0.66), (0.3, 0.58), (0.7, 0.62)]]),
    "B": (0.55, [[(0.08, 0.0), (0.04, 1.0)], [(-0.05, 0.08), (0.42, 0.1), (0.4, 0.4), (0.1, 0.5), (0.52, 0.62), (0.44, 0.95), (-0.02, 1.0)]]),
    "D": (0.58, [[(0.08, 0.02), (0.05, 1.0)], [(-0.08, 0.05), (0.4, 0.1), (0.58, 0.5), (0.36, 0.94), (-0.05, 1.0)]]),
    "E": (0.52, [[(0.5, 0.06), (0.16, 0.04), (0.02, 0.28), (0.3, 0.46), (0.02, 0.64), (0.1, 0.96), (0.56, 0.9)]]),
    "H": (0.60, [[(0.06, 0.0), (0.02, 1.0)], [(0.52, -0.05), (0.5, 1.05)], [(-0.05, 0.56), (0.6, 0.46)]]),
    "I": (0.40, [[(0.12, 0.05), (0.08, 1.0)]]),
    "K": (0.60, [[(0.08, -0.05), (0.03, 1.05)], [(0.58, 0.0), (0.12, 0.52), (0.3, 0.6), (0.68, 1.1)]]),
    "L": (0.48, [[(0.1, 0.0), (0.02, 0.6), (0.06, 0.96), (0.52, 0.9)]]),
    "M": (0.78, [[(0.0, 1.05), (0.12, 0.05), (0.36, 0.66), (0.62, 0.0), (0.74, 1.05)]]),
    "O": (0.62, [[(0.34, 0.02), (0.02, 0.36), (0.12, 0.94), (0.5, 0.9), (0.6, 0.36), (0.3, 0.0), (0.16, 0.12)]]),
    "R": (0.60, [[(0.08, 0.02), (0.03, 1.05)], [(-0.08, 0.1), (0.4, 0.02), (0.5, 0.3), (0.1, 0.54), (0.34, 0.7), (0.66, 1.12)]]),
    "S": (0.54, [[(0.54, 0.08), (0.2, 0.0), (0.04, 0.28), (0.46, 0.58), (0.4, 0.96), (-0.04, 0.94)]]),
    "T": (0.56, [[(-0.06, 0.08), (0.62, 0.0)], [(0.3, 0.02), (0.24, 1.08)]]),
    "V": (0.56, [[(0.0, 0.0), (0.24, 1.0), (0.62, -0.1)]]),
    "Z": (0.64, [[(0.0, 0.1), (0.6, 0.04), (0.3, 0.5), (0.0, 0.96), (0.72, 0.9)]]),
    "C": (0.52, [[(0.52, 0.12), (0.2, 0.0), (0.0, 0.5), (0.18, 1.0), (0.56, 0.86)]]),
    "F": (0.50, [[(0.56, 0.0), (0.1, 0.06), (0.06, 0.6), (0.0, 1.1)], [(-0.04, 0.52), (0.44, 0.44)]]),
    "G": (0.58, [[(0.54, 0.1), (0.2, 0.0), (0.0, 0.5), (0.2, 1.0), (0.54, 0.84), (0.52, 0.52), (0.26, 0.56)]]),
    "N": (0.64, [[(0.02, 1.05), (0.08, 0.0), (0.5, 1.02), (0.6, -0.08)]]),
    "U": (0.58, [[(0.04, 0.0), (0.04, 0.74), (0.3, 1.02), (0.5, 0.66), (0.54, -0.04)]]),
    "W": (0.80, [[(0.0, 0.0), (0.18, 1.0), (0.38, 0.36), (0.56, 1.02), (0.8, -0.08)]]),
    "X": (0.60, [[(0.0, 0.0), (0.6, 1.06)], [(0.62, -0.04), (-0.04, 1.02)]]),
    "Y": (0.56, [[(0.0, 0.0), (0.28, 0.5), (0.58, -0.04), (0.2, 0.7), (0.06, 1.2)]]),
    "1": (0.36, [[(0.0, 0.3), (0.22, 0.0), (0.18, 1.04)]]),
    "2": (0.54, [[(0.02, 0.22), (0.3, 0.0), (0.46, 0.3), (0.0, 0.98), (0.58, 0.92)]]),
    "0": (0.54, [[(0.3, 0.0), (0.02, 0.4), (0.14, 0.98), (0.48, 0.8), (0.46, 0.2), (0.24, 0.02)]]),
    "3": (0.50, [[(0.02, 0.1), (0.42, 0.06), (0.16, 0.44), (0.48, 0.66), (0.32, 1.0), (-0.04, 0.92)]]),
    "6": (0.52, [[(0.44, 0.0), (0.08, 0.42), (0.1, 0.94), (0.46, 0.86), (0.38, 0.54), (0.08, 0.66)]]),
    " ": (0.42, []),
}


def rgb(code):
    return np.array([int(code[i:i + 2], 16) for i in (1, 3, 5)], dtype=float)


def smooth_path(points, steps=70):
    points = [np.array(p, dtype=float) for p in points]
    padded = [points[0] * 2 - points[1], *points, points[-1] * 2 - points[-2]]
    path = []
    for p0, p1, p2, p3 in zip(padded, padded[1:], padded[2:], padded[3:]):
        for t in np.linspace(0, 1, steps, endpoint=False):
            path.append(0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t**3))
    return path + [points[-1]]


def spray(paths, w, h, width):
    """Coverage of a can moved along the paths: thin and pale where the hand is quick, fat where it lingers, with a mist round it."""
    line = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(line)
    for path in paths:
        points = np.array(path)
        pace = np.hypot(*np.gradient(points, axis=0).T)
        pace = ndimage.uniform_filter1d(pace / (np.median(pace) + 1e-6), 25, mode="nearest")
        run = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(points, axis=0).T))])
        even = np.linspace(0, run[-1], max(2, int(run[-1] / max(1, width * 0.12))))
        for x, y, quick in zip(np.interp(even, run, points[:, 0]), np.interp(even, run, points[:, 1]), np.interp(even, run, pace)):
            r = width / 2 * np.clip(1.32 - 0.34 * quick, 0.55, 1.25)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=int(255 * np.clip(1.22 - 0.24 * quick, 0.55, 1)))
    core = np.asarray(line.filter(ImageFilter.GaussianBlur(width * 0.10)), dtype=float) / 255
    mist = np.asarray(line.filter(ImageFilter.GaussianBlur(width * 0.8)), dtype=float) / 255
    return np.clip(core + (local.random((h, w)) < mist * 0.20) * 0.5, 0, 1)


def drips(paths, count, width, h):
    runs = []
    for _ in range(count):
        path = paths[local.integers(len(paths))]
        x, y = path[local.integers(len(path))]
        length = local.exponential(0.09) * h + width
        runs.append([(x + np.sin(t * 3) * width * 0.05, y + t * length) for t in np.linspace(0, 1, 60)])
    return runs


def finish(name, color, alpha):
    h, w = alpha.shape
    worn = ndimage.gaussian_filter(local.normal(size=(h, w)), 5)
    worn = np.clip(0.95 + worn / worn.std() * 0.07, 0.6, 1)
    margin = np.minimum.outer(np.minimum(np.arange(h), np.arange(h)[::-1]), np.full(w, h)) / 8
    across = np.minimum(np.arange(w), np.arange(w)[::-1])[None] / 8
    alpha = alpha * worn * np.clip(margin, 0, 1) * np.clip(across, 0, 1)
    save(Image.fromarray(np.dstack([np.clip(color, 0, 255), alpha * 255]).astype(np.uint8)), f"graffiti_{name}")


def scrawl(text, x, y, size, slant=0.25, spacing=0.80, joined=0.6, shaky=0.07, tilt=0.0, lead=1.45):
    """Letters thrown down in one go, run together until they can hardly be read."""
    paths, start = [], x
    stretch = local.uniform(1.0, 1.35)
    for k, letter in enumerate(text):
        advance, strokes = STROKES[letter]
        grow, drop = local.uniform(0.72, 1.12) * (lead if k == 0 else 1), local.uniform(-0.12, 0.12)
        for n, stroke in enumerate(strokes):
            points = [(x + (px * grow + slant * (0.5 - py) + local.normal(0, shaky)) * size, y + ((py - 0.5) * grow * stretch + drop + local.normal(0, shaky)) * size) for px, py in stroke]
            if n == 0 and paths and letter != " " and local.random() < joined:
                paths[-1] = paths[-1] + points
            else:
                paths.append(points)
        x += advance * spacing * size
    turn = np.tan(np.radians(tilt))
    return [[(px, py - (px - start) * turn) for px, py in smooth_path(path, 34)] for path in paths], x


def tail(left, right, y, size):
    kind = local.choice(["line", "zigzag", "loop", "none", "none"])
    if kind == "line":
        return [smooth_path([(right, y), (left + (right - left) * 0.4, y + size * 0.12), (left - size * 0.3, y + size * 0.02)])]
    if kind == "zigzag":
        return [smooth_path([(right + size * 0.2, y - size * 0.1), (left, y + size * 0.1), (right - size * 0.2, y + size * 0.16), (left + size * 0.4, y + size * 0.34)], 40)]
    if kind == "loop":
        return [smooth_path([(right - size * 0.1, y - size * 0.3), (right + size * 0.6, y - size * 0.5), (right + size * 0.3, y - size * 1.1), (right, y - size * 0.4), (left, y + size * 0.14)], 40)]
    return []


def doodle(kind, x, y, size):
    ring = lambda r, squash=1.0, dx=0, dy=0: smooth_path([(x + dx + np.cos(a) * r * local.uniform(0.88, 1.12), y + dy + np.sin(a) * r * squash * local.uniform(0.88, 1.12)) for a in np.linspace(-1.4, 5.3, 9)], 20)
    if kind == "face":
        return [ring(size * 0.5), ring(size * 0.05, 1, -size * 0.17, -size * 0.12), ring(size * 0.06, 1, size * 0.18, -size * 0.16),
                smooth_path([(x - size * 0.26, y + size * 0.12), (x, y + size * 0.3), (x + size * 0.3, y + size * 0.06)]), smooth_path([(x + size * 0.02, y + size * 0.24), (x + size * 0.05, y + size * 0.42), (x + size * 0.15, y + size * 0.2)])]
    if kind == "star":
        return [smooth_path([(x + np.sin(k * 2.513) * size * 0.5 * local.uniform(0.8, 1.2), y - np.cos(k * 2.513) * size * 0.5) for k in range(6)], 14)]
    if kind == "crown":
        return [smooth_path([(x + px * size, y + py * size) for px, py in ((-0.4, 0.2), (-0.46, -0.2), (-0.2, 0.06), (0.02, -0.34), (0.16, 0.04), (0.42, -0.24), (0.36, 0.26), (-0.44, 0.18))], 12)]
    return [smooth_path([(x + (k % 2 - 0.5) * size * 1.5 + local.normal(0, size * 0.05), y + (k / 9 - 0.5) * size * 0.7) for k in range(10)], 24)]


class Wall:
    """A see-through sheet that layer after layer is painted on."""

    def __init__(self, w, h):
        self.w, self.h = w, h
        self.color, self.alpha = np.zeros((h, w, 3)), np.zeros((h, w))

    def paint(self, cover, ink):
        cover = np.clip(cover, 0, 1)
        whole = cover + self.alpha * (1 - cover)
        share = (cover / np.maximum(whole, 1e-6))[..., None]
        self.color = self.color * (1 - share) + rgb(ink) * share
        self.alpha = whole

    def write(self, paths, ink, width, runs=0, strength=1.0):
        cover = spray(paths, self.w, self.h, width)
        if runs:
            cover = np.maximum(cover, spray(drips(paths, runs, width, self.h), self.w, self.h, width * 0.36))
        self.paint(cover * strength, ink)

    def buff(self, x0, y0, x1, y1, ink):
        """Somebody rolled paint of not quite the right colour over it."""
        yy, xx = np.mgrid[0:self.h, 0:self.w].astype(float)
        wobble = ndimage.gaussian_filter1d(local.normal(size=(4, max(self.w, self.h))), 14, axis=1) * 60
        inside = np.minimum.reduce([xx - x0 + wobble[0][:self.h, None], x1 - xx + wobble[1][:self.h, None], yy - y0 + wobble[2][None, :self.w], y1 - yy + wobble[3][None, :self.w]])
        streaks = ndimage.gaussian_filter(local.normal(size=(self.h, self.w)), (26, 2))
        self.paint(np.clip(inside / 5, 0, 1) * np.clip(0.88 + streaks / streaks.std() * 0.09, 0.4, 1), ink)

    def save(self, name):
        finish(name, self.color, self.alpha)


def tag(name, text, ink, w=1024, h=512, weight=0.10, runs=4, extra=None, **style):
    wide = sum(STROKES[letter][0] for letter in text) * style.get("spacing", 0.80) + 0.7
    size = min(h * 0.50, w * 0.86 / wide)
    paths, end = scrawl(text, (w - wide * size) / 2 + size * 0.25, h * 0.48, size, **style)
    paths += tail((w - wide * size) / 2 + size * 0.2, end, h * 0.82, size * 0.7)
    if extra:
        paths += doodle(extra, end + size * 0.05, h * 0.22, size * 0.42)
    wall = Wall(w, h)
    wall.write(paths, ink, weight * size, runs)
    wall.save(name)


def throwup(name, text, fill, outline, w=2048, h=900, second=None):
    """Lumpy letters by somebody who has not practised: patchy fill that misses its outline."""
    wide = sum(STROKES[letter][0] for letter in text) * 1.02 + 0.5
    size = min(h * 0.54, w * 0.88 / wide)
    x = (w - wide * size) / 2 + size * 0.25
    wall = Wall(w, h)
    outlines = np.zeros((h, w))
    for letter in text:
        paths, _ = scrawl(letter, x, h * 0.48 + local.uniform(-0.07, 0.07) * size, size * local.uniform(0.74, 0.96), slant=local.uniform(-0.08, 0.2), shaky=0.05, lead=1)
        x += STROKES[letter][0] * 1.02 * size
        body = Image.new("L", (w, h), 0)
        draw = ImageDraw.Draw(body)
        fat = size * local.uniform(0.13, 0.17)
        for px, py in (point for path in paths for point in path):
            draw.ellipse([px - fat, py - fat, px + fat, py + fat], fill=255)
        away = ndimage.distance_transform_edt(np.asarray(body) < 128) - ndimage.distance_transform_edt(np.asarray(body) >= 128)
        lumps = ndimage.gaussian_filter(local.normal(size=(h, w)), size * 0.07)
        away = away + lumps / lumps.std() * size * 0.022
        shifted = np.roll(away, (int(local.normal(0, size * 0.035)), int(local.normal(0, size * 0.035))), (0, 1))
        rows = np.arange(0, h, size * 0.055)
        hatch = [[(px, row + (px / w - 0.5) * size * 0.9 + np.sin(px / size * 7 + row) * size * 0.02) for px in range(0, w, 5)] for row in rows]
        scribble = spray(hatch, w, h, size * 0.055)
        wall.paint(np.clip(-shifted / 5 + 0.5, 0, 1) * np.clip(scribble * 0.8 + 0.12, 0, 0.94), fill)
        pressure = ndimage.gaussian_filter(local.normal(size=(h, w)), size * 0.12)
        thick = size * 0.024 * np.clip(1 + pressure / pressure.std() * 0.38, 0.35, 1.9)
        ring = np.clip((thick - np.abs(away)) / 2.5 + 0.5, 0, 1)
        outlines = np.maximum(outlines * np.clip(away / 4 + 1, 0.25, 1), ring)
    edge = np.argwhere(outlines > 0.9)
    starts = edge[local.integers(0, len(edge), 16)]
    runs = [[(c, r + t * length) for t in np.linspace(0, 1, 60)] for (r, c), length in zip(starts, local.exponential(0.07, 16) * h + 8)]
    wall.paint(np.maximum(outlines, spray(runs, w, h, size * 0.018)), outline)
    if second:
        paths, _ = scrawl(second[0], w * 0.2, h * 0.55, size * 0.6, tilt=6)
        wall.write(paths, second[1], size * 0.05, 5)
    wall.save(name)


NAMES = ("ZOKO", "TILT", "SNEK", "030", "DOSE", "KRES", "RUFUS", "VIBES", "GURKE", "NERV", "X2", "OMEGA", "1312", "BUX", "MERA", "FROST", "EKEL", "CROX", "LUZI")
INKS = ("#101114", "#101114", "#141318", "#1d2f78", "#16307f", "#cfd3d4", "#e6e4dc", "#8e1a1e", "#5b2a78", "#2c6b3a", "#7d8488")


def mess(name, count, w=2048, h=1024, buffs=(), faces=2):
    """Years of tags over tags."""
    wall = Wall(w, h)
    for k in range(count):
        if k == count // 2:
            for patch in buffs:
                wall.buff(*(share * reach for share, reach in zip(patch[:4], (w, h, w, h))), patch[4])
        size = min(w, h) * float(local.choice([0.10, 0.13, 0.17, 0.24], p=[0.3, 0.35, 0.25, 0.1]))
        text = NAMES[local.integers(len(NAMES))]
        wide = sum(STROKES[letter][0] for letter in text) * size
        x, y = local.uniform(0.04 * w, max(0.05 * w, 0.95 * w - wide)), np.clip(local.normal(0.52, 0.22), 0.14, 0.86) * h
        paths, end = scrawl(text, x, y, size, slant=local.uniform(0, 0.5), spacing=local.uniform(0.62, 0.9), shaky=0.09, tilt=local.normal(3, 7))
        if local.random() < 0.5:
            paths += tail(x, end, y + size * 0.8, size * 0.7)
        wall.write(paths, INKS[local.integers(len(INKS))], size * local.uniform(0.055, 0.15), int(local.integers(0, 5)), 0.45 + 0.55 * (k / count) ** 0.6)
    for kind in ("face", "scratch", "star", "crown", "scratch")[:faces + 1]:
        wall.write(doodle(kind, local.uniform(0.12, 0.88) * w, local.uniform(0.25, 0.75) * h, min(w, h) * local.uniform(0.09, 0.2)), INKS[local.integers(len(INKS))], min(w, h) * 0.014, 2)
    wall.save(name)


def on_tiles(name, along, height, width, tall, turn):
    """Fits a tag to the tiles it is sprayed on: thin and broken in the grout, with the relief of the wall."""
    art = Image.open(OUT / f"graffiti_{name}.png")
    w = 1400
    h = round(w * tall / width)
    art = np.asarray(art.resize((w, h), Image.LANCZOS), dtype=float)
    right, down = np.meshgrid(((np.arange(w) + 0.5) / w - 0.5) * width, ((np.arange(h) + 0.5) / h - 0.5) * tall)
    cos, sin = np.cos(np.radians(turn)), np.sin(np.radians(turn))
    u = (along + right * cos + down * sin) / TILE_SIZE
    v = (height + right * sin - down * cos) / TILE_SIZE

    def wall(texture):
        sheet = np.asarray(Image.open(OUT / f"walltile_{texture}.jpg"), dtype=float)
        n = len(sheet)
        spot = [(1 - v % 1) * n - 0.5, u % 1 * n - 0.5]
        return np.stack([ndimage.map_coordinates(sheet[..., c], spot, order=1, mode="grid-wrap") for c in range(3)], -1)

    grout = np.clip((wall("rough")[..., 1] / 255 - 0.45) / 0.3, 0, 1)
    patches = ndimage.gaussian_filter(local.normal(size=(h, w)), 3.5)
    reached = np.clip(0.30 + patches / patches.std() * 0.30, 0.05, 0.85)
    art[..., 3] *= 1 - grout * (1 - reached)
    save(Image.fromarray(art.astype(np.uint8)), f"graffiti_wc_{name}")
    slope = wall("nor") / 127.5 - 1
    turned = np.stack([slope[..., 0] * cos + slope[..., 1] * sin, slope[..., 1] * cos - slope[..., 0] * sin, slope[..., 2]], -1)
    save(Image.fromarray(np.clip(turned * 127.5 + 127.5, 0, 255).astype(np.uint8)), f"graffiti_wc_{name}_nor")


def stickers():
    """Four by two stickers: a sheet to cut single ones from."""
    image = Image.new("RGB", (1024, 512), "#d9d5c8")
    draw = ImageDraw.Draw(image)
    designs = [("#f4f1e6", "#15161a", "HALLO\nICH BIN", 50), ("#e3b71d", "#15161a", "KEIN\nBOCK", 84), ("#15161a", "#e8e4d8", "KRES", 92), ("#b3202a", "#f4f1e6", "KIEZ\nBLEIBT", 70),
               ("#2f6f9f", "#f4f1e6", "030", 110), ("#e86fa4", "#15161a", "ZOKO", 84), ("#3a8f5a", "#f4f1e6", "RADIO\nNACHT", 66), ("#f4f1e6", "#b3202a", "NÖ.", 130)]
    for i, (base, ink, text, size) in enumerate(designs):
        x, y = i % 4 * 256, i // 4 * 256
        draw.rectangle([x, y, x + 255, y + 255], fill="#dcd8cc")
        draw.rectangle([x + 9, y + 9, x + 246, y + 246], fill=base)
        draw.multiline_text((x + 128, y + 128), text, font=font("impact", size), fill=ink, anchor="mm", align="center", spacing=8)
    worn = ndimage.gaussian_filter(local.normal(size=(512, 1024)), 3)
    scratched = np.asarray(image, dtype=float)
    scratched = np.where((worn / worn.std() > 1.9)[..., None], np.array([188.0, 182, 168]), scratched) * (0.86 + 0.05 * local.random((512, 1024, 1)))
    save(Image.fromarray(np.clip(scratched, 0, 255).astype(np.uint8)), "stickers")


def stain():
    n = 512
    yy, xx = np.mgrid[-1:1:n * 1j, -1:1:n * 1j]
    noise = ndimage.gaussian_filter(local.normal(size=(n, n)), 28)
    reach = np.hypot(xx, yy) + noise / noise.std() * 0.16
    alpha = np.clip((0.72 - reach) * 4, 0, 1) * 0.32 + np.clip(1 - np.abs(reach - 0.66) * 16, 0, 1) * 0.16
    for _ in range(26):
        x, y, r = *local.uniform(-0.85, 0.85, 2), local.uniform(0.01, 0.04)
        alpha = np.maximum(alpha, np.clip((r - np.hypot(xx - x, yy - y)) * 90, 0, 1) * 0.6)
    alpha *= np.clip((1 - np.maximum(np.abs(xx), np.abs(yy))) * 12, 0, 1)
    save(Image.fromarray(np.dstack([np.full((n, n, 3), (22, 18, 14)), alpha * 255]).astype(np.uint8)), "pavement_stain")


def pizza_box():
    image = Image.new("RGB", (512, 512), "#d8ccb0")
    draw = ImageDraw.Draw(image)
    draw.rectangle([14, 14, 497, 497], outline="#a3221c", width=10)
    draw.ellipse([136, 190, 376, 430], outline="#a3221c", width=14)
    for x, y in ((205, 270), (290, 250), (320, 335), (235, 355), (262, 306)):
        draw.ellipse([x - 20, y - 20, x + 20, y + 20], fill="#a3221c")
    draw.text((256, 105), "PIZZA", font=font("impact", 120), fill="#a3221c", anchor="mm")
    grease = ndimage.gaussian_filter(local.normal(size=(512, 512)), 30)
    shade = 1 - 0.30 * np.clip(grease / grease.std() - 0.7, 0, 1)
    save(Image.fromarray((np.asarray(image) * shade[..., None]).astype(np.uint8)), "pizza_box")


if __name__ == "__main__":
    throwup("kres", "KRES", "#c9789b", "#17121c", second=("TOY", "#101114"))
    throwup("volt", "VOLT", "#e2e0d6", "#24408f")
    throwup("mera", "MERA", "#a3a9ac", "#0f1013")
    throwup("ork", "ORK", "#a3a9ac", "#7c1a1c")
    tag("zoko", "ZOKO", "#121216")
    tag("tilt", "TILT", "#8f1a1f", extra="crown")
    tag("vibe", "VIBES", "#c9cdce", spacing=0.68)
    tag("dose", "DOSE", "#1c3a86")
    tag("bomb", "030", "#121216", extra="scratch", runs=6)
    tag("tag", "SNEK", "#1a1a20", w=1400, h=640, runs=7)
    tag("miete", "MIETE IST DIEBSTAHL", "#8c1a1d", w=2048, h=512, weight=0.13, slant=0.05, spacing=0.98, joined=0, shaky=0.035, runs=9, tilt=-1.5, lead=1.05)
    tag("kevin", "KEVIN WAR HIER", "#16307f", w=2048, h=512, weight=0.12, slant=0.0, spacing=1.0, joined=0, shaky=0.045, runs=6, tilt=1.2, lead=1.1)
    mess("mess_a", 34, buffs=((0.08, 0.30, 0.42, 0.68, "#8d8272"),))
    mess("mess_b", 26, buffs=((0.55, 0.22, 0.90, 0.62, "#a79f92"),), faces=4)
    mess("mess_c", 34, w=1024, h=2048, faces=3)
    for name, place in WC_TAGS.items():
        on_tiles(name, **place)
    stickers()
    stain()
    pizza_box()
