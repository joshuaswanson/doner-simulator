import math

import bpy
import numpy as np
from mathutils import Matrix, Vector

from bicycle import bicycle
from kit import *
from shop import wall_with_openings

G, T = GENERATED, SOURCE / "textures"
SOLID, SMALL, GLOW = "street", "streetvtx", "streetemit"
FACADE_Y = -12.4
ROAD_Z = -0.12
WEST, EAST = -25.0, 29.0


def define_materials():
    for name, texture, size in (("cobbles", "cobblestone_square", 2.2), ("pavement", "floor_pavement", 1.8), ("roof", "clay_roof_tiles_02", 2.0),
                                ("stone", "granite_tile", 1.6)):
        mat(name, diff=T / f"{texture}_diff.jpg", nor=T / f"{texture}_nor.jpg", rmap=T / f"{texture}_rough.jpg", size=size)
    for name in ("ochre", "rose", "sage", "cream", "grey"):
        mat(f"stucco_{name}", diff=G / f"stucco_{name}.jpg", nor=T / "white_stucco_nor.jpg", rough=0.9, size=2.5)
    mat("trim", "#d8d0bf", 0.8)
    mat("frame_white", "#d9d6cc", 0.5)
    mat("frame_dark", "#23272b", 0.4)
    mat("dark_window", "#0b0f15", 0.06)
    mat("iron", "#121314", 0.45, 0.0)
    mat("zinc", "#8f979b", 0.45, 1.0)
    mat("door_green", "#1d3a2c", 0.45)
    mat("interior", "#c9b596", 0.9)
    mat("car_paint", "#7d1218", 0.18)
    mat("car_blue", "#14283f", 0.18)
    mat("tyre", "#101011", 0.9)
    mat("chrome", "#d0d0ce", 0.12, 1.0)
    mat("tail_light", "#5c0a0a", 0.15)
    mat("bark", "#2f2721", 0.95)
    mat("post_yellow", "#f0b400", 0.35)
    mat("bin_orange", "#e0560c", 0.5)
    mat("column_green", "#234a36", 0.5)
    mat("paper_litter", "#cfc8b8", 0.9)
    mat("saddle", "#2a1a12", 0.6)
    mat("bike_mint", "#5c9a8b", 0.25)
    mat("bike_black", "#151618", 0.25)
    mat("sidewall", "#b08a5a", 0.8)
    mat("spoke", "#b9b9b6", 0.25, 1.0)
    mat("black_bike_part", "#141416", 0.38)
    mat("lens", "#dfe6e8", 0.08)
    mat("lock", "#3b1d5e", 0.45)
    mat("leaf", "#9c6a1e", 0.8)
    mat("posters", diff=G / "posters.png", rough=0.75)
    for name in ("sign_halt", "sign_street", "plate"):
        mat(name, diff=G / f"{name}.png", rough=0.4)
    for name in ("mera", "ork", "tag", "miete"):
        mat(f"graffiti_{name}", diff=G / f"graffiti_{name}.png", rough=0.6, alpha=True)
    mat("sign_free", diff=G / "sign_free.png", rough=0.9)
    mat("mattress", "#a39a86", 0.95, nor=G / "plastic_nor.jpg", size=0.6)
    for i in range(4):
        mat(f"window_{i}", diff=G / f"window_{i}.png", emit=(0.75, 0.9, 0.7, 0.45)[i])
    for name in ("spaeti", "bakery", "pharmacy"):
        mat(f"shelves_{name}", diff=G / f"shelves_{name}.png", rough=0.7)
    for name in ("spaeti", "bakery", "pharmacy", "friseur"):
        mat(f"shop_{name}", diff=G / f"shop_{name}.png", emit=1.1)
    mat("shop_light", "#fff0d8", emit=7.0)
    mat("lamp_glow", "#ffc878", emit=26.0)


