from contextlib import contextmanager

from mathutils.bvhtree import BVHTree

import kit
import shop
import wc
from kit import *

T, G = SOURCE / "textures", GENERATED
X0, X1, Y0, Y1, TOP = -3.30, -0.12, 3.95, 6.72, 2.60
OPENING = (5.78, 6.60)
SOLID, SMALL, GLOW, DOOR, SCREEN = "back", "backvtx", "backemit", "backdoor", "backscreen"
FREEZER = (-0.80, 4.40, -0.14, 5.55)
DESK = (-2.95, 3.97, -1.45, 4.67)
DESK_TOP = 0.745
RACK = (-3.27, 4.75, -2.85, 5.85)
SOFA = (-2.62, 5.92, -0.98, 6.69)
CHAIR = (-1.92, 5.02)
PAPER_CELL, PAPER_GAP, LIMPNESS, REACH = 0.010, 0.0010, 0.00004, 0.08
trees = {}
PRINTS = ("box_napkins", "box_foil", "box_bags", "box_spit", "box_chips", "sack_flour", "sack_onion", "pail", "oil", "rota", "cleaning", "bill_power",
          "bill_dunning", "bill_meat", "receipt", "news", "calendar", "smoking", "note", "spines")


def define_materials():
    mat("br_floor", diff=G / "br_lino_diff.jpg", nor=G / "br_lino_nor.jpg", rough=0.55, size=1.4)
    for part in ("lower", "upper"):
        mat(f"br_{part}", diff=G / f"br_{part}.jpg", nor=T / "beige_wall_001_nor.jpg", rough=0.45 if part == "lower" else 0.9, size=1.6)
    mat("br_ceiling", "#b5ad98", 0.95, nor=T / "beige_wall_001_nor.jpg", size=1.6)
    mat("br_cord", diff=G / "br_cord_diff.jpg", nor=G / "br_cord_nor.jpg", rough=0.95, size=0.5)
    mat("br_plaid", diff=G / "br_plaid.jpg", rough=0.95, size=0.55)
    mat("br_cork", diff=G / "br_cork.jpg", rough=0.95, size=0.4)
    mat("br_metal", "#74797a", 0.42, nor=G / "plastic_nor.jpg", size=0.4)
    mat("br_enamel", "#dcdad0", 0.30, nor=G / "plastic_nor.jpg", size=0.6)
    mat("br_cotton", "#c9c2b2", 0.95)
    mat("br_denim", "#222b40", 0.95, nor=G / "plastic_nor.jpg", size=0.05)
    mat("br_orange", "#c4541a", 0.45)
    mat("br_blue", "#1f4f94", 0.45)
    mat("br_mop", "#8d8470", 0.98)
    mat("br_wood", "#a88455", 0.75)
    mat("br_ash", "#6d6a66", 0.98)
    mat("br_tube", "#eefbe8", emit=9.0)
    mat("br_bulb", "#ffc27a", emit=14.0)
    mat("br_screen", "#101413", 0.2)
    for name in PRINTS:
        mat(f"br_{name}", diff=G / f"br_{name}.jpg", rough=0.85 if name not in ("pail", "oil", "spines") else 0.4)


@contextmanager
def adopted():
    """Parts the shop helpers add to the shop's own groups are moved into this room."""
    before = {name: len(kit.groups.get(name, [])) for name in ("fix", "vtx", "wcvtx")}
    yield
    for name, count in before.items():
        parts = kit.groups.get(name, [])
        kit.groups.setdefault(SOLID if name == "fix" else SMALL, []).extend(parts[count:])
        del parts[count:]


def moved(position, turn=0, tilt=None):
    matrix = Matrix.Translation(Vector(position)) @ Matrix.Rotation(math.radians(turn), 4, "Z")
    return matrix @ Matrix.Rotation(math.radians(tilt[0]), 4, tilt[1]) if tilt else matrix


def soft_box(material, size, position, turn=0, tilt=None, radius=0.06, puff=0.03, creases=0.004, printed=False, n=14, seed=0, pinch=0.0):
    local = np.random.default_rng(seed)
    half = np.array(size) / 2
    radius = min(radius, *(half * 0.98))
    waves = [(local.normal(0, 1, 3) * 9, local.uniform(0, TAU)) for _ in range(6)]
    index, vertices, faces = {}, [], []

    def corner(p):
        key = tuple(np.round(p, 5))
        if key not in index:
            q = p * half
            core = np.clip(q, -(half - radius), half - radius)
            normal = (q - core) / np.linalg.norm(q - core)
            bulge = puff * np.prod(np.where(np.abs(p) > 0.9999, 1, 1 - p**2))
            ripple = creases * sum(math.sin(q @ wave + phase) for wave, phase in waves) / 2
            point = core + normal * (radius + bulge + ripple)
            point[1] *= 1 - pinch * abs(p[2]) ** 6
            index[key] = len(vertices)
            vertices.append(point)
        return index[key]

    for axis in range(3):
        for side in (-1, 1):
            for i in range(n):
                for j in range(n):
                    loop = []
                    for a, b in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)):
                        p = np.zeros(3)
                        p[axis], p[(axis + 1) % 3], p[(axis + 2) % 3] = side, 2 * a / n - 1, 2 * b / n - 1
                        loop.append(corner(p))
                    faces.append(loop if side > 0 else loop[::-1])
    mesh = make_mesh(vertices, faces, None, True)
    if printed:
        for loop, uv in zip(mesh.loops, mesh.uv_layers[0].data):
            x, y, z = mesh.vertices[loop.vertex_index].co
            across = x / size[0] + 0.5
            uv.uv = (across if y < 0 else 1 - across, z / size[2] + 0.5)
    else:
        project_uv(mesh, tile_size[material])
    mesh.transform(moved(position, turn, tilt))
    return add(SMALL, mesh, material)


def panel(group, material, corners, uvs, matrix, steps=4):
    a, b, c, d = (Vector(p) for p in corners)
    vertices, coords = [], []
    for j in range(steps + 1):
        for i in range(steps + 1):
            u, v = i / steps, j / steps
            vertices.append(matrix @ a.lerp(b, u).lerp(d.lerp(c, u), v))
            coords.append((uvs[0] + (uvs[2] - uvs[0]) * u, uvs[1] + (uvs[3] - uvs[1]) * v))
    faces = [(j * (steps + 1) + i, j * (steps + 1) + i + 1, (j + 1) * (steps + 1) + i + 1, (j + 1) * (steps + 1) + i) for j in range(steps) for i in range(steps)]
    return add(group, make_mesh(vertices, faces, [coords[k] for f in faces for k in f]), material)


def slab(material, size, matrix, bevel=0.0015, group=SOLID):
    w, d, h = size
    part = box(group, material, -w / 2, -d / 2, 0, w / 2, d / 2, h, bevel)
    part.data.transform(matrix)
    return part


def carton(name, size, position, turn=0, tilt=None, opened=False):
    w, d, h = size
    matrix = moved(position, turn, tilt)
    print_name = f"br_{name}"
    x, y = w / 2, d / 2
    with prop("carton", 0.5 if opened else round(w * d * h * 60, 1), tub(x, y, h, 0.008) if opened else [((-x, -y, 0), (x, y, h))], matrix):
        for p, q in (((-x, -y), (x, -y)), ((x, -y), (x, y)), ((x, y), (-x, y)), ((-x, y), (-x, -y))):
            panel(SMALL, print_name, [(*p, 0), (*q, 0), (*q, h), (*p, h)], (0, 0, 1, 1), matrix, 8)
            if opened:
                inner = 0.006
                shrink = lambda s: (s[0] - math.copysign(inner, s[0]), s[1] - math.copysign(inner, s[1]))
                panel(SMALL, "cardboard", [(*shrink(q), 0.01), (*shrink(p), 0.01), (*shrink(p), h), (*shrink(q), h)], (0, 0, 1, 1), matrix, 8)
        if not opened:
            panel(SMALL, "cardboard", [(-x, -y, h), (x, -y, h), (x, y, h), (-x, y, h)], (0, 0, w / 0.4, d / 0.4), matrix, 8)
            panel(SMALL, "br_wood", [(-x, -0.025, h + 0.0006), (x, -0.025, h + 0.0006), (x, 0.025, h + 0.0006), (-x, 0.025, h + 0.0006)], (0, 0, 1, 1), matrix, 1)
            return
        panel(SMALL, "cardboard", [(-x, -y, 0.01), (x, -y, 0.01), (x, y, 0.01), (-x, y, 0.01)], (0, 0, 1, 1), matrix, 8)
        for side, (length, reach, angle) in enumerate(((w, d / 2, 62), (d, w / 3, 38), (w, d / 2, 74), (d, w / 3, 55))):
            turned = Matrix.Rotation(side * math.pi / 2, 4, "Z")
            out = y if side % 2 == 0 else x
            slab("cardboard", (length * 0.99, reach, 0.004), matrix @ turned @ Matrix.Translation((0, -out, h)) @ Matrix.Rotation(math.radians(angle), 4, "X") @ Matrix.Translation((0, -reach / 2, 0)), group=SMALL)


