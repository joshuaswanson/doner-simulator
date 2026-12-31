import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage

from make_signs import FONTS, font, save

local = np.random.default_rng(36)
STROKES = {
    "A": (0.62, [[(0.0, 1.0), (0.14, 0.5), (0.34, 0.0), (0.46, 0.5), (0.58, 1.06)], [(-0.02, 0.66), (0.3, 0.58), (0.7, 0.62)]]),
    "B": (0.55, [[(0.08, 0.0), (0.04, 1.0)], [(-0.05, 0.08), (0.42, 0.1), (0.4, 0.4), (0.1, 0.5), (0.52, 0.62), (0.44, 0.95), (-0.02, 1.0)]]),
    "D": (0.58, [[(0.08, 0.02), (0.05, 1.0)], [(-0.08, 0.05), (0.4, 0.1), (0.58, 0.5), (0.36, 0.94), (-0.05, 1.0)]]),
    "E": (0.52, [[(0.5, 0.06), (0.16, 0.04), (0.02, 0.28), (0.3, 0.46), (0.02, 0.64), (0.1, 0.96), (0.56, 0.9)]]),
    "H": (0.60, [[(0.06, 0.0), (0.02, 1.0)], [(0.52, -0.05), (0.5, 1.05)], [(-0.05, 0.56), (0.6, 0.46)]]),
    "I": (0.34, [[(0.12, 0.05), (0.08, 1.0)]]),
    "K": (0.60, [[(0.08, -0.05), (0.03, 1.05)], [(0.58, 0.0), (0.12, 0.52), (0.3, 0.6), (0.68, 1.1)]]),
    "L": (0.48, [[(0.1, 0.0), (0.02, 0.6), (0.06, 0.96), (0.52, 0.9)]]),
    "M": (0.78, [[(0.0, 1.05), (0.12, 0.05), (0.36, 0.66), (0.62, 0.0), (0.74, 1.05)]]),
    "O": (0.62, [[(0.34, 0.02), (0.02, 0.36), (0.12, 0.94), (0.5, 0.9), (0.6, 0.36), (0.3, 0.0), (0.16, 0.12)]]),
    "R": (0.60, [[(0.08, 0.02), (0.03, 1.05)], [(-0.08, 0.1), (0.4, 0.02), (0.5, 0.3), (0.1, 0.54), (0.34, 0.7), (0.66, 1.12)]]),
    "S": (0.54, [[(0.54, 0.08), (0.2, 0.0), (0.04, 0.28), (0.46, 0.58), (0.4, 0.96), (-0.04, 0.94)]]),
    "T": (0.56, [[(-0.06, 0.08), (0.62, 0.0)], [(0.3, 0.02), (0.24, 1.08)]]),
    "V": (0.56, [[(0.0, 0.0), (0.24, 1.0), (0.62, -0.1)]]),
    "Z": (0.64, [[(0.0, 0.1), (0.6, 0.04), (0.3, 0.5), (0.0, 0.96), (0.72, 0.9)]]),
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
    """Coverage of a can moved along the paths: soft-edged, thinner where the hand is quick, with a fine mist round it."""
    line = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(line)
    for path in paths:
        phase = local.uniform(0, 6)
        for i, (x, y) in enumerate(path):
            r = width / 2 * (0.86 + 0.18 * np.sin(phase + i * 0.016)) * (0.72 if i < 3 or i > len(path) - 4 else 1)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=255)
    core = np.asarray(line.filter(ImageFilter.GaussianBlur(width * 0.10)), dtype=float) / 255
    mist = np.asarray(line.filter(ImageFilter.GaussianBlur(width * 0.7)), dtype=float) / 255
    return np.clip(core + (local.random((h, w)) < mist * 0.16) * 0.55, 0, 1)


def drips(paths, count, width, h):
    runs = []
    for _ in range(count):
        path = paths[local.integers(len(paths))]
        x, y = path[local.integers(len(path))]
        length = local.uniform(0.05, 0.26) * h
        runs.append([(x + np.sin(t * 3) * width * 0.04, y + t * length) for t in np.linspace(0, 1, 40)])
    return runs


