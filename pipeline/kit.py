import math
from contextlib import contextmanager
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

SOURCE = Path(__file__).parent / "source"
GENERATED = SOURCE / "generated"
TAU = math.tau

groups = {}
materials = {}
tile_size = {}
colliders = []
props = []
loose = []
rng = np.random.default_rng(11)


def to_linear(c):
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c)


def hex_color(code):
    return tuple(int(code[i:i + 2], 16) / 255 for i in (1, 3, 5))


def image_node(nodes, path, data):
    node = nodes.new("ShaderNodeTexImage")
    node.image = bpy.data.images.load(str(path), check_existing=True)
    node.image.colorspace_settings.name = "Non-Color" if data else "sRGB"
    return node


def mat(name, color="#cccccc", rough=0.5, metal=0.0, diff=None, nor=None, nor_scale=1.0, rmap=None,
        size=1.0, emit=0.0, alpha=False):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    nodes, links = material.node_tree.nodes, material.node_tree.links
    shader = next(n for n in nodes if n.type == "BSDF_PRINCIPLED")
    base = to_linear(hex_color(color))
    shader.inputs["Base Color"].default_value = (*base, 1)
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Metallic"].default_value = metal
    if diff:
        texture = image_node(nodes, diff, False)
        if emit:
            links.new(texture.outputs["Color"], shader.inputs["Emission Color"])
            shader.inputs["Base Color"].default_value = (0, 0, 0, 1)
        else:
            links.new(texture.outputs["Color"], shader.inputs["Base Color"])
        if alpha:
            links.new(texture.outputs["Alpha"], shader.inputs["Alpha"])
    elif emit:
        shader.inputs["Emission Color"].default_value = (*base, 1)
        shader.inputs["Base Color"].default_value = (0, 0, 0, 1)
    shader.inputs["Emission Strength"].default_value = emit
    if rmap:
        texture = image_node(nodes, rmap, True)
        split = nodes.new("ShaderNodeSeparateColor")
        links.new(texture.outputs["Color"], split.inputs["Color"])
        links.new(split.outputs["Green"], shader.inputs["Roughness"])
        if metal or GENERATED in Path(rmap).parents:
            links.new(split.outputs["Blue"], shader.inputs["Metallic"])
    if nor:
        texture = image_node(nodes, nor, True)
        normal = nodes.new("ShaderNodeNormalMap")
        normal.inputs["Strength"].default_value = nor_scale
        links.new(texture.outputs["Color"], normal.inputs["Color"])
        links.new(normal.outputs["Normal"], shader.inputs["Normal"])
    materials[name] = material
    tile_size[name] = size
    return name