def lie(points, z, steps):
    """Heights at which a limp sheet with these grid points comes to rest on whatever is already there."""
    size = points.shape[0], points.shape[1]
    fine = [np.linspace(0, n - 1, 2 * n - 1) for n in size]
    grid = np.full((len(fine[0]), len(fine[1])), -np.inf)
    under = near(points.reshape(-1, 2), z)
    for a, v in enumerate(fine[0]):
        for b, u in enumerate(fine[1]):
            v0, u0 = int(v), int(u)
            corners = points[v0:v0 + 2 if v % 1 else v0 + 1, u0:u0 + 2 if u % 1 else u0 + 1]
            px, py = corners.reshape(-1, 2).mean(axis=0)
            grid[a, b] = height_at(under, px, py, z + REACH)
    padded = np.pad(grid, 2, constant_values=-np.inf)
    spread = np.max([padded[a:a + grid.shape[0], b:b + grid.shape[1]] for a in range(5) for b in range(5)], axis=0)
    support = spread[::2, ::2] + PAPER_GAP
    level = np.full(size, support.max())
    for _ in range(steps):
        around = np.pad(level, 1, mode="edge")
        level = np.maximum(support, (around[:-2, 1:-1] + around[2:, 1:-1] + around[1:-1, :-2] + around[1:-1, 2:]) / 4 - LIMPNESS)
    return level


def tree_of(obj):
    if obj.name not in trees or trees[obj.name][3] != len(obj.data.vertices):
        points = np.array([v.co for v in obj.data.vertices])
        trees[obj.name] = (BVHTree.FromPolygons([tuple(p) for p in points], [tuple(f.vertices) for f in obj.data.polygons]), points.min(axis=0), points.max(axis=0), len(points))
    return trees[obj.name]


def near(points, z):
    low, high = points.min(axis=0) - 0.01, points.max(axis=0) + 0.01
    found = [tree_of(obj) for group in (SOLID, SMALL) for obj in kit.groups.get(group, [])]
    return [tree for tree, a, b, _ in found if a[0] < high[0] and b[0] > low[0] and a[1] < high[1] and b[1] > low[1] and a[2] < z + REACH and b[2] > z - 0.3]


def height_at(under, x, y, start):
    hits = [tree.ray_cast(Vector((x, y, start)), Vector((0, 0, -1)), 0.4)[0] for tree in under]
    return max((hit.z for hit in hits if hit), default=-np.inf)


def top_of(x, y, radius, z):
    """Where something round and rigid put down here would stand."""
    rings = [(x + radius * k / 3 * math.cos(a), y + radius * k / 3 * math.sin(a)) for k in range(4) for a in np.linspace(0, TAU, 16, endpoint=False)]
    under = near(np.array(rings), z)
    return max(height_at(under, px, py, z + REACH) for px, py in rings) + 0.0004


def sheet(material, w, h, position, turn=0, curl=0.012, seed=0, steps=1500):
    """A sheet of paper dropped at a point: it settles over everything below it and its corners curl up."""
    local = np.random.default_rng(seed + 100)
    lift = local.uniform(0.2, 1, 4) * curl
    n, m = max(6, round(w / PAPER_CELL)), max(6, round(h / PAPER_CELL))
    x, y, z = position
    u, v = np.meshgrid(np.linspace(0, 1, n + 1), np.linspace(0, 1, m + 1))
    a = math.radians(turn)
    across, along = (u - 0.5) * w, (v - 0.5) * h
    points = np.stack([x + across * math.cos(a) - along * math.sin(a), y + across * math.sin(a) + along * math.cos(a)], axis=-1)
    corner = lift[0] * ((1 - u) * (1 - v)) ** 2 + lift[1] * (u * (1 - v)) ** 2 + lift[2] * (u * v) ** 2 + lift[3] * ((1 - u) * v) ** 2
    level = lie(points, z, steps) + corner
    vertices = np.dstack([points, level]).reshape(-1, 3)
    uvs = np.stack([u, v], axis=-1).reshape(-1, 2)
    faces = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)]
    return add(SMALL, make_mesh(vertices, faces, [uvs[k] for f in faces for k in f], True), material)


def ream(matrix, thick):
    """A squared-up stack of plain pages."""
    part = box(SMALL, "paper", -0.105, -0.148, 0, 0.105, 0.148, thick, 0)
    bm = bmesh.new()
    bm.from_mesh(part.data)
    for axis, length in ((0, 0.21), (1, 0.296)):
        for k in range(1, round(length / 0.02)):
            normal = Vector((axis == 0, axis == 1, 0))
            bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=normal * (k * length / round(length / 0.02) - length / 2), plane_no=normal)
    bm.to_mesh(part.data)
    bm.free()
    part.data.transform(matrix)


def paper_pile(position, count, turn, tops, seed=0):
    local = np.random.default_rng(seed)
    x, y, z = position
    z += 0.0005
    for i in range(count):
        thick = local.uniform(0.004, 0.016)
        ream(moved((x + local.normal(0, 0.006), y + local.normal(0, 0.006), z), turn + local.normal(0, 5)), thick)
        z += thick + 0.0004
    for i, name in enumerate(tops):
        sheet(f"br_{name}", 0.21, 0.297, (x + local.normal(0, 0.012), y + local.normal(0, 0.012), z), turn + local.normal(0, 9), 0.010, seed=seed + i)


def pail(position, turn=0, lid=True):
    with prop("pail", 2):
        lathe(SMALL, "br_pail", [(0.112, 0.012), (0.126, 0.235)], position, 40).data.transform(Matrix.Translation(Vector(position)) @ Matrix.Rotation(math.radians(turn), 4, "Z") @ Matrix.Translation(-Vector(position)))
        lathe(SMALL, "white_plastic", [(0, 0.002), (0.108, 0.002), (0.112, 0.012)], position, 40)
        top = [(0.126, 0.235), (0.133, 0.236), (0.133, 0.252), (0.128, 0.256)]
        lathe(SMALL, "white_plastic", top + ([(0.118, 0.250), (0, 0.250)] if lid else [(0.122, 0.252), (0.110, 0.03), (0, 0.03)]), position, 40)
        x, y, z = position
        a = math.radians(turn + 90)
        tube(SMALL, "tin", [(x + 0.135 * math.cos(t) * math.cos(a), y + 0.135 * math.cos(t) * math.sin(a) - 0.0, z + 0.225 - 0.10 * math.sin(t)) for t in np.linspace(0, math.pi, 15)], 0.002, 6)


def oil_tin(position, turn=0):
    with prop("tin", 4):
        matrix = moved(position, turn)
        w, d, h = 0.118, 0.118, 0.34
        for k in range(4):
            side = matrix @ Matrix.Rotation(k * math.pi / 2, 4, "Z")
            if k % 2 == 0:
                panel(SMALL, "br_oil", [(-w, -d, 0.012), (w, -d, 0.012), (w, -d, h), (-w, -d, h)], (0, 0, 1, 1), side)
            else:
                panel(SMALL, "yellow", [(-w, -d, 0.012), (w, -d, 0.012), (w, -d, h), (-w, -d, h)], (0, 0, 1, 1), side)
        for z0, z1 in ((0, 0.014), (h - 0.004, h + 0.008)):
            rim = box(SMALL, "tin", -w - 0.003, -d - 0.003, z0, w + 0.003, d + 0.003, z1, 0.003)
            rim.data.transform(matrix)
        cap = cylinder(SMALL, "red_paint", (w * 0.55, d * 0.55, h + 0.008), 0.024, 0.022, 20)
        handle = tube(SMALL, "tin", rounded_path([(-0.06, 0, h), (-0.06, 0, h + 0.045), (0.05, 0, h + 0.045), (0.05, 0, h)], 0.02), 0.005, 8)
        for part in (cap, handle):
            part.data.transform(matrix)