def finish(name, color, alpha):
    h, w = alpha.shape
    worn = ndimage.gaussian_filter(local.normal(size=(h, w)), 5)
    worn = np.clip(0.95 + worn / worn.std() * 0.07, 0.6, 1)
    margin = np.minimum.outer(np.minimum(np.arange(h), np.arange(h)[::-1]), np.full(w, h)) / 8
    across = np.minimum(np.arange(w), np.arange(w)[::-1])[None] / 8
    alpha = alpha * worn * np.clip(margin, 0, 1) * np.clip(across, 0, 1)
    save(Image.fromarray(np.dstack([np.clip(color, 0, 255), alpha * 255]).astype(np.uint8)), f"graffiti_{name}")


def tag(name, text, ink, w=1024, h=512, weight=0.075, flourish="line", slant=0.22, runs=5):
    wide = sum(STROKES[letter][0] * 1.12 for letter in text)
    size = min(h * 0.46, w * 0.72 / wide)
    x, base = (w - wide * size) / 2, h * 0.22
    paths = []
    for k, letter in enumerate(text):
        advance, strokes = STROKES[letter]
        grow, drop = local.uniform(0.88, 1.14) * (1.18 if k == 0 else 1), local.uniform(-0.07, 0.07) * size
        for stroke in strokes:
            paths.append([(x + (px * grow + slant * (0.5 - py)) * size, base + drop + py * grow * size) for px, py in smooth_path(stroke)])
        x += advance * 1.12 * size
    low, left, right = base + size * 1.24, (w - wide * size) / 2, x
    if flourish == "line":
        paths.append(smooth_path([(right + 10, low - size * 0.12), (w / 2, low), (left - 10, low + size * 0.1), (left + size * 0.4, low + size * 0.16), (right - size * 0.4, low + size * 0.1)]))
    if flourish == "arrow":
        paths += [smooth_path([(left, low), (w / 2, low + size * 0.12), (right + size * 0.25, low - size * 0.10)]),
                  smooth_path([(right, low - size * 0.24), (right + size * 0.27, low - size * 0.10), (right + size * 0.08, low + size * 0.12)])]
    if flourish == "crown":
        top = base - size * 0.10
        paths.append(smooth_path([(left, top), (left + size * 0.02, top - size * 0.26), (left + size * 0.16, top - size * 0.08), (left + size * 0.26, top - size * 0.32),
                                  (left + size * 0.38, top - size * 0.08), (left + size * 0.52, top - size * 0.26), (left + size * 0.5, top), (left, top)], 12))
    width = weight * size * 1.5
    alpha = np.maximum(spray(paths, w, h, width), spray(drips(paths, runs, width, h), w, h, width * 0.34) if runs else 0)
    finish(name, np.broadcast_to(rgb(ink), (h, w, 3)), alpha)



def grown(mask, radius):
    return ndimage.distance_transform_edt(~mask) <= radius


def shrunk(mask, radius):
    return ndimage.distance_transform_edt(mask) > radius


def swollen_letter(letter, size, w, h, x, y):
    image = Image.new("L", (w, h), 0)
    ImageDraw.Draw(image).text((x, y), letter, font=ImageFont.truetype(FONTS + "Arial Rounded Bold.ttf", size), fill=255, anchor="mm")
    image = image.rotate(local.uniform(-11, 11), center=(x, y), resample=Image.BICUBIC)
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    phase = local.uniform(0, 6, 4)
    bulge = 1 - 0.16 * np.clip((yy - y) / size, -0.6, 0.6) * local.choice([-1, 1])
    source = [yy + size * 0.035 * np.sin(xx / size * 5 + phase[0]), x + (xx - x) * bulge + size * 0.04 * np.sin(yy / size * 5 + phase[1])]
    mask = ndimage.map_coordinates(np.asarray(image, dtype=float), source, order=1) > 128
    mask = grown(mask, size * 0.062)
    return ndimage.gaussian_filter(mask.astype(float), size * 0.022) > 0.5


