import math
import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))
from mathutils import Matrix, Vector

import kit
from baking import *
from kit import *

TOOL, BLADE, DOCK = "slicer", "slicerblade", "dock"
GRIP_TOP, GRIP_END = Vector((0, -0.050, -0.075)), Vector((0, -0.062, -0.205))


def ground(name, size=1.0):
    files = {part: GENERATED / f"shaver_{name}_{part}.jpg" for part in ("diff", "nor", "rough")}
    mat(name, diff=files["diff"], nor=files["nor"], rmap=files["rough"], size=size, metal=0.0 if name == "grip" else 1.0)


def define_materials():
    ground("blade")
    ground("cast", 0.085)
    ground("grip", 0.075)
    ground("plate")
    mat("blade_edge", "#f4f4f2", 0.07, 1.0)
    mat("bolt", "#c9c7c1", 0.22, 1.0)
    mat("socket", "#17171a", 0.7, 0.6)
    mat("trigger", "#9c1218", 0.38)
    mat("scrap", "#4a2614", 0.36)
    mat("fat", "#a88358", 0.28)


def turned(group, material, profile, start, end, segments=72, uv_mode="metric", shape=None):
    part = lathe(group, material, profile, (0, 0, 0), segments, uv_mode)
    if shape:
        for vertex in part.data.vertices:
            x, y, z = vertex.co
            vertex.co.xy = Vector((x, y)) * shape(math.atan2(y, x), math.hypot(x, y), z)
    direction = (end - start).normalized()
    part.data.transform(Matrix.Translation(start) @ direction.to_track_quat("Z", "Y").to_matrix().to_4x4())
    return part


def rounded(corners, radius, steps=4):
    """A lathe profile with its corners rolled over, as castings and turned parts have."""
    path = [Vector((*corners[0], 0))]
    for a, b, c in zip(corners, corners[1:], corners[2:]):
        a, b, c = (Vector((*p, 0)) for p in (a, b, c))
        reach = min(radius, (a - b).length * 0.45, (c - b).length * 0.45)
        start, end = b + (a - b).normalized() * reach, b + (c - b).normalized() * reach
        path += [start.lerp(b, t).lerp(b.lerp(end, t), t) for t in np.linspace(0, 1, steps)]
    return [(p.x, p.y) for p in path] + [corners[-1]]


def hexagon(across):
    return lambda angle: across / math.cos((angle + math.pi / 6) % (math.pi / 3) - math.pi / 6)


def cap_screw(at, towards, r=0.0038, turn=0.0):
    side = hexagon(r * 0.48)
    inner = r * 0.56
    head = rounded([(r * 0.9, -0.0008), (r, 0.0002), (r, 0.0024), (inner, 0.0024)], 0.0005)
    recess = lambda angle, radius, z: side(angle + turn) / inner if radius < inner * 1.02 else 1
    turned(TOOL, "bolt", head, at, at + towards, 48, shape=recess)
    turned(TOOL, "socket", [(inner, 0.0024), (inner * 0.97, 0.0006), (0, 0.0004)], at, at + towards, 48, shape=recess)