def shell():
    low = 1.25
    left, right = OPENING
    grid_quad(SOLID, "br_floor", (X0, Y0, 0), (1, 0, 0), (0, 1, 0), X1 - X0, Y1 - Y0, 0.4)
    grid_quad(SOLID, "br_ceiling", (X0, Y1, TOP), (1, 0, 0), (0, -1, 0), X1 - X0, Y1 - Y0, 0.4)
    for material, z0, z1 in (("br_lower", 0, low), ("br_upper", low, TOP)):
        for start, direction, length in (((X0, Y0), (0, 1, 0), Y1 - Y0), ((X0, Y1), (1, 0, 0), X1 - X0), ((X1, Y0), (-1, 0, 0), X1 - X0)):
            grid_quad(SOLID, material, (*start, z0), direction, (0, 0, 1), length, z1 - z0, 0.4)
        shop.wall_with_openings(material, (X1, Y1, 0), (0, -1, 0), Y1 - Y0, z0, z1, [(Y1 - right, Y1 - left, 0, 2.05)], SOLID)
    skirting = "anthracite"
    box(SOLID, skirting, X0, Y0, 0, X0 + 0.012, Y1, 0.07, 0.002)
    box(SOLID, skirting, X0, Y1 - 0.012, 0, X1, Y1, 0.07, 0.002)
    box(SOLID, skirting, X0, Y0, 0, X1, Y0 + 0.012, 0.07, 0.002)
    box(SOLID, skirting, X1 - 0.012, Y0, 0, X1, left - 0.03, 0.07, 0.002)
    for a in ((left - 0.03, 0, left + 0.05, 2.0), (right - 0.05, 0, right + 0.03, 2.0), (left - 0.03, 2.0, right + 0.03, 2.08)):
        box(SOLID, "white_paint", X1 - 0.016, a[0], a[1], -0.052, a[2], a[3], 0.004)
    box(SOLID, "steel", X1, left + 0.05, 0, 0.0, right - 0.05, 0.004, 0.001)


def leaf():
    """Authored in the closed position; the viewer swings it around the hinge at (-0.03, 6.55)."""
    y0, y1, front, back, top = OPENING[0] + 0.053, OPENING[1] - 0.053, 0.015, -0.030, 1.997
    height, thick = top - 0.008, front - back
    grid_quad(DOOR, "door_paint", (front, y0, 0.008), (0, 1, 0), (0, 0, 1), y1 - y0, height, 0.05)
    grid_quad(DOOR, "door_paint", (back, y1, 0.008), (0, -1, 0), (0, 0, 1), y1 - y0, height, 0.05)
    grid_quad(DOOR, "door_paint", (back, y0, 0.008), (1, 0, 0), (0, 0, 1), thick, height, 0.05)
    grid_quad(DOOR, "door_paint", (front, y1, 0.008), (-1, 0, 0), (0, 0, 1), thick, height, 0.05)
    grid_quad(DOOR, "door_paint", (back, y0, top), (1, 0, 0), (0, 1, 0), thick, y1 - y0, 0.05)
    for x, out in ((front, 1), (back, -1)):
        y, z = y0 + 0.08, 1.05
        plate = (x, x + 0.006) if out > 0 else (x - 0.006, x)
        box(DOOR, "chrome", plate[0], y - 0.02, z - 0.12, plate[1], y + 0.02, z + 0.06, 0.002)
        tube(DOOR, "chrome", rounded_path([(x, y, z), (x + out * 0.055, y, z), (x + out * 0.055, y + 0.12, z)], 0.015), 0.009, 12)
        cylinder(DOOR, "black", (x + (0.004 if out > 0 else -0.011), y, z - 0.085), 0.009, 0.007, 16, axis="x")
    sign(DOOR, "sign_private", (front + 0.002, (y0 + y1) / 2, 1.6), (1, 0, 0), 0.24, 0.09)


def lights():
    x, y = -1.75, 5.32
    box(SOLID, "white_plastic", x - 0.64, y - 0.075, TOP - 0.045, x + 0.64, y + 0.075, TOP, 0.006, segments=2)
    for side, material, group in ((-0.040, "br_tube", GLOW), (0.040, "white_plastic", SMALL)):
        cylinder(group, material, (x - 0.60, y + side, TOP - 0.070), 0.013, 1.20, 20, axis="x")
        for end in (-0.615, 0.60):
            box(SMALL, "white_plastic", x + end, y + side - 0.014, TOP - 0.090, x + end + 0.016, y + side + 0.014, TOP - 0.040, 0.003)
    light("br_ceiling_light", "AREA", (x, y - 0.04, TOP - 0.095), 40, (0.90, 1.0, 0.86), size=(1.2, 0.04))


