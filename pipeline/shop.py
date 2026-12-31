import math

import bpy
import numpy as np
from mathutils import Matrix, Vector

import backroom
import wc
from kit import *

WIDTH, DEPTH, HEIGHT = 4.6, 7.4, 2.9
G, T = GENERATED, SOURCE / "textures"


def define_materials():
    mat("floor", diff=G / "floor_diff.jpg", nor=G / "floor_nor.jpg", rmap=G / "floor_rough.jpg", size=2.4)
    mat("walltile", diff=G / "walltile_diff.jpg", nor=G / "walltile_nor.jpg", rmap=G / "walltile_rough.jpg", size=1.2)
    mat("plaster", diff=T / "beige_wall_001_diff.jpg", nor=T / "beige_wall_001_nor.jpg", rmap=T / "beige_wall_001_rough.jpg", size=1.6)
    mat("ceiling", diff=G / "ceiling_diff.jpg", nor=G / "ceiling_nor.jpg", rough=0.95, size=0.625)
    mat("walnut", diff=T / "walnut_veneer_diff.jpg", nor=T / "walnut_veneer_nor.jpg", rmap=T / "walnut_veneer_rough.jpg", size=1.4)
    mat("oak", diff=T / "oak_veneer_01_diff.jpg", nor=T / "oak_veneer_01_nor.jpg", rmap=T / "oak_veneer_01_rough.jpg", size=1.2)
    mat("steel", diff=G / "steel_diff.jpg", nor=G / "steel_nor.jpg", rmap=G / "steel_rough.jpg", metal=1.0, size=0.9)
    mat("chrome", "#d8d8d6", 0.09, 1.0)
    mat("polished", "#e0dedb", 0.12, 1.0, nor=G / "polished_nor.jpg", rmap=G / "polished_rough.jpg", size=0.16)
    mat("tissue", "#f3f1ea", 0.95, nor=G / "tissue_nor.jpg", size=0.035)
    mat("granite", diff=G / "granite_diff.jpg", rmap=G / "granite_rough.jpg", size=0.5)
    mat("anthracite", "#33363a", 0.42, nor=G / "plastic_nor.jpg", size=0.3)
    mat("black", "#17181a", 0.45, nor=G / "plastic_nor.jpg", size=0.3)
    mat("rubber", "#1b1b1c", 0.92, nor=G / "plastic_nor.jpg", size=0.12)
    mat("white_paint", "#e4e2db", 0.38)
    mat("white_plastic", "#e9e8e3", 0.42)
    mat("door_paint", "#cfcdc4", 0.45, nor=G / "plastic_nor.jpg", size=0.5)
    mat("red_paint", "#b3141a", 0.28)
    mat("yellow", "#e0a81c", 0.5)
    mat("paper", "#eceae4", 0.95)
    mat("cardboard", "#a98256", 0.92, nor=G / "plastic_nor.jpg", size=0.4)
    mat("tin", "#c9c5bb", 0.3, 1.0)
    mat("ceramic", "#efece4", 0.12)
    mat("tea", "#7a2508", 0.08)
    mat("oil", "#a86d12", 0.06)
    mat("nazar_blue", "#0a2f9c", 0.08)
    mat("nazar_light", "#63b5e6", 0.08)
    mat("cord", "#c8b48a", 0.9)
    mat("veg", diff=G / "veg_diff.jpg", rough=0.38)
    mat("bread", diff=G / "bread_diff.jpg", nor=G / "bread_nor.jpg", rough=0.72, size=0.3)
    mat("crumb", diff=G / "crumb_diff.jpg", nor=G / "crumb_nor.jpg", rough=0.95, size=0.12)
    mat("board", diff=G / "board_diff.jpg", nor=G / "board_nor.jpg", rough=0.62, size=0.42)
    mat("oven_enamel", "#4a4641", 0.40, nor=G / "plastic_nor.jpg", size=0.25)
    mat("oven_stone", "#b59c78", 0.93, nor=G / "plastic_nor.jpg", size=0.12)
    mat("oven_element", "#ff7a34", emit=8.0)
    mat("foam", "#eeece6", 0.62, nor=G / "plastic_nor.jpg", nor_scale=0.6, size=0.05)
    mat("foam_print", diff=G / "foam_print.png", rough=0.62)
    mat("meat", diff=G / "meat_diff.jpg", nor=G / "meat_nor.jpg", rmap=G / "meat_rough.jpg")
    for name in ("garlic", "herb", "hot"):
        mat(f"sauce_{name}", diff=G / f"sauce_{name}_diff.jpg", nor=G / "sauce_nor.jpg", rough=0.16, size=0.16)
    for name in ("cola", "orange", "zitrone", "eistee"):
        mat(f"can_{name}", diff=G / f"can_{name}.png", nor=G / "can_nor.jpg", rough=0.24, metal=0.55)
    mat("can_ayran", diff=G / "can_ayran.png", rough=0.3)
    mat("can_metal", "#d3d4d3", 0.24, 1.0)
    for name in ("wasser", "spezi", "scharf", "kraeuter", "knoblauch", "pulbiber"):
        mat(f"label_{name}", diff=G / f"label_{name}.png", rough=0.5)
    mat("bottle_water", "#a9c9d6", 0.06)
    mat("bottle_brown", "#2c1206", 0.06)
    for name in ("sign_card", "sign_order", "sign_wc", "sign_private", "tag_soup", "allergens", "poster_istanbul",
                 "sign_extinguisher", "extinguisher_label"):
        mat(name, diff=G / f"{name}.png", rough=0.5)
    for i in range(3):
        mat(f"menu_{i}", diff=G / f"menu_{i}.png", emit=1.25)
    mat("fridge_header", diff=G / "fridge_header.png", emit=1.4)
    mat("sign_exit", diff=G / "sign_exit.png", emit=1.6)
    mat("tv_screen", diff=G / "tv.png", emit=1.15)
    mat("register_screen", diff=G / "register.png", emit=1.1)
    mat("burner", diff=G / "burner.png", emit=7.5)
    mat("led_panel", "#fff0dc", emit=15.0)
    mat("led_cool", "#e6f0ff", emit=9.0)
    mat("led_warm", "#ffd9a0", emit=9.0)
    mat("neon", "#ff2a1c", emit=5.0)
    mat("indicator", "#ff5a14", emit=5.0)
    mat("window_lettering", diff=G / "window_lettering.png", rough=0.6, alpha=True)
    mat("door_lettering", diff=G / "door_lettering.png", rough=0.6, alpha=True)
    mat("glass", "#ffffff", 0.02)


def wall_with_openings(material, origin, u_axis, length, z0, z1, openings, group="shell"):
    us = sorted({0, length, *[o[0] for o in openings], *[o[1] for o in openings]})
    zs = sorted({z0, z1, *[min(max(o[2], z0), z1) for o in openings], *[min(max(o[3], z0), z1) for o in openings]})
    for u0, u1 in zip(us, us[1:]):
        for w0, w1 in zip(zs, zs[1:]):
            middle = ((u0 + u1) / 2, (w0 + w1) / 2)
            if any(o[0] < middle[0] < o[1] and o[2] < middle[1] < o[3] for o in openings):
                continue
            start = Vector(origin) + Vector(u_axis) * u0 + Vector((0, 0, w0))
            grid_quad(group, material, start, u_axis, (0, 0, 1), u1 - u0, w1 - w0, 0.6)


WINDOW = (0.25, 3.1, 0.78, 2.45)
DOOR = (3.35, 4.4, 0.0, 2.45)


def room():
    grid_quad("shell", "floor", (0, 0, 0), (1, 0, 0), (0, 1, 0), WIDTH, DEPTH, 0.6)
    front = [(WIDTH - DOOR[1], WIDTH - DOOR[0], DOOR[2], DOOR[3]), (WIDTH - WINDOW[1], WIDTH - WINDOW[0], WINDOW[2], WINDOW[3])]
    wall_with_openings("plaster", (WIDTH, 0, 0), (-1, 0, 0), WIDTH, 0, HEIGHT, front)
    wall_with_openings("walltile", (0, 0, 0), (0, 1, 0), DEPTH, 0, 2.1, [(5.78, 6.60, 0, 2.05)])
    wall_with_openings("plaster", (0, 0, 0), (0, 1, 0), DEPTH, 2.1, HEIGHT, [])
    wall_with_openings("walltile", (0, DEPTH, 0), (1, 0, 0), WIDTH, 0, 2.1, [(1.7, 2.55, 0, 2.05)])
    wall_with_openings("plaster", (0, DEPTH, 0), (1, 0, 0), WIDTH, 2.1, HEIGHT, [])
    wall_with_openings("plaster", (WIDTH, DEPTH, 0), (0, -1, 0), DEPTH, 0, HEIGHT, [])
    box("shell", "steel", 0, 0, 2.095, 0.008, DEPTH, 2.108, 0.001)

    panel = 0.905
    for i in range(8):
        y0 = 0.06 + i * (panel + 0.004)
        box("fix", "walnut", WIDTH - 0.018, y0, 0.09, WIDTH, min(y0 + panel, 6.6), 1.06, 0.002)
        if y0 + panel >= 6.6:
            break
    box("fix", "walnut", WIDTH - 0.034, 0.06, 1.06, WIDTH, 6.6, 1.085, 0.003, grain="h")
    box("fix", "anthracite", WIDTH - 0.022, 0.06, 0, WIDTH, 6.6, 0.09, 0.002)
    for x0, x1 in ((0.0, 3.3),):
        box("fix", "anthracite", x0, 0, 0, x1, 0.012, 0.08, 0.002)

    left, right, bottom, top = WINDOW
    reveal = 0.22
    for args in [((left, -reveal, bottom), (0, 1, 0), (0, 0, 1), reveal, top - bottom), ((right, 0, bottom), (0, -1, 0), (0, 0, 1), reveal, top - bottom),
                 ((left, 0, top), (0, -1, 0), (1, 0, 0), reveal, right - left), ((DOOR[0], -reveal, 0), (0, 1, 0), (0, 0, 1), reveal, DOOR[3]),
                 ((DOOR[1], 0, 0), (0, -1, 0), (0, 0, 1), reveal, DOOR[3]), ((DOOR[0], 0, DOOR[3]), (0, -1, 0), (1, 0, 0), reveal, DOOR[1] - DOOR[0])]:
        grid_quad("shell", "plaster", *args)
    box("fix", "granite", left - 0.03, -reveal, bottom - 0.03, right + 0.03, 0.09, bottom, 0.004)
    grid_quad("shell", "granite", (DOOR[0], -reveal, 0), (1, 0, 0), (0, 1, 0), DOOR[1] - DOOR[0], reveal)

    frame = "anthracite"
    y0, y1 = -0.15, -0.08
    for a in [(left, bottom, left + 0.06, top), (right - 0.06, bottom, right, top), (left + 0.06, bottom, right - 0.06, bottom + 0.06),
              (left + 0.06, top - 0.06, right - 0.06, top), (1.65, bottom + 0.06, 1.71, top - 0.06)]:
        box("fix", frame, a[0], y0, a[1], a[2], y1, a[3], 0.004)
    for x0, x1 in ((left + 0.06, 1.65), (1.71, right - 0.06)):
        pane(x0, bottom + 0.06, x1, top - 0.06, -0.115)
    d0, d1 = DOOR[0], DOOR[1]
    for a in [(d0, 0, d0 + 0.05, top), (d1 - 0.05, 0, d1, top), (d0 + 0.05, top - 0.05, d1 - 0.05, top), (d0 + 0.05, 2.1, d1 - 0.05, 2.15)]:
        box("fix", frame, a[0], y0 - 0.01, a[1], a[2], y1 + 0.01, a[3], 0.004)
    for a in [(d0 + 0.055, 0.012, d0 + 0.135, 2.095), (d1 - 0.135, 0.012, d1 - 0.055, 2.095), (d0 + 0.135, 0.012, d1 - 0.135, 0.16),
              (d0 + 0.135, 2.0, d1 - 0.135, 2.095)]:
        box("fix", frame, a[0], y0 + 0.01, a[1], a[2], y1 + 0.005, a[3], 0.005)
    pane(d0 + 0.135, 0.16, d1 - 0.135, 2.0, -0.115)
    pane(d0 + 0.05, 2.15, d1 - 0.05, top - 0.05, -0.115)
    handle_x = d0 + 0.095
    tube("fix", "chrome", [(handle_x, -0.03, 0.75), (handle_x, -0.03, 1.45)], 0.014, 16)
    for z in (0.82, 1.38):
        tube("fix", "chrome", [(handle_x, -0.08, z), (handle_x, -0.03, z)], 0.009)
    box("fix", "steel", d0 + 0.2, -0.11, 2.02, d0 + 0.55, -0.045, 2.075, 0.004)
    block(-1, -1, WIDTH + 1, 0.0)
    wc.footprint()
    backroom.footprint()
    block(WIDTH, -1, WIDTH + 1, DEPTH + 1)

    sign("glass", "window_lettering", (1.95, -0.122, 1.95), (0, -1, 0), 2.0, 0.625)
    sign("glass", "door_lettering", ((d0 + d1) / 2, -0.122, 1.45), (0, -1, 0), 0.6, 0.6)
    box("fix", "rubber", 3.4, 0.12, 0, 4.35, 0.82, 0.012, 0.004)