def add(group, mesh, *material_names):
    if not mesh.materials:
        for name in material_names:
            mesh.materials.append(materials[name])
    obj = bpy.data.objects.new(mesh.name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    groups.setdefault(group, []).append(obj)
    if loose:
        number = mesh.attributes.new("_PROP", "FLOAT", "POINT")
        number.data.foreach_set("value", [float(loose[-1])] * len(mesh.vertices))
        obj["loose"] = True
    return obj


@contextmanager
def prop(name, mass, boxes=(), frame=None):
    """Everything added inside belongs to one thing that can be picked up. Hollow things give the boxes they are made of, in their own frame."""
    if loose:
        yield
        return
    frame = frame or Matrix.Identity(4)
    turn = frame.to_quaternion()
    solid = []
    for low, high in boxes:
        x, y, z = frame @ ((Vector(low) + Vector(high)) / 2)
        half = [(b - a) / 2 for a, b in zip(low, high)]
        solid.append([round(v, 5) for v in (x, z, -y, half[0], half[2], half[1], turn.x, turn.z, -turn.y, turn.w)])
    props.append({"name": name, "mass": mass, **({"boxes": solid} if solid else {})})
    loose.append(len(props))
    try:
        yield
    finally:
        loose.pop()


def tub(x, y, z, wall):
    """The floor and four walls of an open box of this half width, half depth and height."""
    return [((-x, -y, 0), (x, y, wall)), ((-x, -y, 0), (-x + wall, y, z)), ((x - wall, -y, 0), (x, y, z)), ((-x, -y, 0), (x, -y + wall, z)), ((-x, y - wall, 0), (x, y, z))]


CHAIR = [((-0.21, -0.24, 0.33), (0.21, 0.19, 0.47)), ((-0.205, 0.10, 0.45), (0.205, 0.215, 0.64)), ((-0.21, 0.14, 0.62), (0.21, 0.265, 0.82)), ((-0.21, 0.20, 0.80), (0.21, 0.325, 0.973)),
         *(((x - 0.02, y - 0.02, 0), (x + 0.02, y + 0.02, 0.35)) for x in (-0.158, 0.158) for y in (-0.205, 0.185))]


@contextmanager
def chair(position, turn, group="vtx"):
    """A chair, together with whatever is added to it inside."""
    with prop("chair", 6.5, CHAIR, Matrix.Translation(Vector(position)) @ Matrix.Rotation(math.radians(turn), 4, "Z")):
        place("dining_chair_02", position, turn, 1.0, group)
        yield


CRATES = {"plastic_crate_01": tub(0.149, 0.204, 0.252, 0.010), "plastic_crate_02": tub(0.253, 0.203, 0.252, 0.010)}


def crate(name, position, turn, scale, group="vtx"):
    frame = Matrix.Translation(Vector(position)) @ Matrix.Rotation(math.radians(turn), 4, "Z")
    with prop("crate", 1.6, [([v * scale for v in low], [v * scale for v in high]) for low, high in CRATES[name]], frame):
        place(name, position, turn, scale, group)


def make_mesh(vertices, faces, uvs=None, smooth=False, sharp_angle=None):
    mesh = bpy.data.meshes.new("part")
    mesh.from_pydata([tuple(v) for v in vertices], [], [tuple(f) for f in faces])
    layer = mesh.uv_layers.new(name="UVMap")
    if uvs is not None:
        layer.data.foreach_set("uv", np.asarray(uvs, dtype=np.float32).ravel())
    if smooth:
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
        if sharp_angle:
            mesh.set_sharp_from_angle(angle=math.radians(sharp_angle))
    return mesh


def project_uv(mesh, size, grain="z"):
    layer = mesh.uv_layers[0].data
    for polygon in mesh.polygons:
        n = polygon.normal
        axis = max(range(3), key=lambda i: abs(n[i]))
        for loop in polygon.loop_indices:
            x, y, z = mesh.vertices[mesh.loops[loop].vertex_index].co
            u, v = [(y, z), (x, z), (x, y)][axis]
            if grain == "h":
                u, v = v, u
            layer[loop].uv = (u / size, v / size)


def box(group, material, x0, y0, z0, x1, y1, z1, bevel=0.002, grain="z", rotate=None, segments=1):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    center = Vector(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    for v in bm.verts:
        v.co = Vector((v.co.x * (x1 - x0), v.co.y * (y1 - y0), v.co.z * (z1 - z0)))
    if bevel:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=segments, profile=0.5, affect="EDGES")
    mesh = bpy.data.meshes.new("box")
    mesh.uv_layers.new(name="UVMap")
    bm.to_mesh(mesh)
    bm.free()
    mesh.transform(Matrix.Translation(center))
    if not mesh.uv_layers:
        mesh.uv_layers.new(name="UVMap")
    project_uv(mesh, tile_size[material], grain)
    if rotate:
        angle, axis = rotate[:2]
        pivot = Vector(rotate[2]) if len(rotate) > 2 else center
        mesh.transform(Matrix.Translation(pivot) @ Matrix.Rotation(math.radians(angle), 4, axis) @ Matrix.Translation(-pivot))
    return add(group, mesh, material)


def quad(group, material, corners, uvs=((0, 0), (1, 0), (1, 1), (0, 1))):
    return add(group, make_mesh(corners, [(0, 1, 2, 3)], uvs), material)


def grid_quad(group, material, origin, u_axis, v_axis, w, h, step=0.25):
    size = tile_size[material]
    nu, nv = max(1, round(w / step)), max(1, round(h / step))
    origin, u_axis, v_axis = Vector(origin), Vector(u_axis), Vector(v_axis)
    points = [origin + u_axis * (w * i / nu) + v_axis * (h * j / nv) for j in range(nv + 1) for i in range(nu + 1)]
    faces, uvs = [], []
    for j in range(nv):
        for i in range(nu):
            a = j * (nu + 1) + i
            face = (a, a + 1, a + nu + 2, a + nu + 1)
            faces.append(face)
            uvs += [(points[k].dot(u_axis) / size, points[k].dot(v_axis) / size) for k in face]
    return add(group, make_mesh(points, faces, uvs), material)


def sign(group, material, center, normal, w, h, thickness=0.0, back="black", turn=0):
    center, normal = Vector(center), Vector(normal).normalized()
    right = (-normal).cross(Vector((0, 0, 1))).normalized() if abs(normal.z) < 0.99 else Vector((0, -1, 0))
    if turn:
        right = Matrix.Rotation(math.radians(turn), 3, normal) @ right
    up = normal.cross(right)
    if thickness:
        frame = Matrix((right, up, normal)).transposed().to_4x4()
        slab = box(group, back, -w / 2 - 0.004, -h / 2 - 0.004, -thickness, w / 2 + 0.004, h / 2 + 0.004, -0.0008, 0.001)
        slab.data.transform(Matrix.Translation(center) @ frame)
    corners = [center - right * w / 2 - up * h / 2, center + right * w / 2 - up * h / 2,
               center + right * w / 2 + up * h / 2, center - right * w / 2 + up * h / 2]
    return quad(group, material, corners)


def lathe(group, material, profile, center, segments=32, uv_mode="wrap", sharp=35, axis="z", arc=TAU):
    profile = [(max(r, 0.00002), z) for r, z in profile]
    size = tile_size[material]
    lengths = np.concatenate([[0], np.cumsum([math.dist(a, b) for a, b in zip(profile, profile[1:])])])
    total = lengths[-1]
    vertices, faces, uvs = [], [], []
    closed = arc == TAU
    columns = segments if closed else segments + 1
    for r, z in profile:
        vertices += [(r * math.cos(arc * i / segments), r * math.sin(arc * i / segments), z) for i in range(columns)]
    for j in range(len(profile) - 1):
        for i in range(segments):
            k = (i + 1) % columns
            faces.append((j * columns + i, j * columns + k, (j + 1) * columns + k, (j + 1) * columns + i))
            u0, u1 = i / segments, (i + 1) / segments
            v0, v1 = lengths[j], lengths[j + 1]
            if uv_mode == "wrap":
                uvs += [(u0, v0 / total), (u1, v0 / total), (u1, v1 / total), (u0, v1 / total)]
            elif uv_mode == "cap":
                uvs += [(vertices[f][0] / size + 0.5, vertices[f][1] / size + 0.5) for f in faces[-1]]
            else:
                around = arc * max(p[0] for p in profile) / size
                uvs += [(u0 * around, v0 / size), (u1 * around, v0 / size), (u1 * around, v1 / size), (u0 * around, v1 / size)]
    mesh = make_mesh(vertices, faces, uvs, True, sharp)
    if axis != "z":
        mesh.transform(Matrix.Rotation(math.radians(90), 4, "Y" if axis == "x" else "X"))
    mesh.transform(Matrix.Translation(Vector(center)))
    return add(group, mesh, material)


def cylinder(group, material, center, r, h, segments=24, bevel=0.002, axis="z", uv_mode="metric"):
    b = min(bevel, r / 3, h / 3)
    return lathe(group, material, [(0, 0), (r - b, 0), (r, b), (r, h - b), (r - b, h), (0, h)], center, segments, uv_mode, axis=axis)


def tube(group, material, points, r, segments=10):
    points = [Vector(p) for p in points]
    size = tile_size[material]
    vertices, faces, uvs = [], [], []
    normal = None
    run = 0
    runs = []
    for i, point in enumerate(points):
        tangent = (points[min(i + 1, len(points) - 1)] - points[max(i - 1, 0)]).normalized()
        if normal is None:
            normal = tangent.orthogonal().normalized()
        normal = (normal - tangent * normal.dot(tangent)).normalized()
        side = tangent.cross(normal)
        vertices += [point + (normal * math.cos(TAU * k / segments) + side * math.sin(TAU * k / segments)) * r for k in range(segments)]
        run += (point - points[i - 1]).length if i else 0
        runs.append(run)
    for i in range(len(points) - 1):
        for k in range(segments):
            n = (k + 1) % segments
            faces.append((i * segments + k, i * segments + n, (i + 1) * segments + n, (i + 1) * segments + k))
            uvs += [(k / segments * r * TAU / size, runs[i] / size), ((k + 1) / segments * r * TAU / size, runs[i] / size),
                    ((k + 1) / segments * r * TAU / size, runs[i + 1] / size), (k / segments * r * TAU / size, runs[i + 1] / size)]
    last = (len(points) - 1) * segments
    faces += [tuple(reversed(range(segments))), tuple(range(last, last + segments))]
    uvs += [(0, 0)] * (2 * segments)
    return add(group, make_mesh(vertices, faces, uvs, True, 50), material)


def rounded_path(points, radius, steps=6):
    points = [Vector(p) for p in points]
    path = [points[0]]
    for a, b, c in zip(points, points[1:], points[2:]):
        start, end = b + (a - b).normalized() * radius, b + (c - b).normalized() * radius
        path += [start.lerp(b, t).lerp(b.lerp(end, t), t) for t in np.linspace(0, 1, steps)]
    return path + [points[-1]]


def open_tray(group, material, x0, y0, x1, y1, z0, z1, wall=0.0025, rim=0.012):
    t = wall
    box(group, material, x0, y0, z0, x1, y1, z0 + t, 0)
    if group == "vtx":
        grid_quad(group, material, (x0 + t, y0 + t, z0 + t + 0.0006), (1, 0, 0), (0, 1, 0), x1 - x0 - 2 * t, y1 - y0 - 2 * t, 0.02)
    for a in [(x0, y0, x0 + t, y1), (x1 - t, y0, x1, y1), (x0, y0, x1, y0 + t), (x0, y1 - t, x1, y1)]:
        box(group, material, a[0], a[1], z0, a[2], a[3], z1, 0)
    for a in [(x0 - rim, y0 - rim, x0 + t, y1 + rim), (x1 - t, y0 - rim, x1 + rim, y1 + rim),
              (x0, y0 - rim, x1, y0 + t), (x0, y1 - t, x1, y1 + rim)]:
        box(group, material, a[0], a[1], z1 - 0.001, a[2], a[3], z1 + 0.0025, 0.0008)


model_cache = {}
KEEP_DETAIL = {"yellow_onion": 0.25, "plastic_bottle_gallon": 0.3, "potted_plant_01": 0.45, "potted_plant_04": 0.6}


def thin_out(mesh, ratio):
    if ratio == 1 or len(mesh.vertices) < 400:
        return
    obj = bpy.data.objects.new("thin", mesh)
    bpy.context.scene.collection.objects.link(obj)
    modifier = obj.modifiers.new("thin", "DECIMATE")
    modifier.ratio = ratio
    bpy.context.view_layer.update()
    reduced = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(obj)
    bm = bmesh.new()
    bm.from_mesh(reduced)
    bm.to_mesh(mesh)
    bm.free()


def remove_glass(mesh):
    glass = {i for i, m in enumerate(mesh.materials) if m.name.split(".")[0].endswith(("clock_glass", "camera_02_glass", "street_lamp_01_glass"))}
    if glass:
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index in glass], context="FACES")
        bm.to_mesh(mesh)
        bm.free()


