"""Surfaces of the electric döner knife: ground steel, blasted aluminium, moulded grip and its rating plate."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from make_graffiti_textures import font

OUT = Path(__file__).parent / "source" / "generated"
rng = np.random.default_rng(8)
N = 2048


def field(power, stretch=(1, 1), low=0, high=None, n=N):
    fy, fx = np.fft.fftfreq(n)[:, None] * n * stretch[1], np.fft.rfftfreq(n)[None] * n * stretch[0]
    reach = np.hypot(fx, fy)
    weight = np.where(reach > low, np.maximum(reach, 1) ** (-power / 2 - 0.5), 0)
    if high:
        weight = weight * np.exp(-((reach / high) ** 2))
    out = np.fft.irfft2(np.fft.rfft2(rng.standard_normal((n, n))) * weight, s=(n, n))
    return (out - out.mean()) / out.std()


def step(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def scratches(count, longest, turn=None):
    sheet = Image.new("L", (N, N))
    draw = ImageDraw.Draw(sheet)
    for _ in range(count):
        x, y, a, r = *rng.uniform(0, N, 2), rng.uniform(0, np.pi) if turn is None else rng.normal(turn, 0.08), rng.gamma(2, longest / 4)
        points = [(x + r * t * np.cos(a + 0.2 * t), y + r * t * np.sin(a + 0.2 * t)) for t in np.linspace(0, 1, 9)]
        draw.line(points, fill=int(rng.uniform(50, 255)), width=1 if rng.random() < 0.85 else 2)
    return ndimage.gaussian_filter(np.asarray(sheet) / 255.0, 0.6)


def fingers(count):
    marks = np.zeros((N, N))
    yy, xx = np.mgrid[-90:90, -90:90]
    for _ in range(count):
        a = rng.uniform(0, np.pi)
        u, v = xx * np.cos(a) + yy * np.sin(a), yy * np.cos(a) - xx * np.sin(a)
        inside = step(1, 0.75, np.hypot(u / 58, v / 82))
        ridges = 0.5 + 0.5 * np.sin(np.hypot(u, v * 0.7 + 25) * 0.95 + 1.5 * np.sin(v * 0.05))
        cx, cy = rng.integers(0, N, 2)
        at = np.ix_((yy[:, 0] + cy) % N, (xx[0] + cx) % N)
        marks[at] = np.maximum(marks[at], inside * (0.35 + 0.65 * ridges) * rng.uniform(0.3, 0.9))
    return marks


def normals(height, strength):
    dx, dy = np.roll(height, -1, 1) - np.roll(height, 1, 1), np.roll(height, -1, 0) - np.roll(height, 1, 0)
    slope = np.stack([-dx * strength, dy * strength, np.ones_like(dx)], -1)
    return slope / np.linalg.norm(slope, axis=-1, keepdims=True) * 0.5 + 0.5


def write(name, data):
    Image.fromarray((np.clip(data, 0, 1) * 255 + 0.5).astype(np.uint8)).save(OUT / f"shaver_{name}.jpg", quality=94, subsampling=0)


def surface(name, color, rough, metal, height, strength):
    write(f"{name}_diff", color)
    write(f"{name}_rough", np.stack([np.ones((N, N)), rough, np.full((N, N), metal)], -1))
    write(f"{name}_nor", normals(height, strength))


def tinted(base, shade):
    return np.asarray(base)[None, None] * shade[..., None]


def greased(color, grease, tint=(0.80, 0.66, 0.47)):
    return color * (1 - grease[..., None] * (1 - np.asarray(tint)))


def blade():
    lines = np.repeat(rng.standard_normal((N, 1)), N, 1) * 0.6 + field(0.4, (90, 1), low=30)
    grease = step(0.3, 1.9, field(2.2, (3, 1), low=2, high=60)) * (0.75 + 0.25 * step(-1, 1, field(1, low=60)))
    nicks = scratches(420, 260, 0.0)
    drops = step(2.5, 3.0, field(1.8, low=24, high=110))
    film = np.clip(grease * 0.45 + drops * 0.6, 0, 1)
    surface("blade", greased(tinted((0.83, 0.83, 0.82), 1 + 0.035 * lines - 0.15 * nicks), film * 0.55), np.clip(0.17 + 0.035 * lines + 0.24 * grease - 0.08 * drops + 0.12 * nicks, 0.06, 0.8), 1, ndimage.gaussian_filter(lines, 0.7) * 0.5 - nicks * 1.2 + ndimage.gaussian_filter(drops, 2) * 5, 0.16)


def cast():
    blasted = field(0.3, low=220)
    waves = field(2.2, low=3, high=30)
    grime = step(-0.6, 2.8, field(2.6, low=3, high=60)) * (0.7 + 0.3 * step(-1, 1.5, field(0.9, low=40)))
    prints = fingers(26)
    marks = scratches(330, 190)
    pits = step(2.9, 3.4, field(0.8, low=120, high=600))
    surface("cast", greased(tinted((0.70, 0.705, 0.71), 1 + 0.03 * blasted - 0.10 * grime + 0.10 * marks - 0.45 * pits), np.clip(grime * 0.34 + step(1.7, 3.2, field(1.2, low=30, high=400)) * 0.25, 0, 1)), np.clip(0.40 + 0.03 * blasted + 0.10 * grime - 0.13 * prints - 0.10 * marks + 0.02 * waves, 0.16, 0.85), 1, blasted * 0.55 + waves * 1.4 - marks * 2.2 - pits * 3, 0.13)


def grip():
    y, x = np.mgrid[0:N, 0:N] / N
    diamonds = np.minimum(np.abs(((x + y) * 24) % 1 - 0.5), np.abs(((x - y) * 24) % 1 - 0.5)) * 2
    studs = step(0.12, 0.55, diamonds)
    worn = step(-0.3, 1.8, field(2.2, low=2, high=24)) * studs
    leather = field(0.7, low=130, high=700)
    dirt = (1 - studs) * step(-0.5, 1.3, field(1.6, low=6, high=300))
    marks = scratches(240, 130)
    color = tinted((0.075, 0.076, 0.080), 1 + 0.10 * leather + 0.45 * worn + 0.7 * marks) + tinted((0.10, 0.075, 0.05), dirt)
    surface("grip", color, np.clip(0.62 + 0.05 * leather - 0.27 * worn + 0.10 * dirt, 0.2, 0.95), 0, ndimage.gaussian_filter(studs, 2.5) * 13 + leather * 0.5 - marks * 1.5, 0.30)


def plate():
    n = 1024
    print_layer = Image.new("L", (n, n))
    draw = ImageDraw.Draw(print_layer)
    write_line = lambda text, y, size: draw.text((n / 2, y), text, font=font("din", size), fill=255, anchor="mm")
    for r, w in ((478, 6), (452, 2)):
        draw.ellipse((n / 2 - r, n / 2 - r, n / 2 + r, n / 2 + r), outline=255, width=w)
    write_line("YILDIZ", 330, 190)
    draw.line((190, 440, 834, 440), fill=255, width=5)
    write_line("DÖNERMESSER D 100", 500, 72)
    write_line("230 V~   50 Hz   80 W", 590, 56)
    write_line("NR. 04417   IP 54", 665, 56)
    write_line("CE", 780, 120)
    ink = ndimage.zoom(np.asarray(print_layer) / 255.0, 2, order=1)
    worn = step(0.7, 1.7, field(1.6, low=4, high=300))
    ink = ink * (1 - 0.75 * worn)
    yy, xx = np.mgrid[0:N, 0:N] - N / 2
    turned = field(0.2, n=N)[0][(np.hypot(xx, yy) * 0.9).astype(int) % N]
    marks, prints = scratches(260, 260), fingers(5)
    grease = step(-0.4, 2.8, field(2.6, low=3, high=50))
    color = greased(tinted((0.86, 0.86, 0.85), 1 + 0.03 * turned - 0.1 * marks), grease * 0.4) * (1 - 0.86 * ink[..., None])
    surface("plate", color, np.clip(0.44 + 0.03 * turned + 0.22 * grease - 0.08 * prints + 0.25 * ink, 0.1, 0.9), 1, turned * 0.35 - marks * 1.6 - ndimage.gaussian_filter(ink, 1.2) * 3.5, 0.16)


if __name__ == "__main__":
    for make in (blade, cast, grip, plate):
        make()