def pane(x0, z0, x1, z1, y):
    quad("glass", "glass", [(x1, y, z0), (x0, y, z0), (x0, y, z1), (x1, y, z1)])


PANELS = [(1, 2), (1, 6), (1, 10), (4, 1), (4, 4), (4, 7), (4, 10)]


def ceiling():
    cell = 0.625
    z = HEIGHT - 0.012
    offset_x, offset_y = 0.11, 0.26
    lines_x = [offset_x + i * cell for i in range(8)]
    lines_y = [offset_y + j * cell for j in range(12)]
    xs, ys = [0, *lines_x, WIDTH], [0, *lines_y, DEPTH]
    lit = {(i + 1, j + 1) for i, j in PANELS}
    for i, (x0, x1) in enumerate(zip(xs, xs[1:])):
        for j, (y0, y1) in enumerate(zip(ys, ys[1:])):
            if (i, j) in lit:
                box("fix", "white_paint", x0 + 0.012, y0 + 0.012, z - 0.004, x1 - 0.012, y1 - 0.012, z + 0.01, 0.001)
                quad("emit", "led_panel", [(x0 + 0.028, y1 - 0.028, z - 0.005), (x1 - 0.028, y1 - 0.028, z - 0.005),
                                           (x1 - 0.028, y0 + 0.028, z - 0.005), (x0 + 0.028, y0 + 0.028, z - 0.005)])
                continue
            uv = lambda x, y: ((x - offset_x) / cell + i * 0.37, (y - offset_y) / cell + j * 0.61)
            corners = [(x0, y1), (x1, y1), (x1, y0), (x0, y0)]
            quad("shell", "ceiling", [(x, y, z) for x, y in corners], [uv(x, y) for x, y in corners])
    for x in lines_x:
        box("shell", "white_paint", x - 0.012, 0, z - 0.007, x + 0.012, DEPTH, z + 0.01, 0.0015)
    for y in lines_y:
        box("shell", "white_paint", 0, y - 0.012, z - 0.0065, WIDTH, y + 0.012, z + 0.01, 0.0015)
    for a in [(0, 0, 0.02, DEPTH), (WIDTH - 0.02, 0, WIDTH, DEPTH), (0, 0, WIDTH, 0.02), (0, DEPTH - 0.02, WIDTH, DEPTH)]:
        box("shell", "white_paint", a[0], a[1], z - 0.0075, a[2], a[3], z + 0.01, 0.001)
    x, y = offset_x + 3.5 * cell, offset_y + 4.5 * cell
    lathe("fix", "white_plastic", [(0, -0.045), (0.03, -0.045), (0.045, -0.035), (0.05, -0.012), (0.055, 0)], (x, y, z), 28)
    x0, y0 = lines_x[3], lines_y[8]
    for k in range(9):
        box("fix", "white_paint", x0 + 0.05, y0 + 0.06 + k * 0.058, z - 0.012, x0 + cell - 0.05, y0 + 0.09 + k * 0.058, z - 0.004, 0.001,
            rotate=(28, "X"))


MEAT_TILE, MEAT_TILES_AROUND = 0.719, 2


def meat_profile(top, middle, bottom, height):
    t = np.linspace(0, 1, 140)
    radius = np.interp(t, [0, 0.06, 0.5, 0.88, 1], [bottom * 0.93, bottom, middle, top, top * 0.92])
    radius *= np.minimum(1, 0.72 + 5 * np.minimum(t, 1 - t)) ** 0.6
    return t * height, radius


