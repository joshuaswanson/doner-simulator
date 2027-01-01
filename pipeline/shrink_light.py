import sys
from pathlib import Path

import bpy

ASSETS = Path(__file__).parent.parent / "public" / "assets"
SIZES = {"light_shell": 1536, "light_fix": 2048, "light_street": 2048, "light_wc": 1024, "light_backroom": 1024, "light_spit_kalb": 256, "light_spit_haehnchen": 256,
         "light_shell_bare": 768, "light_fix_bare": 1024, "light_wc_bare": 512, "light_backroom_bare": 512}

scene = bpy.context.scene
settings = scene.render.image_settings
settings.file_format, settings.color_depth, settings.exr_codec = "OPEN_EXR", "16", "DWAA"
settings.color_mode = "RGB"
settings.quality = 97
for name, size in SIZES.items():
    image = bpy.data.images.load(str(ASSETS / f"{name}.exr"))
    image.scale(size, size)
    image.save_render(str(ASSETS / "lite" / f"{name}.exr"), scene=scene)
    print("shrunk", name, tuple(image.size), flush=True)