def load_model(name):
    if name not in model_cache:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=str(SOURCE / "models" / name / "model.gltf"), merge_vertices=True)
        parts = []
        for obj in [o for o in bpy.data.objects if o not in before]:
            if obj.type == "MESH":
                mesh = obj.data
                mesh.transform(obj.matrix_world)
                while len(mesh.uv_layers) > 1:
                    mesh.uv_layers.remove(mesh.uv_layers[-1])
                mesh.uv_layers[0].name = "UVMap"
                remove_glass(mesh)
                thin_out(mesh, KEEP_DETAIL.get(name, 1))
                parts.append((obj.name, mesh))
            bpy.data.objects.remove(obj)
        model_cache[name] = parts
    return model_cache[name]


def place(name, location, turn=0, scale=1.0, group="vtx", tilt=None):
    placed = []
    for part, mesh in load_model(name):
        copy = mesh.copy()
        matrix = Matrix.Translation(Vector(location)) @ Matrix.Rotation(math.radians(turn), 4, "Z")
        if tilt:
            matrix = matrix @ Matrix.Rotation(math.radians(tilt[0]), 4, tilt[1])
        copy.transform(matrix @ Matrix.Scale(scale, 4))
        placed.append(add(group, copy))
    return placed


VEG_ROWS = ["red_cabbage", "white_cabbage", "lettuce", "onion", "carrot", "feta", "jalapeno", "meat", "corn",
            "fries", "olive", "parsley"]