def doner(name, group, center, top, middle, bottom, height, facets, seed):
    local = np.random.default_rng(seed)
    z, radius = meat_profile(top, middle, bottom, height)
    relief = np.load(GENERATED / "meat_height.npy")
    columns, rows = 300, 400
    turned, raised = local.random(2)
    heights = np.interp(np.linspace(0, 1, rows + 1), z / height, radius)
    angles = np.arange(columns + 1) / columns * TAU
    cuts = local.uniform(0, TAU, facets)
    depth = local.uniform(0.90, 0.985, facets)
    vertical = np.linspace(0, 1, rows + 1)
    vertices = []
    for j in range(rows + 1):
        cut = np.full(columns + 1, 1.035)
        for a, d in zip(cuts, depth):
            c = np.cos(angles - a - 0.12 * math.sin(vertical[j] * 5 + a))
            cut = np.where(c > 0.2, np.minimum(cut, d / np.maximum(c, 0.2)), cut)
        across = np.arange(columns + 1) / columns * MEAT_TILES_AROUND + turned
        row = relief[int((1 - vertical[j] * height / MEAT_TILE - raised) % 1 * len(relief)), (across * relief.shape[1]).astype(int) % relief.shape[1]]
        r = heights[j] * cut + row * 1.5 * min(1, heights[j] / 0.08)
        zed = vertical[j] * height
        vertices += [(r[i] * math.cos(angles[i]), r[i] * math.sin(angles[i]), zed) for i in range(columns + 1)]
    stride = columns + 1
    faces, uvs = [], []
    for j in range(rows):
        for i in range(columns):
            a = j * stride + i
            faces.append((a, a + 1, a + stride + 1, a + stride))
            u0, u1 = (k / columns * MEAT_TILES_AROUND + turned for k in (i, i + 1))
            v0, v1 = (vertical[k] * height / MEAT_TILE + raised for k in (j, j + 1))
            uvs += [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    vertices += [(0, 0, 0), (0, 0, height)]
    for i in range(columns):
        faces += [(len(vertices) - 2, i + 1, i), (len(vertices) - 1, rows * stride + i, rows * stride + i + 1)]
        uvs += [(0.5, 0.0), (i / columns, 0.03), (i / columns, 0.0), (0.5, 0.7), (i / columns, 0.66), (i / columns, 0.66)]
    mesh = make_mesh(vertices, faces, uvs, True)
    mesh.name = name
    obj = add(group, mesh, "meat")
    obj.name = name
    obj.location = center

    proxy_vertices, proxy_faces, proxy_uvs = [], [], []
    n, m = 48, 24
    for j in range(m + 1):
        r = np.interp(j / m, z / height, radius)
        proxy_vertices += [(r * math.cos(TAU * i / n), r * math.sin(TAU * i / n), j / m * height) for i in range(n + 1)]
    for j in range(m):
        for i in range(n):
            a = j * (n + 1) + i
            proxy_faces.append((a, a + 1, a + n + 2, a + n + 1))
            proxy_uvs += [(i / n, j / m), ((i + 1) / n, j / m), ((i + 1) / n, (j + 1) / m), (i / n, (j + 1) / m)]
    proxy = add("proxy", make_mesh(proxy_vertices, proxy_faces, proxy_uvs, True), "meat")
    proxy.name = f"{name}_proxy"
    proxy.location = center


def grill(name, y, sizes, facets, seed, base=0.905):
    x0 = 0.05
    box("fix", "steel", x0, y - 0.27, base, x0 + 0.10, y + 0.27, 1.93, 0.004)
    box("fix", "steel", x0, y - 0.29, base, 0.66, y + 0.29, base + 0.05, 0.004)
    box("fix", "steel", x0 + 0.08, y - 0.26, base + 0.05, 0.64, y - 0.255, base + 0.075, 0.001)
    box("fix", "steel", x0 + 0.08, y + 0.255, base + 0.05, 0.64, y + 0.26, base + 0.075, 0.001)
    box("fix", "steel", 0.635, y - 0.26, base + 0.05, 0.64, y + 0.26, base + 0.075, 0.001)
    for side in (-1, 1):
        box("fix", "steel", x0 + 0.10, y + side * 0.262 - 0.004, base + 0.09, x0 + 0.26, y + side * 0.262 + 0.004, 1.86, 0.001,
            rotate=(side * -24, "Z", (x0 + 0.10, y + side * 0.262, 1.3)))
    front = x0 + 0.101
    for row in range(4):
        z = base + 0.115 + row * 0.215
        box("fix", "black", front - 0.004, y - 0.215, z - 0.008, front + 0.006, y + 0.215, z + 0.198, 0.002)
        for column in (-1, 1):
            quad("emit", "burner", [(front + 0.007, y + column * 0.105 - 0.095, z), (front + 0.007, y + column * 0.105 + 0.095, z),
                                    (front + 0.007, y + column * 0.105 + 0.095, z + 0.19), (front + 0.007, y + column * 0.105 - 0.095, z + 0.19)])
        for wire in range(5):
            tube("fix", "tin", [(front + 0.018, y - 0.21, z + 0.02 + wire * 0.038), (front + 0.018, y + 0.21, z + 0.02 + wire * 0.038)], 0.0016, 6)
    axis = 0.40
    box("fix", "steel", x0, y - 0.10, 1.93, axis + 0.09, y + 0.10, 1.96, 0.004)
    box("fix", "steel", axis - 0.07, y - 0.08, 1.96, axis + 0.07, y + 0.08, 2.05, 0.006)
    tube("fix", "chrome", [(axis, y, base + 0.05), (axis, y, 1.95)], 0.0075, 12)
    lathe("fix", "steel", [(0, 0), (0.15, 0), (0.155, 0.004), (0.155, 0.016), (0.147, 0.016), (0.145, 0.006), (0, 0.006)], (axis, y, base + 0.085), 40, "metric")
    for k in range(4):
        cylinder("fix", "black", (0.66, y - 0.18 + k * 0.12, base + 0.025), 0.016, 0.02, 20, axis="x")
    box("emit", "indicator", 0.659, y + 0.245, base + 0.02, 0.662, y + 0.255, base + 0.03, 0)
    doner(name, name, (axis, y, base + 0.105), *sizes, facets, seed)


def back_counter():
    y0, y1 = 0.42, 5.35
    box("fix", "steel", 0.0, y0, 0.86, 0.70, y1, 0.905, 0.004)
    box("fix", "steel", 0.0, y0, 0.905, 0.012, y1, 1.0, 0.002)
    box("fix", "anthracite", 0.05, y0 + 0.02, 0.0, 0.60, y1 - 0.02, 0.10, 0.002)
    count = 8
    width = (y1 - y0) / count
    for i in range(count):
        a, b = y0 + i * width + 0.004, y0 + (i + 1) * width - 0.004
        box("fix", "steel", 0.02, a, 0.10, 0.655, b, 0.858, 0.002)
        if i in (2, 5):
            for k in range(3):
                box("fix", "steel", 0.655, a + 0.006, 0.112 + k * 0.248, 0.672, b - 0.006, 0.352 + k * 0.248, 0.003)
                box("fix", "chrome", 0.672, a + 0.08, 0.31 + k * 0.248, 0.69, b - 0.08, 0.322 + k * 0.248, 0.003)
        else:
            box("fix", "steel", 0.655, a + 0.006, 0.112, 0.672, b - 0.006, 0.848, 0.003)
            box("fix", "chrome", 0.672, b - 0.045, 0.62, 0.69, b - 0.033, 0.80, 0.003)
    block(0, y0, 0.70, y1)

    grill("spit_kalb", 0.95, (0.195, 0.185, 0.105, 0.72), 9, 5)
    grill("spit_haehnchen", 1.66, (0.165, 0.130, 0.085, 0.66), 12, 9)

    hood_top, y_a, y_b = 2.62, 0.55, 3.95
    corners = [(0, 2.12), (0.86, 2.12), (0.86, 2.20), (0.36, hood_top), (0, hood_top)]
    for (xa, za), (xb, zb) in zip(corners[1:], corners[2:]):
        grid_quad("fix", "steel", (xa, y_b, za), (0, -1, 0), Vector((xb - xa, 0, zb - za)).normalized(), y_b - y_a, math.dist((xa, za), (xb, zb)), 1)
        grid_quad("fix", "steel", (xb - 0.002, y_b, zb - 0.002), (0, -1, 0), Vector((xa - xb, 0, za - zb)).normalized(), y_b - y_a, math.dist((xa, za), (xb, zb)), 1)
    for y, order in ((y_a, 1), (y_b, -1)):
        points = [(x, y, z) for x, z in corners]
        for shift, flip in ((0, 1), (0.002 * order, -1)):
            face = tuple(range(5))[::order * flip * -1]
            mesh = make_mesh([(p[0], p[1] + shift, p[2]) for p in points], [face], [(points[i][0] / 0.9, points[i][2] / 0.9) for i in face])
            add("fix", mesh, "steel")
    box("fix", "steel", 0.20, 0.75, 2.62, 0.55, 1.1, HEIGHT - 0.012, 0.002)
    for i in range(7):
        a = y_a + 0.03 + i * 0.48
        for k in range(11):
            box("fix", "steel", 0.09, a + 0.012 + k * 0.042, 2.20, 0.80, a + 0.036 + k * 0.042, 2.212, 0.001)
    for y in (1.3, 2.9):
        box("emit", "led_panel", 0.38, y - 0.3, 2.185, 0.46, y + 0.3, 2.196, 0)

    oven(2.36)
    box("vtx", "board", 0.20, 3.50, 0.909, 0.60, 3.90, 0.935, 0.004, segments=2)
    for x in (0.23, 0.57):
        for yy in (3.53, 3.87):
            cylinder("vtx", "rubber", (x, yy, 0.905), 0.010, 0.005, 14, 0.001)

    y = 3.05
    box("fix", "steel", 0.06, y - 0.30, 0.906, 0.66, y + 0.30, 0.93, 0.004)
    box("fix", "steel", 0.04, y - 0.30, 0.92, 0.14, y + 0.30, 1.16, 0.006)
    for side in (-1, 1):
        cy = y + side * 0.145
        quad("fix", "oil", [(0.17, cy - 0.11, 0.934), (0.62, cy - 0.11, 0.934), (0.62, cy + 0.11, 0.934), (0.17, cy + 0.11, 0.934)])
        for a in [(0.155, cy - 0.125, 0.17, cy + 0.125), (0.62, cy - 0.125, 0.635, cy + 0.125), (0.17, cy - 0.125, 0.62, cy - 0.11), (0.17, cy + 0.11, 0.62, cy + 0.125)]:
            box("fix", "steel", a[0], a[1], 0.92, a[2], a[3], 0.952, 0.003)
        z0 = 1.04 if side > 0 else 0.872
        for ring in range(6):
            z = z0 + ring * 0.018
            tube("fix", "chrome", [(0.20, cy - 0.085, z), (0.50, cy - 0.085, z), (0.50, cy + 0.085, z), (0.20, cy + 0.085, z), (0.20, cy - 0.085, z)], 0.0014, 5)
        for k in range(15):
            x = 0.20 + k * 0.30 / 14
            tube("fix", "chrome", [(x, cy - 0.085, z0 + 0.09), (x, cy - 0.085, z0), (x, cy + 0.085, z0), (x, cy + 0.085, z0 + 0.09)], 0.0010, 4)
        tube("fix", "chrome", rounded_path([(0.50, cy, z0 + 0.09), (0.56, cy, z0 + 0.12), (0.74, cy, z0 + 0.15)], 0.02), 0.006, 10)
        tube("fix", "black", [(0.62, cy, z0 + 0.13), (0.76, cy, z0 + 0.153)], 0.012, 12)
        if side > 0:
            shreds("vtx", "fries", (0.35, cy, z0 + 0.008), (0.135, 0.075), 0.055, 230, 0.075, 0.0085, 0.0085, 0.25, pitch=0.4, fill=False)
            shreds("vtx", "fries", (0.35, cy, z0 + 0.006), (0.135, 0.075), 0.012, 130, 0.075, 0.0085, 0.0085, 0.25, pitch=0.12, fill=False)
        else:
            shreds("vtx", "fries", (0.35, cy, 0.9345), (0.140, 0.080), 0.002, 55, 0.070, 0.0085, 0.0085, 0.25, pitch=0.10, fill=False)
        cylinder("fix", "black", (0.14, cy, 1.08), 0.02, 0.02, 20, axis="x")
        box("emit", "indicator", 0.141, cy + 0.05, 1.075, 0.143, cy + 0.062, 1.085, 0)

    y = 4.30
    box("fix", "steel", 0.13, y - 0.24, 0.906, 0.60, y + 0.24, 0.910, 0.001)
    for a in [(0.15, y - 0.22, 0.17, y + 0.22), (0.56, y - 0.22, 0.58, y + 0.22), (0.15, y - 0.22, 0.58, y - 0.20), (0.15, y + 0.20, 0.58, y + 0.22)]:
        box("fix", "steel", a[0], a[1], 0.906, a[2], a[3], 0.925, 0.003)
    quad("fix", "black", [(0.17, y - 0.2, 0.9115), (0.56, y - 0.2, 0.9115), (0.56, y + 0.2, 0.9115), (0.17, y + 0.2, 0.9115)])
    cylinder("fix", "chrome", (0.09, y, 0.905), 0.026, 0.05, 24)
    tube("fix", "chrome", rounded_path([(0.09, y, 0.94), (0.09, y, 1.24), (0.32, y, 1.24), (0.32, y, 1.13)], 0.08, 10), 0.011, 14)
    tube("fix", "chrome", [(0.09, y, 0.955), (0.13, y + 0.07, 0.985)], 0.006, 10)
    with prop("bottle", 0.8):
        place("multi_cleaner_bottle", (0.12, 4.66, 0.905), 70)
    with prop("wood", 1.3):
        place("wooden_cutting_board", (0.36, 4.98, 0.905), 90, 1.0)
    for x, dy, turn in ((0.30, 4.92, 20), (0.40, 5.0, 130)):
        with prop("onion", 0.15):
            place("yellow_onion", (x, dy, 0.945), turn)
    with prop("lemon", 0.1):
        place("lemon", (0.33, 5.07, 0.985), 20, 1.0, tilt=(80, "X"))
    with prop("knife", 0.18):
        knife((0.47, 4.88, 0.952), 80)

    box("fix", "steel", 0.0, 4.15, 1.50, 0.28, 5.35, 1.52, 0.003)
    for y in (4.25, 5.25):
        box("fix", "steel", 0.0, y - 0.01, 1.36, 0.24, y + 0.01, 1.50, 0.002)
    for i in range(5):
        cup_stack((0.09, 4.26 + i * 0.10, 1.52), 6 + (i * 3) % 5)
    for i in range(3):
        takeaway_boxes((0.13, 4.86 + i * 0.17, 1.52), 5 - i)
    tube("fix", "chrome", [(0.03, 3.45, 1.56), (0.03, 4.02, 1.56)], 0.006, 10)
    for i, size in enumerate((0.05, 0.042, 0.05)):
        hanging_ladle((0.045, 3.56 + i * 0.17, 1.56), size)


def oven(y):
    """A countertop stone oven with its door shut; the door is a separate part hinged along its lower edge at x 0.565, z 0.955."""
    half, x0, x1 = 0.215, 0.05, 0.558
    inner, back, low, high = 0.196, 0.105, 0.968, 1.196
    for x in (0.10, 0.51):
        for side in (-1, 1):
            cylinder("fix", "rubber", (x, y + side * 0.18, 0.905), 0.018, 0.022, 20)
    box("fix", "steel", x0, y - half, 0.925, x1, y + half, low - 0.004, 0.004, segments=2)
    box("fix", "steel", x0, y - half, high + 0.004, x1, y + half, 1.286, 0.006, segments=3)
    box("fix", "steel", x0, y - half, low - 0.006, back - 0.004, y + half, high + 0.006, 0.003)
    for side in (-1, 1):
        lo, hi = sorted((y + side * (inner + 0.004), y + side * half))
        box("fix", "steel", x0, lo, low - 0.006, x1, hi, high + 0.006, 0.003)
    a, b = y - inner, y + inner
    grid_quad("fix", "oven_enamel", (back, a, low), (0, 1, 0), (0, 0, 1), 2 * inner, high - low, 0.05)
    grid_quad("fix", "oven_enamel", (x1, a, low), (-1, 0, 0), (0, 0, 1), x1 - back, high - low, 0.05)
    grid_quad("fix", "oven_enamel", (back, b, low), (1, 0, 0), (0, 0, 1), x1 - back, high - low, 0.05)
    grid_quad("fix", "oven_enamel", (back, b, high), (1, 0, 0), (0, -1, 0), x1 - back, 2 * inner, 0.05)
    grid_quad("fix", "oven_enamel", (back, a, low), (1, 0, 0), (0, 1, 0), x1 - back, 2 * inner, 0.05)
    box("fix", "oven_stone", back + 0.006, a + 0.003, low, x1 - 0.022, b - 0.003, 0.985, 0.002)
    for i in range(3):
        x = 0.18 + i * 0.14
        tube("emit", "oven_element", [(x, a + 0.002, 1.180), (x, b - 0.002, 1.180)], 0.0045, 10)
        for side in (-1, 1):
            cylinder("fix", "ceramic", (x, y + side * (inner - 0.008) - 0.008, 1.180), 0.008, 0.016, 14, axis="y")
    for k, dy in enumerate((0.055, 0.150)):
        cylinder("fix", "black", (x1, y + dy, 1.244), 0.021, 0.021, 28, axis="x")
        mark = box("fix", "white_plastic", x1 + 0.0205, y + dy - 0.001, 1.248, x1 + 0.0220, y + dy + 0.001, 1.262, 0)
        turn = Matrix.Translation((0, y + dy, 1.244)) @ Matrix.Rotation(math.radians(-50 + 110 * k), 4, "X") @ Matrix.Translation((0, -y - dy, -1.244))
        mark.data.transform(turn)
    cylinder("fix", "black", (x1, y - 0.020, 1.244), 0.008, 0.003, 20, axis="x")
    for k in range(7):
        box("fix", "black", x1 - 0.001, y - 0.185 + k * 0.017, 1.226, x1 + 0.0006, y - 0.177 + k * 0.017, 1.262, 0)

    d0, d1, bottom, top, rail = 0.561, 0.583, 0.957, 1.203, 0.030
    for part in [(y - half, bottom, y + half, bottom + rail), (y - half, top - rail - 0.012, y + half, top),
                 (y - half, bottom + rail, y - half + rail, top - rail - 0.012), (y + half - rail, bottom + rail, y + half, top - rail - 0.012)]:
        box("ovendoor", "steel", d0, part[0], part[1], d1, part[2], part[3], 0.0015)
    for side in (-1, 1):
        tube("ovendoor", "chrome", [(d1 - 0.002, y + side * 0.150, 1.182), (0.614, y + side * 0.150, 1.182)], 0.0055, 12)
    tube("ovendoor", "chrome", [(0.614, y - 0.172, 1.182), (0.614, y + 0.172, 1.182)], 0.0085, 18)
    a, b, c, d = y - half + rail - 0.002, y + half - rail + 0.002, bottom + rail - 0.002, top - rail - 0.010
    quad("ovenglass", "glass", [(0.574, a, c), (0.574, b, c), (0.574, b, d), (0.574, a, d)])


def knife(position, turn, length=0.30):
    x, y, z = position
    blade = [(0, 0, 0), (length, 0, 0.0), (length * 0.97, 0.012, 0), (length * 0.8, 0.027, 0), (0, 0.032, 0)]
    top = [(a, b, 0.0016) for a, b, _ in blade]
    faces = [(4, 3, 2, 1, 0), (5, 6, 7, 8, 9)] + [(i, (i + 1) % 5, 5 + (i + 1) % 5, 5 + i) for i in range(5)]
    mesh = make_mesh(blade + top, faces, [(0, 0)] * (10 + 20))
    move = Matrix.Translation(position) @ Matrix.Rotation(math.radians(turn), 4, "Z")
    mesh.transform(move)
    add("vtx", mesh, "chrome")
    handle = box("vtx", "black", -0.125, 0.002, -0.007, 0.002, 0.030, 0.011, 0.005, segments=2)
    handle.data.transform(move)


def hanging_ladle(position, r):
    x, y, z = position
    tube("vtx", "chrome", rounded_path([(x - 0.012, y, z + 0.01), (x + 0.004, y, z + 0.006), (x + 0.012, y, z - 0.30)], 0.006), 0.004, 8)
    lathe("vtx", "chrome", [(0, -r), (r * 0.6, -r * 0.8), (r, -r * 0.15), (r, 0), (r * 0.95, 0), (r * 0.9, -r * 0.2), (r * 0.5, -r * 0.72), (0, -r * 0.9)], (x + 0.012 + r, y, z - 0.29), 24)


def cup_stack(position, count):
    x, y, z = position
    with prop("cups", 0.06):
        for i in range(count):
            lathe("vtx", "paper", [(0, 0), (0.028, 0), (0.040, 0.092), (0.0425, 0.092), (0.0425, 0.096), (0.038, 0.096)], (x, y, z + i * 0.011), 20)


FOAM_BOX = [(0, 0.056, 0.052), (0.002, 0.060, 0.056), (0.027, 0.071, 0.066), (0.0285, 0.0765, 0.0715), (0.0302, 0.0768, 0.0718), (0.0306, 0.0752, 0.0702), (0.0310, 0.0768, 0.0718),
            (0.0328, 0.0765, 0.0715), (0.0340, 0.071, 0.066), (0.0560, 0.062, 0.057), (0.0585, 0.058, 0.053), (0.0585, 0.047, 0.042), (0.0565, 0.045, 0.040), (0.0565, 0.0005, 0.0005)]


def takeaway_boxes(position, count):
    """Hinged foam boxes, shut and stacked by someone in a hurry."""
    x, y, z = position
    for i in range(max(2, round(count * 0.036 / 0.0585))):
        matrix = Matrix.Translation((x + rng.normal(0, 0.003), y + rng.normal(0, 0.003), z + i * 0.0570)) @ Matrix.Rotation(rng.normal(0, 0.045), 4, "Z")
        with prop("foam", 0.03):
            parts = [wc.closed_loft("vtx", "foam", [[(px, py, level) for px, py in superellipse(0, 0, a, b, 7, 44) + [(a, 0)]] for level, a, b in FOAM_BOX])]
            for side in (-1, 1):
                parts.append(box("vtx", "foam", side * 0.0765 - 0.007, -0.014, 0.0285, side * 0.0765 + 0.007, 0.014, 0.0335, 0.002))
                slope = [(side * 0.0716, -side * 0.032, 0.0352), (side * 0.0716, side * 0.032, 0.0352), (side * 0.0636, side * 0.032, 0.0548), (side * 0.0636, -side * 0.032, 0.0548)]
                parts.append(quad("vtx", "foam_print", slope, ((0, 0.18), (1, 0.18), (1, 0.82), (0, 0.82))))
            parts.append(sign("vtx", "foam_print", (0, 0, 0.0568), (0, 0, 1), 0.074, 0.037))
            for part in parts:
                part.data.transform(matrix)


def squeeze_bottle(position, label, cap):
    with prop("squeeze", 0.35):
        x, y, z = position
        lathe("vtx", "white_plastic", [(0, 0), (0.030, 0), (0.033, 0.004), (0.033, 0.034)], position, 24)
        lathe("vtx", label, [(0.0335, 0.034), (0.0335, 0.114)], position, 24)
        lathe("vtx", "white_plastic", [(0.033, 0.114), (0.033, 0.15), (0.026, 0.165)], position, 24)
        lathe("vtx", cap, [(0.029, 0.163), (0.029, 0.180), (0.012, 0.188), (0.005, 0.225), (0.003, 0.225), (0, 0.222)], position, 20)


def serving_counter():
    x0, x1 = 1.45, 2.20
    y0, y1 = 0.80, 5.10
    vit0, vit1 = 1.90, 3.84
    box("fix", "anthracite", x0 + 0.05, y0 + 0.03, 0, x1 - 0.06, y1 - 0.03, 0.10, 0.002)
    count = 6
    width = (y1 - y0) / count
    for i in range(count):
        a, b = y0 + i * width + 0.003, y0 + (i + 1) * width - 0.003
        box("fix", "oak", x1 - 0.03, a, 0.10, x1 - 0.008, b, 0.80, 0.002)
        box("fix", "steel", x0, a, 0.10, x0 + 0.02, b, 0.80, 0.002)
        box("fix", "chrome", x0 - 0.016, a + 0.1, 0.70, x0, b - 0.1, 0.712, 0.003)
    box("fix", "steel", x1 - 0.012, y0, 0.10, x1 - 0.003, y1, 0.20, 0.001)
    for y, flip in ((y0, 0), (y1 - 0.022, 0)):
        box("fix", "oak", x0, y, 0.10, x1 - 0.008, y + 0.022, 0.80, 0.002)
    box("fix", "steel", x0, y0, 0.80, x1 - 0.03, y1, 0.83, 0.002)
    box("emit", "led_warm", x1 - 0.028, y0 + 0.02, 0.803, x1 - 0.020, y1 - 0.02, 0.811, 0)
    for a, b in ((y0 - 0.02, vit0), (vit1, y1 + 0.02)):
        box("fix", "granite", x0 - 0.02, a, 0.88, x1 + 0.03, b, 0.92, 0.005, segments=2)
        box("fix", "steel", x0, max(a, y0), 0.83, x1 - 0.01, min(b, y1), 0.88, 0.002)
    block(x0 - 0.02, y0 - 0.02, x1 + 0.03, y1 + 0.02)

    box("fix", "steel", x0, vit0, 0.83, x0 + 0.03, vit1, 0.93, 0.002)
    box("fix", "steel", x1 - 0.03, vit0, 0.80, x1 + 0.005, vit1, 0.935, 0.003)
    for y in (vit0, vit1 - 0.02):
        box("fix", "steel", x0, y, 0.83, x1 - 0.03, y + 0.02, 0.925, 0.002)
    top_z = 1.33
    for y in (vit0 + 0.012, (vit0 + vit1) / 2, vit1 - 0.012):
        tube("fix", "chrome", [(1.62, y, 0.91), (1.62, y, top_z)], 0.009, 14)
        tube("fix", "chrome", rounded_path([(2.165, y, 0.92), (2.02, y, top_z - 0.012), (1.62, y, top_z - 0.012)], 0.05), 0.008, 14)
    box("fix", "steel", 1.56, vit0, top_z, 2.04, vit1, top_z + 0.016, 0.003)
    box("emit", "led_cool", 1.96, vit0 + 0.05, top_z - 0.008, 1.985, vit1 - 0.05, top_z - 0.001, 0)
    quad("glass", "glass", [(2.178, vit0, 0.93), (2.178, vit1, 0.93), (2.036, vit1, top_z), (2.036, vit0, top_z)])
    for y in (vit0 + 0.004, vit1 - 0.004):
        quad("glass", "glass", [(1.56, y, 0.93), (2.178, y, 0.93), (2.036, y, top_z), (1.56, y, top_z)])

    pitch = (vit1 - vit0 - 0.06) / 5
    front = ["red_cabbage", "lettuce", "tomato", "cucumber", "white_cabbage"]
    back = ["onion", "carrot", "feta", "jalapeno", "corn"]
    for row, (kinds, cx) in enumerate(((back, 1.655), (front, 1.985))):
        for i, kind in enumerate(kinds):
            cy = vit0 + 0.03 + pitch * (i + 0.5)
            hx, hy = 0.148, pitch / 2 - 0.016
            open_tray("fix", "steel", cx - hx, cy - hy, cx + hx, cy + hy, 0.835, 0.925)
            fill_bin(kind, (cx, cy, 0.868), (hx - 0.004, hy - 0.004))
            if row == 0 or kind in ("tomato", "cucumber"):
                with prop("tongs", 0.1):
                    tongs((cx - 0.02, cy + 0.06, 0.935), rng.uniform(150, 200))

    for i, sauce in enumerate(("garlic", "herb", "hot")):
        cx, cy = 1.62, 0.98 + i * 0.21
        with prop("pot", 2.6):
            lathe("vtx", "steel", [(0, 0), (0.078, 0), (0.082, 0.004), (0.082, 0.12), (0.090, 0.123), (0.090, 0.126), (0.079, 0.126), (0.079, 0.02)], (cx, cy, 0.92), 40, "metric")
            lathe("vtx", f"sauce_{sauce}", [(0.0785, 0.0), (0.05, 0.001), (0, 0.0005)], (cx, cy, 1.018), 32, "cap")
            tube("vtx", "chrome", rounded_path([(cx + 0.02, cy, 1.0), (cx - 0.05, cy + 0.02, 1.10), (cx - 0.14, cy + 0.04, 1.19)], 0.03), 0.0045, 10)
    box("vtx", "oak", 1.79, 0.86, 0.92, 2.11, 1.18, 0.942, 0.004, segments=2)
    with tray(1.79, 1.33, 2.13, 1.72, 0.921, 0.934):
        open_tray("vtx", "steel", 1.79, 1.33, 2.13, 1.72, 0.921, 0.934)
    for i, (label, cap) in enumerate((("label_knoblauch", "white_plastic"), ("label_kraeuter", "white_plastic"), ("label_scharf", "red_paint"))):
        squeeze_bottle((1.60, 1.63 + i * 0.075, 0.92), label, cap)

    y = 4.36
    box("fix", "black", 1.60, y - 0.10, 0.92, 1.80, y + 0.10, 0.932, 0.004)
    tube("fix", "black", [(1.72, y, 0.93), (1.74, y, 1.08)], 0.018, 14)
    tilt = 24
    pivot = (1.72, y, 1.14)
    box("fix", "black", 1.71, y - 0.185, 1.02, 1.735, y + 0.185, 1.275, 0.006, rotate=(tilt, "Y", pivot), segments=2)
    screen = sign("emit", "register_screen", (1.7085, y, 1.1475), (-1, 0, 0), 0.352, 0.234)
    screen.data.transform(Matrix.Translation(pivot) @ Matrix.Rotation(math.radians(tilt), 4, "Y") @ Matrix.Translation(-Vector(pivot)))
    with prop("terminal", 0.3):
        box("vtx", "black", 1.98, 4.30, 0.95, 2.06, 4.46, 0.972, 0.006, rotate=(-22, "Y"), segments=2)
        for i in range(12):
            bx, by = 2.045 - (i // 3) * 0.013, 4.35 + (i % 3) * 0.02
            box("vtx", "white_plastic", bx - 0.004, by - 0.007, 0.0, bx + 0.004, by + 0.007, 0.004, 0.001).data.transform(
                Matrix.Translation((2.02, 4.38, 0.973)) @ Matrix.Rotation(math.radians(-22), 4, "Y") @ Matrix.Translation((-2.02, -4.38, 0)) @ Matrix.Translation((0.004, 0.01, 0)))
    with prop("sign", 0.12):
        table_sign("sign_card", (2.10, 4.68, 0.92), 0.20, 0.142)
    with prop("sign", 0.1):
        table_sign("tag_soup", (2.08, 4.02, 0.92), 0.17, 0.102)
    with prop("jar", 0.9):
        jar((1.98, 4.92, 0.92), 0.055, 0.14)
        for layer in range(8):
            for kind in ("corn", "carrot", "jalapeno", "feta"):
                blobs("vtx", kind, (1.98, 4.92, 0.928 + layer * 0.012), (0.043, 0.043), 0.004, 5, 0.011, (1, 1, 0.45), 10)

    for i in range(3):
        takeaway_boxes((1.80, 2.62 + i * 0.16, top_z + 0.016), 4 + i % 2)
    for i in range(14):
        with prop("yufka", 0.06):
            cylinder("vtx", "bread", (1.80, 3.28, top_z + 0.018 + i * 0.0032), 0.15 + 0.004 * math.sin(i * 2.3), 0.003, 36, 0.001)
    paper_roll((1.80, 3.62, top_z + 0.016))


def tray(x0, y0, x1, y1, z0, z1):
    middle = Matrix.Translation(((x0 + x1) / 2, (y0 + y1) / 2, z0))
    return prop("tray", 0.6, tub((x1 - x0) / 2 + 0.012, (y1 - y0) / 2 + 0.012, z1 - z0 + 0.002, 0.0035), middle)


def paper_roll(position):
    with prop("roll", 0.3):
        lathe("vtx", "paper", [(0.02, 0), (0.058, 0), (0.06, 0.002), (0.06, 0.218), (0.058, 0.22), (0.02, 0.22), (0.02, 0)], position, 32)


def jar(position, r, h):
    lathe("glass", "glass", [(0, 0.001), (r, 0.001), (r, h)], position, 32)
    lathe("vtx", "chrome", [(r + 0.002, h), (r + 0.002, h + 0.014), (r - 0.004, h + 0.018), (0, h + 0.018)], position, 32)


def table_sign(material, position, w, h):
    x, y, z = position
    lean = Matrix.Translation(position) @ Matrix.Rotation(math.radians(-14), 4, "Y")
    card = sign("vtx", material, (0, 0, h / 2 + 0.004), (1, 0, 0), w, h, 0.004, "white_plastic")
    for obj in groups["vtx"][-2:]:
        obj.data.transform(lean)


def fill_bin(kind, center, half):
    recipes = {
        "red_cabbage": (620, 0.060, 0.0034, 0.0022, 1.2, 0.0), "white_cabbage": (620, 0.060, 0.0034, 0.0022, 1.2, 0.0),
        "carrot": (620, 0.050, 0.0030, 0.0026, 0.9, 0.0), "lettuce": (430, 0.062, 0.018, 0.0012, 1.0, 0.0028),
        "onion": (420, 0.050, 0.0055, 0.0016, 4.0, 0.0),
    }
    if kind in recipes:
        n, length, width, thick, curl, wave = recipes[kind]
        shreds("vtx", kind, center, half, 0.055, n, length, width, thick, curl, wave)
    elif kind == "corn":
        mound("vtx", "veg", center, half, 0.045, lambda x, y: veg_uv("corn", x, 0.1))
        blobs("vtx", "corn", center, half, 0.047, 900, 0.0050, (1, 0.8, 0.7), 6)
    elif kind == "feta":
        mound("vtx", "veg", center, half, 0.040, lambda x, y: veg_uv("feta", x, 0.2))
        cubes("vtx", "feta", center, half, 0.045, 170, 0.019)
    elif kind == "jalapeno":
        mound("vtx", "veg", center, half, 0.040, lambda x, y: veg_uv("jalapeno", x, 0.05))
        for _ in range(190):
            px, py = rng.uniform(-0.86, 0.86) * half[0], rng.uniform(-0.86, 0.86) * half[1]
            r = rng.uniform(0.008, 0.012)
            ring = lathe("vtx", "veg", [(r * 0.55, 0), (r, 0), (r, 0.0035), (r * 0.55, 0.0035), (r * 0.55, 0)], (0, 0, 0), 14)
            u0 = rng.uniform(0, 1)
            for loop in ring.data.uv_layers[0].data:
                loop.uv = veg_uv("jalapeno", u0 + loop.uv[0] * 0.05, 0.2 + 0.7 * loop.uv[1])
            ring.data.transform(Matrix.Translation((center[0] + px, center[1] + py, center[2] + heap(px, py, *half, 0.045) + rng.uniform(0, 0.006)))
                                @ Matrix.Rotation(rng.uniform(0, TAU), 4, "Z") @ Matrix.Rotation(rng.normal(0, 0.5), 4, "X"))
    else:
        mound("vtx", "veg", center, half, 0.03, lambda x, y: veg_uv("lettuce", x, 0.1))
        radius = 0.036 if kind == "tomato" else 0.026
        rows = 4 if kind == "tomato" else 5
        for row in range(rows):
            px = half[0] * (2 * (row + 0.5) / rows - 1) * 0.95
            steps = 17 if kind == "tomato" else 24
            for k in range(steps):
                py = half[1] * (2 * (k + 0.5) / steps - 1) * 0.84
                veg_slice("vtx", kind, (center[0] + px + rng.normal(0, 0.003), center[1] + py, center[2] + 0.030 + rng.uniform(0, 0.006)),
                          radius * rng.uniform(0.88, 1.08), 0.0045, 0.62 + rng.normal(0, 0.10), math.pi / 2 + rng.normal(0, 0.18))


def tongs(position, turn):
    x, y, z = position
    for side in (-1, 1):
        points = [(0, side * 0.002, 0.075), (0.05, side * 0.010, 0.058), (0.14, side * 0.013, 0.022), (0.17, side * 0.010, 0.008)]
        blade = box("vtx", "chrome", -0.0, -0.005, 0, 0.18, 0.005, 0.0012, 0)
        blade.data.transform(Matrix.Translation(position) @ Matrix.Rotation(math.radians(turn), 4, "Z") @ Matrix.Rotation(math.radians(side * 4), 4, "Z")
                             @ Matrix.Translation((-0.09, 0, 0.07)) @ Matrix.Rotation(math.radians(20), 4, "Y") @ Matrix.Rotation(math.radians(70 * side), 4, "X"))


def menu_boards():
    x = 1.62
    z = 2.36
    width, height = 1.15, 0.58
    for i in range(3):
        y = 4.18 - i * 1.19
        box("fix", "black", x - 0.06, y - width / 2 - 0.015, z - height / 2 - 0.015, x, y + width / 2 + 0.015, z + height / 2 + 0.015, 0.004)
        sign("emit", f"menu_{2 - i}", (x + 0.001, y, z), (1, 0, 0), width, height)
        for side in (-0.4, 0.4):
            tube("fix", "chrome", [(x - 0.03, y + side, z + height / 2), (x - 0.03, y + side, HEIGHT - 0.012)], 0.003, 6)


CAN_ART = [(0.0252, 0.0065), (0.0275, 0.0082), (0.0312, 0.0118), (0.0326, 0.0150), (0.0331, 0.0190), (0.0331, 0.0960), (0.0329, 0.0985), (0.0318, 0.1012),
           (0.0296, 0.1048), (0.0281, 0.1072), (0.0272, 0.1085)]
CAN_FOOT = [(0, 0.0105), (0.010, 0.0095), (0.018, 0.0066), (0.0218, 0.0022), (0.0232, 0.0002), (0.0242, 0.0004), (0.0250, 0.0040), (0.0252, 0.0065)]
CAN_RIM = [(0.0272, 0.1085), (0.0269, 0.1100), (0.0272, 0.1122), (0.0281, 0.1134), (0.0282, 0.1148), (0.0275, 0.1154), (0.0266, 0.1149), (0.0261, 0.1130),
           (0.0252, 0.1086), (0.0243, 0.1078), (0.0234, 0.1086), (0.0228, 0.1104), (0.0222, 0.1108), (0, 0.1108)]


def superellipse(cx, cy, a, b, n, count):
    out = []
    for i in range(count):
        c, s = math.cos(TAU * i / count), math.sin(TAU * i / count)
        out.append((cx + a * math.copysign(abs(c) ** (2 / n), c), cy + b * math.copysign(abs(s) ** (2 / n), s)))
    return out


def plate_with_hole(material, outer, inner, z, thick, lift=0.0):
    """A stamped ring of sheet metal with a rolled edge."""
    count = len(outer)
    middle = [((a[0] * 0.72 + b[0] * 0.28), (a[1] * 0.72 + b[1] * 0.28)) for a, b in zip(outer, inner)]
    rings = [(outer, 0.0), (outer, thick * 0.8), (middle, thick * 1.5), (inner, thick * 0.9), (inner, 0.0)]
    vertices = [(x, y, z + dz + lift * (y / 0.012)) for ring, dz in rings for x, y in ring]
    faces = [(j * count + i, j * count + (i + 1) % count, (j + 1) * count + (i + 1) % count, (j + 1) * count + i) for j in range(4) for i in range(count)]
    return add("vtx", make_mesh(vertices, faces, [(0, 0)] * (4 * len(faces)), True, 60), material)


def drinks_can(material, position, turn, detail=2):
    segments = (18, 30, 48)[detail]
    origin = (0, 0, 0)
    parts = [lathe("vtx", material, CAN_ART, origin, segments, sharp=60), lathe("vtx", "can_metal", CAN_FOOT, origin, segments, sharp=60), lathe("vtx", "can_metal", CAN_RIM, origin, segments, sharp=60)]
    if detail:
        count = 20 if detail == 2 else 12
        lid = 0.1108
        parts.append(plate_with_hole("can_metal", superellipse(0, 0.0118, 0.0088, 0.0078, 2.3, count), superellipse(0, 0.0118, 0.0084, 0.0074, 2.3, count), lid - 0.0001, 0.00035))
        parts.append(plate_with_hole("can_metal", superellipse(0, -0.0046, 0.0079, 0.0120, 2.7, count), superellipse(0, -0.0098, 0.0049, 0.0046, 2.4, count), lid + 0.0007, 0.0010, -0.0004))
        parts.append(lathe("vtx", "can_metal", [(0.0031, lid), (0.0031, lid + 0.0024), (0.0022, lid + 0.0031), (0, lid + 0.0032)], (0, 0.0006, 0), 12))
    matrix = Matrix.Translation(Vector(position)) @ Matrix.Rotation(turn, 4, "Z")
    for part in parts:
        part.data.transform(matrix)


def spin(obj, position, turn):
    pivot = Vector(position)
    obj.data.transform(Matrix.Translation(pivot) @ Matrix.Rotation(turn, 4, "Z") @ Matrix.Translation(-pivot))


def bottle(body, label, cap, position, turn):
    r = 0.031
    lathe("vtx", body, [(0, 0), (r * 0.9, 0), (r, 0.008), (r, 0.052)], position, 20)
    lathe("vtx", label, [(r + 0.0004, 0.052), (r + 0.0004, 0.112)], position, 20)
    lathe("vtx", body, [(r, 0.112), (r, 0.142), (r * 0.8, 0.168), (r * 0.42, 0.196), (r * 0.42, 0.212)], position, 20)
    lathe("vtx", cap, [(r * 0.5, 0.206), (r * 0.5, 0.224), (r * 0.44, 0.227), (0, 0.227)], position, 16)
    for obj in groups["vtx"][-4:]:
        spin(obj, position, turn)


def ayran_cup(position, turn):
    lathe("vtx", "can_ayran", [(0.026, 0.0), (0.034, 0.088)], position, 24)
    lathe("vtx", "tin", [(0.036, 0.088), (0.036, 0.091), (0, 0.0905)], position, 24)
    for obj in groups["vtx"][-2:]:
        spin(obj, position, turn)


def fridge(x0, stock, name):
    x1, y0, y1, top = x0 + 0.70, 6.72, 7.36, 1.98
    w = 0.035
    box("fix", "black", x0, y0, 0.0, x1, y1, 0.13, 0.004)
    box("fix", "white_paint", x0, y0, 0.17, x0 + w, y1, 1.72, 0.003)
    box("fix", "white_paint", x1 - w, y0, 0.17, x1, y1, 1.72, 0.003)
    box("fix", "white_paint", x0 + w, y1 - w, 0.17, x1 - w, y1, 1.72, 0.003)
    box("fix", "white_paint", x0, y0, 0.13, x1, y1, 0.17, 0.003)
    box("fix", "white_paint", x0, y0, 1.72, x1, y1, top, 0.003)
    sign("emit", "fridge_header", ((x0 + x1) / 2, y0 - 0.002, 1.85), (0, -1, 0), 0.66, 0.2)
    leaf = f"fridgedoor{name}"
    front = y0 - 0.035
    for a in [(x0 + 0.004, 0.14, x0 + 0.05, 1.72), (x1 - 0.05, 0.14, x1 - 0.004, 1.72), (x0 + 0.05, 0.14, x1 - 0.05, 0.19), (x0 + 0.05, 1.67, x1 - 0.05, 1.72)]:
        box(leaf, "anthracite", a[0], front, a[1], a[2], y0 - 0.002, a[3], 0.004)
    box(leaf, "rubber", x0 + 0.045, y0 - 0.004, 0.185, x0 + 0.053, y0 + 0.004, 1.675, 0)
    box(leaf, "rubber", x1 - 0.053, y0 - 0.004, 0.185, x1 - 0.045, y0 + 0.004, 1.675, 0)
    quad(f"fridgeglass{name}", "glass", [(x0 + 0.05, front + 0.012, 0.19), (x1 - 0.05, front + 0.012, 0.19), (x1 - 0.05, front + 0.012, 1.67), (x0 + 0.05, front + 0.012, 1.67)])
    tube(leaf, "chrome", rounded_path([(x0 + 0.028, front, 0.80), (x0 + 0.028, front - 0.035, 0.82), (x0 + 0.028, front - 0.035, 1.18), (x0 + 0.028, front, 1.20)], 0.015), 0.008, 12)
    for x in (x0 + 0.045, x1 - 0.049):
        box("emit", "led_cool", x, y0 + 0.012, 0.22, x + 0.006, y0 + 0.024, 1.68, 0)
    for level, item in enumerate(stock):
        z = 0.19 + level * 0.305
        if level:
            box("fix", "white_paint", x0 + w, y0 + 0.05, z - 0.012, x1 - w, y1 - w, z - 0.004, 0.001)
        box("fix", "white_plastic", x0 + w + 0.01, y0 + 0.042, z - 0.016, x1 - w - 0.01, y0 + 0.048, z + 0.018, 0.001)
        kinds = item.split("+")
        for column in range(8):
            for row in range(3):
                if row == 0 and rng.random() < 0.10:
                    continue
                kind = kinds[column * len(kinds) // 8]
                position = (x0 + 0.080 + column * 0.077, y0 + 0.090 + row * 0.076, z - 0.003)
                turn = math.radians(-90 - 90) + rng.normal(0, 0.45)
                if kind in ("wasser", "spezi"):
                    bottle("bottle_water" if kind == "wasser" else "bottle_brown", f"label_{kind}", "nazar_blue" if kind == "wasser" else "yellow", position, turn)
                elif kind == "ayran":
                    ayran_cup(position, turn)
                else:
                    drinks_can(f"can_{kind}", position, turn, 2 - row)
    block(x0, y0 - 0.04, x1, y1)


def back_area():
    fridge(2.98, ["wasser", "spezi+wasser", "cola+orange", "zitrone+eistee", "ayran"], "left")
    fridge(3.76, ["wasser+spezi", "cola", "eistee+zitrone", "orange+cola", "ayran"], "right")

    x0, x1 = 1.70, 2.55
    wc.leaf()
    for a in [(x0 - 0.03, 0, x0 + 0.05, 2.0), (x1 - 0.05, 0, x1 + 0.03, 2.0), (x0 - 0.03, 2.0, x1 + 0.03, 2.08)]:
        box("fix", "white_paint", a[0], 7.375, a[1], a[2], 7.45, a[3], 0.004)
    clock("vtx", "clock", ((x0 + x1) / 2, 7.398, 2.42), 0)

    y0, y1 = 5.78, 6.60
    backroom.leaf()
    for a in [(y0 - 0.03, 0, y0 + 0.05, 2.0), (y1 - 0.05, 0, y1 + 0.03, 2.0), (y0 - 0.03, 2.0, y1 + 0.03, 2.07)]:
        box("fix", "white_paint", -0.01, a[0], a[1], 0.028, a[2], a[3], 0.004)

    sx0, sx1, sy0, sy1 = 0.22, 1.42, 6.94, 7.36
    for x in (sx0, sx1 - 0.03):
        for y in (sy0, sy1 - 0.03):
            box("fix", "steel", x, y, 0, x + 0.03, y + 0.03, 1.95, 0.002)
    levels = [0.18, 0.72, 1.24, 1.76]
    for z in levels:
        box("fix", "steel", sx0, sy0, z, sx1, sy1, z + 0.028, 0.003)
    block(sx0, sy0, sx1, sy1)
    for i, (x, turn) in enumerate(((0.48, 4), (0.98, -7))):
        with prop("carton", 3):
            place("cardboard_box_01", (x, 7.17, 0.218), turn, 0.95)
    for i in range(4):
        with prop("jug", 3):
            place("plastic_bottle_gallon", (0.36 + i * 0.17, 7.12, 0.748), 90 + rng.uniform(-8, 8))
    for i in range(3):
        for k in range(2):
            big_can((1.10 + (i % 2) * 0.16, 7.06 + (i // 2) * 0.17, 0.748 + k * 0.17))
    for i in range(6):
        paper_roll((0.33 + (i % 6) * 0.13, 7.08, 1.268))
    for i in range(2):
        takeaway_boxes((1.12 + i * 0.16, 7.10, 1.268), 8)
    for x, turn, scale in ((0.42, 3, 0.80), (0.80, -4, 0.74), (1.18, 176, 0.82)):
        with prop("carton", 2):
            place("cardboard_box_01", (x, 7.16, 1.795), turn, scale)
    for k in range(2):
        crate("plastic_crate_01", (0.98, 6.66, k * 0.318), rng.uniform(-2, 2), 1.25)
    for i in range(16):
        with prop("onion", 0.15):
            place("yellow_onion", (0.98 + rng.uniform(-0.12, 0.12), 6.66 + rng.uniform(-0.18, 0.18), 0.365 + rng.uniform(0.0, 0.06)), rng.uniform(0, 360), 1.0, tilt=(rng.uniform(0, 90), "X"))

    box("fix", "black", 2.66, 7.00, 0, 2.93, 7.36, 0.62, 0.012, segments=2)
    box("fix", "steel", 2.655, 6.995, 0.62, 2.935, 7.365, 0.64, 0.004)
    box("fix", "black", 2.70, 7.05, 0.641, 2.89, 7.30, 0.643, 0)
    block(2.66, 7.0, 2.93, 7.36)
    security_camera((0.0, 7.10, 2.50), 90, 34, 14)


def big_can(position):
    with prop("tin", 0.9):
        lathe("vtx", "red_paint", [(0.074, 0.012), (0.074, 0.150)], position, 28)
        lathe("vtx", "tin", [(0, 0.004), (0.070, 0.004), (0.076, 0), (0.076, 0.010), (0.074, 0.012)], position, 28)
        lathe("vtx", "tin", [(0.074, 0.150), (0.076, 0.153), (0.076, 0.162), (0.071, 0.162), (0.070, 0.157), (0, 0.157)], position, 28)


def clock(group, hands, location, turn):
    """The three hands are separate objects pivoting on the clock's axis, all authored pointing at twelve."""
    body, *pointers = place("wall_clock", (0, 0, 0), 0, 1.0, group)
    body.data.transform(Matrix.Translation(Vector(location)) @ Matrix.Rotation(math.radians(turn), 4, "Z"))
    for obj, name, tip in zip(pointers, ("hour", "minute", "second"), ((-0.0747, 0.0519), (0.0996, 0.0627), (0.0222, -0.1326))):
        obj.data.transform(Matrix.Rotation(-math.atan2(*tip), 4, "Y"))
        obj.location, obj.rotation_euler.z = location, math.radians(turn)
        groups[group].remove(obj)
        groups[f"{hands}{name}"] = [obj]


def security_camera(location, wall_turn, pan, tilt):
    pivot = Matrix.Translation((0, -0.152, 0.045))
    on_wall = Matrix.Translation(Vector(location)) @ Matrix.Rotation(math.radians(wall_turn), 4, "Z")
    aim = Matrix.Rotation(math.radians(pan - wall_turn), 4, "Z") @ Matrix.Rotation(math.radians(tilt), 4, "X")
    body, mount = place("security_camera_02", (0, 0, 0))
    mount.data.transform(on_wall)
    body.data.transform(on_wall @ pivot @ aim @ pivot.inverted())


def table(y, messy):
    x, half = 4.18, 0.35
    z = 0.745
    box("fix", "oak", x - half, y - half, z - 0.032, x + half - 0.01, y + half, z, 0.006, grain="h", segments=2)
    cylinder("fix", "black", (x, y, 0.02), 0.032, z - 0.055, 24)
    box("fix", "black", x - 0.2, y - 0.2, 0, x + 0.2, y + 0.2, 0.018, 0.006, segments=2)
    box("fix", "black", x - 0.16, y - 0.16, z - 0.04, x + 0.16, y + 0.16, z - 0.032, 0.001)
    block(x - half, y - half, WIDTH, y + half)
    for side, wobble in ((-1, 5), (1, -8)):
        cy = y + side * 0.40
        with chair((x - 0.02, cy, 0), (0 if side > 0 else 180) + wobble):
            pass

    nx, ny = 4.46, y - 0.12
    with prop("dispenser", 0.6):
        napkin_dispenser((nx, ny, z), messy)
    shaker = (4.45, y + 0.03, z)
    with prop("shaker", 0.15):
        lathe("vtx", "label_pulbiber", [(0.0245, 0.012), (0.0245, 0.055)], shaker, 24)
        lathe("vtx", "sauce_hot", [(0, 0), (0.024, 0), (0.024, 0.07), (0, 0.071)], shaker, 24)
        lathe("vtx", "chrome", [(0.0255, 0.070), (0.0255, 0.088), (0.02, 0.094), (0, 0.095)], shaker, 24)
    salt = (4.45, y + 0.10, z)
    with prop("shaker", 0.12):
        lathe("vtx", "ceramic", [(0, 0), (0.021, 0), (0.023, 0.004), (0.017, 0.06)], salt, 24)
        lathe("vtx", "chrome", [(0.018, 0.06), (0.018, 0.07), (0.011, 0.08), (0, 0.081)], salt, 24)
    if messy:
        with tray(x - 0.25, y - 0.17, x + 0.09, y + 0.27, z + 0.001, z + 0.016):
            open_tray("vtx", "black", x - 0.25, y - 0.17, x + 0.09, y + 0.27, z + 0.001, z + 0.016)
            shreds("vtx", "red_cabbage", (x - 0.17, y - 0.07, z + 0.006), (0.05, 0.05), 0.001, 9, 0.035, 0.003, 0.002, fill=False)
        with prop("cup", 0.03):
            ayran_cup((x + 0.03, y - 0.10, z + 0.004), 2.4)
        with prop("napkin", 0.004):
            crumpled_napkin((x - 0.18, y - 0.10, z + 0.022), 0.032)
    else:
        with prop("napkin", 0.004):
            crumpled_napkin((x + 0.02, y + 0.20, z + 0.018), 0.026)
        with prop("plant", 0.4):
            place("potted_plant_04", (4.42, y + 0.24, z), 40, 0.62)


def rounded_ring(w, h, r, steps=7):
    """A closed outline with corners rounded; the points just past each corner keep the flats flat."""
    points = []
    for quarter, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        cx, cy = sx * (w / 2 - r), sy * (h / 2 - r)
        arc = [(cx + r * math.cos(a), cy + r * math.sin(a)) for a in (math.pi / 2 * (quarter + k / steps) for k in range(steps + 1))]
        before, after = Vector((math.sin(math.pi / 2 * quarter), -math.cos(math.pi / 2 * quarter))), Vector((-math.sin(math.pi / 2 * (quarter + 1)), math.cos(math.pi / 2 * (quarter + 1))))
        points += [tuple(Vector(arc[0]) + before * 0.0012), *arc, tuple(Vector(arc[-1]) + after * 0.0012)]
    return points


def shell_of(material, rings, capped, outwards):
    n = len(rings[0])
    faces = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(rings) - 1) for i in range(n)]
    if capped:
        faces.append(tuple(range((len(rings) - 1) * n, len(rings) * n)))
    mesh = make_mesh([p for ring in rings for p in ring], faces, None, True, 50)
    if sum(polygon.normal.dot(outwards(polygon.center)) * polygon.area for polygon in mesh.polygons) < 0:
        mesh.flip_normals()
    project_uv(mesh, tile_size[material], "h")
    add("vtx", mesh, material)


def tissue_sheet(at, width, length, across=40, along=34):
    """A sheet of napkin with a front and a back; at gives the place for a position across and along it."""
    rows = [[Vector(at(i / across, j / along)) for i in range(across + 1)] for j in range(along + 1)]
    for side in (1, -1):
        vertices = []
        for j, row in enumerate(rows):
            for i, p in enumerate(row):
                normal = (row[min(i + 1, across)] - row[max(i - 1, 0)]).cross(rows[min(j + 1, along)][i] - rows[max(j - 1, 0)][i]).normalized()
                vertices.append(p + normal * side * 0.00015)
        faces, uvs = [], []
        for j in range(along):
            for i in range(across):
                corners = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)][::side]
                faces.append([b * (across + 1) + a for a, b in corners])
                uvs += [(a / across * width / tile_size["tissue"], b / along * length / tile_size["tissue"]) for a, b in corners]
        add("vtx", make_mesh(vertices, faces, uvs, True), "tissue")


def napkin_dispenser(foot, pulled):
    x, y, z = foot
    wide, deep, high, low = 0.104, 0.092, 0.126, 0.005
    front = x + 0.050 - deep
    r = 0.009
    rise = [(0, low), (0, low + 0.0015)] + [(r * (1 - math.cos(a)), high - r + r * math.sin(a)) for a in (math.pi / 2 * k / 7 for k in range(8))] + [(r + 0.0015, high)]
    middle = Vector((front + deep / 2, y, z + high / 2))
    body = [[(middle.x + u, y + v, z + level) for u, v in rounded_ring(deep - 2 * inset, wide - 2 * inset, max(r - inset, 0.0005))] for inset, level in rise]
    shell_of("polished", body, True, lambda p: p - middle)
    for side in (-1, 1):
        for end in (-1, 1):
            cylinder("vtx", "black", (middle.x + end * (deep / 2 - 0.012), y + side * (wide / 2 - 0.012), z), 0.006, low + 0.001, 16)

    centre = z + 0.0655
    plate = [(0, 0), (0, 0.0060), (0.0004, 0.0074), (0.0014, 0.0084), (0.0028, 0.0088), (0.0040, 0.0088), (0.0050, 0.0083), (0.0062, 0.0080), (0.0122, 0.0080),
             (0.0132, 0.0087), (0.0144, 0.0089), (0.0156, 0.0084), (0.0163, 0.0072), (0.0165, 0.0055), (0.0165, 0.0)]
    rings = [[(front - out, y + u, centre + v) for u, v in rounded_ring(0.094 - 2 * inset, 0.112 - 2 * inset, max(0.0095 - inset * 0.3, 0.004))] for inset, out in plate]
    shell_of("polished", rings, False, lambda p: Vector((-1, 0, 0)))
    quad("vtx", "black", [(front - 0.0004, y + u * 0.034, centre + v * 0.044) for u, v in ((-1, -1), (-1, 1), (1, 1), (1, -1))][::-1])

    local = np.random.default_rng(int(y * 1000))
    phases = local.uniform(0, TAU, 8)
    ripple = lambda u, k: 0.5 * math.sin(7 * u + phases[k]) + 0.3 * math.sin(17 * u + phases[k + 1]) + 0.2 * math.sin(31 * u + phases[k + 2])
    slot = centre + 0.004
    half = 0.0312
    for up in (1, -1):
        for layer in range(3):
            gap = 0.0066 - layer * 0.0022
            reach = (0.044 if up > 0 else 0.052)

            def folded(u, v, up=up, layer=layer, gap=gap, reach=reach):
                far = gap + (reach - gap) * (1 - v) if v < 0.8 else gap + (reach - gap) * 0.2 * (1 - math.sin((v - 0.8) / 0.2 * math.pi / 2))
                curl = max(0, (v - 0.8) / 0.2)
                out = 0.0058 - layer * 0.0013 + 0.0010 * math.sin(v * math.pi) + 0.0005 * ripple(u, layer) * v - 0.0040 * (1 - math.cos(curl * math.pi / 2))
                return front - out, y + up * (u - 0.5) * 2 * half, slot + up * (far + 0.0006 * ripple(u, layer + 3) * v)

            tissue_sheet(folded, 2 * half, reach, 36, 24)

    drop, hang = (0.054, 74) if pulled else (0.043, 40)
    crumple = [(local.uniform(-1, 1, 2), local.uniform(0, TAU), local.uniform(5, 13)) for _ in range(7)]
    for ply in range(2):
        length = drop - ply * 0.0050
        steps = 60
        path = [(0.0012, 0.0)]
        for k in range(steps):
            t = (k + 0.5) / steps
            bend = 1 / (1 + math.exp(-(t - 0.30) * 17))
            angle = math.radians(14 - (hang + 14) * bend + 16 * max(0, t - 0.72) / 0.28)
            path.append((path[-1][0] + math.cos(angle) * length / steps, path[-1][1] + math.sin(angle) * length / steps))

        def tongue(u, v, ply=ply, path=path):
            out, rise = path[round(v * steps)]
            across = 2 * u - 1
            loose = min(1, v / 0.35)
            folds = sum(abs(math.sin((a * across + b * v * 1.6) * f * 0.5 + p)) - 0.64 for (a, b), p, f in crumple) / 7
            pinch = 0.0042 * loose * v * math.exp(-(across / 0.16) ** 2) + 0.0030 * v * v * abs(across) ** 3 * math.sin(phases[7] + across)
            lift = loose * 0.0062 * folds + pinch
            trim = 0.0016 * v * math.sin(2.2 * across + phases[6])
            return front - out - lift * 0.75 + ply * 0.0011, y + across * (half - 0.0012) * (1 - 0.10 * v * v), slot + rise + lift * 0.55 + trim - ply * 0.0011

        tissue_sheet(tongue, 2 * half, length, 48, 60)


def crumpled_napkin(position, r):
    local = np.random.default_rng(int(position[1] * 1000))
    n, m = 18, 12
    vertices = []
    waves = [(local.normal(0, 1, 3), local.uniform(0, TAU)) for _ in range(9)]
    for j in range(m + 1):
        for i in range(n):
            phi, a = math.pi * j / m, TAU * i / n
            d = Vector((math.sin(phi) * math.cos(a), math.sin(phi) * math.sin(a), math.cos(phi)))
            crease = sum(abs(math.sin(3.2 * d.dot(Vector(w)) + p)) for w, p in waves) / 9
            q = d * r * (0.55 + 0.75 * crease)
            vertices.append((q.x * 1.2, q.y, q.z * 0.75))
    faces = [(j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n) for j in range(m) for i in range(n)]
    mesh = make_mesh(vertices, faces, [(0, 0)] * (4 * len(faces)), False)
    mesh.transform(Matrix.Translation(position))
    add("vtx", mesh, "paper")


def framed(material, y, z, w, h):
    x = WIDTH
    sign("fix", material, (x - 0.014, y, z), (-1, 0, 0), w, h)
    for a in [(y - w / 2 - 0.022, z - h / 2 - 0.022, y + w / 2 + 0.022, z - h / 2), (y - w / 2 - 0.022, z + h / 2, y + w / 2 + 0.022, z + h / 2 + 0.022),
              (y - w / 2 - 0.022, z - h / 2, y - w / 2, z + h / 2), (y + w / 2, z - h / 2, y + w / 2 + 0.022, z + h / 2)]:
        box("fix", "walnut", x - 0.028, a[0], a[1], x, a[2], a[3], 0.003)


def neon_text(text, center, width):
    curve = bpy.data.curves.new("neon", "FONT")
    curve.body = text
    curve.font = bpy.data.fonts.load("/System/Library/Fonts/Supplemental/SignPainter.ttc")
    curve.align_x, curve.align_y = "CENTER", "CENTER"
    curve.extrude, curve.bevel_depth, curve.resolution_u = 0.012, 0.006, 5
    obj = bpy.data.objects.new("neon", curve)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.update()
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(obj)
    mesh.materials.clear()
    while mesh.uv_layers:
        mesh.uv_layers.remove(mesh.uv_layers[0])
    mesh.uv_layers.new(name="UVMap")
    xs, ys = [v.co.x for v in mesh.vertices], [v.co.y for v in mesh.vertices]
    scale = width / (max(xs) - min(xs))
    middle = Vector(((max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2, 0))
    basis = Matrix(((0, 0, -1), (-1, 0, 0), (0, 1, 0))).to_4x4()
    mesh.transform(Matrix.Translation(center) @ basis @ Matrix.Diagonal((scale, scale, 1, 1)) @ Matrix.Translation(-middle))
    add("emit", mesh, "neon")


def decoration():
    neon_text("Döner macht schöner", (WIDTH - 0.045, 2.12, 1.86), 1.75)
    for y in (1.45, 2.05, 2.8):
        cylinder("fix", "chrome", (WIDTH - 0.045, y, 1.80), 0.004, 0.045, 8, axis="x")
    framed("poster_istanbul", 3.42, 1.68, 0.60, 0.80)
    framed("allergens", 6.30, 1.62, 0.30, 0.424)

    y, z = 4.66, 2.13
    box("fix", "black", WIDTH - 0.13, y - 0.50, z - 0.29, WIDTH - 0.09, y + 0.50, z + 0.29, 0.005, segments=2)
    box("fix", "black", WIDTH - 0.09, y - 0.12, z - 0.12, WIDTH, y + 0.12, z + 0.12, 0.004)
    sign("emit", "tv_screen", (WIDTH - 0.1315, y, z), (-1, 0, 0), 0.978, 0.55)

    y = 5.72
    sign("fix", "sign_extinguisher", (WIDTH - 0.004, y, 1.62), (-1, 0, 0), 0.20, 0.20, 0.0)
    box("fix", "red_paint", WIDTH - 0.006, y - 0.03, 0.62, WIDTH, y + 0.03, 0.90, 0.002)
    box("fix", "red_paint", WIDTH - 0.040, y - 0.045, 0.40, WIDTH, y + 0.045, 0.406, 0.001)
    for side in (-1, 1):
        tube("fix", "red_paint", rounded_path([(WIDTH - 0.004, y + side * 0.026, 0.862), (WIDTH - 0.125, y + side * 0.026, 0.862), (WIDTH - 0.125, y + side * 0.026, 0.880)], 0.008), 0.0035, 10)

    box("fix", "white_plastic", 3.62, 0.0, 2.53, 4.12, 0.03, 2.78, 0.004)
    sign("emit", "sign_exit", (3.87, 0.0305, 2.655), (0, 1, 0), 0.47, 0.235)

    x0, x1, r0, r1 = 2.35, 3.08, 0.12, 0.66
    box("fix", "white_paint", x0, 0.04, r0, x1, 0.055, r1, 0.004)
    box("fix", "white_paint", x0, 0.10, r0, x1, 0.115, r1, 0.004)
    for i in range(18):
        x = x0 + 0.03 + i * 0.0394
        box("fix", "white_paint", x - 0.012, 0.113, r0 + 0.03, x + 0.012, 0.120, r1 - 0.03, 0.0035)
        box("fix", "white_paint", x - 0.010, 0.055, r1 - 0.004, x + 0.010, 0.10, r1 + 0.001, 0.001)
    cylinder("fix", "white_plastic", (x1 + 0.005, 0.08, r1 - 0.06), 0.02, 0.075, 20, axis="x")
    for x in (x0 + 0.1, x0 + 0.15):
        tube("fix", "white_paint", [(x, 0.08, 0), (x, 0.08, r0 + 0.01)], 0.008, 10)
    block(x0, 0, x1 + 0.08, 0.12)

    with prop("plant", 1.5):
        place("potted_plant_01", (2.86, -0.03, WINDOW[2]), 100, 0.40)
    with prop("plant", 0.6):
        place("potted_plant_04", (2.45, 0.0, WINDOW[2]), 20, 0.9)
    place("modern_ceiling_lamp_01", (4.18, 2.05, HEIGHT - 1.185), 0, 1.0)

    y, z = 5.55, 1.72
    hang = 0.022
    for r, material, d in ((0.055, "nazar_blue", 0.0), (0.038, "ceramic", 0.0075), (0.025, "nazar_light", 0.0095), (0.013, "black", 0.0115)):
        lathe("fix", material, [(r, -0.004), (r, 0.0), (r * 0.8, 0.007), (0, 0.008)], (hang - 0.012 + d, y, z), 32, axis="x")
    tube("fix", "cord", [(0.015, y, z + 0.055), (0.006, y, z + 0.17)], 0.0018, 6)
    for x, yy, z, normal in ((WIDTH - 0.018, 6.05, 0.32, -1), (WIDTH - 0.018, 0.92, 0.32, -1), (0.0, 2.05, 1.16, 1), (0.0, 3.62, 1.16, 1), (0.0, 4.75, 1.16, 1)):
        socket(x, yy, z, normal)


def socket(x, y, z, normal):
    lo, hi = sorted((x, x + normal * 0.010))
    box("fix", "white_plastic", lo, y - 0.04, z - 0.04, hi, y + 0.04, z + 0.04, 0.003, segments=2)
    lathe("fix", "white_plastic", [(0.028, 0.0), (0.026, 0.001), (0.0245, -0.006), (0, -0.006)], (0, 0, 0), 28)
    groups["fix"][-1].data.transform(Matrix.Translation((x + normal * 0.0115, y, z)) @ Matrix.Rotation(math.radians(90 * normal), 4, "Y"))
    for side in (-1, 1):
        cylinder("fix", "black", (x + normal * 0.004 if normal > 0 else x - 0.0065, y + side * 0.0095, z), 0.0025, 0.0025, 10, axis="x")


def litter():
    with prop("napkin", 0.004):
        crumpled_napkin((2.56, 6.86, 0.017), 0.024)
    with prop("napkin", 0.004):
        crumpled_napkin((4.12, 2.62, 0.016), 0.022)
    shreds("vtx", "red_cabbage", (2.36, 2.05, 0.001), (0.10, 0.22), 0.001, 7, 0.034, 0.003, 0.002, fill=False)
    shreds("vtx", "lettuce", (2.40, 2.75, 0.001), (0.08, 0.20), 0.001, 4, 0.032, 0.010, 0.0012, fill=False)
    shreds("vtx", "fries", (0.92, 3.55, 0.004), (0.10, 0.18), 0.001, 3, 0.062, 0.0085, 0.0085, 0.2, pitch=0.03, fill=False)
    shreds("vtx", "onion", (1.12, 2.35, 0.001), (0.16, 0.45), 0.001, 8, 0.036, 0.003, 0.002, fill=False)
    shreds("vtx", "red_cabbage", (2.05, 0.95, 0.923), (0.07, 0.10), 0.001, 6, 0.028, 0.003, 0.002, fill=False)
    with prop("cap", 0.003):
        cylinder("vtx", "tin", (3.42, 3.30, 0.0), 0.0145, 0.005, 18)
    receipt = grid_quad("vtx", "paper", (0, 0, 0), (1, 0, 0), (0, 1, 0), 0.058, 0.125, 0.009)
    for vertex in receipt.data.vertices:
        vertex.co.z = 0.003 + 1.9 * (vertex.co.y - 0.055) ** 2 + 0.002 * math.sin(vertex.co.x * 90)
    receipt.data.transform(Matrix.Translation((2.74, 5.32, 0)) @ Matrix.Rotation(math.radians(38), 4, "Z"))


def build():
    define_materials()
    room()
    ceiling()
    back_counter()
    serving_counter()
    menu_boards()
    back_area()
    table(2.05, True)
    table(4.66, False)
    decoration()
    litter()