def ground():
    x, w = WEST - 6, EAST - WEST + 12
    grid_quad(SOLID, "pavement", (x, -3.2, 0), (1, 0, 0), (0, 1, 0), w, 3.2 - 0.2, 1.0)
    grid_quad(SOLID, "cobbles", (x, -9.2, ROAD_Z), (1, 0, 0), (0, 1, 0), w, 6.0, 1.0)
    grid_quad(SOLID, "pavement", (x, FACADE_Y - 0.4, 0), (1, 0, 0), (0, 1, 0), w, -9.35 - FACADE_Y + 0.4, 1.0)
    length = 1.0
    for i in range(int(w / length)):
        for y0 in (-3.34, -9.36):
            box(SOLID, "stone", x + i * length + 0.004, y0, ROAD_Z - 0.05, x + (i + 1) * length - 0.004, y0 + 0.15, 0.006, 0.008, grain="h")


def after(group_counts, matrix):
    for group in (SOLID, SMALL, GLOW):
        for obj in groups.get(group, [])[group_counts.get(group, 0):]:
            obj.data.transform(matrix)


def counts():
    return {group: len(groups.get(group, [])) for group in (SOLID, SMALL, GLOW)}


def window(u, z, w, h, local, balcony=False):
    depth = -0.20
    x0, x1 = u - w / 2, u + w / 2
    for args in [((x0, 0, z), (0, -1, 0), (0, 0, 1), 0.2, h), ((x1, depth, z), (0, 1, 0), (0, 0, 1), 0.2, h),
                 ((x0, 0, z + h), (1, 0, 0), (0, -1, 0), w, 0.2), ((x0, depth, z), (1, 0, 0), (0, 1, 0), w, 0.2)]:
        grid_quad(SOLID, "trim", *args, 3)
    roll = local.random()
    glow = roll < 0.42
    group, material = (GLOW, f"window_{local.integers(0, 4)}") if glow else (SOLID, "dark_window")
    sign(group, material, (u, depth + 0.02, z + h / 2), (0, 1, 0), w, h)
    y0, y1 = depth + 0.02, depth + 0.075
    t = 0.055
    for a in [(x0, z, x0 + t, z + h), (x1 - t, z, x1, z + h), (x0 + t, z, x1 - t, z + t), (x0 + t, z + h - t, x1 - t, z + h),
              (u - 0.03, z + t, u + 0.03, z + h * 0.68), (x0 + t, z + h * 0.68, x1 - t, z + h * 0.68 + 0.06)]:
        box(SOLID, "frame_white", a[0], y0, a[1], a[2], y1, a[3], 0)
    for a in [(x0 - 0.14, z, x0, z + h + 0.12), (x1, z, x1 + 0.14, z + h + 0.12), (x0, z + h, x1, z + h + 0.12)]:
        box(SOLID, "trim", a[0], 0, a[1], a[2], 0.05, a[3], 0.008)
    box(SOLID, "trim", x0 - 0.2, 0, z - 0.09, x1 + 0.2, 0.15, z, 0.012)
    box(SOLID, "trim", x0 - 0.2, 0, z + h + 0.20, x1 + 0.2, 0.17, z + h + 0.28, 0.015)
    if balcony:
        box(SOLID, "trim", x0 - 0.45, 0, z - 0.25, x1 + 0.45, 0.95, z - 0.09, 0.015)
        rail = [(x0 - 0.42, 0, z + 0.85), (x0 - 0.42, 0.92, z + 0.85), (x1 + 0.42, 0.92, z + 0.85), (x1 + 0.42, 0, z + 0.85)]
        tube(SMALL, "iron", rail, 0.022, 6)
        span = x1 - x0 + 0.84
        for k in range(int(span / 0.13) + 1):
            x = x0 - 0.42 + k * 0.13
            tube(SMALL, "iron", [(x, 0.92, z - 0.09), (x, 0.92, z + 0.85)], 0.009, 4)


