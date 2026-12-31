from kit import *
from wc_tags import TILE_SIZE, WC_TAGS

T, G = SOURCE / "textures", GENERATED
X0, X1, Y0, Y1, TOP = 1.20, 3.00, 7.50, 9.60, 2.50
OPENING = (1.70, 2.55)
LEDGE = 9.42
TOILET_X, URINAL_Y, SINK_Y = 2.42, 8.90, 8.45
WATERLINE = 0.235
SOAP = (0.115, 0.130, 0.955)
PUDDLE = 0.641
SOLID, SMALL, GLOW, DOOR, MIRROR, PUMP = "wc", "wcvtx", "wcemit", "door", "wcmirror", "wcpump"

BOWL_OUTSIDE = [(0.056, 0.20, 0.004, 0.004, 0.004), (0.056, 0.20, 0.090, 0.120, 0.195), (0.10, 0.21, 0.125, 0.180, 0.208), (0.20, 0.24, 0.155, 0.235, 0.238),
                (0.30, 0.27, 0.175, 0.260, 0.268), (0.36, 0.28, 0.182, 0.265, 0.278), (0.392, 0.28, 0.184, 0.267, 0.278), (0.401, 0.28, 0.178, 0.260, 0.272),
                (0.402, 0.285, 0.160, 0.235, 0.240)]
BOWL_INSIDE = [(0.398, 0.30, 0.140, 0.205), (0.385, 0.30, 0.134, 0.197), (0.370, 0.30, 0.137, 0.200), (0.350, 0.30, 0.142, 0.206), (0.320, 0.30, 0.134, 0.190),
               (0.280, 0.295, 0.112, 0.158), (0.240, 0.285, 0.090, 0.127), (0.200, 0.270, 0.072, 0.100), (0.160, 0.250, 0.058, 0.080), (0.120, 0.220, 0.045, 0.060),
               (0.090, 0.190, 0.030, 0.040)]


def define_materials():
    mat("wc_tile", diff=G / "walltile_diff.jpg", nor=G / "walltile_nor.jpg", rmap=G / "walltile_rough.jpg", size=TILE_SIZE)
    mat("wc_floor", diff=G / "floor_diff.jpg", nor=G / "floor_nor.jpg", rmap=G / "floor_rough.jpg", size=1.5)
    mat("wc_plaster", diff=T / "beige_wall_001_diff.jpg", nor=T / "beige_wall_001_nor.jpg", rmap=T / "beige_wall_001_rough.jpg", size=1.6)
    mat("wc_ceramic", "#efece4", 0.10)
    mat("wc_lamp", "#eef3ff", emit=7.0)
    mat("mirror", "#c8ccd0", 0.03, 1.0)
    mat("satin", "#c4c6c6", 0.34, 1.0)
    mat("bristle", "#dfe3e2", 0.9)
    mat("soap", "#d98fa0", 0.15)
    for name in ("sign_hands", "sign_sit"):
        mat(name, diff=G / f"{name}.{'png' if (G / f'{name}.png').exists() else 'jpg'}", rough=0.6)
    for name in WC_TAGS:
        mat(f"graffiti_wc_{name}", diff=G / f"graffiti_wc_{name}.png", nor=G / f"graffiti_wc_{name}_nor.png", rough=0.45, alpha=True)


def smooth_rows(rows, steps=4):
    rows = [np.array(r, dtype=float) for r in rows]
    padded = [rows[0], *rows, rows[-1]]
    out = []
    for a, b, c, d in zip(padded, padded[1:], padded[2:], padded[3:]):
        for k in range(steps):
            t = k / steps
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out + [rows[-1]]


def outline(center, half_width, front, back, exponent=2.0, count=72):
    points = []
    for i in range(count + 1):
        c, s = math.cos(TAU * i / count), math.sin(TAU * i / count)
        n = 2.0 if s > 0 else exponent
        points.append((half_width * math.copysign(abs(c) ** (2 / n), c), center + (front if s > 0 else back) * math.copysign(abs(s) ** (2 / n), s)))
    return points


