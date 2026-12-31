import json
import sys
import time
from pathlib import Path

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent))
import kit
from denoise import denoise

ROOT = Path(__file__).parent.parent
OUT = ROOT / "public" / "assets"
OUT.mkdir(parents=True, exist_ok=True)
options = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
PREVIEW = "preview" in options
VERTEX_RANGE = 16.0
THIN = {"paper", "tissue", "br_denim", "br_plaid", "br_orange", "br_bill_power", "br_bill_dunning", "br_bill_meat", "br_receipt", "br_news"}
TOUCHING = 0.006

started = time.time()


def log(*parts):
    print(f"[{time.time() - started:6.0f}s]", *parts, flush=True)


def use_gpu():
    preferences = bpy.context.preferences.addons["cycles"].preferences
    preferences.compute_device_type = "METAL"
    preferences.get_devices()
    for device in preferences.devices:
        device.use = device.type == "METAL"
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "GPU"
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 8
    scene.cycles.diffuse_bounces = 6
    scene.cycles.sample_clamp_indirect = 12
    scene.cycles.caustics_reflective = scene.cycles.caustics_refractive = False


def principled(material):
    return next((n for n in material.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)


def select(objects):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]


def join(name):
    objects = kit.groups[name]
    select(objects)
    if len(objects) > 1:
        bpy.ops.object.join()
    merged = bpy.context.view_layer.objects.active
    merged.name = name
    merged.data.name = name
    log("joined", name, len(merged.data.vertices), "vertices")
    return merged


def bake_bare(images, samples):
    """Light maps of the room as it would be without anything that can be picked up."""
    loose = [obj for obj in bpy.data.objects if obj.get("loose") and not obj.hide_render]
    for obj in loose:
        obj.hide_render = True
    for obj, name, size in images:
        bake_image(obj, f"light_{name}_bare", size, size, samples)
    for obj in loose:
        obj.hide_render = False


def lightmap_uv(obj):
    layer = obj.data.uv_layers.new(name="Lightmap")
    obj.data.uv_layers.active = layer
    select([obj])
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.0009, margin_method="FRACTION", area_weight=0.0, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    log("unwrapped", obj.name)


class MatteMetals:
    """Metals have no diffuse response, so they are baked as matte grey to record the light reaching them."""

    def __enter__(self):
        self.saved = []
        for material in bpy.data.materials:
            shader = principled(material) if material.use_nodes else None
            if not shader:
                continue
            socket = shader.inputs["Metallic"]
            source = socket.links[0].from_socket if socket.links else None
            self.saved.append((material, socket.default_value, source))
            if source:
                material.node_tree.links.remove(socket.links[0])
            socket.default_value = 0

    def __exit__(self, *_):
        for material, value, source in self.saved:
            socket = principled(material).inputs["Metallic"]
            socket.default_value = value
            if source:
                material.node_tree.links.new(source, socket)


def bake_image(obj, name, width, height, samples):
    image = bpy.data.images.new(name, width, height, float_buffer=True, alpha=False)
    image.colorspace_settings.name = "Non-Color"
    added = []
    for slot in obj.material_slots:
        nodes = slot.material.node_tree.nodes
        node = nodes.new("ShaderNodeTexImage")
        node.image = image
        nodes.active = node
        added.append((nodes, node))
    scene = bpy.context.scene
    scene.cycles.samples = samples
    select([obj])
    bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, margin=12, margin_type="EXTEND", use_clear=True)
    for nodes, node in added:
        nodes.remove(node)
    clean(image, width, height)
    settings = scene.render.image_settings
    settings.file_format, settings.color_depth, settings.exr_codec = "OPEN_EXR", "16", "ZIP"
    settings.color_mode = "RGB"
    scene.view_settings.view_transform = "Raw"
    path = OUT / f"{name}.exr"
    image.save_render(str(path), scene=scene)
    log("baked", name, f"{path.stat().st_size / 1e6:.1f} MB")


def clean(image, width, height):
    pixels = np.empty(width * height * 4, dtype=np.float32)
    image.pixels.foreach_get(pixels)
    pixels = pixels.reshape(height, width, 4)
    pixels[..., :3] = denoise(pixels[..., :3])
    image.pixels.foreach_set(pixels.ravel())
    image.update()


def bake_vertices(obj, samples):
    attribute = obj.data.color_attributes.new("Baked", "FLOAT_COLOR", "POINT")
    obj.data.color_attributes.active_color = attribute
    obj.data.color_attributes.render_color_index = obj.data.color_attributes.active_color_index
    bpy.context.scene.cycles.samples = samples
    select([obj])
    bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, target="VERTEX_COLORS", use_clear=True)
    attribute = obj.data.color_attributes["Baked"]
    values = np.empty(len(attribute.data) * 4, dtype=np.float32)
    attribute.data.foreach_get("color", values)
    values = values.reshape(-1, 4)
    uncover(obj, values)
    log("vertex light mean", values[:, :3].mean(), "max", values[:, :3].max())
    values[:, :3] = np.sqrt(np.clip(values[:, :3] / VERTEX_RANGE, 0, 1))
    values[:, 3] = 1
    attribute.data.foreach_set("color", values.ravel())