def light(name, kind, position, energy, color, size=None, aim=None):
    data = bpy.data.lights.new(name, kind)
    data.energy, data.color = energy, color
    if kind == "AREA":
        data.shape, data.size, data.size_y = "RECTANGLE", *size
    else:
        data.spot_size, data.spot_blend, data.shadow_soft_size = math.radians(105), 0.5, 0.03
    obj = bpy.data.objects.new(name, data)
    obj.location = position
    if aim:
        obj.rotation_euler = (Vector(aim) - Vector(position)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.collection.objects.link(obj)


def pipes():
    duct_y, duct_z = 4.20, 2.40
    rings = []
    for x in np.arange(X0, X1 + 0.001, 0.06):
        rings += [(0.125, x), (0.125, x + 0.05), (0.129, x + 0.055)]
    lathe(SOLID, "steel", [(r, min(x, X1) - X0) for r, x in rings], (X0, duct_y, duct_z), 32, "metric", axis="x")
    for x in (-2.7, -1.0):
        tube(SOLID, "tin", [(x, duct_y + 0.13 * math.cos(a), duct_z + 0.13 * math.sin(a)) for a in np.linspace(0, math.pi, 13)], 0.004, 6)
        tube(SOLID, "tin", [(x, duct_y, duct_z + 0.13), (x, duct_y, TOP)], 0.004, 6)
    for offset, r, material in ((0.05, 0.022, "br_enamel"), (0.12, 0.016, "tin")):
        tube(SOLID, material, rounded_path([(X0 + offset, Y1 - 0.05, 0), (X0 + offset, Y1 - 0.05, 2.46), (X0 + offset, Y0 + 0.36, 2.46), (X0 + offset, Y0 + 0.36, TOP)], 0.05), r, 14)
    tube(SMALL, "black", [(x, 4.55 + 0.03 * math.sin(x * 5), TOP - 0.02 - 0.09 * abs(math.sin(x * 2.6))) for x in np.linspace(X0, X1, 60)], 0.005, 8)


def rack():
    x0, y0, x1, y1 = RACK
    levels = (0.12, 0.62, 1.12, 1.60, 1.98)
    for x in (x0, x1 - 0.035):
        for y in (y0, y1 - 0.035):
            box(SOLID, "br_metal", x, y, 0, x + 0.035, y + 0.035, 2.02, 0.002)
    for z in levels:
        box(SOLID, "br_metal", x0, y0, z - 0.03, x1, y1, z, 0.003)
    middle = (x0 + x1) / 2
    for i, (y, z, turn) in enumerate(((5.03, 0.19, 93), (5.06, 0.32, 86))):
        with prop("sack", 8):
            soft_box("br_sack_flour", (0.40, 0.13, 0.52), (middle + 0.01, y, z), turn, (-90, "X"), 0.055, 0.02, 0.006, True, seed=i, pinch=0.45)
    with prop("sack", 8):
        soft_box("br_sack_onion", (0.36, 0.26, 0.42), (middle + 0.02, 5.58, 0.33), 78, None, 0.12, 0.02, 0.012, True, seed=5)
    for i, y in enumerate((4.92, 5.19)):
        pail((middle + 0.04, y, levels[1]), 90 + i * 25)
    pail((middle + 0.03, 4.95, levels[1] + 0.252), 70)
    for y, turn in ((5.45, 84), (5.70, 97)):
        oil_tin((middle + 0.06, y, levels[1]), turn)
    carton("box_napkins", (0.42, 0.36, 0.30), (middle + 0.02, 5.00, levels[2]), 92)
    carton("box_foil", (0.36, 0.32, 0.19), (middle + 0.03, 5.44, levels[2]), 81)
    carton("box_bags", (0.34, 0.30, 0.17), (middle + 0.02, 5.42, levels[2] + 0.191), 98)
    with adopted():
        for i in range(4):
            shop.big_can((middle + 0.10, 5.70, levels[2] + 0.17 * i) if i < 2 else (middle - 0.08, 5.70, levels[2] + 0.17 * (i - 2)))
        shop.takeaway_boxes((middle + 0.08, 4.88, levels[3]), 7)
        shop.takeaway_boxes((middle + 0.05, 5.05, levels[3]), 4)
        for i in range(3):
            shop.paper_roll((middle + 0.09, 5.22 + i * 0.125, levels[3]))
    with prop("carton", 2):
        place("cardboard_box_01", (middle, 5.68, levels[3]), 84, 0.72, SMALL)
    carton("box_chips", (0.38, 0.34, 0.24), (middle, 5.05, levels[4]), 78)
    crate("plastic_crate_01", (middle, 5.58, levels[4]), 8, 1.0, SMALL)


def corner_stack():
    carton("box_spit", (0.50, 0.44, 0.40), (-2.99, 6.40, 0), 4)
    carton("box_spit", (0.50, 0.44, 0.40), (-2.97, 6.38, 0.401), -7)
    carton("box_chips", (0.46, 0.40, 0.33), (-3.00, 6.40, 0.802), 11)
    with prop("carton", 2):
        place("cardboard_box_01", (-2.96, 6.39, 1.133), 80, 0.8, SMALL)
    with prop("bag", 2.5):
        place("trashbag", (-2.60, 5.62, 0), 30, 0.86, SMALL)
    with prop("bag", 1.5):
        place("trashbag", (-2.86, 6.02, 0), 190, 0.62, SMALL)


def sofa():
    x0, y0, x1, y1 = SOFA
    arm, middle = 0.18, (x0 + x1) / 2
    box(SMALL, "br_wood", x0 + 0.06, y0 + 0.05, 0.05, x1 - 0.06, y1 - 0.04, 0.09, 0.004)
    soft_box("br_cord", (x1 - x0 - 0.1, y1 - y0 - 0.05, 0.22), (middle, (y0 + y1) / 2 + 0.01, 0.19), radius=0.03, puff=0.004)
    for x, seed in ((x0 + arm / 2, 1), (x1 - arm / 2, 2)):
        soft_box("br_cord", (arm, y1 - y0, 0.52), (x, (y0 + y1) / 2, 0.36), radius=0.075, puff=0.012, seed=seed)
    wide = (x1 - x0 - 2 * arm) / 2
    for side, seed, lean, sink in ((-1, 3, 2.0, 0.0), (1, 4, -3.0, -0.012)):
        x = middle + side * wide / 2
        soft_box("br_cord", (wide - 0.006, 0.56, 0.17), (x, y0 + 0.27, 0.375 + sink), lean, None, 0.055, 0.028, 0.004, seed=seed)
        soft_box("br_cord", (wide - 0.01, 0.20, 0.50), (x, y1 - 0.13, 0.66 + sink), 0, (-12 - side, "X"), 0.075, 0.035, 0.005, seed=seed + 4)
    drape(x1 - 0.86, x1 - 0.22, y0, y1)
    with prop("cushion", 0.5):
        soft_box("br_plaid", (0.42, 0.15, 0.40), (x0 + 0.42, y1 - 0.34, 0.66), 14, (-28, "X"), 0.06, 0.045, 0.004, seed=11, pinch=0.2)
    carton("box_foil", (0.34, 0.28, 0.22), (x1 - 0.42, y0 + 0.22, 0.478), 18, (3, "Y"), True)
    for i in range(4):
        with adopted():
            shop.paper_roll((x1 - 0.50 + 0.12 * (i % 2), y0 + 0.17 + 0.12 * (i // 2), 0.49))
    sheet("br_news", 0.29, 0.40, (x0 + 0.62, y0 + 0.05, 0.485), 24, 0.015, seed=3)
    sheet("br_news", 0.29, 0.40, (x0 + 0.67, y0 + 0.03, 0.485), -8, 0.015, seed=4)
    with prop("foam", 0.05):
        takeaway((x0 + 0.92, y0 + 0.17, 0.472), 20)


def drape(x0, x1, y0, y1):
    path = rounded_path([(0, y0 + 0.12, 0.488), (0, y1 - 0.37, 0.500), (0, y1 - 0.305, 0.70), (0, y1 - 0.225, 0.945), (0, y1 - 0.03, 0.965), (0, y1 - 0.012, 0.62)], 0.05, 7)
    fine = []
    for a, b in zip(path, path[1:]):
        steps = max(1, round((b - a).length / 0.035))
        fine += [a.lerp(b, k / steps) for k in range(steps)]
    path = fine + [path[-1]]
    n = 22
    vertices, uvs, run = [], [], 0
    for i, point in enumerate(path):
        tangent = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
        out = Vector((0, -tangent.z, tangent.y))
        run += (point - path[i - 1]).length if i else 0
        for k in range(n + 1):
            u = k / n
            fold = 0.010 + 0.007 * math.sin(u * 19 + 2.2 * math.sin(run * 5)) + 0.005 * math.sin(u * 41 + run * 11)
            slip = 0.05 * math.sin(run * 3.1) * (u - 0.4)
            vertices.append(Vector((x0 + (x1 - x0) * u + slip, 0, 0)) + point + out * fold)
            uvs.append((u * (x1 - x0) / 0.55, run / 0.55))
    faces = [(i * (n + 1) + k, i * (n + 1) + k + 1, (i + 1) * (n + 1) + k + 1, (i + 1) * (n + 1) + k) for i in range(len(path) - 1) for k in range(n)]
    add(SMALL, make_mesh(vertices, faces, [uvs[j] for f in faces for j in f], True), "br_plaid")


def takeaway(position, turn):
    """An eaten doner box: open lid, sauce and the crust nobody wanted."""
    matrix = moved(position, turn)
    parts = [box(SMALL, "white_plastic", -0.08, -0.075, 0, 0.08, 0.075, 0.006, 0.002)]
    for a in ((-0.08, -0.075, -0.074, 0.075), (0.074, -0.075, 0.08, 0.075), (-0.08, -0.075, 0.08, -0.069), (-0.08, 0.069, 0.08, 0.075)):
        parts.append(box(SMALL, "white_plastic", a[0], a[1], 0, a[2], a[3], 0.042, 0.001))
    parts.append(box(SMALL, "white_plastic", -0.08, 0.075, 0.036, 0.08, 0.081, 0.186, 0.002, rotate=(-18, "X", (0, 0.078, 0.04))))
    parts.append(lathe(SMALL, "sauce_hot", [(0.034, 0.0065), (0.028, 0.0085), (0, 0.0085)], (0.025, -0.02, 0), 18))
    for part in parts:
        part.data.transform(matrix)
    with adopted():
        wc.crumple(tuple(matrix @ Vector((-0.03, 0.01, 0.028))), 0.030)


def desk():
    x0, y0, x1, y1 = DESK
    box(SOLID, "oak", x0, y0, DESK_TOP - 0.028, x1, y1, DESK_TOP, 0.003, grain="h")
    for a, b, open_drawer in ((x0 + 0.02, x0 + 0.44, None), (x1 - 0.44, x1 - 0.02, 1)):
        box(SOLID, "br_metal", a, y0 + 0.02, 0.05, b, y1 - 0.05, DESK_TOP - 0.028, 0.003)
        for k in range(3):
            pull = 0.13 if k == open_drawer else 0
            z = 0.075 + k * 0.212
            box(SOLID, "br_metal", a + 0.01, y1 - 0.052 + pull, z, b - 0.01, y1 - 0.030 + pull, z + 0.20, 0.003)
            box(SOLID, "chrome", (a + b) / 2 - 0.06, y1 - 0.030 + pull, z + 0.15, (a + b) / 2 + 0.06, y1 - 0.018 + pull, z + 0.165, 0.003)
            if pull:
                for side in (a + 0.014, b - 0.020):
                    box(SOLID, "br_metal", side, y1 - 0.06, z + 0.01, side + 0.006, y1 - 0.05 + pull, z + 0.15, 0)
                box(SOLID, "paper", a + 0.03, y1 - 0.06, z + 0.10, b - 0.03, y1 - 0.055 + pull, z + 0.14, 0.001)
                for i in range(3):
                    sheet(("br_bill_power", "br_bill_meat", "br_receipt")[i], (0.21, 0.21, 0.08)[i], (0.297, 0.297, 0.20)[i], ((a + b) / 2 - 0.02 + i * 0.02, y1 + (0.075, 0.085, 0.055)[i], z + 0.170), (87, 94, 70)[i], 0.012, seed=i + 20)
        for x in (a + 0.03, b - 0.05):
            box(SOLID, "black", x, y0 + 0.05, 0, x + 0.02, y1 - 0.08, 0.05, 0)

    place("Television_01", (-2.60, 4.27, DESK_TOP), 158, 1.0, SMALL)
    monitor(moved((-2.60, 4.27, DESK_TOP), 158))
    sheet("br_bill_meat", 0.21, 0.297, (-2.56, 4.30, DESK_TOP + 0.45), 40, 0.012, seed=30)
    with adopted():
        shop.takeaway_boxes((-2.64, 4.35, top_of(-2.64, 4.35, 0.09, DESK_TOP + 0.45)), 2)

    paper_pile((-2.095, 4.19, DESK_TOP), 9, 8, ("bill_power", "bill_dunning"), 1)
    paper_pile((-1.812, 4.17, DESK_TOP), 5, -12, ("bill_meat",), 2)
    paper_pile((-2.10, 4.50, DESK_TOP), 2, 84, ("bill_dunning", "bill_power"), 3)
    sheet("br_bill_meat", 0.21, 0.297, (-1.82, 4.49, DESK_TOP), 17, 0.012, seed=31)
    sheet("br_receipt", 0.08, 0.20, (-1.99, 4.60, DESK_TOP + 0.03), 40, 0.012, seed=32)
    sheet("br_receipt", 0.08, 0.20, (-1.665, 4.575, DESK_TOP), 105, 0.012, seed=33)
    calculator((-1.80, 4.46, top_of(-1.80, 4.46, 0.075, DESK_TOP)), -14)
    with prop("ashtray", 0.2):
        ashtray((-1.61, 4.41, DESK_TOP))
    for x, y, r in ((-1.505, 4.60, 0.036), (-2.31, 4.55, 0.032), (-1.52, 4.27, 0.036)):
        mug((x, y, DESK_TOP), r)
    with adopted():
        with prop("can", 0.35):
            shop.drinks_can("can_cola", (-1.635, 4.262, DESK_TOP), 30)
        with prop("cup", 0.03):
            shop.ayran_cup((-2.36, 4.41, DESK_TOP), 200)
        with prop("napkin", 0.004):
            wc.crumple((-1.99, 4.42, top_of(-1.99, 4.42, 0.04, DESK_TOP) + 0.040), 0.032)
    with prop("pens", 0.15):
        for i in range(7):
            a = TAU * i / 7
            tube(SMALL, ("br_blue", "red_paint", "black", "yellow")[i % 4], [(-1.655, 4.06, DESK_TOP + 0.01), (-1.655 + 0.028 * math.cos(a), 4.06 + 0.028 * math.sin(a), DESK_TOP + 0.15)], 0.0038, 8)
        lathe(SMALL, "br_metal", [(0, 0.002), (0.034, 0.002), (0.036, 0.09), (0.033, 0.09), (0.032, 0.01), (0, 0.01)], (-1.655, 4.06, DESK_TOP), 24)
    desk_lamp()
    with chair((*CHAIR, 0), 24, SMALL):
        jacket()


def monitor(matrix):
    n = 16
    vertices, uvs = [], []
    for j in range(n + 1):
        for i in range(n + 1):
            u, v = 2 * i / n - 1, 2 * j / n - 1
            vertices.append(matrix @ Vector((-0.065 + 0.183 * u, -0.1735 - 0.021 * (1 - u * u) * (1 - v * v), 0.257 + 0.134 * v)))
            uvs.append((i / n, j / n))
    faces = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(n) for i in range(n)]
    add(SCREEN, make_mesh(vertices, faces, [uvs[k] for f in faces for k in f], True), "br_screen")


def desk_lamp():
    x, y, z = -1.53, 4.10, DESK_TOP
    lathe(SMALL, "br_orange", [(0.075, 0.0006), (0.078, 0.006), (0.076, 0.012), (0.070, 0.018), *((0.070 - 0.0072 * k, 0.018 + 0.00075 * k) for k in range(1, 9)), (0.006, 0.024), (0, 0.024)], (x, y, z), 32)
    elbow, head = (x + 0.03, y - 0.05, z + 0.32), (x - 0.18, y + 0.10, z + 0.46)
    for offset in (-0.012, 0.012):
        joints = [Vector((x + offset, y, z + 0.02)), Vector((elbow[0] + offset, elbow[1], elbow[2])), Vector((head[0] + offset, head[1], head[2]))]
        for a, b in zip(joints, joints[1:]):
            tube(SMALL, "br_orange", [a.lerp(b, k / 24) for k in range(25)], 0.005, 8)
    aim = (-0.25, 0.10, -1)
    turn = Matrix.Translation(Vector(head)) @ (-Vector(aim)).to_track_quat("Z", "Y").to_matrix().to_4x4()
    shade = [(0.020, 0.03), (0.030, 0.02), (0.045, -0.02), (0.082, -0.085), (0.080, -0.085), (0.042, -0.02), (0.018, 0.012), (0, 0.012)]
    for group, material, profile in ((SMALL, "br_orange", shade), (GLOW, "br_bulb", [(0, -0.070), (0.020, -0.062), (0.027, -0.045), (0.020, -0.022), (0.012, -0.005)])):
        part = lathe(group, material, profile, (0, 0, 0), 28)
        if group == SMALL:
            part.data.flip_normals()
        part.data.transform(turn)
    light("br_lamp_light", "SPOT", tuple(turn @ Vector((0, 0, -0.09))), 7, (1.0, 0.72, 0.42), aim=tuple(Vector(head) + Vector(aim)))


def calculator(position, turn):
    with prop("terminal", 0.12):
        matrix = moved(position, turn)
        parts = [box(SMALL, "black", -0.045, -0.07, 0, 0.045, 0.07, 0.016, 0.003), box(SMALL, "br_ash", -0.036, 0.035, 0.016, 0.036, 0.058, 0.017, 0)]
        for i in range(4):
            for j in range(5):
                parts.append(box(SMALL, "red_paint" if (i, j) == (0, 4) else "white_plastic", -0.036 + i * 0.019, -0.060 + j * 0.018, 0.016, -0.021 + i * 0.019, -0.047 + j * 0.018, 0.019, 0.0008))
        for part in parts:
            part.data.transform(matrix)


def ashtray(position):
    x, y, z = position
    lathe(SMALL, "tin", [(0, 0.001), (0.055, 0.001), (0.062, 0.024), (0.058, 0.026), (0.048, 0.008), (0, 0.008)], position, 32)
    lathe(SMALL, "br_ash", [(0.050, 0.012), (0.025, 0.020), (0, 0.022)], position, 20)
    local = np.random.default_rng(4)
    for i in range(15):
        a, r, lift = local.uniform(0, TAU), local.uniform(0.0, 0.042), local.uniform(0.018, 0.034)
        start = Vector((x + r * math.cos(a), y + r * math.sin(a), z + lift))
        direction = Vector((math.cos(a + local.normal(0, 0.8)), math.sin(a + local.normal(0, 0.8)), local.uniform(-0.1, 0.4))).normalized()
        tube(SMALL, "br_orange", [start, start + direction * 0.018], 0.0037, 8)
        tube(SMALL, "paper", [start + direction * 0.018, start + direction * 0.028], 0.0036, 8)


def mug(position, r):
    with prop("mug", 0.3):
        lathe(SMALL, "ceramic", [(0, 0.001), (r * 0.9, 0.001), (r, 0.006), (r, 0.088), (r - 0.004, 0.088), (r - 0.005, 0.03)], position, 28)
        lathe(SMALL, "tea", [(r - 0.004, 0.034), (0, 0.034)], position, 28)
        x, y, z = position
        tube(SMALL, "ceramic", [(x + r + 0.022 * math.sin(t), y, z + 0.046 + 0.026 * math.cos(t)) for t in np.linspace(0.1, math.pi - 0.1, 12)], 0.0045, 8)


def backrest(z):
    """Middle and half depth of the chair back at this height, in the chair's own frame."""
    heights = (0.45, 0.55, 0.65, 0.75, 0.80, 0.86, 0.92, 0.975)
    return np.interp(z, heights, (0.155, 0.163, 0.178, 0.200, 0.218, 0.260, 0.268, 0.275)), np.interp(z, heights, (0.045, 0.045, 0.047, 0.050, 0.054, 0.072, 0.066, 0.045))


def jacket():
    """A work jacket bunched up and slung over the chair back."""
    matrix = moved((*CHAIR, 0), 24)
    front = [(backrest(z)[0] - backrest(z)[1] - 0.009, z) for z in np.linspace(0.60, 0.89, 16)]
    over = [(0.271 - 0.073 * math.cos(t), 0.918 + 0.063 * math.sin(t)) for t in np.linspace(0, math.pi, 22)]
    behind = [(0.344 - 0.006 * k, z) for k, z in zip(np.linspace(0, 1, 20), np.linspace(0.90, 0.47, 20))]
    bundle(matrix, front + over + behind, -0.02, (0.108, 0.084, 0.124), 0.054, 3)


def bundle(matrix, path, middle, widths, thick, seed):
    """Cloth gathered into a thick strip along a path of (y, z), flat towards the chair and creased lengthwise on the outside."""
    local = np.random.default_rng(seed)
    creases = [(local.uniform(2.0, 6.0), local.uniform(0, TAU), local.uniform(1.5, 5), local.uniform(0.3, 0.8)) for _ in range(4)]
    walked = np.cumsum([0] + [math.dist(a, b) for a, b in zip(path, path[1:])])
    even = np.linspace(0, walked[-1], 180)
    smooth = [np.interp(even, walked, [point[k] for point in path]) for k in (0, 1)]
    for _ in range(12):
        for values in smooth:
            values[1:-1] = (values[:-2] + 2 * values[1:-1] + values[2:]) / 4
    line = [Vector((0, y, z)) for y, z in zip(*smooth)]
    runs = np.cumsum([0] + [(b - a).length for a, b in zip(line, line[1:])])
    rows, columns = max(24, round(runs[-1] / 0.011)), 97
    points, uvs = [], []

    def ring(at, shrink, sink):
        k = min(int(np.searchsorted(runs, at, side="right")) - 1, len(line) - 2)
        centre = line[k].lerp(line[k + 1], (at - runs[k]) / (runs[k + 1] - runs[k]))
        ahead = (line[min(k + 3, len(line) - 1)] - line[max(k - 2, 0)]).normalized()
        out = Vector((0, -ahead.z, ahead.y))
        share = at / runs[-1]
        wide = np.interp(share, (0, 0.45, 1), widths) * (1 + 0.07 * math.sin(at * 17 + seed))
        drift = middle + 0.016 * math.sin(at * 6 + seed)
        for i in range(columns):
            a = TAU * i / (columns - 1)
            c, s = math.cos(a), math.sin(a)
            across = math.copysign(abs(c) ** 0.75, c)
            height = max(0, s) ** 0.55
            crease = sum(1 - abs(math.sin(across * k + phase + swing * math.sin(at * bend + phase))) ** 0.7 for k, phase, bend, swing in creases) / len(creases)
            level = height * thick * (0.30 + 1.75 * crease)
            uneven = 0.016 * math.sin(across * 3.1 + seed) + 0.005 * math.sin(across * 8 + 1)
            hem = ahead * uneven * (share ** 8 - (1 - share) ** 8)
            inner = thick * 0.2
            points.append(matrix @ (centre + Vector((drift + across * wide * shrink * (0.90 + 0.20 * crease), 0, 0)) + out * (inner + (level - inner) * shrink) + hem + ahead * sink))
            uvs.append((i / (columns - 1) * 0.6 / 0.25, at / 0.25))

    ring(0, 0.05, 0.05)
    ring(0, 0.80, 0.03)
    ring(0, 0.93, 0.002)
    for at in np.linspace(0, runs[-1], rows):
        ring(at, 1, 0)
    ring(runs[-1], 0.93, -0.002)
    ring(runs[-1], 0.80, -0.03)
    ring(runs[-1], 0.05, -0.05)
    rows += 6
    faces = [(j * columns + i, (j + 1) * columns + i, (j + 1) * columns + i + 1, j * columns + i + 1) for j in range(rows - 1) for i in range(columns - 1)]
    add(SMALL, make_mesh(points, faces, [uvs[k] for f in faces for k in f], True), "br_denim")


def desk_wall():
    x, z = -1.98, 1.45
    box(SOLID, "br_wood", x - 0.48, Y0, z - 0.32, x + 0.48, Y0 + 0.018, z + 0.32, 0.003)
    grid_quad(SOLID, "br_cork", (x + 0.46, Y0 + 0.019, z - 0.30), (-1, 0, 0), (0, 0, 1), 0.92, 0.60)
    pinned = (("rota", 0.27, 0.07, 0.24, 0.34, 2), ("bill_dunning", 0.02, 0.10, 0.20, 0.28, -5), ("note", 0.03, -0.15, 0.17, 0.19, 7), ("bill_power", -0.19, 0.06, 0.20, 0.28, 4),
              ("receipt", -0.35, 0.10, 0.08, 0.20, -8), ("receipt", -0.36, -0.12, 0.08, 0.20, 5), ("bill_meat", 0.25, -0.17, 0.20, 0.28, -9))
    for i, (name, u, v, w, h, turn) in enumerate(pinned):
        sign(SMALL, f"br_{name}", (x + u, Y0 + 0.021 + i * 0.0012, z + v), (0, 1, 0), w, h, turn=turn)
        cylinder(SMALL, ("red_paint", "yellow", "br_blue")[i % 3], (x + u, Y0 + 0.021 + i * 0.0012, z + v + h * 0.42), 0.006, 0.010, 12, axis="y")
    sign(SMALL, "br_calendar", (-1.16, Y0 + 0.003, 1.50), (0, 1, 0), 0.29, 0.41, 0.002, "paper", 2)
    sign(SMALL, "br_cleaning", (-0.62, Y0 + 0.003, 1.52), (0, 1, 0), 0.24, 0.34, turn=-3)

    z = 1.92
    box(SOLID, "oak", -2.95, Y0, z - 0.024, -1.35, Y0 + 0.27, z, 0.002, grain="h")
    for x in (-2.8, -1.5):
        box(SOLID, "br_metal", x, Y0, z - 0.20, x + 0.02, Y0 + 0.012, z - 0.024, 0.001)
        box(SOLID, "br_metal", x, Y0, z - 0.036, x + 0.02, Y0 + 0.22, z - 0.024, 0.001)
    local = np.random.default_rng(12)
    x = -2.90
    for i in range(11):
        wide = 0.080 if i % 3 else 0.055
        leaning = 9 if i in (6, 7, 8) else 0
        if i == 6:
            x += 0.055
        binder((x + wide / 2, Y0 + 0.02 + local.uniform(0, 0.03), z), wide, int(local.integers(0, 8)), leaning)
        x += wide + (0.004 if not leaning else 0.006)
    binder((-1.66, Y0 + 0.14, z), 0.08, 3, 90)
    paper_pile((-1.60, Y0 + 0.155, z + 0.085), 3, 86, ("bill_meat",), 6)


def binder(position, wide, label, lean):
    with prop("binder", 0.9):
        x, y, z = position
        colours = ("anthracite", "br_blue", "red_paint", "anthracite", "br_metal", "yellow", "anthracite", "br_metal")
        parts = [box(SMALL, colours[label], -wide / 2, 0, 0, wide / 2, 0.285, 0.318, 0.002), box(SMALL, "paper", -wide / 2 + 0.004, 0.004, 0.012, wide / 2 - 0.004, 0.27, 0.3183, 0)]
        parts.append(panel(SMALL, "br_spines", [(wide / 2, 0.2856, 0), (-wide / 2, 0.2856, 0), (-wide / 2, 0.2856, 0.318), (wide / 2, 0.2856, 0.318)], (label / 8, 0, (label + 1) / 8, 1), Matrix.Identity(4)))
        pivot = Matrix.Translation((wide / 2, 0, 0)) if lean < 90 else Matrix.Translation((0, 0, wide / 2))
        turn = pivot @ Matrix.Rotation(math.radians(lean), 4, "Y") @ (Matrix.Translation((-wide / 2, 0, 0)) if lean < 90 else Matrix.Translation((0, 0, -0.159)))
        for part in parts:
            part.data.transform(Matrix.Translation((x, y, z)) @ turn)


def freezer():
    x0, y0, x1, y1 = FREEZER
    top = 0.86
    box(SOLID, "br_enamel", x0, y0, 0.05, x1, y1, top - 0.05, 0.012, segments=3)
    box(SOLID, "rubber", x0 + 0.008, y0 + 0.008, top - 0.055, x1 - 0.008, y1 - 0.008, top - 0.042, 0)
    box(SOLID, "br_enamel", x0 - 0.006, y0 - 0.004, top - 0.044, x1, y1 + 0.004, top, 0.012, segments=3)
    box(SOLID, "black", x0 + 0.02, y0 + 0.02, 0, x1 - 0.02, y1 - 0.02, 0.05, 0)
    box(SOLID, "anthracite", x0 - 0.028, 4.88, top - 0.040, x0 - 0.004, 5.08, top - 0.012, 0.008, segments=2)
    for i in range(9):
        box(SOLID, "black", x0 - 0.001, 4.50 + i * 0.022, 0.10, x0 + 0.004, 4.512 + i * 0.022, 0.22, 0)
    sign(SOLID, "br_box_spit", (x0 - 0.002, 5.26, 0.60), (-1, 0, 0), 0.26, 0.18, turn=-6)
    carton("box_spit", (0.46, 0.40, 0.34), (-0.42, 4.66, top), 84)
    carton("box_napkins", (0.40, 0.34, 0.26), (-0.40, 4.68, top + 0.341), 101)
    with prop("pail", 1):
        pail((-0.62, 5.03, top), 180, False)
        for dx, dy in ((0.02, 0.01), (-0.03, 0.03), (0.03, -0.04)):
            tube(SMALL, "chrome", [(-0.62 + dx, 5.03 + dy, top + 0.04), (-0.62 + dx * 3.2, 5.03 + dy * 2.6, top + 0.42)], 0.005, 8)
    sheet("br_news", 0.22, 0.30, (-0.32, 5.04, top), 90, 0.015, seed=40)
    tray = (-0.47, 5.34, top)
    with prop("tray", 0.5, [((-0.13, -0.13, 0), (0.13, 0.13, 0.0045))], Matrix.Translation(tray)):
        lathe(SMALL, "chrome", [(0, 0.004), (0.15, 0.004), (0.162, 0.018), (0.165, 0.017), (0.153, 0.0), (0, 0.0)], tray, 48)
    teapot((tray[0] + 0.03, tray[1] + 0.02, top + 0.005))
    for dx, dy in ((-0.10, -0.06), (-0.10, 0.05), (-0.02, -0.11)):
        mug((tray[0] + dx, tray[1] + dy, top + 0.005), 0.030)


def teapot(position):
    with prop("teapot", 1.1):
        x, y, z = position
        lathe(SMALL, "chrome", [(0, 0), (0.066, 0), (0.082, 0.02), (0.084, 0.055), (0.066, 0.092), (0.054, 0.100)], position, 40)
        lathe(SMALL, "chrome", [(0.050, 0.100), (0.060, 0.112), (0.063, 0.138), (0.050, 0.168), (0.040, 0.174), (0.022, 0.184), (0.004, 0.188)], position, 40)
        lathe(SMALL, "black", [(0.004, 0.186), (0.012, 0.194), (0.010, 0.206), (0, 0.209)], position, 20)
        for z0, reach in ((0.035, 0.080), (0.125, 0.060)):
            tube(SMALL, "chrome", rounded_path([(x, y - reach + 0.006, z + z0), (x, y - reach - 0.035, z + z0 + 0.02), (x, y - reach - 0.050, z + z0 + 0.055)], 0.015), 0.007, 10)
            tube(SMALL, "black", rounded_path([(x, y + reach - 0.01, z + z0 + 0.038), (x, y + reach + 0.045, z + z0 + 0.045), (x, y + reach + 0.045, z + z0 - 0.015)], 0.015), 0.007, 10)


def freezer_wall():
    y, z = 4.78, 1.86
    box(SOLID, "br_enamel", X1 - 0.09, y - 0.19, z - 0.26, X1, y + 0.19, z + 0.26, 0.006, segments=2)
    box(SOLID, "black", X1 - 0.092, y - 0.165, z - 0.235, X1 - 0.088, y + 0.165, z + 0.235, 0)
    for row in range(3):
        box(SOLID, "white_plastic", X1 - 0.098, y - 0.15, z - 0.17 + row * 0.15, X1 - 0.090, y + 0.15, z - 0.08 + row * 0.15, 0.002)
        for i in range(12):
            down = (row * 5 + i) % 11 == 0
            a = y - 0.142 + i * 0.0238
            box(SOLID, "red_paint" if i == 0 else "black", X1 - 0.110, a, z - 0.135 + row * 0.15 - (0.012 if down else 0), X1 - 0.097, a + 0.013, z - 0.112 + row * 0.15 - (0.012 if down else 0), 0.001)
    box(SOLID, "br_enamel", X1 - 0.10, y - 0.57, z - 0.255, X1 - 0.09, y - 0.19, z + 0.255, 0.003, rotate=(-38, "Z", (X1 - 0.095, y - 0.19, z)))
    for i in range(4):
        a = y - 0.10 + i * 0.06
        tube(SOLID, "white_plastic", [(X1 - 0.03, a, z + 0.25), (X1 - 0.03, a, TOP)], 0.010, 10)
    sign(SOLID, "br_smoking", (X1 - 0.003, 5.28, 1.58), (-1, 0, 0), 0.21, 0.297, turn=2)
    y = 5.66
    box(SOLID, "white_plastic", X1 - 0.012, y - 0.042, 1.06, X1, y + 0.042, 1.144, 0.004, segments=2)
    box(SOLID, "white_plastic", X1 - 0.020, y - 0.029, 1.073, X1 - 0.010, y + 0.029, 1.131, 0.004, rotate=(5, "Y"))
    tube(SOLID, "white_plastic", [(X1 - 0.010, y, 1.144), (X1 - 0.010, y, TOP)], 0.008, 10)
    for material, r, depth in (("nazar_blue", 0.055, 0.004), ("white_plastic", 0.036, 0.0055), ("nazar_light", 0.025, 0.0065), ("black", 0.012, 0.0075)):
        cylinder(SMALL, material, (X1 - depth, 6.19, 2.24), r, depth, 40, 0.001, axis="x")


def cleaning_corner():
    for k, turn in enumerate((3, -6, 8)):
        crate("plastic_crate_02", (-0.42, 4.17, k * 0.236), turn, 0.92, SMALL)
    for i in range(5):
        with adopted():
            with prop("can", 0.03):
                shop.drinks_can(("can_cola", "can_orange", "can_zitrone")[i % 3], (-0.58 + i * 0.075, 4.15 + 0.05 * (i % 2), 0.500), i * 50)
    x, y = -0.98, 4.20
    local = np.random.default_rng(3)
    with prop("bucket", 3):
        lathe(SMALL, "br_blue", [(0, 0.002), (0.125, 0.002), (0.132, 0.01), (0.160, 0.27), (0.168, 0.275), (0.166, 0.285), (0.155, 0.283), (0.128, 0.02), (0, 0.02)], (x, y, 0), 40)
        lathe(SMALL, "br_ash", [(0.146, 0.17), (0, 0.17)], (x, y, 0), 32)
        tube(SMALL, "br_wood", [(x + 0.02, y + 0.02, 0.10), (x + 0.10, Y0 + 0.03, 1.42)], 0.012, 12)
        for i in range(46):
            a, r = local.uniform(0, TAU), local.uniform(0.03, 0.10)
            over = i % 5 == 0
            points = [(x + 0.02, y + 0.02, 0.33), (x + 0.02 + r * 0.7 * math.cos(a), y + 0.02 + r * 0.7 * math.sin(a), 0.29)]
            points += [(x + 0.185 * math.cos(a), y + 0.185 * math.sin(a), 0.27), (x + 0.195 * math.cos(a), y + 0.195 * math.sin(a), 0.12)] if over else [(x + r * math.cos(a), y + r * math.sin(a), 0.16)]
            tube(SMALL, "br_mop", rounded_path(points, 0.03, 4), 0.006, 6)
    bx, by = -1.28, 4.06
    with prop("broom", 0.7):
        box(SMALL, "red_paint", bx - 0.15, by - 0.03, 0.055, bx + 0.15, by + 0.03, 0.085, 0.006)
        for i in range(26):
            for j in range(4):
                a, b = bx - 0.143 + i * 0.0114, by - 0.023 + j * 0.015
                tube(SMALL, "black", [(a, b, 0.06), (a + local.normal(0, 0.006), b + local.normal(0, 0.006), 0.002)], 0.0026, 5)
        tube(SMALL, "br_wood", [(bx, by, 0.08), (bx + 0.02, Y0 + 0.025, 1.36)], 0.012, 12)


def sofa_wall():
    sign(SMALL, "poster_istanbul", (-1.62, Y1 - 0.004, 1.58), (0, -1, 0), 0.50, 0.70, turn=-3)
    rail = 1.78
    box(SOLID, "br_wood", -2.72, Y1 - 0.02, rail - 0.03, -2.02, Y1, rail + 0.03, 0.003, grain="h")
    for x in (-2.62, -2.37, -2.12):
        tube(SMALL, "chrome", rounded_path([(x, Y1 - 0.02, rail), (x, Y1 - 0.07, rail - 0.01), (x, Y1 - 0.075, rail + 0.03)], 0.012), 0.005, 8)
    hanging("br_cotton", -2.62, rail, 0.17, 0.74, 5, 0.11)
    hanging("br_denim", -2.16, rail, 0.20, 0.66, 9, 0.14)
    shop.clock(SMALL, "back", (X0 + 0.002, 6.28, 2.02), 90)


def hanging(material, x, top, half, length, seed, depth):
    n, m = 30, 26
    vertices, uvs = [], []
    for j in range(m + 1):
        v = j / m
        width = half * min(1, 0.12 + 1.15 * v ** 0.8)
        for i in range(n + 1):
            u = 2 * i / n - 1
            bulge = (1 - u * u) ** 0.6 * (depth * (0.55 + 0.45 * v) + 0.016 * math.sin(u * 11 + seed) * min(1, v * 4) + 0.008 * math.sin(u * 23 + v * 5 + seed))
            vertices.append((x + u * width, Y1 - 0.026 - bulge, top - 0.005 - v * length - 0.02 * math.sin(u * 4 + seed) * v))
            uvs.append((i / n * 6, v * 12))
    faces = [(j * (n + 1) + i + 1, j * (n + 1) + i, (j + 1) * (n + 1) + i, (j + 1) * (n + 1) + i + 1) for j in range(m) for i in range(n)]
    add(SMALL, make_mesh(vertices, faces, [uvs[k] for f in faces for k in f], True), material)


def floor_mess():
    for w, d, position, turn in ((0.80, 0.52, (-1.62, 5.62, 0.001), 28), (0.62, 0.44, (-1.30, 5.30, 0.007), -17)):
        slab("cardboard", (w, d, 0.005), moved(position, turn))
        for offset in (-d / 6, d / 5):
            slab("br_wood", (w, 0.003, 0.0004), moved(position, turn) @ Matrix.Translation((0, offset, 0.005)))
    sheets = (("bill_power", -2.33, 5.24, 50), ("receipt", -1.12, 5.72, 20), ("news", -1.07, 5.05, 115), ("bill_dunning", -1.42, 4.86, -30), ("receipt", -0.62, 5.72, 80), ("receipt", -2.62, 4.99, 140), ("bill_meat", -0.80, 6.16, 12))
    for i, (name, x, y, turn) in enumerate(sheets):
        w, h = {"receipt": (0.08, 0.20), "news": (0.29, 0.40)}.get(name, (0.21, 0.297))
        sheet(f"br_{name}", w, h, (x, y, 0), turn, 0.015, seed=50 + i)
    with adopted():
        for x, y, r in ((-2.42, 5.06, 0.036), (-1.50, 4.80, 0.030), (-0.93, 5.55, 0.034), (-2.05, 5.72, 0.036), (-1.38, 4.62, 0.034), (-0.90, 6.35, 0.026), (-2.24, 5.52, 0.030)):
            with prop("napkin", 0.004):
                wc.crumple((x, y, top_of(x, y, r, 0) + r * 1.05), r)
    carton("box_napkins", (0.42, 0.36, 0.28), (-1.12, 4.72, 0.185), 38, (92, "X"), True)
    local = np.random.default_rng(21)
    for i in range(22):
        a, reach = math.radians(38 + local.normal(-55, 28)), local.uniform(0.18, 0.55)
        x, y = -1.20 + reach * math.cos(a) * 0.55, 4.86 + reach * 0.75
        sheet("paper", 0.164, 0.164, (x, y, 0), local.uniform(0, 90), 0.006, seed=70 + i)
    for x, y, turn, name in ((-1.86, 5.44, 0.4, "cola"), (-0.96, 5.72, 2.1, "orange"), (-2.18, 5.62, 4.4, "eistee")):
        with adopted():
            first = len(kit.groups["vtx"])
            with prop("can", 0.03):
                shop.drinks_can(f"can_{name}", (0, 0, 0), turn)
            for part in kit.groups["vtx"][first:]:
                part.data.transform(moved((x, y, 0.034), turn * 50, (90, "X")))
    with prop("jug", 0.2):
        place("plastic_bottle_gallon", (-2.44, 5.36, 0.065), 60, 0.85, SMALL, (90, "X"))
    for x, y in ((-0.70, 5.90), (-1.02, 5.92), (-1.70, 5.18)):
        with prop("onion", 0.15):
            place("yellow_onion", (x, y, 0.004), rng.uniform(0, 360), 1.0, SMALL, (70, "X"))
    strip = (-2.44, 4.86, 0)
    box(SMALL, "white_plastic", strip[0] - 0.15, strip[1] - 0.028, 0.001, strip[0] + 0.15, strip[1] + 0.028, 0.040, 0.005, rotate=(18, "Z"))
    cable = [(X0 + 0.02, 4.42, 0.30), (X0 + 0.05, 4.44, 0.01), (-2.98, 4.72, 0.008), (-2.80, 4.62, 0.008), (-2.74, 4.84, 0.008), (-2.59, 4.82, 0.012)]
    tube(SMALL, "black", rounded_path(cable, 0.05, 8), 0.0045, 8)
    tube(SMALL, "black", rounded_path([(-2.36, 4.88, 0.044), (-2.30, 4.98, 0.008), (-2.06, 4.78, 0.008), (-2.20, 4.60, 0.02), (-2.24, 4.20, 0.40), (-2.30, 4.02, 0.78)], 0.05, 8), 0.0042, 8)


def footprint():
    left, right = OPENING[0] + 0.05, OPENING[1] - 0.05
    block(X1, -1, 0, left)
    block(X1, right, 0, 8.4)
    block(X0 - 1, Y0 - 1, X0, Y1 + 1)
    block(X0 - 1, Y0 - 1, X1, Y0)
    block(X0 - 1, Y1, X1, Y1 + 0.6)
    block(*FREEZER)
    block(*DESK)
    block(*RACK)
    block(*SOFA)


def build():
    define_materials()
    shell()
    lights()
    pipes()
    rack()
    corner_stack()
    sofa()
    desk()
    desk_wall()
    freezer()
    freezer_wall()
    cleaning_corner()
    sofa_wall()
    floor_mess()