def shopfront(x0, x1, name, door_side):
    base, top = 0.45, 2.95
    door = (x1 - 1.15, x1 - 0.15) if door_side > 0 else (x0 + 0.15, x0 + 1.15)
    depth = 2.4
    back = -depth
    sign(SOLID, f"shelves_{name}", ((x0 + x1) / 2, back, 1.45), (0, 1, 0), x1 - x0, 2.9)
    grid_quad(SOLID, "interior", (x0, 0, 0), (0, -1, 0), (0, 0, 1), depth, 3.1, 0.6)
    grid_quad(SOLID, "interior", (x1, back, 0), (0, 1, 0), (0, 0, 1), depth, 3.1, 0.6)
    grid_quad(SOLID, "stone", (x0, back, 0.01), (1, 0, 0), (0, 1, 0), x1 - x0, depth, 0.6)
    grid_quad(SOLID, "interior", (x0, 0, 3.1), (1, 0, 0), (0, -1, 0), x1 - x0, depth, 0.6)
    for k in range(3):
        x = x0 + (x1 - x0) * (k + 0.5) / 3
        box(GLOW, "shop_light", x - 0.5, -1.5, 3.06, x + 0.5, -1.35, 3.09, 0)
    box(SOLID, "trim", x0 + 0.4, -1.7, 0, x1 - 1.6, -1.15, 0.95, 0.01)
    for k in range(7):
        x = x0 + 0.6 + k * (x1 - x0 - 2.4) / 6
        box(SOLID, ("car_paint", "post_yellow", "frame_white", "door_green")[k % 4], x - 0.09, -1.5, 0.95, x + 0.09, -1.3, 1.12 + 0.05 * (k % 3), 0.01)
    for a in [(x0, base - 0.08, x1, base), (x0, top, x1, top + 0.08)]:
        box(SOLID, "frame_dark", a[0], -0.14, a[1], a[2], -0.04, a[3], 0.006)
    box(SOLID, "stone", x0, -0.12, 0, x1, 0.02, base - 0.08, 0.01)
    panes = np.linspace(x0, x1, 4)
    for x in (*panes, *door):
        box(SOLID, "frame_dark", x - 0.03, -0.14, base if x in panes else 0.02, x + 0.03, -0.035, top, 0.006)
    tube(SMALL, "chrome", [((door[0] + 0.12), 0.02, 0.95), ((door[0] + 0.12), 0.02, 1.45)], 0.014, 8)
    box(SOLID, "frame_dark", x0, 0.0, 3.08, x1, 0.16, 3.62, 0.01)
    sign(GLOW, f"shop_{name}", ((x0 + x1) / 2, 0.165, 3.35), (0, 1, 0), min(x1 - x0 - 0.2, 4.0), 0.48)


def house_door(u):
    w, h = 1.35, 2.75
    x0, x1 = u - w / 2, u + w / 2
    box(SOLID, "door_green", x0, -0.18, 0.02, x1, -0.13, 2.2, 0.01)
    sign(GLOW, "window_0", (u, -0.15, 2.48), (0, 1, 0), w, 0.5)
    for side in (-1, 1):
        for z0, z1 in ((0.2, 0.9), (1.05, 2.05)):
            cx = u + side * w / 4
            box(SOLID, "door_green", cx - 0.24, -0.135, z0, cx + 0.24, -0.105, z1, 0.02)
    box(SOLID, "iron", u - 0.012, -0.13, 0.02, u + 0.012, -0.12, 2.2, 0)
    box(SOLID, "trim", x0, -0.18, 2.2, x1, -0.06, 2.28, 0.01)
    for x in (x0, x1):
        box(SOLID, "trim", x - 0.16, 0, 0, x + 0.16, 0.10, h + 0.05, 0.02)
    box(SOLID, "trim", x0 - 0.3, 0, h + 0.05, x1 + 0.3, 0.24, h + 0.24, 0.03)
    tube(SMALL, "chrome", [(u + 0.1, -0.09, 1.0), (u + 0.1, -0.09, 1.25)], 0.014, 8)


