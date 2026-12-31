import math

import bmesh
import numpy as np
from mathutils import Matrix, Vector

from kit import *

WHEEL = 0.35
AXLE_REAR = Vector((0, 0, WHEEL))
AXLE_FRONT = Vector((1.09, 0, WHEEL))
CRANK = Vector((0.455, 0, 0.29))
SEAT_TOP = Vector((0.290, 0, 0.775))
HEAD_TOP = Vector((0.872, 0, 0.865))
HEAD_LOW = Vector((0.920, 0, 0.715))
LEFT = Vector((0, 1, 0))


def along(a, b, steps=7):
    a, b = Vector(a), Vector(b)
    return [a.lerp(b, t) for t in np.linspace(0, 1, steps)]


def spline(points, steps=8):
    points = [Vector(p) for p in points]
    padded = [points[0] * 2 - points[1], *points, points[-1] * 2 - points[-2]]
    path = []
    for p0, p1, p2, p3 in zip(padded, padded[1:], padded[2:], padded[3:]):
        for t in np.linspace(0, 1, steps, endpoint=False):
            path.append(0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t**3))
    return path + [points[-1]]


def mirrored(point):
    return Vector((point[0], -point[1], point[2]))


def rim_point(hub, angle, radius, y=0.0):
    return hub + Vector((math.cos(angle) * radius, y, math.sin(angle) * radius))


def face_outward(obj, wanted=None):
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.00002)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if wanted:
        agreement = sum(f.normal.dot(wanted(f.calc_center_median())) * f.calc_area() for f in bm.faces)
        if agreement < 0:
            bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def ring(group, material, hub, profile, steps=64, start=0.0, end=TAU, wanted=None):
    sections = []
    for angle in np.linspace(start, end, steps + 1):
        sections.append([rim_point(hub, angle, radius, y) for radius, y in profile])
    return face_outward(loft(group, material, sections), wanted)


def circle_profile(radius, thick, sides=12):
    return [(radius + thick * math.cos(a), thick * math.sin(a)) for a in np.linspace(0, TAU, sides + 1)]


