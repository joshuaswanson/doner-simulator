"""The outside of a döner spit: thin slices of meat stacked on each other, browned where they stand out."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

OUT = Path(__file__).parent / "source" / "generated"
SHIPPED = Path(__file__).parents[1] / "public" / "assets"
H, W = 2560, 4096
rng = np.random.default_rng(23)


def field(power, stretch=(1, 1), low=0, high=None, turn=0.0):
    """Noise that repeats at the edges, with features drawn out along x by `stretch`."""
    fy, fx = np.fft.fftfreq(H)[:, None] * H, np.fft.rfftfreq(W)[None] * W * H / W
    c, s = np.cos(np.radians(turn)), np.sin(np.radians(turn))
    reach = np.hypot((fx * c + fy * s) * stretch[0], (fy * c - fx * s) * stretch[1])
    weight = np.where(reach > low, np.maximum(reach, 1) ** (-power / 2 - 0.5), 0)
    if high:
        weight = weight * np.exp(-((reach / high) ** 2))
    out = np.fft.irfft2(np.fft.rfft2(rng.standard_normal((H, W))) * weight, s=(H, W))
    return ((out - out.mean()) / out.std()).astype(np.float32)


def step(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mix(a, b, share):
    return a + (np.asarray(b, dtype=np.float32) - a) * share[..., None]


def blur(x, r):
    return ndimage.gaussian_filter(x, r, mode="wrap")


def ragged(count, scales):
    """A wandering line; each scale is how far its wiggles reach, in pixels, and how strong they are."""
    line = np.zeros(count)
    for reach, size in scales:
        reach = min(reach, count / 8)
        line += size * ndimage.gaussian_filter1d(rng.standard_normal(count), reach, mode="wrap") * np.sqrt(2 * np.sqrt(np.pi) * reach)
    return np.clip(line, -3 * sum(size for _, size in scales), 3 * sum(size for _, size in scales))


def stack(mm):
    """Lays slice on slice; returns height in millimetres, which slice is outermost, and how far from its middle each point lies."""
    height, owner = np.full((H, W), -9, np.float32), np.zeros((H, W), np.int32)
    across = np.ones((H, W), np.float32)
    x = np.arange(W) / W * 2 * np.pi
    waves = [(k, rng.uniform(0, 7), rng.uniform(0, 7), 5.0 / k ** 0.75, int(rng.integers(1, 4))) for k in (1, 2, 3, 5, 7, 11)]
    number, y = 1, 0.0
    while y < H / mm - 3:
        start, reach = rng.uniform(0, W), 0.0
        while reach < W:
            length = rng.gamma(4, 26) * mm + 30 * mm
            thick = np.clip(rng.lognormal(np.log(5.2), 0.38), 2.4, 12) * mm
            width = int(min(length, W * 0.6))
            columns = np.arange(width)
            along = columns / width * 2 - 1
            on = (columns + int(start + reach)) % W
            line = (y + rng.normal(0, 1.8)) * mm + rng.normal(0, 0.012) * (columns - width / 2)
            for k, a, b, size, m in waves:
                line = line + size * mm * np.sin(k * x[on] + a) * np.cos(m * 2 * np.pi * y * mm / H + b)
            line += ragged(width, ((60, 0.10), (16, 0.05))) * thick
            taper = (1 - np.abs(along) ** 3.2) ** 0.55
            upper = thick * taper * (1 + ragged(width, ((40, 0.13), (14, 0.045), (4, 0.012)))) + 1
            lower = thick * taper * (1.12 + ragged(width, ((36, 0.16), (13, 0.055), (4, 0.015)))) + 1
            tall = int(thick * 2.6 + 4)
            top = int(line.min()) - tall
            rows = np.arange(top, int(line.max()) + tall)[:, None]
            off = rows - line[None]
            d = off / np.where(off < 0, upper, lower)[...]
            inside = np.abs(d) < 1
            swell = np.sqrt(np.clip(1 - np.abs(d) ** 2.4, 0, 1))
            stands = rng.normal(0, 1.15) + ragged(width, ((90, 0.55), (24, 0.25)))
            z = (stands + thick / mm * 0.62 * swell + 0.7 * d * swell).astype(np.float32)
            at = np.ix_(rows[:, 0] % H, on)
            seen = inside & (z > height[at])
            for sheet, value in ((height, z), (owner, np.int32(number)), (across, np.abs(d).astype(np.float32))):
                part = sheet[at]
                part[seen] = value[seen] if np.ndim(value) else value
                sheet[at] = part
            number += 1
            reach += width * rng.uniform(0.62, 0.90)
        y += rng.uniform(4.2, 7.4)
    return height, owner, across, number


def write(name, data, size=None):
    image = Image.fromarray((np.clip(data, 0, 1) * 255 + 0.5).astype(np.uint8))
    (image.resize(size, Image.LANCZOS) if size else image).save(OUT / f"{name}.jpg", quality=94, subsampling=0)


def cut():
    """The face a blade leaves: the same stack seen in section, moist and paler, at twice the scale."""
    _, owner, across, count = stack(W / 575)
    kind = lambda spread: (rng.standard_normal(count) * spread).astype(np.float32)[owner]
    choose = lambda share: (rng.random(count) < share)[owner]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    swirl = [yy + 11 * field(2.4, low=8, high=110) + kind(300), xx + 9 * field(2.4, low=10, high=160) + kind(900)]
    warped = lambda strands: ndimage.map_coordinates(strands, swirl, order=1, mode="grid-wrap")
    along = warped(field(1.0, (6, 1), low=70, high=620, turn=3))
    slant = warped(field(1.0, (4.5, 1), low=70, high=620, turn=-14))
    bundles = warped(field(1.0, (2.2, 1), low=80, high=420))
    fibres = np.where(choose(0.5), along, np.where(choose(0.5), slant, bundles))
    lumps, crumb = field(1.8, (1.8, 1), low=8, high=140), field(0.8, low=160, high=1200)
    parted = field(1.8, (3, 1), low=5, high=90)
    seam = step(0.80, 0.99, across + 0.035 * crumb)
    gap = seam * step(-0.7, 0.9, parted)
    torn = step(2.3, 3.2, field(1.1, (3.2, 1), low=50, high=700, turn=4) + 0.35 * lumps)
    fat = np.clip(choose(0.09) * step(0.95, 0.5, across) * step(-1.4, 0.1, lumps) + 0.8 * step(1.7, 2.6, warped(field(1.3, (5, 1), low=40, high=600, turn=4))), 0, 1)

    pale, rosy, grey = (np.array(c, np.float32) for c in ([0.85, 0.66, 0.50], [0.83, 0.60, 0.48], [0.71, 0.54, 0.41]))
    color = np.broadcast_to(pale, (H, W, 3)).copy()
    color = mix(color, rosy, np.clip(0.45 + kind(0.35) + 0.22 * lumps, 0, 1))
    color = mix(color, grey, np.clip(kind(0.4) + 0.15 * crumb, 0, 1) * 0.8)
    color *= (1 + 0.060 * fibres + 0.045 * crumb + kind(0.08) + 0.07 * lumps)[..., None]
    color = mix(color, [0.86, 0.75, 0.59], fat * 0.6)
    color = mix(color, [0.60, 0.29, 0.13], np.clip(step(0.55, 0.95, across) * step(-0.6, 1.1, parted) * 0.75, 0, 1))
    color = mix(color, [0.22, 0.10, 0.06], np.clip(gap + 0.85 * torn, 0, 1) * 0.85)
    for tint, at, share in (([0.60, 0.17, 0.06], 2.9, 0.6), ([0.12, 0.08, 0.06], 3.1, 0.7)):
        color = mix(color, tint, step(at, at + 0.4, field(0.8, low=150, high=700)) * share)
    height = 0.10 * fibres + 0.70 * lumps + 0.07 * crumb + kind(0.35) + 0.2 * fat - 2.2 * gap - 1.5 * torn - 0.5 * seam
    cavity = np.exp(-np.clip((blur(height, 5) - height) * 0.42, 0, 1.3) - np.clip((blur(height, 18) - height) * 0.25, 0, 1.0))
    detail = blur(height, 1.2) * 3.2
    dx, dy = np.roll(detail, -1, 1) - np.roll(detail, 1, 1), np.roll(detail, -1, 0) - np.roll(detail, 1, 0)
    slope = np.stack([-dx * 0.30, dy * 0.30, np.ones_like(dx)], -1)
    slope /= np.linalg.norm(slope, axis=-1, keepdims=True)
    size = (3072, 1920)
    for name, data in (("meat_cut_diff", color), ("meat_cut_nor", np.stack([slope[..., 0] * 0.5 + 0.5, slope[..., 1] * 0.5 + 0.5, cavity], -1))):
        image = Image.fromarray((np.clip(data, 0, 1) * 255 + 0.5).astype(np.uint8)).resize(size, Image.LANCZOS)
        image.save(SHIPPED / f"{name}.webp", quality=88, method=4)


def meat():
    global H
    H = 5120
    MM = W / 575
    height, owner, across, count = stack(MM)
    height = np.maximum(height, blur(height, 18) - 3.5)
    kind = lambda spread: (rng.standard_normal(count) * spread).astype(np.float32)[owner]
    pick = rng.integers(0, 4, count)[owner]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    swirl = [yy + 15 * field(2.4, low=8, high=110) + kind(300), xx + 13 * field(2.4, low=8, high=110) + kind(900)]
    fibres = np.zeros((H, W), np.float32)
    for k, (turn, stretch) in enumerate(((4, (7, 1)), (-14, (6, 1)), (20, (5, 1)), (50, (3, 1)))):
        strands = ndimage.map_coordinates(field(0.9, stretch, low=130, high=1700, turn=turn), swirl, order=1, mode="grid-wrap")
        fibres = np.where(pick == k, strands, fibres)
    crumb, fine = field(0.9, low=110, high=2640), field(0.4, low=300)
    lumps, knobs = field(1.6, (1.5, 1), low=14, high=240), field(1.5, (1.3, 1), low=34, high=300)
    seam = step(0.62, 0.98, across)

    patches = field(2.4, (1.7, 1), low=3, high=60)
    exposed = height - blur(height, 68)
    lip = step(0.40, 0.78, across) * step(1.0, 0.90, across) * step(-1.0, 1.0, exposed)
    roast = 0.45 + 0.125 * patches + 0.085 * exposed + kind(0.085) + 0.05 * lumps + 0.055 * knobs + 0.025 * fibres + 0.04 * crumb + 0.15 * lip - 0.10 * seam
    roast = np.clip(roast, 0, 1)
    crackle = 1 - np.abs(field(1.3, (1.4, 1), low=60, high=900)) * 1.6
    crackle = step(0.35, 0.95, crackle)
    char = step(0.73, 0.96, roast + 0.05 * crumb)

    fatty = (rng.random(count) < 0.11)[owner] * step(1.0, -0.6, across * 1.4 - 0.4)
    marbling = step(1.05, 1.9, field(1.5, (3.5, 1), low=26, high=420, turn=5) + 0.35 * lumps)
    rind = (rng.random(count) < 0.30)[owner] * step(0.55, 0.72, across) * step(1.0, 0.84, across) * step(-0.6, 0.7, lumps)
    fat = np.clip(np.maximum.reduce([fatty * 0.85 * step(-1.6, 0.2, lumps), marbling * 0.65, rind * 0.85]) * (1 - step(0.60, 0.84, roast)), 0, 1)

    tears = step(2.0, 2.9, field(1.4, (3.0, 1), low=40, high=1200, turn=-6) - 0.25 * exposed)
    pores = step(2.2, 3.0, field(0.8, low=170, high=1680))
    blister = char * np.clip(crumb, -0.3, 2.4)
    height = height - 0.30 * char * crackle + 0.05 * field(0.2, low=700)
    height = height + 0.075 * fibres + 0.50 * lumps + 0.50 * knobs + 0.17 * crumb + 0.035 * fine + 0.34 * blister - 1.1 * tears - 0.5 * pores + 0.25 * fat

    stops = np.array([0, 0.24, 0.44, 0.60, 0.76, 0.90, 1.0])
    shades = np.array([[0.63, 0.44, 0.34], [0.72, 0.49, 0.33], [0.70, 0.43, 0.24], [0.56, 0.30, 0.145], [0.36, 0.165, 0.08], [0.17, 0.082, 0.050], [0.085, 0.055, 0.042]])
    color = np.stack([np.interp(roast, stops, shades[:, c]) for c in range(3)], -1).astype(np.float32)
    color *= (1 + 0.060 * fibres + 0.085 * crumb + 0.05 * fine + kind(0.05))[..., None]
    pink = step(0.36, 0.12, roast) * step(-0.4, 1.0, lumps)
    color = mix(color, [0.68, 0.40, 0.34], pink * 0.45)
    color = mix(color, [0.90, 0.76, 0.55], fat * np.clip(0.55 + 0.22 * fibres, 0.1, 0.9))
    glaze = step(0.2, 1.7, field(2.0, (1, 0.5), low=6, high=160)) * step(0.35, 0.6, roast) * (1 - char)
    color = mix(color, color * np.array([1.05, 0.80, 0.55], np.float32), glaze * 0.55)
    color = mix(color, [0.15, 0.115, 0.095], char * step(0.8, 2.0, crumb) * 0.55)
    color = mix(color, [0.30, 0.135, 0.065], char * crackle * 0.55)
    color = mix(color, [0.07, 0.035, 0.028], np.clip(tears + 0.8 * pores, 0, 1) * 0.72)
    for tint, at, share in (([0.56, 0.13, 0.05], 3.05, 0.65), ([0.075, 0.052, 0.045], 3.0, 0.85), ([0.24, 0.25, 0.10], 3.25, 0.7)):
        color = mix(color, tint, step(at, at + 0.35, field(0.7, low=210, high=1920)) * share)

    hollow = np.clip((blur(height, 10) - height) * 0.35, 0, 1.2) + np.clip((blur(height, 32) - height) * 0.26, 0, 1.6) + np.clip((blur(height, 96) - height) * 0.13, 0, 1.2)
    cavity = np.exp(-hollow)
    color *= (0.42 + 0.58 * cavity)[..., None]

    grease = np.clip(0.45 + 0.30 * field(2.2, low=5, high=200) + 0.55 * fat + 0.28 * glaze - 0.75 * char, 0, 1)
    rough = np.clip(0.74 - 0.44 * grease + 0.05 * crumb + 0.16 * char, 0.20, 0.95)

    detail = (height - 0.72 * blur(height, 24)) * MM
    dx, dy = np.roll(detail, -1, 1) - np.roll(detail, 1, 1), np.roll(detail, -1, 0) - np.roll(detail, 1, 0)
    normal = np.stack([-dx * 0.34, dy * 0.34, np.ones_like(dx)], -1)
    normal /= np.linalg.norm(normal, axis=-1, keepdims=True)

    write("meat_diff", color)
    write("meat_nor", normal * 0.5 + 0.5)
    write("meat_rough", np.stack([cavity, rough, np.zeros_like(rough)], -1), (W // 2, H // 2))
    shape = blur(height, 9)[2::4, 2::4]
    np.save(OUT / "meat_height.npy", np.clip((shape - shape.mean()) / 1000, -0.008, 0.008).astype(np.float32))
    print("slices", count, "relief mm", shape.std())


if __name__ == "__main__":
    for make in (meat, cut):
        if not sys.argv[1:] or make.__name__ in sys.argv[1:]:
            make()
