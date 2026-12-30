from make_textures import *

SPAN, RADIUS = 0.20, 0.092
N = 2048


def loaf():
    yy, xx = (np.mgrid[0:N, 0:N] + 0.5) / N * SPAN - SPAN / 2
    yy = -yy
    q = np.hypot(xx, yy) / RADIUS
    inner = 1 - smoothstep(0.66, 0.86, q)
    dents = np.zeros_like(q)
    pitch, tilt = 0.0235, np.radians(31)
    for i in range(-7, 8):
        for j in range(-7, 8):
            u, v = (i + 0.5 * (j % 2)) * pitch, j * pitch * 0.8
            x = u * np.cos(tilt) - v * np.sin(tilt) + rng.normal(0, 0.0018)
            y = u * np.sin(tilt) + v * np.cos(tilt) + rng.normal(0, 0.0022)
            if np.hypot(x, y) < RADIUS:
                size = rng.uniform(0.0056, 0.0078)
                dents = np.maximum(dents, rng.uniform(0.7, 1.0) * np.exp(-(((xx - x) ** 2 + (yy - y) ** 2) / (2 * size**2)) ** 1.25))
    dents *= inner
    swell = noise(N, 3.4, low=2)
    height = 0.0375 * np.clip(1 - np.clip(q, 0, 1) ** 2.4, 0, 1) ** 0.54
    ring = np.exp(-((q - 0.82) / 0.10) ** 2)
    height = height + (0.0006 * ring - 0.0011 * dents + 0.0008 * swell * inner)

    blister = smoothstep(1.55, 2.2, noise(N, 2.4, low=26))
    wrinkle = noise(N, 2.6, low=40)
    micro = blister * 0.55 + wrinkle * 0.16 + noise(N, 1.4, low=120) * 0.05
    bake = 0.47 + 0.20 * ring - 0.13 * dents + 0.12 * (1 - q) - 0.42 * smoothstep(0.965, 0.998, q) + 0.11 * noise(N, 3.5, low=3) + 0.05 * wrinkle + 0.22 * smoothstep(0.9, 1.0, q) * noise(N, 3.4, low=4)
    pale, gold, brown = [0.87, 0.70, 0.44], [0.77, 0.51, 0.225], [0.50, 0.245, 0.08]
    top = lerp(lerp(pale, gold, smoothstep(0.05, 0.50, bake)), brown, smoothstep(0.50, 1.05, bake))
    top = lerp(top, [0.42, 0.19, 0.065], blister * smoothstep(0.3, 0.8, bake) * 0.75)
    np.save(OUT / "loaf_height.npy", height[::4, ::4].astype(np.float32))
    return top, micro


def underside():
    m = N // 2
    patch = noise(m, 3.2, low=3)
    color = lerp([0.86, 0.70, 0.46], [0.70, 0.46, 0.21], smoothstep(-0.9, 2.4, patch))
    spots = smoothstep(1.5, 2.3, noise(m, 2.0, low=14))
    color = lerp(color, [0.40, 0.20, 0.08], spots * 0.6)
    flour = smoothstep(0.2, 1.8, noise(m, 1.6, low=5))
    return lerp(color, [0.93, 0.88, 0.78], flour * 0.45), noise(m, 2.0, low=20) * 0.25


def crumb():
    m = N // 2
    height = noise(m, 2.4, low=30) * 0.35
    height = np.concatenate([height, height], 1)
    hole = np.zeros((m, N))
    for _ in range(9000):
        size = min(1.8 + rng.pareto(1.9) * 2.6, 19)
        a, b = size * rng.uniform(0.9, 1.9), size * rng.uniform(0.55, 1.0)
        turn = rng.normal(0, 0.45)
        cx, cy = rng.uniform(0, N), rng.uniform(0, m)
        reach = int(a * 1.25) + 2
        x0, x1, y0, y1 = max(0, int(cx) - reach), min(N, int(cx) + reach), max(0, int(cy) - reach), min(m, int(cy) + reach)
        if x1 <= x0 or y1 <= y0:
            continue
        gy, gx = np.mgrid[y0:y1, x0:x1]
        u = (gx - cx) * np.cos(turn) + (gy - cy) * np.sin(turn)
        v = (gy - cy) * np.cos(turn) - (gx - cx) * np.sin(turn)
        bowl = np.sqrt(np.clip(1 - (u / a) ** 2 - (v / b) ** 2, 0, 1)) * min(1.0, 0.35 + size / 11)
        hole[y0:y1, x0:x1] = np.maximum(hole[y0:y1, x0:x1], bowl)
    hole = ndimage.gaussian_filter(hole, 0.9)
    color = lerp([0.94, 0.865, 0.70], [0.80, 0.67, 0.455], smoothstep(0.05, 1.0, hole) ** 1.4)
    tint = ndimage.zoom(noise(256, 2.6), (m / 256, N / 256), order=1)
    color = lerp(color, [0.86, 0.75, 0.55], np.clip(0.25 + 0.2 * tint, 0, 0.6))
    return color, height * 0.45 - hole * 4.2


def atlas():
    top, top_micro = loaf()
    under, under_micro = underside()
    inside, inside_micro = crumb()
    save("loaf_diff", np.concatenate([top, np.concatenate([np.concatenate([under, under], 1), inside], 0)], 1), 90)
    relief = [normal_from(top_micro, 1.5), np.concatenate([normal_from(np.concatenate([under_micro] * 2, 1), 1.0), normal_from(inside_micro, 0.95)], 0)]
    save("loaf_nor", np.concatenate(relief, 1), 88)


def board():
    base = np.asarray(Image.open(OUT.parent / "textures" / "oak_veneer_01_diff.jpg").convert("RGB").resize((N, N)), dtype=np.float64).transpose(1, 0, 2) / 255
    staves, color = 7, np.zeros_like(base)
    for i in range(staves):
        a, b = i * N // staves, (i + 1) * N // staves
        shift = rng.integers(0, N - (b - a))
        strip = np.roll(base[shift:shift + b - a], rng.integers(0, N), 1)
        color[a:b] = np.clip(strip * rng.uniform(0.90, 1.12) * np.array([1.12, 1.04, 0.94]), 0, 1)
        color[a:a + 2] *= 0.55
    scar = np.zeros((N, N))
    for _ in range(420):
        middle, length = rng.normal(N / 2, N / 5, 2), rng.uniform(0.06, 0.34) * N
        angle = rng.choice([0, np.pi / 2]) + rng.normal(0, 0.16)
        t = np.linspace(-0.5, 0.5, int(length * 1.5))
        x = (middle[0] + t * length * np.cos(angle) + 5 * t**2 * rng.normal()).astype(int)
        y = (middle[1] + t * length * np.sin(angle)).astype(int)
        keep = (x >= 0) & (x < N) & (y >= 0) & (y < N)
        scar[y[keep], x[keep]] = np.maximum(scar[y[keep], x[keep]], rng.uniform(0.25, 1) * np.sqrt(np.clip(1 - 4 * t[keep] ** 2, 0, 1)))
    soft = ndimage.gaussian_filter(scar, 1.1) * 2.2
    color = lerp(color, [0.80, 0.69, 0.52], np.clip(soft, 0, 1) * 0.42)
    stain = smoothstep(0.2, 2.6, noise(N, 3.4, low=3))
    color = color * (1 - 0.13 * stain[..., None])
    save("board_diff", color)
    save("board_nor", normal_from(-soft * 0.9 + noise(N, 1.6, stretch=(1, 0.08), low=8) * 0.05, 1.0))


atlas()
board()