def wheel(group, hub):
    ring(group, "tyre", hub, circle_profile(WHEEL - 0.019, 0.019, 14))
    ring(group, "sidewall", hub, [(0.319, -0.0192), (0.309, -0.0165)], wanted=lambda p: -LEFT)
    ring(group, "sidewall", hub, [(0.309, 0.0165), (0.319, 0.0192)], wanted=lambda p: LEFT)
    ring(group, "chrome", hub, [(0.314, 0.013), (0.296, 0.012), (0.290, 0.006), (0.290, -0.006), (0.296, -0.012), (0.314, -0.013)][::-1])
    lathe(group, "chrome", [(0, -0.055), (0.006, -0.055), (0.006, -0.036), (0.024, -0.034), (0.024, -0.030), (0.014, -0.026), (0.014, 0.026),
                            (0.024, 0.030), (0.024, 0.034), (0.006, 0.036), (0.006, 0.055), (0, 0.055)], hub, 20, axis="y")
    for k in range(36):
        side = 1 if k % 2 else -1
        lead = 0.95 if (k // 2) % 2 else -0.95
        angle = TAU * k / 36
        tube(group, "spoke", [rim_point(hub, angle + lead, 0.022, side * 0.032), rim_point(hub, angle, 0.294, side * 0.003)], 0.0011, 4)
    tube(group, "tyre", [rim_point(hub, 1.1, 0.29), rim_point(hub, 1.1, 0.255)], 0.0032, 6)


def mudguard(group, paint, hub, start, end):
    arc = [(WHEEL + 0.014 + 0.012 * math.cos(a), 0.029 * math.sin(a)) for a in np.linspace(-1.5, 1.5, 9)]
    under = [(radius - 0.002, y) for radius, y in reversed(arc)]
    ring(group, paint, hub, arc, 40, start, end, lambda p: p - hub)
    ring(group, paint, hub, under, 40, start, end, lambda p: hub - p)
    for angle in (end - 0.35, end - 1.0) if abs(end) > abs(start) else (start + 0.35, start + 1.0):
        for side in (-1, 1):
            tube(group, "chrome", [hub + LEFT * side * 0.045, rim_point(hub, angle, WHEEL + 0.012, side * 0.028)], 0.0022, 6)


def saddle(group, material):
    stations = [(-0.135, 0.030, 0.012, 0.020), (-0.125, 0.070, 0.022, 0.034), (-0.085, 0.086, 0.030, 0.044), (-0.03, 0.070, 0.027, 0.036),
                (0.03, 0.038, 0.022, 0.030), (0.09, 0.024, 0.019, 0.030), (0.125, 0.019, 0.014, 0.026), (0.138, 0.008, 0.006, 0.014)]
    sections = []
    for x, half, crown, skirt in stations:
        upper = [(half * math.sin(a), crown * math.cos(a)) for a in np.linspace(-math.pi / 2, math.pi / 2, 13)]
        points = [(-half * 0.92, -skirt), *upper, (half * 0.92, -skirt), (0, -skirt * 0.6), (-half * 0.92, -skirt)]
        sections.append([Vector((x, y, z)) for y, z in points])
    obj = face_outward(loft(group, material, sections))
    seat = SEAT_TOP + Vector((-0.075, 0, 0.235))
    move = Matrix.Translation(seat) @ Matrix.Rotation(math.radians(-3), 4, "Y")
    obj.data.transform(move)
    for side in (-1, 1):
        rail = tube(group, "chrome", spline([(-0.10, side * 0.045, -0.025), (-0.05, side * 0.022, -0.052), (0.04, side * 0.020, -0.052), (0.10, side * 0.008, -0.022)]), 0.0035, 8)
        coil = tube(group, "chrome", [(-0.095 + 0.014 * math.cos(a), side * 0.048 + 0.014 * math.sin(a), -0.075 + a * 0.0018) for a in np.linspace(0, TAU * 4, 64)], 0.0026, 6)
        for part in (rail, coil):
            part.data.transform(move)


def handlebar(group):
    stem_top = HEAD_TOP + Vector((-0.045, 0, 0.150))
    clamp = stem_top + Vector((0.070, 0, 0.018))
    tube(group, "chrome", along(HEAD_TOP, stem_top), 0.0125, 14)
    tube(group, "chrome", spline([stem_top - Vector((0, 0, 0.01)), stem_top + Vector((0.03, 0, 0.012)), clamp]), 0.0135, 14)
    tube(group, "chrome", [clamp - LEFT * 0.024, clamp + LEFT * 0.024], 0.019, 16)
    half = [clamp, clamp + Vector((0.012, 0.09, 0.022)), clamp + Vector((-0.012, 0.19, 0.048)), clamp + Vector((-0.085, 0.268, 0.046)), clamp + Vector((-0.235, 0.300, 0.030))]
    left = spline(half, 9)
    path = [Vector((p.x, 2 * clamp.y - p.y, p.z)) for p in reversed(left[1:])] + left
    tube(group, "chrome", path, 0.0112, 14)
    for side in (-1, 1):
        end, before = Vector(half[4]), Vector(half[3]).lerp(Vector(half[4]), 0.22)
        if side < 0:
            end, before = mirrored(end), mirrored(before)
        grip = along(before, end, 9)
        tube(group, "saddle", grip, 0.0165, 16)
        direction = (end - before).normalized()
        cylinder_between(group, "saddle", end - direction * 0.004, end + direction * 0.004, 0.0195)
        pivot = before - direction * 0.018
        tube(group, "chrome", [pivot - direction * 0.012, pivot + direction * 0.012], 0.0165, 14)
        tube(group, "chrome", spline([pivot + Vector((0.004, 0, -0.012)), pivot + direction * 0.02 + Vector((0.030, side * 0.004, -0.024)),
                                      pivot + direction * 0.07 + Vector((0.030, side * 0.004, -0.028)), pivot + direction * 0.125 + Vector((0.016, side * 0.004, -0.027))]), 0.0046, 8)
    bell = Vector(half[2])
    lathe(group, "chrome", [(0.026, 0), (0.026, 0.006), (0.021, 0.017), (0.011, 0.023), (0, 0.025)], bell + Vector((0, 0, 0.012)), 24)
    return clamp, Vector(half[3])


def cylinder_between(group, material, a, b, radius):
    tube(group, material, [a, b], radius, 18)


def front_assembly(group, paint, basket):
    start = len(groups[group]) if group in groups else 0
    wheel(group, AXLE_FRONT)
    crown = HEAD_LOW + Vector((0.004, 0, -0.018))
    tube(group, "chrome", [crown - LEFT * 0.052, crown + LEFT * 0.052], 0.015, 14)
    for side in (-1, 1):
        shift = LEFT * side * 0.050
        blade = spline([crown + shift, crown.lerp(AXLE_FRONT, 0.45) + shift - Vector((0.012, 0, 0)), crown.lerp(AXLE_FRONT, 0.82) + shift - Vector((0.010, 0, 0)), AXLE_FRONT + shift])
        tube(group, paint, blade, 0.0115, 12)
        tube(group, "chrome", [AXLE_FRONT + shift, AXLE_FRONT + shift * 1.24], 0.010, 6)
    mudguard(group, paint, AXLE_FRONT, math.radians(48), math.radians(205))
    clamp, _ = handlebar(group)
    lamp = HEAD_LOW + Vector((0.075, 0, 0.055))
    tube(group, "chrome", spline([crown + Vector((0.012, 0, 0.005)), crown + Vector((0.045, 0, 0.012)), lamp - Vector((0.012, 0, 0.022))]), 0.005, 8)
    lathe(group, "black_bike_part", [(0, -0.040), (0.016, -0.036), (0.030, -0.014), (0.034, 0.012), (0.034, 0.018)], lamp, 28, axis="x")
    lathe(group, "lens", [(0.032, 0.016), (0.022, 0.021), (0, 0.023)], lamp, 28, axis="x")
    for side, target in ((1, crown + Vector((0.02, 0.03, 0.0))), (-1, crown + Vector((-0.03, -0.02, 0.05)))):
        origin = clamp + Vector((-0.10, side * 0.262, 0.030))
        tube(group, "tyre", spline([origin, clamp + Vector((0.055, side * 0.19, 0.012)), clamp + Vector((0.075, side * 0.05, -0.09)), target], 10), 0.0026, 6)
    if basket:
        wire_basket(group, clamp + Vector((0.185, 0, -0.10)))
    axis = (HEAD_TOP - HEAD_LOW).normalized()
    turn = Matrix.Translation(HEAD_LOW) @ Matrix.Rotation(math.radians(17), 4, axis) @ Matrix.Translation(-HEAD_LOW)
    for obj in groups[group][start:]:
        obj.data.transform(turn)


def wire_basket(group, center):
    top, low = (0.135, 0.185, 0.115), (0.105, 0.150, -0.115)
    corner = lambda spec, sx, sy: center + Vector((sx * spec[0], sy * spec[1], spec[2]))
    around = ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))
    for level in np.linspace(0, 1, 6):
        spec = tuple(a + (b - a) * level for a, b in zip(low, top))
        loop = rounded_path([corner(spec, 0, -1), corner(spec, 1, -1), corner(spec, 1, 1), corner(spec, -1, 1), corner(spec, -1, -1), corner(spec, 0, -1)], 0.035)
        tube(group, "black_bike_part", loop, 0.0042 if level == 1 else 0.0020, 6)
    for (ax, ay), (bx, by) in zip(around, around[1:]):
        for t in np.linspace(0.06, 0.94, 11):
            px, py = ax + (bx - ax) * t, ay + (by - ay) * t
            tube(group, "black_bike_part", [corner(low, px, py), corner(top, px, py)], 0.0016, 5)
    for t in np.linspace(-0.95, 0.95, 12):
        tube(group, "black_bike_part", [corner(low, -1, t), corner(low, 1, t)], 0.0016, 5)
        tube(group, "black_bike_part", [corner(low, t, -1), corner(low, t, 1)], 0.0016, 5)


