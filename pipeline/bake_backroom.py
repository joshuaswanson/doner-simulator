import sys
from pathlib import Path

import bpy

sys.path.insert(0, str(Path(__file__).parent))
import backroom
import kit
import shop
from baking import *

VIEWS = {
    "br_enter": ((-0.25, 6.15, 1.62), (-2.6, 4.9, 0.95), 17),
    "br_desk": ((-1.75, 5.75, 1.62), (-2.05, 4.0, 1.05), 20),
    "br_sofa": ((-1.55, 4.85, 1.62), (-2.1, 6.7, 0.75), 18),
    "br_freezer": ((-2.35, 5.45, 1.62), (-0.2, 4.7, 0.85), 18),
    "br_rack": ((-1.4, 5.5, 1.62), (-3.2, 5.5, 1.0), 20),
}

bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
shop.build()
in_shop = len(kit.props)
backroom.build()
log("built", {name: len(objects) for name, objects in kit.groups.items()})
for obj in kit.groups["glass"] + kit.groups["proxy"] + kit.groups["fridgeglassleft"] + kit.groups["fridgeglassright"]:
    obj.hide_render = True

if PREVIEW:
    preview(VIEWS)
    sys.exit()

hands = [f"back{name}" for name in ("hour", "minute", "second")]
bake_room("backroom", backroom.SOLID, [backroom.SMALL, backroom.DOOR, *hands], [backroom.GLOW, backroom.SCREEN], in_shop)