def uncover(obj, values):
    """Gives points of thin things that are pressed against something the light of the nearest open points, so that their darkness does not spread into view."""
    mesh = obj.data
    thin = {i for i, slot in enumerate(obj.material_slots) if slot.material and slot.material.name in THIN}
    if not thin:
        return
    tree = BVHTree.FromPolygons([v.co for v in mesh.vertices], [tuple(f.vertices) for f in mesh.polygons])
    inside = np.zeros(len(mesh.vertices), dtype=bool)
    for face in mesh.polygons:
        if face.material_index in thin:
            inside[list(face.vertices)] = True
    covered = np.zeros(len(inside), dtype=bool)
    for i in np.flatnonzero(inside):
        vertex = mesh.vertices[i]
        covered[i] = tree.ray_cast(vertex.co + vertex.normal * 0.0002, vertex.normal, TOUCHING)[0] is not None
    edges = np.empty(len(mesh.edges) * 2, dtype=np.int64)
    mesh.edges.foreach_get("vertices", edges)
    edges = edges.reshape(-1, 2)
    edges = edges[covered[edges].any(axis=1)]
    both = np.concatenate([edges, edges[:, ::-1]])
    known, total = ~covered, int(covered.sum())
    while True:
        ready = both[known[both[:, 0]] & ~known[both[:, 1]]]
        if not len(ready):
            break
        light, count = np.zeros((len(inside), 3)), np.zeros(len(inside))
        np.add.at(light, ready[:, 1], values[ready[:, 0], :3])
        np.add.at(count, ready[:, 1], 1)
        fresh = count > 0
        values[fresh, :3] = light[fresh] / count[fresh, None]
        known |= fresh
    log("uncovered", int((known & covered).sum()), "of", total, "pressed points")


def camera(position, target, lens=20):
    data = bpy.data.cameras.new("camera")
    data.lens = lens
    obj = bpy.data.objects.new("camera", data)
    bpy.context.scene.collection.objects.link(obj)
    from mathutils import Vector
    obj.location = position
    obj.rotation_euler = (Vector(target) - Vector(position)).to_track_quat("-Z", "Y").to_euler()
    return obj


def export(filename, objects=None):
    if objects:
        select(objects)
    bpy.ops.export_scene.gltf(filepath=str(OUT / filename), export_format="GLB", export_yup=True, export_apply=False,
                              use_selection=bool(objects), export_vertex_color="ACTIVE", export_all_vertex_colors=False,
                              export_animations=False, export_attributes=True, export_tangents=False, export_image_format="AUTO")
    log("exported", filename, f"{(OUT / filename).stat().st_size / 1e6:.0f} MB")


def show_material_uv(objects):
    for obj in objects:
        obj.data.uv_layers.active = obj.data.uv_layers["UVMap"]
        obj.data.uv_layers["UVMap"].active_render = True


def write_props(name, first=0):
    """The things that can be picked up, in the order of the numbers their points carry."""
    (OUT / f"props_{name}.json").write_text(json.dumps({"first": first + 1, "props": kit.props[first:]}, separators=(",", ":")))


def bake_room(name, solid, small, unlit, first):
    """A side room: one light-mapped shell, objects lit per vertex, and parts that need no light."""
    write_props(name, first)
    shell = join(solid)
    lightmap_uv(shell)
    with MatteMetals():
        bake_bare([(shell, name, 1024)], 192)
    small, unlit = [join(group) for group in small], [join(group) for group in unlit]
    with MatteMetals():
        bake_image(shell, f"light_{name}", 2048, 2048, 192)
        for part in small:
            bake_vertices(part, 320)
    show_material_uv([shell])
    used = {slot.material for part in (shell, *small) for slot in part.material_slots if slot.material}
    for image in {node.image for material in used for node in material.node_tree.nodes if node.type == "TEX_IMAGE" and node.image}:
        if max(image.size) > 1024:
            ratio = 1024 / max(image.size)
            image.scale(round(image.size[0] * ratio), round(image.size[1] * ratio))
    export(f"{name}.glb", [shell, *small, *unlit])


def preview(views, width=800, height=560, samples=32):
    scene = bpy.context.scene
    scene.cycles.samples = samples
    scene.render.resolution_x, scene.render.resolution_y = width, height
    scene.view_settings.view_transform = "AgX"
    for name in [name for name in options if name in views] or views:
        scene.camera = camera(*views[name])
        scene.render.filepath = f"/tmp/doner_{name}.png"
        bpy.ops.render.render(write_still=True)
        log("rendered", name)