def piece(name, text, light, dark, outline, halo, depth=None, w=2048, h=900):
    size = int(min(h * 0.70, w * 0.84 / (0.60 * len(text) + 0.2)))
    step = size * 0.60
    x = w / 2 - step * (len(text) - 1) / 2
    color, alpha = np.zeros((h, w, 3)), np.zeros((h, w))
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    letters = [swollen_letter(letter, int(size * local.uniform(0.94, 1.1)), w, h, x + k * step, h * 0.47 + local.uniform(-0.05, 0.05) * size) for k, letter in enumerate(text)]
    edge = max(5, size * 0.030)
    whole = np.any([grown(mask, edge) for mask in letters], axis=0)

    def paint(mask, ink, soft=1.6):
        cover = ndimage.gaussian_filter(mask.astype(float), soft)
        color[:] = color * (1 - cover[..., None]) + ink * cover[..., None]
        alpha[:] = np.maximum(alpha, cover)

    solid = whole.copy()
    if depth:
        for k in range(1, int(size * 0.10)):
            solid |= np.roll(whole, (k, k), (0, 1))
    if halo:
        paint(grown(solid, edge * 1.5), rgb(halo), 3)
    if depth:
        paint(solid, rgb(depth))
    cloud = ndimage.gaussian_filter(local.normal(size=(h, w)), 26)
    cloud /= cloud.std()
    for mask in letters:
        paint(grown(mask, edge), rgb(outline))
        blend = np.clip((yy - h * 0.2) / (h * 0.6) + cloud * 0.09, 0, 1)[..., None]
        paint(mask, rgb(light) * (1 - blend) + rgb(dark) * blend)
        inner = shrunk(mask, edge * 1.1)
        shine = inner & ~np.roll(inner, (int(edge * 0.9), int(edge * 0.9)), (0, 1)) & (yy + xx * 0.4 < np.median(yy[mask] + xx[mask] * 0.4))
        paint(shine, np.array([250.0, 250, 246]), 1.2)
    lowest = [(c, h - 1 - np.argmax(solid[::-1, c])) for c in range(0, w, 7) if solid[:, c].any()]
    runs = [[(lowest[i][0], lowest[i][1] - 6 + t * length) for t in np.linspace(0, 1, 60)] for i, length in zip(local.integers(0, len(lowest), 9), local.uniform(0.04, 0.17, 9) * h)]
    cover = spray(runs, w, h, edge * 0.8)
    color[:] = color * (1 - cover[..., None]) + rgb(depth or outline) * cover[..., None]
    mist = ndimage.gaussian_filter(solid.astype(float), size * 0.045)
    flecks = (local.random((h, w)) < mist * 0.10) & (alpha < 0.2)
    color[flecks] = rgb(light)
    finish(name, color, np.maximum(np.maximum(alpha, cover), flecks * 0.5))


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
    piece("kres", "KRES", "#f3a6c8", "#d2307e", "#17121c", "#f2efe4", "#3b1a4e")
    piece("volt", "VOLT", "#bff0ea", "#1f98a6", "#10181c", "#e9e4d2", "#e2611c")
    piece("mera", "MERA", "#e6eaec", "#9aa4ab", "#0f1013", None)
    piece("ork", "ORK36", "#f8dc57", "#e2761b", "#23100c", "#f4efe0", "#8c1d1d")
    tag("zoko", "ZOKO", "#121216", flourish="line")
    tag("tilt", "TILT", "#b3141c", flourish="crown")
    tag("vibe", "VIBES", "#d4d9db", flourish="arrow")
    tag("dose", "DOSE", "#1c49a8", flourish="arrow")
    tag("bomb", "030", "#121216", flourish="crown", runs=3)
    tag("miete", "MIETE IST DIEBSTAHL", "#a5151a", w=2048, h=512, weight=0.105, flourish=None, slant=0.05, runs=9)
    stickers()
    stain()
    pizza_box()