def slicer():
    out = Vector((0, -1, 0))
    centre = Vector((0, 0, 0))
    turned(BLADE, "blade", [(0.0492, 0.0002), (0.030, -0.0007), (0.012, -0.0008)], centre, out, 144, "wrap")
    turned(BLADE, "blade", [(0.0492, 0.0009), (0.0470, 0.0014), (0.0440, 0.0018), (0.0400, 0.0020), (0.030, 0.0020)], centre, out, 144, "wrap")
    turned(BLADE, "blade_edge", [(0.0492, 0.0002), (0.0505, 0.0005), (0.0492, 0.0009)], centre, out, 144)
    turned(BLADE, "bolt", rounded([(0.012, -0.0008), (0.012, -0.0014), (0.0, -0.0014)], 0.0004), centre, out, 48)

    turned(TOOL, "cast", rounded([(0.0385, 0.0022), (0.0428, 0.0028), (0.0428, 0.0060), (0.0418, 0.0066), (0.0418, 0.0074), (0.0428, 0.0080), (0.0428, 0.0122), (0.0392, 0.0165), (0.0300, 0.0182)], 0.0010), centre, out, 128)
    knurl = lambda angle, radius, z: 1 + 0.020 * abs(math.sin(angle * 48)) if radius > 0.0290 else 1
    turned(TOOL, "bolt", rounded([(0.0285, 0.0178), (0.0298, 0.0184), (0.0298, 0.0232), (0.0285, 0.0240), (0.0240, 0.0240)], 0.0005), centre, out, 384, shape=knurl)
    turned(TOOL, "cast", rounded([(0.0250, 0.0236), (0.0240, 0.0300), (0.0215, 0.0342), (0.0196, 0.0350)], 0.0022, 6), centre, out, 96)
    turned(TOOL, "bolt", rounded([(0.0197, 0.0346), (0.0197, 0.0354), (0.0184, 0.0354), (0.0180, 0.0349)], 0.0003), centre, out, 96)
    rating = lathe(TOOL, "plate", [(0.0, 0.0), (0.006, 0.0), (0.0182, 0.0)], (0, 0, 0), 96, "wrap")
    corners = rating.data.uv_layers.active.data
    for loop in rating.data.loops:
        x, y, _ = rating.data.vertices[loop.vertex_index].co
        corners[loop.index].uv = (0.5 + x / 0.0366, 0.5 + y / 0.0366)
    rating.data.flip_normals()
    rating.data.transform(Matrix.Translation((0, -0.0350, 0)) @ Matrix.Rotation(math.radians(90), 4, "X"))
    rating.data.flip_normals()
    for k in range(4):
        a = TAU * k / 4 + 0.62
        cap_screw(Vector((0.0348 * math.cos(a), -0.0162, 0.0348 * math.sin(a))), out, turn=k * 1.3)

    guard = [Vector((0.054 * math.cos(a), -0.004, 0.054 * math.sin(a))) for a in np.radians(np.linspace(200, 340, 57))]
    legs = [[p, Vector((p.x * 0.92, -0.0075, p.z * 0.92)), Vector((p.x * 0.76, -0.0100, p.z * 0.76))] for p in (guard[0], guard[-1])]
    tube(TOOL, "bolt", rounded_path([legs[0][2], legs[0][1], guard[0]], 0.0025) + guard[1:-1] + rounded_path([guard[-1], legs[1][1], legs[1][2]], 0.0025), 0.0023, 20)
    for _, _, foot in legs:
        turned(TOOL, "cast", rounded([(0.0052, 0.0), (0.0052, 0.0058), (0.0036, 0.0074), (0, 0.0074)], 0.0010), foot * 0.97, foot * 0.97 + Vector((foot.x, 0, foot.z)), 32)

    neck = rounded_path([Vector((0, -0.014, -0.014)), Vector((0, -0.026, -0.044)), Vector((0, -0.043, -0.064)), GRIP_TOP], 0.012, 12)
    tube(TOOL, "cast", neck, 0.0142, 48)
    tube(TOOL, "cast", [p + Vector((0, -0.0137, 0)) + (p - neck[0]) * 0.02 for p in neck[8:-4]], 0.0016, 12)
    along = (GRIP_END - GRIP_TOP).normalized()
    length = (GRIP_END - GRIP_TOP).length
    turned(TOOL, "cast", rounded([(0.0140, -0.0075), (0.0186, -0.0045), (0.0203, 0.0005), (0.0203, 0.0045), (0.0193, 0.0052), (0.0193, 0.0066), (0.0203, 0.0073), (0.0203, 0.0112), (0.0185, 0.0125)], 0.0009), GRIP_TOP, GRIP_END, 96)
    for side in (-1, 1):
        outward = Vector((side, 0, 0))
        cap_screw(GRIP_TOP + along * 0.0026 + outward * 0.0195, outward, 0.0024)
    body = [(0.0170 + 0.0033 * math.sin(math.pi * min(1, t * 1.05)) ** 0.8 - (0.0009 if 0.10 < t < 0.13 or 0.86 < t < 0.89 else 0), 0.012 + t * (length - 0.012)) for t in np.linspace(0, 1, 90)]
    seam = lambda angle, radius, z: 1 - 0.035 * math.exp(-((abs(math.sin(angle)) / 0.035) ** 2)) + 0.02 * math.cos(2 * angle)
    turned(TOOL, "grip", body, GRIP_TOP, GRIP_END, 180, shape=seam)
    turned(TOOL, "grip", rounded([(0.0165, length - 0.0005), (0.0196, length + 0.002), (0.0196, length + 0.010), (0.0150, length + 0.016), (0.0075, length + 0.018)], 0.0020, 6), GRIP_TOP, GRIP_END, 96)
    boot = [(0.0078 - 0.0030 * t + (0.0009 if int(t * 18) % 2 else 0), length + 0.0175 + 0.028 * t) for t in np.linspace(0, 0.999, 73)]
    turned(TOOL, "grip", boot + [(0.0036, length + 0.0462)], GRIP_TOP, GRIP_END, 40)

    lever = loft(TOOL, "trigger", [[Vector((x * w, y, z)) for x, y in ((-1, -0.0290), (-1, -0.0290 - h), (-0.7, -0.0302 - h), (0.7, -0.0302 - h), (1, -0.0290 - h), (1, -0.0290))]
                                   for z, w, h in ((-0.0900, 0.0045, 0.0005), (-0.0915, 0.0062, 0.0022), (-0.0990, 0.0066, 0.0040), (-0.1080, 0.0066, 0.0036), (-0.1170, 0.0066, 0.0052), (-0.1230, 0.0060, 0.0040), (-0.1245, 0.0045, 0.0005))])
    lever.data.transform(Matrix.Translation((0, -0.0010, 0)))
    cord = [GRIP_END + Vector(p) for p in ((0, -0.012, -0.038), (0, -0.014, -0.062), (0.012, -0.010, -0.090), (0.036, 0.000, -0.108), (0.060, 0.004, -0.100), (0.070, 0.004, -0.078))]
    cord[0] = GRIP_END + along * 0.044
    tube(TOOL, "grip", rounded_path(cord, 0.012, 12), 0.0034, 20)
    residue()