def building(matrix, width, plaster, shop, seed, floors=4, balconies=(), door_side=1):
    before = counts()
    local = np.random.default_rng(seed)
    ground_height, storey = 3.95, 3.35
    top = ground_height + floors * storey
    bays = max(2, round(width / 2.3))
    pitch = width / bays
    openings, windows = [], []
    for floor in range(floors):
        for bay in range(bays):
            u, z = (bay + 0.5) * pitch, ground_height + floor * storey + 0.75
            h = 2.0 if floor < 2 else 1.75
            windows.append((u, z, 1.12, h, (floor, bay) in balconies))
            openings.append((width - u - 0.56, width - u + 0.56, z, z + h))
    door = width - 1.3 if door_side > 0 else 1.3
    openings.append((width - door - 0.675, width - door + 0.675, 0, 2.75))
    if shop and shop != "closed":
        x0, x1 = (0.5, width - 2.5) if door_side > 0 else (2.5, width - 0.5)
        openings.append((width - x1, width - x0, 0, 3.05))
        shopfront(x0, x1, shop, door_side)
    elif not shop:
        for bay in range(bays):
            u = (bay + 0.5) * pitch
            if abs(u - door) > 1.6:
                windows.append((u, 1.1, 1.12, 1.9, False))
                openings.append((width - u - 0.56, width - u + 0.56, 1.1, 3.0))
    wall_with_openings(plaster, (width, 0, 0), (-1, 0, 0), width, 0, top, openings, SOLID)
    for u, z, w, h, balcony in windows:
        window(u, z, w, h, local, balcony)
    house_door(door)
    if not shop:
        box(SOLID, "stone", 0, 0, 0, door - 0.9, 0.06, 0.7, 0.01)
    for z, out, tall in ((ground_height - 0.22, 0.16, 0.22), (ground_height + 2 * storey - 0.05, 0.08, 0.14), (top - 0.35, 0.22, 0.18), (top - 0.17, 0.42, 0.17)):
        box(SOLID, "trim", 0, 0, z, width, out, z + tall, 0.02)
    for k in range(int(width / 0.45)):
        box(SOLID, "trim", 0.12 + k * 0.45, 0, top - 0.52, 0.27 + k * 0.45, 0.3, top - 0.35, 0.01)
    slope = Vector((0, -3.2, 3.4)).normalized()
    grid_quad(SOLID, "roof", (0, 0.4, top), (1, 0, 0), slope, width, 4.7, 1.2)
    tube(SMALL, "zinc", [(0, 0.46, top + 0.02), (width, 0.46, top + 0.02)], 0.07, 8)
    tube(SMALL, "zinc", rounded_path([(0.12, 0.44, top), (0.12, 0.10, top - 0.7), (0.12, 0.10, 0.05)], 0.12), 0.05, 10)
    after(before, matrix)


def street_lamp(x, y):
    place("street_lamp_01", (x, y, 0), 0, 1.0, SMALL)
    light = bpy.data.lights.new("lamp", "POINT")
    light.energy, light.color, light.shadow_soft_size = 170, (1.0, 0.62, 0.28), 0.09
    obj = bpy.data.objects.new("lamp", light)
    obj.location = (x, y, 3.42)
    bpy.context.scene.collection.objects.link(obj)
    lathe(GLOW, "lamp_glow", [(0, -0.05), (0.03, -0.035), (0.045, 0), (0.03, 0.04), (0, 0.06)], (x, y, 3.42), 12)


def poster_pillar(x, y):
    lathe(SOLID, "stone", [(0, 0), (0.72, 0), (0.72, 0.32), (0.66, 0.36)], (x, y, 0), 40, "metric")
    lathe(SOLID, "posters", [(0.65, 0.36), (0.65, 2.75)], (x, y, 0), 48)
    lathe(SOLID, "column_green", [(0.65, 2.75), (0.78, 2.78), (0.80, 2.90), (0.72, 2.95), (0.60, 3.10), (0.32, 3.32), (0.10, 3.42), (0.07, 3.55), (0, 3.62)], (x, y, 0), 40)


def bike_hoop(x, y):
    tube(SMALL, "zinc", rounded_path([(x, y, 0), (x, y, 0.85), (x + 0.75, y, 0.85), (x + 0.75, y, 0)], 0.12), 0.024, 12)


