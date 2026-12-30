import math
import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))
from mathutils import Matrix, Vector

import kit
from baking import *
from kit import *

TOOL, DOCK = "slicer", "dock"
GRIP_TOP, GRIP_END = Vector((0, -0.050, -0.075)), Vector((0, -0.062, -0.205))


def define_materials():
    mat("blade", "#dcdcda", 0.16, 1.0)
    mat("blade_edge", "#f4f4f2", 0.07, 1.0)
    mat("cast", "#a9abad", 0.34, 1.0)
    mat("grip", "#141517", 0.55, nor=GENERATED / "plastic_nor.jpg", size=0.06)
    mat("trigger", "#b3141a", 0.35)
    mat("label", "#d8d5cc", 0.5)


def turned(group, material, profile, start, end, segments=36):
    part = lathe(group, material, profile, (0, 0, 0), segments)
    direction = (end - start).normalized()
    part.data.transform(Matrix.Translation(start) @ direction.to_track_quat("Z", "Y").to_matrix().to_4x4())
    return part


def slicer():
    lathe(TOOL, "blade", [(0, -0.0008), (0.044, -0.0008)], (0, 0, 0), 72, axis="y")
    lathe(TOOL, "blade_edge", [(0.044, -0.0008), (0.0505, 0.0004), (0.044, 0.0016)], (0, 0, 0), 72, axis="y")
    lathe(TOOL, "blade", [(0.044, 0.0016), (0.040, 0.0018)], (0, 0, 0), 72, axis="y")
    lathe(TOOL, "cast", [(0.0405, 0.0020), (0.0425, 0.0035), (0.0425, 0.0130), (0.0395, 0.0165), (0.026, 0.0195), (0.023, 0.030), (0.019, 0.034), (0, 0.035)], (0, 0, 0), 56, axis="y")
    for k in range(3):
        a = TAU * k / 3 + 0.5
        lathe(TOOL, "blade_edge", [(0.0036, 0.0165), (0.0036, 0.0205), (0.0026, 0.0212), (0, 0.0212)], (0.033 * math.cos(a), 0, 0.033 * math.sin(a)), 14, axis="y")
    guard = [Vector((0.054 * math.cos(a), -0.004, 0.054 * math.sin(a))) for a in [math.radians(200 + i * 5) for i in range(29)]]
    tube(TOOL, "cast", guard, 0.0028, 10)
    for p in (guard[0], guard[-1]):
        tube(TOOL, "cast", [p, Vector((p.x * 0.72, -0.010, p.z * 0.72))], 0.0028, 10)
    neck = [Vector((0, -0.016, -0.022)), Vector((0, -0.028, -0.044)), Vector((0, -0.042, -0.062)), GRIP_TOP]
    tube(TOOL, "cast", neck, 0.0150, 24)
    length = (GRIP_END - GRIP_TOP).length
    turned(TOOL, "cast", [(0.0148, -0.006), (0.0195, -0.003), (0.0205, 0.004), (0.0205, 0.010), (0.0190, 0.012)], GRIP_TOP, GRIP_END)
    ridges = []
    for i in range(41):
        t = i / 40
        swell = 0.0172 + 0.0030 * math.sin(math.pi * min(1, t * 1.05)) + (0.0007 if i % 2 and 6 < i < 35 else 0)
        ridges.append((swell, 0.012 + t * (length - 0.012)))
    turned(TOOL, "grip", ridges, GRIP_TOP, GRIP_END, 44)
    turned(TOOL, "grip", [(0.0172, length), (0.0195, length + 0.003), (0.0195, length + 0.010), (0.0150, length + 0.016), (0.0060, length + 0.018), (0.0052, length + 0.040), (0, length + 0.040)], GRIP_TOP, GRIP_END)
    box(TOOL, "trigger", -0.0065, -0.0345, -0.120, 0.0065, -0.0290, -0.092, 0.002, segments=2, rotate=(-5, "X"))
    cord = [GRIP_END + Vector(p) for p in ((0, -0.003, -0.036), (0, -0.006, -0.060), (0.012, -0.004, -0.090), (0.036, 0.004, -0.108), (0.060, 0.006, -0.100), (0.070, 0.004, -0.078))]
    tube(TOOL, "grip", rounded_path(cord, 0.012), 0.0036, 10)


def dock():
    box(DOCK, "cast", -0.075, -0.045, 0, 0.075, 0.045, 0.006, 0.002, segments=2)
    box(DOCK, "cast", -0.030, 0.026, 0.006, 0.030, 0.034, 0.325, 0.002, segments=2)
    for side in (-1, 1):
        tube(DOCK, "blade", rounded_path([(side * 0.026, 0.030, 0.262), (side * 0.026, -0.046, 0.262), (side * 0.026, -0.046, 0.275)], 0.006), 0.0035, 10)


bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
define_materials()
slicer()
dock()
tool, holder = join(TOOL), join(DOCK)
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
    scene.camera = camera((0.30, -0.42, 0.10), (0.05, -0.02, -0.08), 42)
    scene.cycles.samples = 48
    scene.render.resolution_x, scene.render.resolution_y = 800, 640
    scene.render.filepath = "/tmp/doner_slicer.png"
    bpy.ops.render.render(write_still=True)
else:
    export("slicer.glb", [tool, holder])
