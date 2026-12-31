import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

OUT = Path(__file__).parent / "source" / "generated"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)


def noise(n, beta=2.0, stretch=(1, 1), low=0.0, m=None):
    m = m or n
    fy = np.fft.fftfreq(n)[:, None] * n * stretch[0]
    fx = np.fft.rfftfreq(m)[None, :] * m * stretch[1]
    f = np.hypot(fy, fx)
    f[0, 0] = 1
    amplitude = f ** (-beta / 2)
    amplitude[f < low] = 0
    amplitude[0, 0] = 0
    field = np.fft.irfft2(np.fft.rfft2(rng.standard_normal((n, m))) * amplitude, s=(n, m))
    return (field - field.mean()) / field.std()


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def lerp(a, b, t):
    return np.asarray(a) * (1 - t[..., None]) + np.asarray(b) * t[..., None]


def save(name, array, quality=93):
    array = (np.clip(array, 0, 1) * 255 + 0.5).astype(np.uint8)
    Image.fromarray(array).save(OUT / f"{name}.jpg", quality=quality, subsampling=0)


def save_rough(name, rough, metal=0.0):
    save(name, np.stack([np.ones_like(rough), rough, np.full_like(rough, metal)], -1))


def normal_from(height, strength):
    dx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) * strength
    dy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) * strength
    n = np.stack([-dx, dy, np.ones_like(dx)], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return n * 0.5 + 0.5


def tile_fields(n, count, grout, bevel):
    size = n // count
    axis = (np.arange(n) % size) + 0.5
    edge = np.minimum(axis, size - axis)
    ragged = noise(n, 1.6, low=20) * grout * 0.08
    distance = np.minimum(edge[None, :], edge[:, None]) + ragged
    body = smoothstep(grout / 2, grout / 2 + bevel, distance)
    index = np.arange(n) // size
    per_tile = lambda scale: (rng.standard_normal((count, count)) * scale)[index][:, index]
    local = (axis / size - 0.5)
    return body, per_tile, local


def floor():
    n, count = 4096, 8
    body, per_tile, local = tile_fields(n, count, 7, 7)
    speckle = noise(n, 0.7)
    cloud = noise(n, 2.4)
    dirt = smoothstep(0.2, 2.2, noise(n, 2.2) + 0.5 * noise(n, 1.2))
    tone = 0.475 + per_tile(0.012) + 0.012 * cloud
    color = tone[..., None] * np.array([1.0, 0.965, 0.905])
    color = color * (1 - 0.30 * smoothstep(1.5, 2.3, speckle))[..., None]
    color = color * (1 + 0.24 * smoothstep(1.6, 2.4, noise(n, 0.8)))[..., None]
    color = lerp(color, [0.27, 0.235, 0.19], dirt * 0.28)
    corner = 1 - smoothstep(4, 34, ndimage.gaussian_filter(body, 12, mode="wrap") * 38)
    color = lerp(color, [0.22, 0.19, 0.155], np.clip(corner, 0, 1) * 0.35)
    grout = np.array([0.20, 0.182, 0.158]) * (1 + 0.12 * noise(n, 1.0))[..., None]
    color = grout * (1 - body[..., None]) + color * body[..., None]
    smear = noise(n, 2.0, stretch=(0.35, 1.4))
    rough = 0.34 + 0.05 * smear + 0.16 * dirt + 0.02 * speckle
    save("floor_diff", color)
    save_rough("floor_rough", np.where(body > 0.5, np.clip(rough, 0.2, 0.8), 0.9))
    tilt = per_tile(3.0) * local[None, :] + per_tile(3.0) * local[:, None]
    save("floor_nor", normal_from(body * 3.2 + 0.05 * speckle * body + tilt * body * 0.4, 0.5))


def wall_tile():
    n, count = 2048, 8
    body, per_tile, local = tile_fields(n, count, 5, 8)
    cloud = noise(n, 2.4)
    tone = 0.80 + per_tile(0.010) + 0.006 * cloud
    color = tone[..., None] * np.array([1.0, 0.985, 0.945])
    grease = smoothstep(0.8, 2.6, noise(n, 2.0))
    color = lerp(color, [0.66, 0.57, 0.40], grease * 0.18)
    grout = np.array([0.50, 0.475, 0.43]) * (1 + 0.1 * noise(n, 1.4))[..., None]
    color = grout * (1 - body[..., None]) + color * body[..., None]
    save("walltile_diff", color)
    save_rough("walltile_rough", np.where(body > 0.5, 0.11 + 0.22 * grease + 0.015 * cloud, 0.85))
    wave = noise(n, 3.2, low=5) * 0.9
    tilt = per_tile(4.0) * local[None, :] + per_tile(4.0) * local[:, None]
    save("walltile_nor", normal_from(body * 4 + wave + tilt, 0.42))


def ceiling():
    n = 1024
    pits = smoothstep(1.55, 2.1, noise(n, 0.9, low=40))
    fissure = smoothstep(1.7, 2.3, noise(n, 1.5, stretch=(1, 0.45), low=14))
    hole = np.clip(pits + fissure, 0, 1)
    tone = 0.80 + 0.012 * noise(n, 2.0) - 0.42 * hole
    color = tone[..., None] * np.array([1.0, 0.985, 0.95])
    save("ceiling_diff", color)
    save("ceiling_nor", normal_from(-hole * 3 + 0.12 * noise(n, 0.6), 0.6))


def steel():
    n = 2048
    brush = noise(n, 0.6, stretch=(1, 0.012))
    smudge = noise(n, 2.4)
    scratch = smoothstep(3.0, 3.6, noise(n, 0.8, stretch=(1, 0.05)))
    tone = 0.66 + 0.030 * brush + 0.004 * smudge
    save("steel_diff", tone[..., None] * np.array([1.0, 0.985, 0.96]))
    save_rough("steel_rough", np.clip(0.27 + 0.045 * brush + 0.018 * smudge + 0.12 * scratch, 0.12, 0.7), 1.0)
    save("steel_nor", normal_from(brush * 0.11, 0.6))


def polished():
    n = 1024
    brush = noise(n, 0.6, stretch=(1, 0.012))
    smudge = smoothstep(0.4, 1.8, noise(n, 2.6, low=2))
    save_rough("polished_rough", np.clip(0.125 + 0.018 * brush + 0.035 * smudge, 0.08, 0.3), 1.0)
    save("polished_nor", normal_from(brush * 0.02, 0.5))


def tissue():
    n, dots = 512, 14
    v, u = np.mgrid[0:n, 0:n] / n * dots
    offset = 0.5 * (np.floor(v) % 2)
    away = np.hypot((u + offset) % 1 - 0.5, v % 1 - 0.5)
    fibres = noise(n, 1.1, low=6)
    save("tissue_nor", normal_from(-3.2 * smoothstep(0.34, 0.12, away) + 0.35 * fibres, 0.6))


def granite():
    n = 1024
    base = 0.055 + 0.02 * noise(n, 1.0)
    fleck = smoothstep(1.6, 2.4, noise(n, 1.3, low=30))
    color = base[..., None] * np.array([1, 0.98, 0.95])
    color = lerp(color, [0.42, 0.40, 0.37], fleck * 0.75)
    color = lerp(color, [0.33, 0.20, 0.13], smoothstep(1.9, 2.5, noise(n, 1.3, low=30)) * 0.6)
    save("granite_diff", color)
    save_rough("granite_rough", 0.16 + 0.05 * smoothstep(0, 2, noise(n, 2.2)))


def doner_meat():
    n = 2048
    v = np.arange(n)[:, None] / n
    warp = noise(n, 3.0, stretch=(1, 0.8)) * 0.010 + noise(n, 2.2, low=5) * 0.0035
    layers = 46
    phase = (v + warp) * layers
    index = np.floor(phase).astype(int) % layers
    frac = phase - np.floor(phase)
    ridge = np.sin(np.pi * frac) ** 0.55
    layer_bias = rng.standard_normal(layers)[index]
    fibre = noise(n, 1.3, stretch=(1, 0.35), low=12)
    chunk = noise(n, 2.1, low=4)
    height = 0.55 * ridge + 0.10 * layer_bias + 0.16 * chunk + 0.07 * fibre
    height = (height - height.min()) / (height.max() - height.min())
    roast = np.clip(0.42 + 0.20 * noise(n, 2.4, stretch=(0.7, 1)) + 0.14 * layer_bias + 0.9 * (height - 0.5) + 0.08 * fibre, 0, 1)
    stops = np.array([0, 0.22, 0.45, 0.65, 0.82, 1.0])
    colors = np.array([[0.40, 0.235, 0.15], [0.56, 0.335, 0.20], [0.54, 0.285, 0.135],
                       [0.42, 0.195, 0.08], [0.255, 0.105, 0.045], [0.10, 0.048, 0.028]])
    color = np.stack([np.interp(roast, stops, colors[:, c]) for c in range(3)], -1)
    fat = smoothstep(1.35, 2.1, noise(n, 1.8, stretch=(1.6, 0.5), low=8)) * (1 - smoothstep(0.6, 0.85, roast))
    color = lerp(color, [0.70, 0.53, 0.34], fat * 0.7)
    crevice = 1 - smoothstep(0.1, 0.55, ridge)
    color = color * (1 - 0.62 * crevice)[..., None]
    pepper = smoothstep(2.6, 3.0, noise(n, 0.9, low=60))
    color = lerp(color, [0.09, 0.04, 0.02], pepper * 0.8)
    grease = smoothstep(-0.5, 1.4, noise(n, 2.0, low=5))
    save("meat_diff", color * 1.38)
    save_rough("meat_rough", np.clip(0.62 - 0.30 * grease + 0.08 * fibre, 0.24, 0.9))
    save("meat_nor", normal_from(ndimage.gaussian_filter(height, 1.2, mode="wrap") * 30, 0.55))
    np.save(OUT / "meat_height.npy", ndimage.zoom(ndimage.gaussian_filter(height, 3, mode="wrap"), 0.25, order=1).astype(np.float32))


def bread():
    n = 1024
    yy, xx = np.mgrid[0:n, 0:n] / n - 0.5
    radius = np.hypot(xx, yy) * 2
    bake = np.clip(0.5 + 0.17 * noise(n, 2.2) + 0.22 * smoothstep(0.55, 1.0, radius), 0, 1)
    color = lerp([0.80, 0.585, 0.33], [0.52, 0.27, 0.085], bake)
    blister = smoothstep(1.7, 2.4, noise(n, 1.9, low=8))
    color = lerp(color, [0.30, 0.14, 0.05], blister * 0.6)
    flour = smoothstep(1.2, 2.6, noise(n, 1.5))
    color = lerp(color, [0.90, 0.82, 0.68], flour * 0.35)
    save("bread_diff", color)
    save("bread_nor", normal_from(noise(n, 2.2, low=5) * 0.9 + noise(n, 1.2) * 0.12, 0.7))
    crumb = noise(n, 1.7, low=20)
    pores = smoothstep(0.7, 1.8, crumb)
    color = lerp([0.86, 0.745, 0.55], [0.55, 0.40, 0.23], pores * 0.7)
    save("crumb_diff", color)
    save("crumb_nor", normal_from(-pores * 3 + crumb * 0.3, 0.7))


VEG_ROWS = {
    "red_cabbage": ([0.16, 0.03, 0.10], [0.40, 0.09, 0.26], [0.70, 0.52, 0.62]),
    "white_cabbage": ([0.66, 0.72, 0.42], [0.80, 0.82, 0.60], [0.87, 0.87, 0.74]),
    "lettuce": ([0.16, 0.30, 0.045], [0.35, 0.50, 0.11], [0.68, 0.74, 0.38]),
    "onion": ([0.78, 0.72, 0.66], [0.84, 0.80, 0.74], [0.42, 0.10, 0.22]),
    "carrot": ([0.72, 0.22, 0.02], [0.80, 0.31, 0.04], [0.85, 0.42, 0.10]),
    "feta": ([0.84, 0.81, 0.73], [0.88, 0.86, 0.79], [0.80, 0.76, 0.66]),
    "jalapeno": ([0.30, 0.38, 0.05], [0.44, 0.49, 0.10], [0.62, 0.62, 0.28]),
    "meat": ([0.26, 0.10, 0.04], [0.46, 0.23, 0.105], [0.60, 0.38, 0.22]),
    "corn": ([0.80, 0.50, 0.04], [0.87, 0.61, 0.09], [0.90, 0.72, 0.28]),
    "fries": ([0.72, 0.42, 0.08], [0.84, 0.59, 0.19], [0.88, 0.69, 0.32]),
    "olive": ([0.04, 0.03, 0.03], [0.09, 0.06, 0.07], [0.20, 0.14, 0.13]),
    "parsley": ([0.05, 0.14, 0.02], [0.10, 0.25, 0.04], [0.20, 0.38, 0.09]),
}


def veg_atlas():
    n = 2048
    atlas = np.zeros((n, n, 3))
    band = n // 32
    for row, stops in enumerate(VEG_ROWS.values()):
        field = noise(256, 1.6, stretch=(3, 1), m=n)[:band]
        t = smoothstep(-2.2, 2.2, field)
        color = np.stack([np.interp(t, [0, 0.55, 1], [s[c] for s in stops]) for c in range(3)], -1)
        atlas[row * band:(row + 1) * band] = color * (1 + 0.08 * noise(256, 0.8, m=n)[:band])[..., None]
    size = 1024
    yy, xx = (np.mgrid[0:size, 0:size] + 0.5) / size * 2 - 1
    wob = noise(size, 2.6) * 0.012
    r, a = np.hypot(xx, yy) + wob, np.arctan2(yy, xx)

    flesh = lerp([0.70, 0.11, 0.05], [0.84, 0.27, 0.14], smoothstep(-2, 2, noise(size, 1.8)))
    sector = np.cos(5 * a + 0.35 * np.sin(2 * a))
    cavity = smoothstep(0.15, 0.55, sector) * smoothstep(0.24, 0.34, r) * (1 - smoothstep(0.72, 0.80, r))
    tomato = lerp(flesh, [0.72, 0.26, 0.05], cavity * 0.9)
    seeds = smoothstep(1.9, 2.3, noise(size, 1.7, low=26)) * cavity
    tomato = lerp(tomato, [0.93, 0.78, 0.45], seeds)
    tomato = lerp(tomato, [0.80, 0.42, 0.26], (1 - smoothstep(0.05, 0.17, r)) * 0.7)
    tomato = lerp(tomato, [0.52, 0.03, 0.015], smoothstep(0.93, 0.965, r))
    atlas[1024:, :1024] = tomato

    flesh = lerp([0.66, 0.74, 0.42], [0.80, 0.84, 0.60], smoothstep(-2, 2, noise(size, 1.8)))
    cucumber = lerp(flesh, [0.52, 0.64, 0.29], (1 - smoothstep(0.40, 0.56, r)) * (0.6 + 0.4 * np.cos(3 * a)) * 0.8)
    ring = np.exp(-((r - 0.36) / 0.09) ** 2) * smoothstep(0.35, 0.8, np.cos(17 * a + 2 * np.sin(3 * a)))
    cucumber = lerp(cucumber, [0.86, 0.85, 0.64], ring * 0.85)
    cucumber = lerp(cucumber, [0.30, 0.46, 0.12], smoothstep(0.86, 0.92, r))
    cucumber = lerp(cucumber, [0.055, 0.15, 0.03], smoothstep(0.925, 0.96, r))
    atlas[1024:, 1024:] = cucumber
    save("veg_diff", atlas, 95)


def sauces():
    n = 512
    for name, base, fleck in [("garlic", [0.86, 0.83, 0.74], [0.55, 0.55, 0.38]),
                              ("herb", [0.72, 0.76, 0.56], [0.13, 0.27, 0.06]),
                              ("hot", [0.50, 0.075, 0.02], [0.80, 0.36, 0.10])]:
        color = lerp(np.broadcast_to(base, (n, n, 3)), fleck, smoothstep(1.9, 2.4, noise(n, 1.4, low=20)))
        save(f"sauce_{name}_diff", color)
    save("sauce_nor", normal_from(noise(n, 3.4) * 2.2, 0.8))


def rubber_and_plaster():
    n = 1024
    save("plastic_nor", normal_from(noise(n, 1.0, low=60) * 0.12, 0.6))
    mottled = 0.5 + 0.12 * noise(n, 2.2)
    save("grime", np.clip(mottled, 0, 1))


if __name__ == "__main__":
    for make in [floor, wall_tile, ceiling, steel, polished, tissue, granite, doner_meat, bread, veg_atlas, sauces, rubber_and_plaster]:
        if len(sys.argv) == 1 or make.__name__ in sys.argv[1:]:
            make()