def veg_uv(kind, u, w):
    return u, 1 - (VEG_ROWS.index(kind) + 0.2 + 0.6 * w) / 32


def heap(x, y, hx, hy, height):
    return height * max(0, 1 - (abs(x) / hx) ** 3) ** 0.5 * max(0, 1 - (abs(y) / hy) ** 3) ** 0.5


def shreds(group, kind, center, half, height, count, length, width, thick, curl=1.0, wave=0.0, pitch=0.35, fill=True):
    cx, cy, cz = center
    hx, hy = half
    vertices, faces, uvs = [], [], []
    segments = 5
    for _ in range(count):
        l, w = length * rng.uniform(0.55, 1.2), width * rng.uniform(0.7, 1.3)
        px = rng.uniform(-1, 1) * max(hx - l * 0.35, hx * 0.35)
        py = rng.uniform(-1, 1) * max(hy - l * 0.35, hy * 0.35)
        pz = heap(px, py, hx, hy, height) + rng.uniform(-0.3, 1) * thick * 3 + rng.uniform(0, 0.006)
        yaw, tip, roll = rng.uniform(0, TAU), rng.normal(0, pitch), rng.normal(0, 0.6)
        bend = rng.normal(0, 1) * curl
        turn = Matrix.Rotation(yaw, 3, "Z") @ Matrix.Rotation(tip, 3, "Y") @ Matrix.Rotation(roll, 3, "X")
        offset = Vector((cx + px, cy + py, cz + pz))
        base = len(vertices)
        u0, w0 = rng.uniform(0, 1), rng.uniform(0.1, 0.9)
        phase = rng.uniform(0, TAU)
        for s in range(segments + 1):
            t = s / segments - 0.5
            taper = 1 - 0.55 * (abs(t) * 2) ** 3
            arc = bend * l * (t * t - 0.08)
            ruffle = wave * math.sin(phase + 9 * t)
            for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                local = Vector((l * t, a * w / 2 * taper + arc, b * thick / 2 + ruffle * a + 0.4 * arc))
                vertices.append(turn @ local + offset)
        for s in range(segments):
            for k in range(4):
                n = (k + 1) % 4
                a = base + s * 4
                faces.append((a + k, a + n, a + 4 + n, a + 4 + k))
                q0, q1 = u0 + s * 0.03, u0 + (s + 1) * 0.03
                e0, e1 = np.clip(w0 + (-0.12, 0.12, 0.12, -0.12)[k], 0, 1), np.clip(w0 + (-0.12, 0.12, 0.12, -0.12)[n], 0, 1)
                uvs += [veg_uv(kind, q0, e0), veg_uv(kind, q0, e1), veg_uv(kind, q1, e1), veg_uv(kind, q1, e0)]
        faces += [(base + 3, base + 2, base + 1, base), tuple(base + segments * 4 + k for k in range(4))]
        uvs += [veg_uv(kind, u0, w0)] * 8
    add(group, make_mesh(vertices, faces, uvs, True, 50), "veg")
    if fill:
        mound(group, "veg", center, half, height * 0.96, lambda x, y: veg_uv(kind, x * 1.5, 0.12))


