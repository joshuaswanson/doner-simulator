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
    "wc_tag": ((2.0, 8.25, 1.5), (1.2, 8.20, 1.45), 45),
    "wc_mera": ((2.65, 8.8, 1.6), (2.72, 9.6, 1.55), 45),
    "wc_door": ((2.30, 9.2, 1.62), (2.1, 7.4, 1.1), 18),
}

bpy.ops.wm.read_factory_settings(use_empty=True)
use_gpu()
shop.build()
in_shop = len(kit.props)
wc.build()
log("built", {name: len(objects) for name, objects in kit.groups.items()})
(OUT / "liquids.json").write_text(json.dumps(wc.liquid_shapes()))
for obj in kit.groups["glass"] + kit.groups["proxy"] + kit.groups["fridgeglassleft"] + kit.groups["fridgeglassright"]:
    obj.hide_render = True

if PREVIEW:
    preview(VIEWS)
    sys.exit()

bake_room("wc", wc.SOLID, [wc.SMALL, wc.DOOR, wc.PUMP, "wcflushbig", "wcflushsmall"], [wc.GLOW, wc.MIRROR], in_shop)