def resample(stations, count):
    stations = np.array(stations, dtype=float)
    s = np.linspace(stations[0, 0], stations[-1, 0], count)
    columns = []
    for c in range(1, stations.shape[1]):
        slopes = np.gradient(stations[:, c], stations[:, 0])
        k = np.clip(np.searchsorted(stations[:, 0], s) - 1, 0, len(stations) - 2)
        x0, x1 = stations[k, 0], stations[k + 1, 0]
        h = x1 - x0
        t = (s - x0) / h
        columns.append((2 * t**3 - 3 * t**2 + 1) * stations[k, c] + (t**3 - 2 * t**2 + t) * h * slopes[k] * 0.7
                       + (3 * t**2 - 2 * t**3) * stations[k + 1, c] + (t**3 - t**2) * h * slopes[k + 1] * 0.7)
    return np.column_stack([s, *columns])


def hatchback(position, turn, paint):
    before = counts()
    lower = resample([(0, 0.52, 0.60, 0.30), (0.10, 0.68, 0.76, 0.22), (0.35, 0.79, 0.84, 0.19), (0.95, 0.89, 0.885, 0.19), (1.35, 0.95, 0.89, 0.19),
                      (2.3, 0.97, 0.895, 0.19), (3.3, 0.99, 0.885, 0.19), (3.95, 0.99, 0.85, 0.22), (4.18, 0.93, 0.80, 0.28), (4.26, 0.72, 0.74, 0.34)], 46)
    sections = []
    for x, top, half, bottom in lower:
        profile = [(-half * 0.93, bottom), (-half * 0.99, bottom + 0.09), (-half, (bottom + top) / 2), (-half * 0.985, top - 0.13), (-half * 0.93, top - 0.03), (-half * 0.80, top),
                   (0, top + 0.02)]
        profile += [(-y, z) for y, z in reversed(profile[:-1])]
        sections.append([(x, y, z) for y, z in reversed(profile)])
    loft(SMALL, paint, sections)
    for section, flip in ((sections[0], False), (sections[-1], True)):
        face = tuple(range(len(section))) if flip else tuple(reversed(range(len(section))))
        add(SMALL, make_mesh(section, [face], [(0, 0)] * len(section)), paint)
    cabin = resample([(1.18, 0.95, 0.72, 0.80), (1.80, 1.36, 0.59, 0.81), (2.25, 1.46, 0.57, 0.815), (3.1, 1.47, 0.565, 0.81), (3.70, 1.39, 0.56, 0.79), (4.12, 1.00, 0.66, 0.74)], 36)
    glass, roof = [], []
    for x, top, upper, base in cabin:
        ring = [(x, -base, 0.93), (x, -(base + upper) / 2 - 0.02, (0.93 + top) / 2 + 0.01), (x, -upper, top - 0.05), (x, -upper * 0.86, top - 0.008), (x, 0, top + 0.012)]
        ring += [(px, -py, pz) for px, py, pz in reversed(ring[:-1])]
        glass.append(list(reversed(ring)))
        if 1.86 < x < 3.62:
            roof.append(list(reversed([(px, py * 1.012, pz + 0.006) for px, py, pz in ring[2:7]])))
    loft(SMALL, "dark_window", glass)
    loft(SMALL, paint, roof)
    for side in (-1, 1):
        for x_low, x_high in ((1.20, 1.88), (2.52, 2.52), (3.35, 3.35), (4.08, 3.62)):
            tube(SMALL, paint, [(x_low, side * 0.80, 0.94), ((x_low + x_high) / 2, side * 0.72, 1.20), (x_high, side * 0.575, 1.425)], 0.026, 8)
        for x in (0.82, 3.40):
            lathe(SMALL, "tyre", [(0, 0), (0.365, 0), (0.365, 0.012), (0, 0.012)], (x, side * 0.886, 0.33), 36, axis="y")
            for profile, material in (([(0.20, -0.09), (0.30, -0.1), (0.318, -0.07), (0.318, 0.07), (0.30, 0.1), (0.20, 0.09)], "tyre"),
                                      ([(0, -0.082), (0.06, -0.085), (0.16, -0.07), (0.20, -0.088)], "zinc"), ([(0.20, 0.088), (0.16, 0.07), (0.06, 0.085), (0, 0.082)], "zinc")):
                lathe(SMALL, material, profile, (x, side * 0.815, 0.318), 32, axis="y")
            for k in range(5):
                a = TAU * k / 5
                tube(SMALL, "tyre", [(x + 0.07 * math.cos(a), side * 0.905, 0.318 + 0.07 * math.sin(a)), (x + 0.17 * math.cos(a), side * 0.895, 0.318 + 0.17 * math.sin(a))], 0.016, 5)
        box(SMALL, "chrome", 0.02, side * 0.62 - 0.14, 0.60, 0.16, side * 0.62 + 0.14, 0.72, 0.03)
        box(SMALL, "tail_light", 4.12, side * 0.68 - 0.09, 0.70, 4.265, side * 0.68 + 0.09, 0.93, 0.02)
        box(SMALL, paint, 1.52, side * 0.99 - 0.09, 0.98, 1.66, side * 0.99 + 0.09, 1.11, 0.03)
        for x in (2.40, 3.22):
            box(SMALL, paint, x - 0.09, side * 0.892 - 0.012, 0.80, x + 0.05, side * 0.892 + 0.012, 0.825, 0.005)
    box(SMALL, "tyre", -0.012, -0.55, 0.36, 0.05, 0.55, 0.50, 0.01)
    sign(SMALL, "plate", (-0.016, 0, 0.43), (-1, 0, 0), 0.52, 0.112)
    sign(SMALL, "plate", (4.272, 0, 0.62), (1, 0, 0), 0.52, 0.112)
    after(before, Matrix.Translation(position) @ Matrix.Rotation(math.radians(turn), 4, "Z") @ Matrix.Translation((-2.13, 0, 0)))