def mound(group, material, center, half, height, uv):
    cx, cy, cz = center
    n = 14
    points = [(half[0] * (2 * i / n - 1), half[1] * (2 * j / n - 1)) for j in range(n + 1) for i in range(n + 1)]
    vertices = [(cx + x, cy + y, cz + heap(x, y, *half, height)) for x, y in points]
    faces, uvs = [], []
    for j in range(n):
        for i in range(n):
            a = j * (n + 1) + i
            face = (a, a + 1, a + n + 2, a + n + 1)
            faces.append(face)
            uvs += [uv(*points[k]) for k in face]
    add(group, make_mesh(vertices, faces, uvs, True), material)


def blobs(group, kind, center, half, height, count, radius, squash=(1, 1, 1), sides=8):
    vertices, faces, uvs = [], [], []
    for _ in range(count):
        px, py = rng.uniform(-0.88, 0.88) * half[0], rng.uniform(-0.88, 0.88) * half[1]
        r = radius * rng.uniform(0.8, 1.15)
        offset = Vector((center[0] + px, center[1] + py, center[2] + heap(px, py, *half, height) + rng.uniform(-0.2, 0.8) * r))
        turn = Matrix.Rotation(rng.uniform(0, TAU), 3, "Z") @ Matrix.Rotation(rng.normal(0, 0.9), 3, "X")
        base, rings = len(vertices), 5
        u0 = rng.uniform(0, 1)
        for j in range(rings + 1):
            phi = math.pi * j / rings
            for i in range(sides):
                a = TAU * i / sides
                local = Vector((math.sin(phi) * math.cos(a) * squash[0], math.sin(phi) * math.sin(a) * squash[1], math.cos(phi) * squash[2]))
                vertices.append(turn @ (local * r) + offset)
        for j in range(rings):
            for i in range(sides):
                n = (i + 1) % sides
                a = base + j * sides
                faces.append((a + i, a + sides + i, a + sides + n, a + n))
                uvs += [veg_uv(kind, u0 + 0.01 * j, q) for q in (0.3, 0.4, 0.6, 0.5)]
    add(group, make_mesh(vertices, faces, uvs, True, 80), "veg")