def residue():
    """What a day at the spit leaves in the corners."""
    local = np.random.default_rng(4)
    for _ in range(34):
        angle, kind = local.uniform(0, TAU), "scrap" if local.random() < 0.6 else "fat"
        r, y = (local.uniform(0.0415, 0.0438), local.uniform(0.0021, 0.0026)) if local.random() < 0.7 else (local.uniform(0.0300, 0.0312), 0.0183)
        size = local.uniform(0.00025, 0.0008)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1)
        blob = bpy.context.active_object
        mesh = blob.data.copy()
        bpy.data.objects.remove(blob)
        for vertex in mesh.vertices:
            vertex.co *= 1 + 0.55 * math.sin(vertex.co.x * 4 + angle * 9) * math.cos(vertex.co.z * 5 + angle)
        mesh.transform(Matrix.Translation((r * math.cos(angle), -y, r * math.sin(angle))) @ Matrix.Rotation(-angle, 4, "Y") @ Matrix.Diagonal((size, size * 0.32, size * local.uniform(0.8, 2.2), 1)))
        for polygon in mesh.polygons:
            polygon.use_smooth = True
        add(TOOL, mesh, kind)


def shade_corners(objects):
    """Keeps how enclosed every point is in its colour."""
    bpy.context.scene.render.engine = "CYCLES"
    bpy.context.scene.cycles.samples = 64
    bpy.context.scene.world = bpy.context.scene.world or bpy.data.worlds.new("w")
    bpy.context.scene.world.light_settings.distance = 0.03
    for obj in objects:
        shade = obj.data.color_attributes.new("Shade", "BYTE_COLOR", "POINT")
        obj.data.color_attributes.active_color = shade
        obj.data.color_attributes.render_color_index = obj.data.color_attributes.active_color_index
        select([obj])
        bpy.ops.object.bake(type="AO", target="VERTEX_COLORS")


def dock():
    box(DOCK, "cast", -0.075, -0.045, 0, 0.075, 0.045, 0.006, 0.002, segments=2)
    box(DOCK, "cast", -0.030, 0.026, 0.006, 0.030, 0.034, 0.325, 0.002, segments=2)
    for side in (-1, 1):
        tube(DOCK, "bolt", rounded_path([(side * 0.026, 0.030, 0.262), (side * 0.026, -0.046, 0.262), (side * 0.026, -0.046, 0.275)], 0.006), 0.0035, 10)


bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
define_materials()
slicer()
dock()
tool, disc, holder = join(TOOL), join(BLADE), join(DOCK)
disc.parent = tool
if "preview" in options:
    holder.location.x = 0.17
    holder.location.z = -0.12
    scene = bpy.context.scene
    world = bpy.data.worlds.new("w")
    scene.world = world
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.5, 0.5, 0.52, 1)
    light = bpy.data.objects.new("key", bpy.data.lights.new("key", "AREA"))
    light.data.energy, light.location, light.rotation_euler = 8, (0.3, -0.5, 0.5), (0.7, 0, 0.5)
    scene.collection.objects.link(light)
    scene.camera = camera((0.12, -0.30, 0.07), (0.0, -0.02, -0.055), 50)
    scene.cycles.samples = 48
    scene.render.resolution_x, scene.render.resolution_y = 1400, 1300
    scene.render.filepath = "/tmp/doner_slicer.png"
    bpy.ops.render.render(write_still=True)
else:
    holder.hide_render = True
    shade_corners([tool, disc])
    export("slicer.glb", [tool, disc, holder])