def closed_loft(group, material, sections):
    part = loft(group, material, sections)
    bm = bmesh.new()
    bm.from_mesh(part.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    inside_out = bm.calc_volume(signed=True) < 0
    if inside_out:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(part.data)
    bm.free()
    part.data.polygons.foreach_set("use_smooth", [True] * len(part.data.polygons))
    return part


def toilet():
    def at(u, f, z):
        return (TOILET_X + u, LEDGE - f, z)

    sections = [[at(u, f, z) for u, f in outline(c, a, front, back, 3.2)] for z, c, a, front, back in smooth_rows(BOWL_OUTSIDE)]
    inside = smooth_rows(BOWL_INSIDE)
    sections += [[at(u, f, z) for u, f in outline(c, a, b, b)] for z, c, a, b in inside]
    sections.append([at(0, 0.19, 0.09)] * 73)
    closed_loft(SMALL, "wc_ceramic", sections)

    outer, hole = (0.285, 0.186, 0.264, 0.205, 3.0), (0.300, 0.118, 0.182, 0.170, 2.4)
    def ring(z, grow):
        c, a, front, back, n = outer
        return [at(u, f, z) for u, f in outline(c, a - grow, front - grow, back - grow, n)]
    def rim(z, grow):
        c, a, front, back, n = hole
        return [at(u, f, z) for u, f in outline(c, a + grow, front + grow, back + grow, n)]
    closed_loft(SMALL, "white_plastic", [ring(0.406, 0.004), ring(0.410, 0), ring(0.420, 0), ring(0.426, 0.006), ring(0.428, 0.016),
                                         rim(0.427, 0.016), rim(0.424, 0.006), rim(0.418, 0), rim(0.410, 0), rim(0.406, 0.004), ring(0.406, 0.004)])

    def lid(depth, shrink):
        return [at(u * shrink, 0.052 + depth - 0.055 * ((0.24 + (f - 0.24) * shrink) / 0.5), 0.432 + (0.24 + (f - 0.24) * shrink) * 0.84) for u, f in outline(0.24, 0.184, 0.262, 0.205, 3.0)]
    closed_loft(SMALL, "white_plastic", [lid(0, s) for s in (0.002, 0.3, 0.6, 0.9, 0.985)] + [lid(0.006, 1.0), lid(0.012, 1.0)] + [lid(0.018, s) for s in (0.98, 0.9, 0.6, 0.3, 0.002)])
    for side in (-1, 1):
        cylinder(SMALL, "chrome", (TOILET_X + side * 0.075 - 0.02, LEDGE - 0.062, 0.424), 0.011, 0.04, 16, axis="x")

    box(SOLID, "white_plastic", TOILET_X - 0.123, LEDGE - 0.012, 0.93, TOILET_X + 0.123, LEDGE, 1.095, 0.005, segments=3)
    for name, x0, x1 in (("big", -0.108, 0.028), ("small", 0.034, 0.108)):
        box(f"wcflush{name}", "satin", TOILET_X + x0, LEDGE - 0.017, 0.945, TOILET_X + x1, LEDGE - 0.010, 1.08, 0.003, segments=2)


def urinal():
    def at(u, d, z):
        return (X0 + d, URINAL_Y + u, z)

    count = 72
    angles = [TAU * i / count for i in range(count + 1)]
    lean = lambda s: 0.215 - 0.105 * s
    sections = []
    for t in np.linspace(0, 1, 9):
        w, middle, tall = 0.150 + 0.022 * math.sin(math.pi * min(1, t * 0.9 + 0.1)), 0.85 + 0.05 * t, 0.29 - 0.045 * t
        sections.append([at(w * math.cos(a), lean(math.sin(a)) * math.sin(t * math.pi / 2) ** 0.8, middle + tall * math.sin(a)) for a in angles])
    for w, tall, out in ((0.151, 0.240, 0.007), (0.144, 0.232, 0.008), (0.136, 0.224, 0.003)):
        sections.append([at(w * math.cos(a), lean(math.sin(a)) + out, 0.90 + tall * math.sin(a)) for a in angles])
    for t in np.linspace(0.04, 1, 26):
        loop = []
        for a in angles:
            c, s = math.cos(a), math.sin(a)
            u = 0.136 * c * (1 - t) ** 0.62 + 0.012 * c * t
            z = (0.90 + 0.224 * s) * (1 - t) + 0.622 * t - 0.030 * math.sin(math.pi * t) * (1 - s) / 2
            d = lean(s) * (1 - t) + 0.165 * t - math.sin(math.pi * min(1, t * 1.15)) ** 0.7 * (0.010 + 0.085 * (1 + s) / 2) if t < 0.87 else lean(s) * (1 - t) + 0.165 * t
            loop.append(at(u, max(d, 0.028), z))
        sections.append(loop)
    loft(SMALL, "wc_ceramic", sections)
    tube(SMALL, "chrome", [at(0, 0.030, z) for z in np.linspace(1.42, 1.12, 16)], 0.011, 14)
    cylinder(SMALL, "chrome", at(0, 0.0, 1.42), 0.040, 0.030, 32, axis="x")
    cylinder(SMALL, "chrome", at(0, 0.030, 1.42), 0.021, 0.014, 24, axis="x")


def sink():
    def at(u, d, z):
        return (X1 - d, SINK_Y + u, z)

    rows = [(0.715, 0.16, 0.004, 0.004, 0.004), (0.715, 0.16, 0.05, 0.05, 0.05), (0.735, 0.17, 0.12, 0.10, 0.13), (0.785, 0.18, 0.19, 0.165, 0.178), (0.848, 0.19, 0.225, 0.193, 0.189),
            (0.861, 0.19, 0.220, 0.188, 0.186), (0.862, 0.20, 0.200, 0.165, 0.135), (0.858, 0.205, 0.182, 0.146, 0.112), (0.820, 0.205, 0.166, 0.130, 0.100), (0.775, 0.205, 0.125, 0.100, 0.080),
            (0.754, 0.205, 0.050, 0.045, 0.045), (0.750, 0.205, 0.012, 0.012, 0.012)]
    closed_loft(SMALL, "wc_ceramic", [[at(u, d, z) for u, d in outline(c, a, front, back, 3.0)] for z, c, a, front, back in smooth_rows(rows)])
    cylinder(SMALL, "chrome", at(0, 0.205, 0.7505), 0.021, 0.004, 28)
    lathe(SMALL, "chrome", [(0.024, 0), (0.024, 0.006), (0.017, 0.012), (0.016, 0.085), (0.013, 0.094), (0, 0.096)], at(0, 0.045, 0.861), 28)
    tube(SMALL, "chrome", rounded_path([at(0, 0.050, 0.925), at(0, 0.150, 0.945), at(0, 0.156, 0.915)], 0.016), 0.0095, 16)
    tube(SMALL, "chrome", [at(0, 0.045, 0.955), at(0.008, 0.085, 0.985)], 0.0055, 12)
    tube(SMALL, "chrome", rounded_path([at(0, 0.17, 0.72), at(0, 0.17, 0.66), at(0, 0.17, 0.56), at(0, 0.07, 0.56), at(0, 0.07, 0.62), at(0, 0.0, 0.62)], 0.03), 0.016, 16)

    box(SOLID, "anthracite", X1 - 0.016, SINK_Y - 0.235, 1.165, X1, SINK_Y + 0.235, 1.775, 0.003)
    quad(MIRROR, "mirror", [at(0.225, 0.0168, 1.175), at(-0.225, 0.0168, 1.175), at(-0.225, 0.0168, 1.765), at(0.225, 0.0168, 1.765)])
    u = SOAP[0]
    box(SMALL, "white_plastic", X1 - 0.080, SINK_Y + u - 0.048, 0.985, X1, SINK_Y + u + 0.048, 1.155, 0.012, segments=3)
    box(SMALL, "soap", X1 - 0.0815, SINK_Y + u - 0.012, 1.02, X1 - 0.078, SINK_Y + u + 0.012, 1.12, 0.002)
    tube(SMALL, "white_plastic", rounded_path([at(u, 0.05, 0.99), at(u, SOAP[1], 0.975), at(u, SOAP[1], SOAP[2])], 0.012), 0.0065, 14)
    box(PUMP, "white_plastic", X1 - 0.092, SINK_Y + u - 0.040, 0.998, X1 - 0.079, SINK_Y + u + 0.040, 1.022, 0.004, segments=3)
    box(SOLID, "white_plastic", X1 - 0.12, SINK_Y - 0.62, 1.20, X1, SINK_Y - 0.34, 1.56, 0.012, segments=3)
    quad(SMALL, "paper", [at(-0.40, 0.075, 1.12), at(-0.56, 0.075, 1.12), at(-0.56, 0.060, 1.20), at(-0.40, 0.060, 1.20)])


def accessories():
    cylinder(SMALL, "chrome", (X1 - 0.075, 9.02, 0.70), 0.006, 0.13, 12, axis="y")
    tube(SMALL, "chrome", [(X1 - 0.075 + 0.075 * t, 9.018, 0.70) for t in np.linspace(0, 1, 6)], 0.006, 12)
    lathe(SMALL, "paper", [(0.020, 0), (0.054, 0), (0.056, 0.003), (0.056, 0.097), (0.054, 0.100), (0.020, 0.100), (0.020, 0)], (X1 - 0.075, 9.01, 0.70), 40, axis="y")
    sheet = grid_quad(SMALL, "paper", (0, 0, 0), (0, 1, 0), (0, 0, 1), 0.098, 0.13, 0.015)
    sheet.data.transform(Matrix.Translation((X1 - 0.132, 8.911, 0.575)) @ Matrix.Rotation(math.pi, 4, "Z") @ Matrix.Translation((0, -0.098, 0)))
    for x in (2.80, 2.90):
        with prop("roll", 0.12):
            lathe(SMALL, "paper", [(0.020, 0), (0.054, 0), (0.056, 0.003), (0.056, 0.097), (0.054, 0.100), (0.020, 0.100), (0.020, 0)], (x, 9.50, 1.172), 36)
    with prop("brush", 0.5):
        lathe(SMALL, "white_plastic", [(0, 0), (0.052, 0), (0.054, 0.01), (0.044, 0.13), (0.040, 0.13), (0.036, 0.02), (0, 0.02)], (2.04, 9.33, 0), 32)
        tube(SMALL, "white_plastic", [(2.04, 9.33, 0.03), (2.045, 9.335, 0.40)], 0.0085, 12)
        lathe(SMALL, "bristle", [(0.01, 0.03), (0.034, 0.035), (0.036, 0.11), (0.012, 0.125)], (2.04, 9.33, 0), 24)
    with prop("bucket", 1.0):
        lathe(SMALL, "anthracite", [(0, 0), (0.105, 0), (0.112, 0.01), (0.128, 0.30), (0.122, 0.30), (0.106, 0.02), (0, 0.02)], (2.83, 7.76, 0), 40)
        for x, y, z, r in ((2.80, 7.75, 0.24, 0.045), (2.87, 7.80, 0.25, 0.04), (2.83, 7.70, 0.27, 0.042)):
            crumple((x, y, z), r)
    with prop("napkin", 0.004):
        crumple((2.62, 7.70, 0.028), 0.034)
    lathe(SOLID, "steel", [(0.056, 0.0005), (0.050, 0.003), (0.025, 0.003), (0, 0.003)], (1.95, 8.75, 0), 32)
    for i in range(5):
        cylinder(SMALL, "black", (1.95 + (i - 2) * 0.016, 8.75, 0.0028), 0.0045, 0.0008, 10)
    tube(SOLID, "white_paint", [(X0 + 0.04, Y1 - 0.02, 1.15), (X0 + 0.04, Y1 - 0.04, TOP)], 0.028, 18)
    for z in (1.35, 2.2):
        cylinder(SOLID, "chrome", (X0 + 0.04, Y1 - 0.037, z), 0.032, 0.018, 20)


def crumple(position, r):
    local = np.random.default_rng(int(abs(position[0]) * 977 + abs(position[1]) * 131))
    waves = [(Vector(local.normal(0, 1, 3)), local.uniform(0, TAU)) for _ in range(9)]
    n, m = 18, 12
    vertices = []
    for j in range(m + 1):
        for i in range(n):
            phi, a = math.pi * j / m, TAU * i / n
            d = Vector((math.sin(phi) * math.cos(a), math.sin(phi) * math.sin(a), math.cos(phi)))
            crease = sum(abs(math.sin(3.2 * d.dot(w) + p)) for w, p in waves) / 9
            vertices.append(d * r * (0.55 + 0.75 * crease) + Vector(position))
    faces = [(j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n) for j in range(m) for i in range(n)]
    add(SMALL, make_mesh(vertices, faces, [(0, 0)] * (4 * len(faces)), False), "paper")


def walls():
    left, right = OPENING
    grid_quad(SOLID, "wc_floor", (X0, Y0, 0), (1, 0, 0), (0, 1, 0), X1 - X0, Y1 - Y0, 0.6)
    grid_quad(SOLID, "wc_plaster", (X0, Y1, TOP), (1, 0, 0), (0, -1, 0), X1 - X0, Y1 - Y0, 0.6)
    for material, z0, z1 in (("wc_tile", 0, 1.80), ("wc_plaster", 1.80, TOP)):
        for start, direction, length in (((X0, Y0), (0, 1, 0), Y1 - Y0), ((X0, Y1), (1, 0, 0), X1 - X0), ((X1, Y1), (0, -1, 0), Y1 - Y0)):
            grid_quad(SOLID, material, (*start, z0), direction, (0, 0, 1), length, z1 - z0, 0.6)
    face = lambda material, a, b, z0, z1: grid_quad(SOLID, material, (b, Y0, z0), (-1, 0, 0), (0, 0, 1), b - a, z1 - z0, 0.6)
    for a, b in ((X0, left), (right, X1)):
        face("wc_tile", a, b, 0, 1.80)
        face("wc_plaster", a, b, 1.80, 2.05)
    face("wc_plaster", X0, X1, 2.05, TOP)
    for a in ((left - 0.03, 0, left + 0.05, 2.0), (right - 0.05, 0, right + 0.03, 2.0), (left - 0.03, 2.0, right + 0.03, 2.08)):
        box(SOLID, "white_paint", a[0], 7.451, a[1], a[2], 7.515, a[3], 0.004)
    box(SOLID, "steel", left + 0.05, 7.37, 0, right - 0.05, 7.52, 0.004, 0.001)
    box(SOLID, "wc_tile", X0, LEDGE, 0, X1, Y1, 1.15, 0)
    box(SOLID, "granite", X0, LEDGE - 0.012, 1.15, X1, Y1, 1.17, 0.003)

    box(GLOW, "wc_lamp", 1.80, 8.50, TOP - 0.052, 2.40, 8.60, TOP - 0.012, 0.014, segments=3)
    box(SOLID, "white_plastic", 1.77, 8.47, TOP - 0.018, 2.43, 8.63, TOP, 0.004)
    lamp = bpy.data.lights.new("wc_light", "AREA")
    lamp.shape, lamp.size, lamp.size_y, lamp.energy, lamp.color = "RECTANGLE", 0.6, 0.1, 34, (1.0, 0.97, 0.90)
    obj = bpy.data.objects.new("wc_light", lamp)
    obj.location = (2.10, 8.55, TOP - 0.06)
    bpy.context.scene.collection.objects.link(obj)

    sign(SOLID, "sign_sit", (1.80, LEDGE + 0.178, 1.50), (0, -1, 0), 0.26, 0.17, 0.003, "white_paint")
    sign(SOLID, "sign_hands", (X1 - 0.004, SINK_Y - 0.48, 1.70), (-1, 0, 0), 0.24, 0.14, 0.003, "white_paint")
    for (name, tag), normal in zip(WC_TAGS.items(), ((1, 0, 0), (0, -1, 0))):
        middle = (X0 + 0.0015, tag["along"], tag["height"]) if normal[0] else (tag["along"], Y1 - 0.0015, tag["height"])
        sign(SOLID, f"graffiti_wc_{name}", middle, normal, tag["width"], tag["tall"], turn=tag["turn"])


def leaf():
    """Authored in the closed position; the viewer swings it around the hinge at (1.75, 7.43)."""
    x0, x1, front, back, top = OPENING[0] + 0.053, OPENING[1] - 0.053, 7.385, 7.43, 1.997
    grid_quad(DOOR, "door_paint", (x0, front, 0.008), (1, 0, 0), (0, 0, 1), x1 - x0, top - 0.008, 0.05)
    grid_quad(DOOR, "door_paint", (x1, back, 0.008), (-1, 0, 0), (0, 0, 1), x1 - x0, top - 0.008, 0.05)
    edges = [((x0, back, 0.008), (0, -1, 0), (0, 0, 1), back - front, top - 0.008), ((x1, front, 0.008), (0, 1, 0), (0, 0, 1), back - front, top - 0.008),
             ((x0, front, top), (1, 0, 0), (0, 1, 0), x1 - x0, back - front)]
    for edge in edges:
        grid_quad(DOOR, "door_paint", *edge, 0.05)
    for y, out in ((front, -1), (back, 1)):
        x, z = x1 - 0.08, 1.05
        plate = (y - 0.006, y) if out < 0 else (y, y + 0.006)
        box(DOOR, "chrome", x - 0.02, plate[0], z - 0.12, x + 0.02, plate[1], z + 0.06, 0.002)
        tube(DOOR, "chrome", rounded_path([(x, y, z), (x, y + out * 0.055, z), (x - 0.12, y + out * 0.055, z)], 0.015), 0.009, 12)
        cylinder(DOOR, "black", (x, y + (0.012 if out > 0 else -0.004), z - 0.085), 0.009, 0.007, 16, axis="y")
    sign(DOOR, "sign_wc", ((x0 + x1) / 2, front - 0.002, 1.55), (0, -1, 0), 0.20, 0.20)


def footprint():
    left, right = OPENING[0] + 0.05, OPENING[1] - 0.05
    block(-1, 7.4, left, 7.51)
    block(right, 7.4, 5.6, 7.51)
    block(X0 - 1, 7.45, X0, 10.6)
    block(X1, 7.45, X1 + 1, 10.6)
    block(X0, LEDGE, X1, 10.6)
    block(TOILET_X - 0.16, LEDGE - 0.50, TOILET_X + 0.16, LEDGE)
    block(X0, URINAL_Y - 0.13, X0 + 0.24, URINAL_Y + 0.13)
    block(X1 - 0.33, SINK_Y - 0.20, X1, SINK_Y + 0.20)


def liquid_shapes():
    inside = np.array(smooth_rows(BOWL_INSIDE))[::-1]
    levels = np.linspace(0.09, 0.30, 8)
    sections = [[float(np.interp(z, inside[:, 0], inside[:, k])) for k in (2, 3, 1)] for z in levels]
    rings = [[float(v) for v in row] for row in inside if WATERLINE - 0.09 < row[0] < 0.36]
    return {
        "toilet": {"x": TOILET_X, "wall": LEDGE, "level": WATERLINE, "low": float(levels[0]), "high": float(levels[-1]), "sections": sections, "rings": rings},
        "urinal": {"x": X0 + 0.165, "y": URINAL_Y, "level": PUDDLE},
        "sink": {"x": X1 - 0.205, "y": SINK_Y, "wall": X1, "spout": [0.156, 0.918], "basin": 0.767, "soap": SOAP},
        "door": {"hinge": [OPENING[0] + 0.05, 7.43], "width": OPENING[1] - OPENING[0] - 0.1},
    }


def build():
    define_materials()
    walls()
    toilet()
    urinal()
    sink()
    accessories()
