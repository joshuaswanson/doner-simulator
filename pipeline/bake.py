import json
import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))
import kit
import shop
from baking import *
from light_volume import bake_volume


def prepare_lamp_globe():
    for material in bpy.data.materials:
        if material.name.startswith(("modern_ceiling_globe", "modern_ceiling_lamp_01_glass")):
            shader = principled(material)
            for name in ("Base Color", "Emission Color", "Alpha", "Transmission Weight"):
                for link in list(shader.inputs[name].links):
                    material.node_tree.links.remove(link)
            shader.inputs["Alpha"].default_value = 1
            shader.inputs["Transmission Weight"].default_value = 0
            shader.inputs["Emission Color"].default_value = (1.0, 0.70, 0.40, 1)
            shader.inputs["Emission Strength"].default_value = 4.0


def street_light():
    world = bpy.data.worlds.new("street")
    bpy.context.scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.10, 0.065, 0.035, 1)


VIEWS = {
    "oven": ((1.15, 2.10, 1.45), (0.35, 2.36, 1.08), 32),
    "board": ((1.05, 3.45, 1.62), (0.25, 3.72, 1.05), 26),
    "counter": ((3.6, 0.5, 1.62), (1.0, 3.3, 1.2), 18),
    "entrance": ((3.0, 6.3, 1.62), (2.4, 0.0, 1.35), 18),
    "sandwich": ((2.45, 1.75, 1.35), (1.92, 1.45, 0.95), 35),
    "table": ((3.45, 2.6, 1.40), (4.25, 2.05, 0.8), 28),
    "spits": ((1.25, 2.1, 1.6), (0.35, 1.1, 1.35), 20),
    "onions": ((1.9, 5.6, 1.5), (0.98, 6.66, 0.5), 30),
    "back": ((2.4, 4.0, 1.62), (1.6, 7.4, 1.0), 18),
}


def preview():
    scene = bpy.context.scene
    scene.cycles.samples = 48
    scene.render.resolution_x, scene.render.resolution_y = 960, 560
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.exposure = 0.0
    for obj in kit.groups["proxy"] + kit.groups["glass"] + kit.groups["ovenglass"]:
        obj.hide_render = True
    wanted = [name for name in options if name in VIEWS] or VIEWS
    for name in wanted:
        view = VIEWS[name]
        scene.camera = camera(*view)
        scene.render.filepath = f"/tmp/doner_{name}.png"
        bpy.ops.render.render(write_still=True)
        log("rendered", name)


bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
street_light()
shop.build()
prepare_lamp_globe()
log("built", {name: len(objects) for name, objects in kit.groups.items()})
(OUT / "colliders.json").write_text(json.dumps(kit.colliders))

if PREVIEW:
    preview()
    sys.exit()

shell, fixtures, small = join("shell"), join("fix"), join("vtx")
door, door_glass = join("ovendoor"), join("ovenglass")
emitters, glass = join("emit"), join("glass")
spits = [kit.groups[name][0] for name in ("spit_kalb", "spit_haehnchen")]
proxies = {obj.name: obj for obj in kit.groups["proxy"]}
lightmap_uv(shell)
lightmap_uv(fixtures)

glass.hide_render = door_glass.hide_render = True
for spit in spits:
    spit.hide_render = True

quick = "quick" in options
with MatteMetals():
    if "small" not in options and "volume" not in options:
        if "fix" not in options:
            bake_image(shell, "light_shell", 3072, 3072, 24 if quick else 160)
        bake_image(fixtures, "light_fix", 4096, 4096, 24 if quick else 160)
    bake_volume(64 if quick else 512)
    if "volume" in options:
        sys.exit()
    bake_vertices(small, 48 if quick else 320)
    bake_vertices(door, 48 if quick else 512)
    for name, proxy in proxies.items():
        bake_image(proxy, f"light_{name.removesuffix('_proxy')}", 256, 256, 64 if quick else 512)

for part in kit.groups["door"]:
    bpy.data.objects.remove(part)
for proxy in proxies.values():
    bpy.data.objects.remove(proxy)
for obj in (glass, door_glass, *spits):
    obj.hide_render = False
show_material_uv((shell, fixtures))
export("shop.glb")