def drivetrain(group, paint):
    side = 0.052
    tube(group, "chrome", [CRANK - LEFT * 0.04, CRANK + LEFT * 0.04], 0.021, 18)
    ring(group, "chrome", CRANK + LEFT * side, [(0.088, -0.0015), (0.094, 0), (0.088, 0.0015), (0.070, 0.0015), (0.070, -0.0015), (0.088, -0.0015)], 44)
    for k in range(5):
        angle = TAU * k / 5
        tube(group, "chrome", [CRANK + LEFT * side, rim_point(CRANK + LEFT * side, angle, 0.074)], 0.005, 6)
    ring(group, "black_bike_part", AXLE_REAR + LEFT * side, [(0.034, 0.003), (0.034, -0.003), (0.012, -0.003), (0.012, 0.003), (0.034, 0.003)], 24)
    for k in (-1, 1):
        tube(group, "black_bike_part", along(CRANK + Vector((0, side, 0.091 * k)), AXLE_REAR + Vector((0, side, 0.034 * k))), 0.0034, 6)
    outline = [Vector((0.0, side + 0.020, WHEEL + 0.058)), CRANK + Vector((0.02, side + 0.020, 0.118)), CRANK + Vector((0.115, side + 0.020, 0.03)),
               CRANK + Vector((0.075, side + 0.020, -0.045)), Vector((0.0, side + 0.020, WHEEL + 0.012))]
    edge = spline(outline, 7)
    n = len(edge)
    rim = [p + LEFT * 0.004 for p in edge]
    faces = [tuple(range(n)), tuple(reversed(range(n, 2 * n)))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    face_outward(add(group, make_mesh(edge + rim, faces, [(0, 0)] * sum(len(f) for f in faces)), paint))
    for direction in (-1, 1):
        y = side + 0.030 if direction > 0 else -0.058
        hub = CRANK + LEFT * y
        end = hub + Vector((0.118 * direction, 0.010 * direction, -0.122 * direction))
        tube(group, "chrome", along(hub, end, 5), 0.0085, 10)
        tube(group, "chrome", [CRANK, hub], 0.009, 10)
        pedal = end + LEFT * direction * 0.055
        tube(group, "chrome", [end, pedal + LEFT * direction * 0.045], 0.0055, 8)
        for x in (-0.034, 0.034):
            box(group, "tyre", pedal.x + x - 0.011, pedal.y - 0.043, pedal.z - 0.011, pedal.x + x + 0.011, pedal.y + 0.043, pedal.z + 0.011, 0.003)
            box(group, "bin_orange", pedal.x + x - 0.0125, pedal.y - 0.022, pedal.z - 0.005, pedal.x + x + 0.0125, pedal.y + 0.022, pedal.z + 0.005, 0.001)


def rear_rack(group):
    z = 2 * WHEEL + 0.075
    path = rounded_path([(0.235, -0.055, z), (-0.28, -0.065, z), (-0.28, 0.065, z), (0.235, 0.055, z)], 0.03)
    tube(group, "black_bike_part", path, 0.0055, 8)
    tube(group, "black_bike_part", along((0.235, 0, z), (-0.28, 0, z)), 0.0045, 8)
    for x in (0.1, -0.06, -0.22):
        tube(group, "black_bike_part", [(x, -0.06, z), (x, 0.06, z)], 0.0045, 8)
    for side in (-1, 1):
        tube(group, "black_bike_part", along((-0.13, side * 0.062, z), AXLE_REAR + LEFT * side * 0.060), 0.0050, 8)
        tube(group, "black_bike_part", [(0.235, side * 0.055, z), SEAT_TOP + Vector((0.025, side * 0.014, -0.06))], 0.0045, 8)
    box(group, "tail_light", -0.302, -0.040, z - 0.045, -0.282, 0.040, z - 0.012, 0.005)
    return z


def frame(group, paint, step_through):
    stay = 0.055
    head_axis = (HEAD_TOP - HEAD_LOW).normalized()
    tube(group, paint, along(HEAD_LOW - head_axis * 0.006, HEAD_TOP + head_axis * 0.002), 0.0185, 18)
    for point in (HEAD_LOW, HEAD_TOP):
        tube(group, "chrome", [point - head_axis * 0.008, point + head_axis * 0.008], 0.0225, 18)
    tube(group, paint, along(CRANK, SEAT_TOP), 0.0145, 16)
    tube(group, "chrome", [SEAT_TOP - Vector((0, 0, 0.012)), SEAT_TOP + Vector((-0.003, 0, 0.012))], 0.0185, 16)
    tube(group, "chrome", along(SEAT_TOP, SEAT_TOP + Vector((-0.068, 0, 0.195))), 0.0125, 14)
    if step_through:
        tube(group, paint, spline([HEAD_LOW + Vector((0.004, 0, 0.012)), (0.76, 0, 0.52), (0.62, 0, 0.36), CRANK]), 0.0170, 16)
        tube(group, paint, spline([HEAD_TOP - head_axis * 0.050, (0.72, 0, 0.64), (0.55, 0, 0.50), CRANK.lerp(SEAT_TOP, 0.42)]), 0.0125, 14)
    else:
        tube(group, paint, along(HEAD_LOW + head_axis * 0.012, CRANK), 0.0165, 16)
        tube(group, paint, along(HEAD_TOP - head_axis * 0.024, SEAT_TOP - Vector((0, 0, 0.022))), 0.0140, 16)
    for side in (-1, 1):
        shift = LEFT * side
        tube(group, paint, spline([CRANK + shift * 0.022, CRANK.lerp(AXLE_REAR, 0.35) + shift * 0.042, AXLE_REAR + shift * stay]), 0.0098, 12)
        tube(group, paint, spline([SEAT_TOP + shift * 0.012 - Vector((0, 0, 0.02)), SEAT_TOP.lerp(AXLE_REAR, 0.4) + shift * 0.036, AXLE_REAR + shift * stay]), 0.0078, 12)
        tube(group, "chrome", [AXLE_REAR + shift * stay, AXLE_REAR + shift * (stay + 0.014)], 0.010, 6)
    tube(group, "black_bike_part", along(CRANK + Vector((-0.07, -0.028, -0.005)), Vector((0.285, -0.175, 0.012))), 0.0070, 10)


def cable_lock(group, hoop_side):
    points = []
    for a in np.linspace(0, TAU, 30):
        points.append(Vector((0.36 + 0.10 * math.cos(a), hoop_side * (0.09 + 0.12 * math.sin(a)), 0.58 + 0.10 * math.sin(a * 1.0 + 0.8))))
    tube(group, "lock", points, 0.0095, 10)
    cylinder_between(group, "black_bike_part", points[0] - Vector((0, 0.035, 0)), points[0] + Vector((0, 0.035, 0)), 0.018)


def bicycle(group, position, turn, paint, lean=5, step_through=False, basket=False, crate=False, hoop_side=1):
    start = len(groups.get(group, []))
    wheel(group, AXLE_REAR)
    mudguard(group, paint, AXLE_REAR, math.radians(-12), math.radians(-12) + math.radians(212))
    front_assembly(group, paint, basket)
    frame(group, paint, step_through)
    drivetrain(group, paint)
    rack = rear_rack(group)
    saddle(group, "saddle")
    cable_lock(group, hoop_side)
    if crate:
        place("plastic_crate_01", (-0.130, 0, rack + 0.006), 90, 0.92, group)
    move = Matrix.Translation(position) @ Matrix.Rotation(math.radians(turn), 4, "Z") @ Matrix.Rotation(math.radians(lean), 4, "X")
    for obj in groups[group][start:]:
        obj.data.transform(move)
