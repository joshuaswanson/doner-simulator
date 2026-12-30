import json
import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))
import kit
import shop
import wc
from baking import *

VIEWS = {
    "wc_room": ((1.95, 7.62, 1.62), (2.25, 9.5, 0.75), 17),
    "wc_bowl": ((2.38, 8.60, 1.45), (2.42, 9.12, 0.25), 30),
    "wc_urinal": ((2.05, 8.35, 1.5), (1.25, 8.95, 0.85), 26),
    "wc_sink": ((1.80, 8.75, 1.6), (2.95, 8.35, 1.1), 22),
    "wc_door": ((2.30, 9.2, 1.62), (2.1, 7.4, 1.1), 18),
}

bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
shop.build()
wc.build()
log("built", {name: len(objects) for name, objects in kit.groups.items()})
(OUT / "liquids.json").write_text(json.dumps(wc.liquid_shapes()))
for obj in kit.groups["glass"] + kit.groups["proxy"]:
    obj.hide_render = True

if PREVIEW:
    scene = bpy.context.scene
    scene.cycles.samples = 32
    scene.render.resolution_x, scene.render.resolution_y = 800, 560
    scene.view_settings.view_transform = "AgX"
    for name in [name for name in options if name in VIEWS] or VIEWS:
        scene.camera = camera(*VIEWS[name])
        scene.render.filepath = f"/tmp/doner_{name}.png"
        bpy.ops.render.render(write_still=True)
        log("rendered", name)
    sys.exit()

solid, small, glow, door, mirror = (join(name) for name in (wc.SOLID, wc.SMALL, wc.GLOW, wc.DOOR, wc.MIRROR))
lightmap_uv(solid)
with MatteMetals():
    bake_image(solid, "light_wc", 2048, 2048, 192)
    bake_vertices(small, 320)
    bake_vertices(door, 320)
show_material_uv([solid])
for image in {n.image for m in bpy.data.materials if m.node_tree for n in m.node_tree.nodes if n.type == "TEX_IMAGE" and n.image}:
    if max(image.size) > 1024 and any(slot.material and any(getattr(n, "image", None) == image for n in slot.material.node_tree.nodes) for o in (solid, small, door) for slot in o.material_slots):
        ratio = 1024 / max(image.size)
        image.scale(round(image.size[0] * ratio), round(image.size[1] * ratio))
export("wc.glb", [solid, small, glow, door, mirror])
