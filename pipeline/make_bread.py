import math
import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from mathutils import Matrix, Vector

from baking import *
from kit import *

SPAN, RADIUS, EQUATOR = 0.20, 0.092, 0.0145
AROUND = 64
TOP_RINGS, UNDER_RINGS, INNER_RINGS = 26, 9, 9
CRUST, SESAME, NIGELLA, CRUMB = 1.0, 0.6, 0.3, 0.0
HEIGHTS = np.load(GENERATED / "loaf_height.npy")


def define_materials():
    mat("loaf", diff=GENERATED / "loaf_diff.jpg", nor=GENERATED / "loaf_nor.jpg", rough=0.62)
    mat("knife_blade", "#cfd0cf", 0.20, 1.0)
    mat("knife_edge", "#f2f2f0", 0.10, 1.0)
    mat("knife_handle", "#121214", 0.42, nor=GENERATED / "plastic_nor.jpg", size=0.05)
    mat("rivet", "#c9c6bd", 0.22, 1.0)


def radius_at(a):
    return RADIUS * (1 + 0.012 * np.sin(2 * a + 0.7) + 0.010 * np.sin(3 * a + 2.1) + 0.005 * np.sin(7 * a))


def height_at(x, y):
    n = len(HEIGHTS)
    column = np.clip((x / SPAN + 0.5) * n - 0.5, 0, n - 1.001)
    row = np.clip((0.5 - y / SPAN) * n - 0.5, 0, n - 1.001)
    i, j = row.astype(int), column.astype(int)
    f, g = row - i, column - j
    return (HEIGHTS[i, j] * (1 - g) + HEIGHTS[i, j + 1] * g) * (1 - f) + (HEIGHTS[i + 1, j] * (1 - g) + HEIGHTS[i + 1, j + 1] * g) * f


def rings(count):
    a = np.arange(AROUND) / AROUND * TAU
    q = np.sin(np.linspace(0, 1, count + 1)[1:] * math.pi / 2)
    return q[:, None].repeat(AROUND, 1), a[None].repeat(count, 0)


def disc_faces(base, count, upward):
    faces = [(base, base + 1 + k, base + 1 + (k + 1) % AROUND) for k in range(AROUND)]
    for j in range(count - 1):
        a = base + 1 + j * AROUND
        faces += [(a + k, a + AROUND + k, a + AROUND + (k + 1) % AROUND, a + (k + 1) % AROUND) for k in range(AROUND)]
    return faces if upward else [f[::-1] for f in faces]


def ripple(x, y):
    return 0.0007 * np.sin(x * 310 + 1.3 * np.sin(y * 170)) + 0.0006 * np.sin(y * 420 + x * 140) + 0.0004 * np.sin(x * 900) * np.sin(y * 800)


def surface(count, height):
    q, a = rings(count)
    reach = radius_at(a) * q
    x, y = reach * np.cos(a), reach * np.sin(a)
    points = np.stack([x, y, height(x, y, q)], -1).reshape(-1, 3)
    centre = np.array([[0.0, 0.0, float(height(np.zeros(1), np.zeros(1), np.zeros(1))[0])]])
    return np.concatenate([centre, points]), np.concatenate([[0], q.ravel()])


def top_height(x, y, q):
    stretched = radius_at(np.arctan2(y, x)) / RADIUS
    return np.where(q >= 0.9999, EQUATOR, EQUATOR + height_at(x / stretched, y / stretched))


def under_height(x, y, q):
    return EQUATOR * (1 - np.sqrt(np.clip(1 - q**6, 0, 1)))


def inner_height(x, y, q):
    return EQUATOR + ripple(x, y) * (1 - q**6)


def crust_normals(top, under):
    vertices = np.concatenate([top, under[:-AROUND]])
    rim_top, rim_under = len(top) - AROUND, len(top) + len(under) - AROUND
    remap = lambda f: tuple(rim_top + v - rim_under if v >= rim_under else v for v in f)
    faces = disc_faces(0, TOP_RINGS, True) + [remap(f) for f in disc_faces(len(top), UNDER_RINGS, False)]
    mesh = make_mesh(vertices, faces, None, True)
    normals = np.empty(len(vertices) * 3, dtype=np.float32)
    mesh.vertex_normals.foreach_get("vector", normals)
    normals = normals.reshape(-1, 3)
    return normals[:len(top)], np.concatenate([normals[len(top):], normals[rim_top:len(top)]])