def tree(x, y, seed):
    local = np.random.default_rng(seed)

    def grow(start, direction, length, radius, level):
        points = [start]
        for _ in range(4):
            direction = (direction + Vector(local.normal(0, 0.10, 3)) + Vector((0, 0, 0.03))).normalized()
            points.append(points[-1] + direction * length / 4)
        tube(SMALL, "bark", points, radius, 9 if level == 0 else 5 if level < 3 else 3)
        if level == 5:
            return
        for k in range(3 if level else 5):
            origin = points[-1] if k == 0 else points[local.integers(2, 5)]
            spread = Vector(local.normal(0, 1, 3))
            spread = (spread - direction * spread.dot(direction)).normalized()
            grow(origin, (direction + spread * local.uniform(0.45, 0.95)).normalized(), length * local.uniform(0.6, 0.8), radius * 0.58, level + 1)

    grow(Vector((x, y, 0)), Vector((0, 0, 1)), 2.7, 0.12, 0)
    for k in range(4):
        a = TAU * k / 4 + 0.78
        tube(SMALL, "iron", [(x + 0.55 * math.cos(a), y + 0.55 * math.sin(a), 0), (x + 0.55 * math.cos(a), y + 0.55 * math.sin(a), 0.5)], 0.02, 8)
    ring = [(x + 0.55 * math.cos(a), y + 0.55 * math.sin(a), 0.5) for a in np.linspace(0, TAU, 25)]
    tube(SMALL, "iron", ring, 0.016, 6)
    vertices, faces = [], []
    for _ in range(170):
        px, py = x + local.normal(0, 1.8), y + local.normal(0, 0.9)
        z = ROAD_Z + 0.012 if -9.2 < py < -3.35 else 0.008
        a, s = local.uniform(0, TAU), local.uniform(0.03, 0.055)
        base = len(vertices)
        vertices += [(px + s * math.cos(a + q), py + s * math.sin(a + q), z + local.uniform(0, 0.012)) for q in (0, 1.2, 3.14, 5.0)]
        faces.append((base, base + 1, base + 2, base + 3))
    add(SMALL, make_mesh(vertices, faces, [(0, 0)] * (4 * len(faces))), "leaf")