def cubes(group, kind, center, half, height, count, size):
    for _ in range(count):
        px, py = rng.uniform(-0.8, 0.8) * half[0], rng.uniform(-0.8, 0.8) * half[1]
        s = size * rng.uniform(0.75, 1.15) / 2
        z = center[2] + heap(px, py, *half, height) + rng.uniform(0, s)
        obj = box(group, "veg", -s, -s, -s, s, s, s, s * 0.22)
        u0 = rng.uniform(0, 1)
        for loop in obj.data.uv_layers[0].data:
            loop.uv = veg_uv(kind, u0 + loop.uv[0], 0.5 + 0.3 * math.sin(loop.uv[1] * 90))
        obj.data.transform(Matrix.Translation((center[0] + px, center[1] + py, z)) @ Matrix.Rotation(rng.uniform(0, TAU), 4, "Z") @ Matrix.Rotation(rng.normal(0, 0.35), 4, "X"))


def veg_slice(group, kind, position, radius, thick, tilt, yaw):
    segments = 28
    middle = (0.25, 0.25) if kind == "tomato" else (0.75, 0.25)
    wobble = 1 + 0.025 * np.sin(np.arange(segments) / segments * TAU * 3 + rng.uniform(0, TAU))
    ring = [(math.cos(TAU * i / segments) * wobble[i], math.sin(TAU * i / segments) * wobble[i]) for i in range(segments)]
    vertices = [(0, 0, thick)] + [(x * radius, y * radius, thick) for x, y in ring] + [(x * radius, y * radius, 0) for x, y in ring] + [(0, 0, 0)]
    faces, uvs = [], []
    at = lambda i, s=0.24: (middle[0] + ring[i][0] * s, middle[1] + ring[i][1] * s)
    for i in range(segments):
        n = (i + 1) % segments
        faces += [(0, 1 + i, 1 + n), (1 + segments + i, 1 + segments + n, 1 + n, 1 + i), (2 * segments + 1, 1 + segments + n, 1 + segments + i)]
        uvs += [middle, at(i), at(n), at(i, 0.246), at(n, 0.246), at(n), at(i), middle, at(n), at(i)]
    mesh = make_mesh(vertices, faces, uvs, True, 40)
    mesh.transform(Matrix.Translation(Vector(position)) @ Matrix.Rotation(yaw, 4, "Z") @ Matrix.Rotation(tilt, 4, "Y"))
    add(group, mesh, "veg")


def block(x0, y0, x1, y1):
    colliders.append([x0, y0, x1, y1])


def loft(group, material, sections, smooth=True):
    n = len(sections[0])
    vertices = [p for section in sections for p in section]
    faces = [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(len(sections) - 1) for i in range(n - 1)]
    return add(group, make_mesh(vertices, faces, [(0, 0)] * (4 * len(faces)), smooth, 42), material)