def seed_shapes(random):
    vertices, normals, faces, kinds = [], [], [], []
    for kind, count, size in ((SESAME, 210, (0.0017, 0.0010, 0.0006)), (NIGELLA, 45, (0.0012, 0.0007, 0.0006))):
        for _ in range(count):
            a, reach = random.uniform(0, TAU), RADIUS * 0.93 * math.sqrt(random.uniform(0, 1))
            x, y = reach * math.cos(a), reach * math.sin(a)
            step = 0.0015
            at = lambda dx, dy: float(height_at(np.array([x + dx]), np.array([y + dy]))[0])
            normal = Vector((at(-step, 0) - at(step, 0), at(0, -step) - at(0, step), 2 * step)).normalized()
            turn = normal.to_track_quat("Z", "Y").to_matrix() @ Matrix.Rotation(random.uniform(0, TAU), 3, "Z")
            centre = Vector((x, y, EQUATOR + at(0, 0) + 0.0001))
            base, scale = len(vertices), random.uniform(0.85, 1.2)
            ring = [(1.0, 0), (0.45, 0.9), (-0.5, 0.75), (-1.0, 0), (-0.5, -0.75), (0.45, -0.9)]
            for u, v, w in [(u, v, 0) for u, v in ring] + [(0, 0, 1)]:
                local = Vector((u * size[0], v * size[1], w * size[2])) * scale
                vertices.append(centre + turn @ local)
                normals.append(turn @ Vector((u * 0.7, v * 0.7, 0.5 + w)).normalized())
                kinds.append(kind)
            faces += [(base + k, base + (k + 1) % 6, base + 6) for k in range(6)]
    return np.array(vertices), np.array(normals), faces, np.array(kinds)


def loaf():
    top, top_q = surface(TOP_RINGS, top_height)
    under, under_q = surface(UNDER_RINGS, under_height)
    inner, inner_q = surface(INNER_RINGS, inner_height)
    top_n, under_n = crust_normals(top, under)
    seeds, seeds_n, seed_faces, seed_kinds = seed_shapes(np.random.default_rng(4))
    up = np.tile([0.0, 0.0, 1.0], (len(inner), 1))
    square = lambda p: (p[:, :2] / SPAN + 0.5)
    parts = [
        (top, top_n, disc_faces(0, TOP_RINGS, True), square(top) * [0.5, 1], 1, CRUST, top_q),
        (under, under_n, disc_faces(0, UNDER_RINGS, False), square(under) * [0.25, 0.5] + [0.5, 0.5], 0, CRUST, under_q),
        (inner - [0, 0, 0.00005], up, disc_faces(0, INNER_RINGS, True), square(inner) * [0.25, 0.5] + [0.5, 0], 0, CRUMB, inner_q),
        (inner + [0, 0, 0.00005], -up, disc_faces(0, INNER_RINGS, False), square(inner) * [0.25, 0.5] + [0.75, 0], 1, CRUMB, inner_q),
        (seeds, seeds_n, seed_faces, np.full((len(seeds), 2), 0.25), 1, seed_kinds, np.zeros(len(seeds))),
    ]
    vertices, normals, faces, uv, colors = [], [], [], [], []
    for points, normal, part_faces, part_uv, leaf, kind, q in parts:
        base = sum(len(v) for v in vertices)
        faces += [tuple(base + v for v in f) for f in part_faces]
        vertices.append(points)
        normals.append(normal)
        uv.append(part_uv)
        colors.append(np.stack([np.full(len(points), leaf), np.broadcast_to(kind, len(points)), q, np.ones(len(points))], -1))
    vertices, normals, uv, colors = map(np.concatenate, (vertices, normals, uv, colors))
    mesh = make_mesh(vertices, faces, [uv[v] for f in faces for v in f], True)
    mesh.normals_split_custom_set_from_vertices(normals.astype(np.float32))
    attribute = mesh.color_attributes.new("Part", "FLOAT_COLOR", "POINT")
    attribute.data.foreach_set("color", colors.astype(np.float32).ravel())
    mesh.color_attributes.active_color = attribute
    return add("loaf", mesh, "loaf")