def furniture():
    for x, y in ((-12.5, -9.9), (-3.6, -9.9), (6.4, -9.9), (16.5, -9.9), (-6.5, -2.75), (11.0, -2.75)):
        street_lamp(x, y)
    poster_pillar(1.0, -10.4)
    for i, (x, y) in enumerate(((-7.8, -10.1), (4.0, -10.2), (11.6, -10.1), (-16.5, -10.1), (21.0, -10.1))):
        tree(x, y, 40 + i)
    hatchback((-2.6, -8.15, ROAD_Z), 0, "car_paint")
    place("covered_car", (8.9, -8.15, ROAD_Z), 90, 1.0, SMALL)
    hatchback((3.4, -8.18, ROAD_Z), 180, "car_blue")
    hatchback((-9.4, -8.12, ROAD_Z), 0, "car_blue")
    hatchback((15.0, -8.12, ROAD_Z), 0, "car_paint")
    bike_hoop(0.55, -2.55)
    bike_hoop(2.0, -2.55)
    bicycle(SMALL, (0.40, -2.40, 0), 3, "bike_mint", 4, step_through=True, basket=True, hoop_side=-1)
    bicycle(SMALL, (2.95, -2.70, 0), 182, "bike_black", 4, crate=True, hoop_side=-1)
    place("utility_box_02", (7.9, -12.05, 0), 180, 1.0, SMALL)

    x, y = -0.9, -11.95
    box(SMALL, "iron", x - 0.05, y - 0.05, 0, x + 0.05, y + 0.05, 0.75, 0.005)
    box(SMALL, "post_yellow", x - 0.26, y - 0.18, 0.72, x + 0.26, y + 0.18, 1.38, 0.05, segments=3)
    box(SMALL, "iron", x - 0.18, y + 0.178, 1.17, x + 0.18, y + 0.184, 1.21, 0.001)

    x, y = 5.2, -9.75
    tube(SMALL, "zinc", [(x, y, 0), (x, y, 2.75)], 0.03, 12)
    for normal in (1, -1):
        disc = lathe(SMALL, "sign_halt", [(0.23, 0), (0, 0.001)], (0, 0, 0), 32, "cap")
        for loop in disc.data.uv_layers[0].data:
            loop.uv = (0.5 + (loop.uv[0] - 0.5) * 2.05, 0.5 + (loop.uv[1] - 0.5) * 2.05)
        disc.data.transform(Matrix.Translation((x, y + 0.034 * normal, 2.52)) @ Matrix.Rotation(0 if normal > 0 else math.pi, 4, "Z") @ Matrix.Rotation(math.radians(-90), 4, "X") @ Matrix.Rotation(math.pi, 4, "Z"))
    x, y = -4.6, -9.75
    tube(SMALL, "zinc", [(x, y, 0), (x, y, 2.9)], 0.03, 12)
    sign(SMALL, "sign_street", (x + 0.5, y + 0.02, 2.72), (0, 1, 0), 0.92, 0.2, 0.02, "iron")
    for x, y in ((6.4, -9.62), (-3.6, -9.62)):
        lathe(SMALL, "bin_orange", [(0, 0.62), (0.17, 0.62), (0.19, 0.66), (0.20, 1.08), (0.19, 1.10), (0.17, 1.10), (0.16, 0.70)], (x, y, 0), 24)
    for i in range(9):
        x = -8.5 + i * 2.1
        lathe(SMALL, "iron", [(0, 0), (0.055, 0), (0.055, 0.78), (0.075, 0.80), (0.075, 0.84), (0.05, 0.90), (0, 0.92)], (x, -3.02, 0), 16)


