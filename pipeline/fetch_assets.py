import json
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

SOURCE = Path(__file__).parent / "source"
MODELS = {
    "wall_clock": "1k", "dining_chair_02": "2k", "plastic_crate_01": "1k", "plastic_crate_02": "1k",
    "cardboard_box_01": "1k", "yellow_onion": "1k", "lemon": "1k", "potted_plant_04": "1k",
    "potted_plant_01": "1k", "plastic_bottle_gallon": "1k", "modern_ceiling_lamp_01": "1k",
    "multi_cleaner_bottle": "1k", "wooden_cutting_board": "1k", "security_camera_02": "1k",
    "covered_car": "1k", "street_lamp_01": "1k", "utility_box_02": "1k",
    "trashbag": "1k", "Television_01": "1k", "rollershutter_window_01": "1k",
}
TEXTURES = ["oak_veneer_01", "walnut_veneer", "beige_wall_001", "cobblestone_square", "floor_pavement", "white_stucco",
            "clay_roof_tiles_02", "granite_tile"]
TEXTURE_MAPS = {"Diffuse": "diff", "nor_gl": "nor", "Rough": "rough"}


def get(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(request, timeout=120).read()


def save(url, path):
    if path.exists():
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(get(url))


def files_of(asset):
    return json.loads(get(f"https://api.polyhaven.com/files/{asset}"))


def jobs():
    for name, resolution in MODELS.items():
        entry = files_of(name)["gltf"][resolution]["gltf"]
        folder = SOURCE / "models" / name
        yield entry["url"], folder / "model.gltf"
        for relative, included in entry["include"].items():
            yield included["url"], folder / relative
    for name in TEXTURES:
        entry = files_of(name)
        for key, short in TEXTURE_MAPS.items():
            yield entry[key]["2k"]["jpg"]["url"], SOURCE / "textures" / f"{name}_{short}.jpg"


with ThreadPoolExecutor(12) as pool:
    list(pool.map(lambda job: save(*job), list(jobs())))