def bread_knife():
    """Lies flat: blade along +X, cutting edge towards -Y, handle towards -X."""
    length, teeth = 0.215, 36
    spine, edge = [], []
    for i in range(teeth * 4 + 1):
        t = i / (teeth * 4)
        scallop = abs(math.sin(math.pi * t * teeth)) ** 0.6 * 0.0013
        spine.append((t * length, 0.013 - 0.016 * max(0, (t - 0.80) / 0.20) ** 2.2))
        edge.append((t * length, -0.0165 + scallop + 0.0135 * max(0, (t - 0.90) / 0.10) ** 2.4))
    n = len(spine)
    for side in (1, -1):
        rows = [[(x, y, side * 0.0009) for x, y in spine], [(x, y + 0.0065, side * 0.0008) for x, y in edge], [(x, y, 0) for x, y in edge]]
        for row, material in ((0, "knife_blade"), (1, "knife_edge")):
            faces = [(i, n + i, n + i + 1, i + 1)[::side] for i in range(n - 1)]
            add("breadknife", make_mesh(rows[row] + rows[row + 1], faces, [(0, 0)] * (4 * len(faces))), material)
    back = [(x, y, z) for z in (0.0009, -0.0009) for x, y in spine]
    faces = [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)]
    add("breadknife", make_mesh(back, faces, [(0, 0)] * (4 * len(faces))), "knife_blade")
    box("breadknife", "knife_blade", -0.010, -0.0145, -0.0045, 0.004, 0.0135, 0.0045, 0.0022, segments=3)
    outline = []
    for i in range(23):
        t = i / 22
        swell = 0.0125 + 0.0022 * math.sin(t * TAU * 1.5 + 2.2) + 0.0035 * smooth(0.86, 1.0, t)
        round_off = math.sqrt(max(0.0, 1 - max(0, (t - 0.94) / 0.06) ** 2))
        outline.append((-0.008 - t * 0.122, swell * max(round_off, 0.08), 0.0088 * max(round_off, 0.08), -0.0035 * smooth(0.55, 1.0, t)))
    segments, vertices = 24, []
    for x, half, thick, drop in outline:
        for k in range(segments):
            a = TAU * k / segments
            c, s = math.cos(a), math.sin(a)
            vertices.append((x, drop + half * math.copysign(abs(c) ** 0.7, c), thick * math.copysign(abs(s) ** 0.7, s)))
    faces = [(j * segments + k, j * segments + (k + 1) % segments, (j + 1) * segments + (k + 1) % segments, (j + 1) * segments + k) for j in range(22) for k in range(segments)]
    faces += [tuple(range(segments))[::-1], tuple(range(22 * segments, 23 * segments))]
    uvs = [(vertices[v][0] / 0.05, (v % segments) / segments) for f in faces for v in f]
    mesh = make_mesh(vertices, faces, uvs, True, 50)
    mesh.flip_normals() if mesh.polygons[0].normal.dot(mesh.polygons[0].center - Vector((mesh.polygons[0].center.x, 0, 0))) < 0 else None
    add("breadknife", mesh, "knife_handle")
    for x in (-0.028, -0.064, -0.100):
        for side in (1, -1):
            lathe("breadknife", "rivet", [(0.0036, 0), (0.0034, 0.0003), (0, 0.0005)], (0, 0, 0), 18).data.transform(
                Matrix.Translation((x, -0.0005, side * 0.0086)) @ Matrix.Scale(side, 4, (0, 0, 1)))
            if side < 0:
                groups["breadknife"][-1].data.flip_normals()


def smooth(a, b, x):
    t = min(1, max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
define_materials()
bread = loaf()
bread.name = "loaf"
bread_knife()
blade = join("breadknife")
log("loaf triangles", sum(len(p.vertices) - 2 for p in bread.data.polygons))
if "preview" in options:
    blade.location = (0.02, -0.14, 0.01)
    scene = bpy.context.scene
    world = bpy.data.worlds.new("w")
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.35, 0.35, 0.37, 1)
    light = bpy.data.objects.new("key", bpy.data.lights.new("key", "AREA"))
    light.data.energy, light.data.size, light.location, light.rotation_euler = 5, 0.3, (0.3, 0.3, 0.45), (-0.75, 0.6, 0)
    scene.collection.objects.link(light)
    scene.camera = camera((0.02, -0.33, 0.25), (0.0, -0.03, 0.01), 42)
    scene.cycles.samples = 48
    scene.render.resolution_x, scene.render.resolution_y = 1000, 700
    scene.view_settings.view_transform = "AgX"
    scene.render.filepath = "/tmp/doner_bread.png"
    bpy.ops.render.render(write_still=True)
else:
    export("bread.glb", [bread, blade])
