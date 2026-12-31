import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))
import kit
import street
from baking import *

VIEWS = {
    "street_window": ((2.2, 1.6, 1.62), (1.6, -8, 1.5), 20),
    "bike_mint": ((0.95, -0.75, 1.35), (0.95, -2.45, 0.5), 26),
    "bike_black": ((2.4, -0.75, 1.35), (2.4, -2.6, 0.5), 26),
    "street_left": ((2.6, -0.3, 1.62), (-6, -9, 2.0), 20),
    "street_right": ((1.6, -0.3, 1.62), (8, -10, 1.8), 20),
    "graffiti_left": ((3.0, -0.3, 1.62), (7.5, -12.4, 1.9), 30),
    "graffiti_right": ((0.5, -0.3, 1.62), (-9.0, -12.4, 1.9), 36),
    "spaeti": ((-2.5, -5.5, 1.62), (-3.3, -12.4, 1.6), 30),
    "street_wide": ((2.0, -0.3, 1.62), (1.8, -10, 2.6), 14),
}


def night_sky():
    world = bpy.data.worlds.new("night")
    bpy.context.scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.012, 0.016, 0.032, 1)


bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
night_sky()
street.build()
log("built", {name: len(objects) for name, objects in kit.groups.items()})

if "preview" in options:
    scene = bpy.context.scene
    scene.cycles.samples = 32
    scene.render.resolution_x, scene.render.resolution_y = 960, 560
    scene.view_settings.view_transform = "AgX"
    for name in [name for name in options if name in VIEWS] or VIEWS:
        scene.camera = camera(*VIEWS[name])
        scene.render.filepath = f"/tmp/doner_{name}.png"
        bpy.ops.render.render(write_still=True)
        log("rendered", name)
    sys.exit()

solid, small, glow = join(street.SOLID), join(street.SMALL), join(street.GLOW)
lightmap_uv(solid)
with MatteMetals():
    if "small" not in options:
        bake_image(solid, "light_street", 4096, 4096, 24 if "quick" in options else 128)
    bake_vertices(small, 48 if "quick" in options else 256)
show_material_uv([solid])
export("street.glb", [solid, small, glow])
