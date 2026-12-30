import bpy
import numpy as np

from baking import OUT, VERTEX_RANGE, bake_vertices, log
from kit import make_mesh

LOW = np.array([0.06, 0.06, 0.06])
HIGH = np.array([4.54, 7.34, 2.76])
COUNT = np.array([31, 49, 19])
SIDES = np.array([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], dtype=np.float64)
SIZE = 0.002


def bake_volume(samples):
    """Light arriving from six directions at every point of a grid over the room, for lighting anything that moves."""
    axes = [np.linspace(LOW[i], HIGH[i], COUNT[i]) for i in range(3)]
    points = np.stack(np.meshgrid(*axes, indexing="ij"), -1).reshape(-1, 3)
    corners = []
    for side in SIDES:
        u = np.roll(side, 1)
        v = np.cross(side, u)
        corners.append([side * SIZE + (np.cos(a) * u + np.sin(a) * v) * SIZE for a in np.array([0, 1, 2]) * np.pi * 2 / 3])
    vertices = (points[:, None, None] + np.array(corners)[None]).reshape(-1, 3)
    mesh = make_mesh([], [])
    count = len(vertices) // 3
    mesh.vertices.add(len(vertices))
    mesh.vertices.foreach_set("co", vertices.astype(np.float32).ravel())
    mesh.loops.add(len(vertices))
    mesh.loops.foreach_set("vertex_index", np.arange(len(vertices), dtype=np.int32))
    mesh.polygons.add(count)
    mesh.polygons.foreach_set("loop_start", np.arange(0, len(vertices), 3, dtype=np.int32))
    mesh.update(calc_edges=True)
    white = bpy.data.materials.new("light_probe")
    white.use_nodes = True
    mesh.materials.append(white)
    grid = bpy.data.objects.new("light_probes", mesh)
    bpy.context.scene.collection.objects.link(grid)
    log("volume of", len(points), "points")
    bake_vertices(grid, samples)
    values = np.empty(len(vertices) * 4, dtype=np.float32)
    grid.data.color_attributes["Baked"].data.foreach_get("color", values)
    bpy.data.objects.remove(grid)
    light = (values.reshape(-1, 3, 4)[:, :, :3] ** 2 * VERTEX_RANGE).mean(1).reshape(*COUNT, 6, 3)
    light = fill_buried(light)
    layers = np.concatenate([light[:, :, :, side] for side in range(6)], axis=2)
    rgba = np.concatenate([layers, np.ones((*layers.shape[:3], 1))], -1).transpose(2, 1, 0, 3)
    rgba.astype("<f2").tofile(OUT / "light_volume.bin")
    log("light volume", rgba.shape, "mean", light.mean())


def fill_buried(light):
    total = light.sum((3, 4))
    known = total > 0.06
    log("buried points", int((~known).sum()), "of", known.size)
    while not known.all():
        spread, weight = np.zeros_like(light), np.zeros(known.shape)
        for axis in range(3):
            for step in (1, -1):
                near = np.roll(known, step, axis)
                edge = [slice(None)] * 3
                edge[axis] = 0 if step == 1 else -1
                near[tuple(edge)] = False
                spread += np.roll(light, step, axis) * near[..., None, None]
                weight += near
        fresh = ~known & (weight > 0)
        light[fresh] = spread[fresh] / weight[fresh][:, None, None]
        known |= fresh
    return light
