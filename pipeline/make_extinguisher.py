import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))
from baking import *
from kit import *

BODY, LEVER, NOZZLE = "extinguisher", "squeeze", "nozzle"


def define_materials():
    mat("ext_red", "#b3141a", 0.24)
    mat("ext_black", "#17181a", 0.5, nor=GENERATED / "plastic_nor.jpg", size=0.3)
    mat("ext_steel", "#c9c9c6", 0.25, 1.0)
    mat("ext_brass", "#b58a3a", 0.3, 1.0)
    mat("ext_yellow", "#e0a81c", 0.5)
    mat("ext_white", "#eeeae0", 0.4)
    mat("ext_green", "#2f9a48", 0.4)
    mat("extinguisher_label", diff=GENERATED / "extinguisher_label.png", rough=0.4)


def body():
    """Origin at the valve, front towards -y."""
    lathe(BODY, "ext_red", [(0, -0.455), (0.066, -0.455), (0.074, -0.448), (0.076, -0.436), (0.076, -0.115), (0.073, -0.092), (0.062, -0.068), (0.044, -0.050), (0.026, -0.042), (0.024, -0.030)], (0, 0, 0), 56)
    lathe(BODY, "ext_black", [(0.0775, -0.470), (0.080, -0.466), (0.080, -0.425), (0.0765, -0.420)], (0, 0, 0), 56)
    lathe(BODY, "extinguisher_label", [(0.0764, -0.345), (0.0764, -0.165)], (0, 0, 0), 56).data.transform(Matrix.Rotation(math.pi / 2, 4, "Z"))
    lathe(BODY, "ext_steel", [(0.025, -0.036), (0.025, -0.020), (0.020, -0.016), (0.018, 0.012), (0.013, 0.018), (0, 0.018)], (0, 0, 0), 24)
    cylinder(BODY, "ext_steel", (0, 0.016, -0.004), 0.009, 0.022, 18, axis="y")
    lathe(BODY, "ext_steel", [(0, 0), (0.0145, 0), (0.0155, 0.002), (0.0155, 0.009), (0.0135, 0.010)], (0, -0.030, -0.006), 28, axis="y")
    lathe(BODY, "ext_white", [(0, 0), (0.0135, 0)], (0, -0.0305, -0.006), 28, axis="y").data.flip_normals()
    box(BODY, "ext_green", -0.009, -0.0315, -0.003, 0.004, -0.0308, 0.002, 0)
    for side in (-1, 1):
        box(BODY, "ext_black", side * 0.011 - 0.0025, -0.012, -0.004, side * 0.011 + 0.0025, 0.100, 0.022, 0.0015)
    box(BODY, "ext_black", -0.013, 0.012, -0.012, 0.013, 0.112, -0.004, 0.004, segments=2)
    tube(BODY, "ext_steel", [(0.030 * math.cos(a) * 0.4 + 0.034, -0.002, 0.012 + 0.012 * math.sin(a)) for a in np.linspace(0, TAU, 25)], 0.0012, 6)
    tube(BODY, "ext_steel", [(-0.018, -0.002, 0.012), (0.024, -0.002, 0.012)], 0.0016, 8)
    box(BODY, "ext_yellow", 0.013, -0.006, -0.012, 0.017, 0.002, 0.012, 0.0008)


def lever():
    """Origin at the lever's hinge."""
    box(LEVER, "ext_black", -0.010, -0.002, -0.003, 0.010, 0.108, 0.004, 0.003, segments=2, rotate=(11, "X", (0, 0, 0)))


def nozzle():
    """Origin at the hose end, pointing towards -y."""
    lathe(NOZZLE, "ext_steel", [(0.0085, 0.012), (0.0105, 0.004), (0.0105, -0.012)], (0, 0, 0), 20, axis="y")
    lathe(NOZZLE, "ext_black", [(0.0125, 0.010), (0.0140, 0.020), (0.0135, 0.085), (0.0115, 0.095), (0.0120, 0.125), (0.0105, 0.128), (0.0085, 0.126), (0.0075, 0.080), (0, 0.080)], (0, 0, 0), 24, axis="y")
    for i in range(6):
        lathe(NOZZLE, "ext_black", [(0.0136, 0), (0.0152, 0.002), (0.0152, 0.004), (0.0136, 0.006)], (0, -0.030 - i * 0.009, 0), 20, axis="y")


bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
define_materials()
body()
lever()
nozzle()
parts = [join(name) for name in (BODY, LEVER, NOZZLE)]
if PREVIEW:
    parts[2].location = (0.16, 0, -0.1)
    world = bpy.data.worlds.new("w")
    bpy.context.scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.6, 0.6, 0.62, 1)
    preview({"extinguisher": ((0.35, -0.95, 0.12), (0.05, 0, -0.2), 42)}, 700, 700)
else:
    export("extinguisher.glb", parts)
