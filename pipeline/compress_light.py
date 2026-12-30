from pathlib import Path

import bpy

ASSETS = Path(__file__).parent.parent / "public" / "assets"

scene = bpy.context.scene
settings = scene.render.image_settings
settings.file_format, settings.color_depth, settings.exr_codec = "OPEN_EXR", "16", "DWAA"
settings.color_mode = "RGB"
settings.quality = 97
for source in sorted(ASSETS.glob("light_*.exr")):
    image = bpy.data.images.load(str(source))
    image.save_render(str(ASSETS / "web" / source.name), scene=scene)
    print("compressed", source.name, tuple(image.size), flush=True)