def neglect():
    wall = FACADE_Y + 0.012
    for name, x, z, w in (("mera", 2.17, 1.35, 1.1), ("miete", 15.6, 3.25, 3.6), ("tag", 2.2, 2.3, 0.8), ("ork", 13.4, 2.65, 2.0), ("tag", 17.2, 1.7, 0.9), ("mera", -20.4, 1.2, 1.1),
                          ("tag", -7.55, 2.0, 0.8)):
        sign(SOLID, f"graffiti_{name}", (x, wall + 0.06, z), (0, 1, 0), w, w * 640 / 1400)
    sign(SMALL, "graffiti_tag", (7.9, -11.79, 0.62), (0, 1, 0), 0.75, 0.34)
    place("rollershutter_window_01", (16.0, FACADE_Y + 0.02, 0.1), 180, 1.0, SMALL)
    for x, y, turn, scale in ((-0.55, -2.92, 20, 1.0), (-0.95, -2.72, 140, 1.15), (-0.72, -2.38, 250, 0.9), (4.9, -11.8, 30, 1.2), (5.5, -11.9, 200, 1.0), (5.2, -11.45, 90, 0.95)):
        place("trashbag", (x, y, 0), turn, scale, SMALL)
    place("cardboard_box_01", (-0.35, -2.45, 0.0), 35, 1.0, SMALL)
    box(SMALL, "mattress", 5.7, -11.98, 0.0, 7.2, -11.80, 1.95, 0.04, rotate=(9, "X", (6.4, -11.8, 0)), segments=3)
    place("Television_01", (5.05, -2.75, 0.0), 195, 1.0, SMALL)
    sign(SMALL, "sign_free", (5.05, -2.50, 0.16), (0, 1, 0), 0.34, 0.2, 0.004, "bark")
    sign(SMALL, "sign_free", (6.45, -11.55, 1.2), (0, 1, 0), 0.55, 0.33, 0.004, "bark")
    local = np.random.default_rng(99)
    for _ in range(46):
        x, y = local.uniform(-6, 10), local.uniform(-3.1, -1.0)
        crumple = box(SMALL, ("paper_litter", "bark", "bin_orange")[local.integers(0, 3)], -0.035, -0.02, 0, 0.035, 0.02, 0.006, 0.002)
        crumple.data.transform(Matrix.Translation((x, y, 0.003)) @ Matrix.Rotation(local.uniform(0, TAU), 4, "Z") @ Matrix.Rotation(local.normal(0, 0.15), 4, "X") @ Matrix.Scale(local.uniform(0.4, 1.2), 4))


def houses():
    row = [(9.2, "stucco_cream", None, 2, ()), (8.4, "stucco_rose", "bakery", 3, ((0, 1), (1, 1))), (9.6, "stucco_ochre", "spaeti", 5, ((0, 1), (1, 1), (2, 1))),
           (8.8, "stucco_grey", "pharmacy", 8, ()), (9.0, "stucco_sage", "closed", 13, ((0, 2), (1, 2))), (9.0, "stucco_cream", "bakery", 21, ())]
    x = WEST
    for i, (width, plaster, shop, seed, balconies) in enumerate(row):
        building(Matrix.Translation((x, FACADE_Y + 0.05 * (i % 2), 0)), width, plaster, shop, seed, 4 if i % 3 else 3, balconies, -1 if i == 3 else 1)
        x += width
    building(Matrix.Translation((WEST + 0.3, -0.6, 0)) @ Matrix.Rotation(math.radians(-90), 4, "Z"), 11.8, "stucco_grey", None, 31)
    building(Matrix.Translation((EAST - 0.3, -12.4, 0)) @ Matrix.Rotation(math.radians(90), 4, "Z"), 11.8, "stucco_ochre", None, 37)


def shop_spill():
    for name, x, z, width, height, power in (("window_spill", 1.67, 1.6, 2.7, 1.6, 95), ("door_spill", 3.87, 1.2, 0.8, 2.0, 42)):
        light = bpy.data.lights.new(name, "AREA")
        light.shape, light.size, light.size_y = "RECTANGLE", width, height
        light.energy, light.color = power, (1.0, 0.80, 0.58)
        obj = bpy.data.objects.new(name, light)
        obj.location = (x, -0.21, z)
        obj.rotation_euler = (math.radians(-90), 0, 0)
        bpy.context.scene.collection.objects.link(obj)


def build():
    define_materials()
    ground()
    houses()
    furniture()
    neglect()
    shop_spill()
