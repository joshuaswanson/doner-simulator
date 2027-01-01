import * as THREE from 'three';
import { BACKROOM_MAX, BACKROOM_MIN, ROOM, WASHROOM_MAX, WASHROOM_MIN } from './room.js';
import { BASIN } from './sink.js';

const STEP = 1 / 120;
const MOST_STEPS = 5;
const SMALLNESS = 0.2;
const FIXED = 0x0001;
const LOOSE = 0x0002;
const EVERYTHING = 0xffff;
const among = (group) => (EVERYTHING << 16) | group;
const UNMOVED = { moved: 0.003, turned: 0.02 };
const HEARD = { from: 0.55, full: 4.5, apart: 0.09 };
const ARRIVED = 0.025;
const LONGEST_REACH_SECONDS = 0.6;
const SLICE_MS = 4;
const STANDS_OUT = 0.0004;
const LEVEL_BAND = 0.003;
const TREMBLE = 0.002;
const TREMBLING_SECONDS = 0.8;
const INSTANT = 1e-7;
const STRIKING = 0.25;
const WATER = { density: 1000, drag: 14, most: 1.9, rises: 0.3, drifts: 0.8 };
const SWIRLED = 0.03;
const HEAVY = 1.5;
const FEET = { radius: 0.2, height: 0.5 };
const SHOVE = 0.55;
const PUSHED_ASIDE = 1.2;
const SPIT_RINGS = 6;
const THICK = 0.5;
const UNFELT = /^(veg|oil|potted_plant|modern_ceiling|security_camera|sauce_)/;
const UP = new THREE.Vector3(0, 1, 0);

const from = ([x0, y0, z0], [x1, y1, z1]) => ({ centre: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], half: [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2] });

/** Solid masonry behind every thin wall, floor and ceiling, open only at the two doorways. */
function masonry() {
  const [w, d, h] = [ROOM.width, -ROOM.depth, ROOM.height];
  const [bl, bh, wl, wh] = [BACKROOM_MIN, BACKROOM_MAX, WASHROOM_MIN, WASHROOM_MAX];
  const [west, back] = [{ x: [-0.10, -0.008], open: [-6.60, -5.78] }, { z: [-7.49, -7.408], open: [1.70, 2.55] }];
  return [
    from([-4.5, -1, -10.8], [6, 0, 1.2]),
    from([-0.1, h, d - 0.1], [w + 0.5, h + THICK, 0.7]), from([bl.x - 0.5, bh.y, bl.z - 0.5], [-0.1, bh.y + THICK, bh.z + 0.5]), from([wl.x - 0.5, wh.y, wl.z - 0.5], [wh.x + 0.5, wh.y + THICK, -7.45]),
    from([w, 0, d - 0.1], [w + THICK, h, 0.7]), from([-0.1, 0, 0.2], [w + 0.5, h, 0.2 + THICK]),
    from([west.x[0], 0, west.open[1]], [west.x[1], h, 0.2]), from([west.x[0], 0, d - 0.1], [west.x[1], h, west.open[0]]), from([west.x[0], 2.05, d], [west.x[1], h, 0]),
    from([-0.1, 0, back.z[0]], [back.open[0], h, back.z[1]]), from([back.open[1], 0, back.z[0]], [w + 0.1, h, back.z[1]]), from([0, 2.05, back.z[0]], [w, h, back.z[1]]),
    from([wl.x - THICK, 0, wl.z - 0.5], [wl.x, 2.6, -7.5]), from([wh.x, 0, wl.z - 0.5], [wh.x + THICK, 2.6, -7.5]), from([wl.x, 0, wl.z - THICK], [wh.x, 2.6, wl.z]),
    from([bl.x - THICK, 0, bl.z - 0.5], [bl.x, 2.7, bh.z + 0.5]), from([bl.x, 0, bh.z], [-0.1, 2.7, bh.z + THICK]), from([bl.x, 0, bl.z - THICK], [-0.1, 2.7, bl.z]),
  ];
}

const SALAD = from([1.50, 0.80, -3.82], [2.14, 0.935, -1.92]);
const FRIDGE_FLOOR = from([2.98, 0.10, -7.36], [4.46, 0.187, -6.72]);
const DOCK = from([0.30, 0.90, -2.12], [0.42, 1.12, -2.00]);
const HOOD = from([2.655, 0.62, -7.365], [2.935, 0.86, -7.02]);

function basin() {
  const { centre: c, half: h } = BASIN;
  const [x0, x1, z0, z1, floor] = [c.x - h.x, c.x + h.x, c.z - h.z, c.z + h.z, c.y - h.y];
  const top = 0.905;
  return [from([x0 - 0.1, floor - 0.1, z0 - 0.1], [x1 + 0.1, floor, z1 + 0.1]), from([x0 - 0.1, floor, z0 - 0.1], [x0, top, z1 + 0.1]), from([x1, floor, z0 - 0.1], [x1 + 0.1, top, z1 + 0.1]),
    from([x0, floor, z0 - 0.1], [x1, top, z0]), from([x0, floor, z1], [x1, top, z1 + 0.1])];
}

/** The parts of a triangle that lie beside the opening over the sink. */
function besideBasin(corners) {
  const { centre: c, half: h } = BASIN;
  if (corners.every(({ y }) => y < 0.70) || corners.some(({ y }) => y > c.y + 0.001)) return [corners];
  const kept = [];
  let rest = corners;
  for (const [axis, limit, side] of [['x', c.x - h.x, -1], ['x', c.x + h.x, 1], ['z', c.z - h.z, -1], ['z', c.z + h.z, 1]]) {
    const beyond = (point) => (point[axis] - limit) * side;
    const cut = (keep) => rest.flatMap((point, i) => {
      const next = rest[(i + 1) % rest.length];
      const [p, q] = [beyond(point) * keep, beyond(next) * keep];
      return [...(p >= 0 ? [point] : []), ...(p * q < 0 ? [point.clone().lerp(next, p / (p - q))] : [])];
    });
    const outside = cut(1);
    if (outside.length > 2) kept.push(outside);
    rest = cut(-1);
    if (rest.length < 3) return kept;
  }
  return kept;
}

/** The rigid bodies of everything loose: whatever is thrown, dropped, stacked, kicked or afloat. */
export class Physics {
  constructor({ solids, player, ambience }) {
    Object.assign(this, { solids, player, ambience });
    this.of = new Map();
    this.byHandle = new Map();
    this.awake = new Set();
    this.arriving = [];
    this.placed = [];
    this.pools = [];
    this.doors = [];
    this.owed = 0;
    this.stale = 0;
    this.clock = 0;
    this.ready = false;
    this.at = new THREE.Vector3();
    this.was = new THREE.Vector3();
    this.turn = new THREE.Quaternion();
  }

  async build({ doors, spits, pools }) {
    const engine = (await import('@dimforge/rapier3d-compat')).default;
    await engine.init();
    this.engine = engine;
    this.pools = pools;
    this.world = new engine.World({ x: 0, y: -9.81, z: 0 });
    this.world.timestep = STEP;
    this.world.lengthUnit = SMALLNESS;
    await this.shell();
    for (const { centre, half } of [...masonry(), ...basin(), SALAD, DOCK, HOOD, FRIDGE_FLOOR]) this.fix(engine.ColliderDesc.cuboid(...half).setTranslation(...centre));
    this.spits = spits.map((surface) => ({ surface, rings: Array.from({ length: SPIT_RINGS }, (_, i) => this.fix(engine.ColliderDesc.cylinder(surface.height / SPIT_RINGS / 2, 0.1)
      .setTranslation(surface.axis.x, surface.axis.y + ((i + 0.5) / SPIT_RINGS) * surface.height, surface.axis.z))) }));
    this.measureSpits();
    this.doors = doors.map(({ hinge, box }) => {
      const { width, height, depth } = box.geometry.parameters;
      const slim = (size) => Math.max(0.012, (size < 0.08 ? size - 0.02 : size) / 2);
      const body = this.world.createRigidBody(engine.RigidBodyDesc.kinematicPositionBased().setTranslation(...hinge.position.toArray()).setRotation(hinge.quaternion));
      box.geometry.computeBoundingBox();
      const at = box.geometry.boundingBox.getCenter(new THREE.Vector3()).add(box.position);
      this.world.createCollider(engine.ColliderDesc.cuboid(slim(width), height / 2, slim(depth)).setTranslation(at.x, at.y, at.z).setCollisionGroups((FIXED << 16) | EVERYTHING), body);
      return { hinge, body, turn: hinge.quaternion.clone() };
    });
    this.world.step();
    this.ready = true;
  }

  fix(description) {
    return this.world.createCollider(description.setFriction(0.6).setRestitution(0.15).setCollisionGroups((FIXED << 16) | EVERYTHING));
  }

  /** Gathers the triangles of the shop a little at a time, so that nothing stutters. */
  async shell() {
    let since = performance.now();
    const points = [];
    const corner = [0, 1, 2].map(() => new THREE.Vector3());
    for (const { mesh, points: source, index, ignored } of this.solids.parts) {
      if (UNFELT.test(mesh.material.name)) continue;
      const opened = mesh.material.name === 'steel';
      for (let t = 0; t < index.length / 3; t++) {
        if (ignored?.[t]) continue;
        if (t % 1024 === 0 && performance.now() - since > SLICE_MS) {
          await new Promise(requestAnimationFrame);
          since = performance.now();
        }
        corner.forEach((each, i) => each.fromArray(source, index[t * 3 + i] * 3));
        for (const piece of opened ? besideBasin(corner) : [corner]) {
          for (let i = 1; i < piece.length - 1; i++) for (const each of [piece[0], piece[i], piece[i + 1]]) points.push(each.x, each.y, each.z);
        }
      }
    }
    this.fix(this.engine.ColliderDesc.trimesh(new Float32Array(points), Uint32Array.from({ length: points.length / 3 }, (_, i) => i)));
  }

  measureSpits() {
    for (const { surface, rings } of this.spits) {
      rings.forEach((ring, i) => {
        const height = ((i + 0.5) / SPIT_RINGS) * surface.height;
        let total = 0;
        for (let k = 0; k < 8; k++) total += surface.radiusAt((k / 8) * Math.PI * 2 - Math.PI, height);
        ring.setRadius(total / 8);
      });
    }
  }

  /** Prepares a shape: boxes, a cylinder standing on the origin, or whatever points span. */
  shapesOf(kind) {
    if (kind.shapes) return kind.shapes;
    const { ColliderDesc } = this.engine;
    if (kind.boxes) {
      kind.shapes = kind.boxes.map(([x, y, z, a, b, c, qx, qy, qz, qw]) => ColliderDesc.cuboid(a, b, c).setTranslation(x, y, z).setRotation({ x: qx, y: qy, z: qz, w: qw }));
    } else if (kind.cylinder) {
      const { radius, height, base = 0, rounded = 0 } = kind.cylinder;
      const shape = rounded ? ColliderDesc.roundCylinder(height / 2 - rounded, radius - rounded, rounded) : ColliderDesc.cylinder(height / 2, radius);
      kind.shapes = [shape.setTranslation(0, base + height / 2, 0)];
    } else {
      const box = new THREE.Box3().setFromArray(kind.points);
      const size = box.getSize(new THREE.Vector3());
      const middle = box.getCenter(new THREE.Vector3());
      const thin = Math.min(size.x, size.y, size.z) < 0.004;
      const hull = thin ? null : ColliderDesc.convexHull(kind.points);
      kind.shapes = [hull ?? ColliderDesc.cuboid(...size.toArray().map((side) => Math.max(side, 0.003) / 2)).setTranslation(...middle.toArray())];
    }
    const share = kind.boxes ? kind.boxes.map(([, , , a, b, c]) => a * b * c) : [1];
    const whole = share.reduce((sum, each) => sum + each, 0);
    for (const [i, shape] of kind.shapes.entries()) shape.setMass((kind.mass * share[i]) / whole).setFriction(kind.friction ?? 0.55).setRestitution(kind.bounce ?? 0.2).setCollisionGroups((LOOSE << 16) | EVERYTHING);
    return kind.shapes;
  }

  /** Gives a thing with a position and a turn a body of its own, lying still unless told otherwise. */
  add(thing, kind, { velocity, spin, awake = Boolean(velocity) } = {}) {
    if (!this.ready || this.of.has(thing)) return;
    const { RigidBodyDesc } = this.engine;
    const description = RigidBodyDesc.dynamic().setTranslation(...thing.position.toArray()).setRotation(thing.quaternion).setCcdEnabled(true).setAngularDamping(0.5).setLinearDamping(0.05).setSleeping(!awake);
    if (velocity) description.setLinvel(...velocity.toArray());
    if (spin) description.setAngvel(spin);
    const rigid = this.world.createRigidBody(description);
    const colliders = this.shapesOf(kind).map((shape) => this.world.createCollider(shape, rigid));
    const body = { thing, kind, rigid, colliders, from: thing.position.clone(), facing: thing.quaternion.clone(), shifted: awake, speed: velocity?.clone() ?? new THREE.Vector3(), heard: 0, pool: null };
    if (!kind.floaters) this.findFloaters(kind, body);
    this.of.set(thing, body);
    this.byHandle.set(rigid.handle, body);
    this.stale = 2;
    if (!awake) this.placed.push(body);
    if (awake) {
      this.awake.add(body);
      kind.moved?.(thing);
    }
    return body;
  }

  findFloaters(kind, { colliders }) {
    kind.volume = colliders.reduce((sum, collider) => sum + collider.volume(), 0);
    const { min, max } = kind.bounds;
    kind.floaters = [0.2, 0.8].flatMap((x) => [0.2, 0.8].flatMap((y) => [0.2, 0.8].map((z) => new THREE.Vector3(THREE.MathUtils.lerp(min.x, max.x, x), THREE.MathUtils.lerp(min.y, max.y, y), THREE.MathUtils.lerp(min.z, max.z, z)))));
  }

  remove(thing, quietly = false) {
    this.arriving = this.arriving.filter((each) => each.thing !== thing);
    const body = this.of.get(thing);
    if (!body) return;
    if (!quietly) this.rouse(body);
    this.world.removeRigidBody(body.rigid);
    this.of.delete(thing);
    this.byHandle.delete(body.rigid.handle);
    this.awake.delete(body);
    this.stale = 2;
  }

  /** Wakes whatever leans on a body or lies on it. */
  rouse(body, near = 0.015) {
    const box = this.boxOf(body).expandByScalar(near);
    this.world.collidersWithAabbIntersectingAabb(box.getCenter(new THREE.Vector3()), box.getSize(new THREE.Vector3()).multiplyScalar(0.5), (collider) => {
      const rigid = collider.parent();
      if (rigid?.isDynamic() && rigid.isSleeping() && rigid.handle !== body.rigid.handle) rigid.wakeUp();
      return true;
    });
  }

  /** Rapier lets a sleeping body give way under a blow before its own contacts hold again, so whatever is about to be hit is woken first. */
  forewarn(dt) {
    for (const body of this.awake) {
      const speed = body.speed.length();
      if (speed > STRIKING) this.rouse(body, 0.01 + speed * dt * 2);
    }
  }

  boxOf({ kind, thing }) {
    return kind.bounds.clone().applyMatrix4(new THREE.Matrix4().compose(thing.position, thing.quaternion, new THREE.Vector3(1, 1, 1)));
  }

  /** Lets go of a thing as soon as it has come to where it is being carried. */
  receive(thing, kind, { spin = 0.3 } = {}) {
    this.arriving.push({ thing, kind, spin, seconds: 0 });
  }

  /** Whether a thing could be here without touching anything. */
  free(kind, position, quaternion) {
    return !this.shapesOf(kind).some(({ shape, translation, rotation }) => {
      const at = new THREE.Vector3(translation.x, translation.y, translation.z).applyQuaternion(quaternion).add(position);
      const turn = new THREE.Quaternion(rotation.x, rotation.y, rotation.z, rotation.w).premultiply(quaternion);
      return this.world.intersectionWithShape(at, turn, shape, undefined, among(FIXED | LOOSE));
    });
  }

  /** The first loose thing along the ray, or null. */
  hit(ray, far, except) {
    if (!this.ready) return null;
    const found = this.world.castRayAndGetNormal(new this.engine.Ray(ray.origin, ray.direction), far, true, undefined, among(LOOSE), undefined, this.of.get(except)?.rigid);
    const body = found && this.byHandle.get(found.collider.parent()?.handle);
    if (!body) return null;
    const { x, y, z } = found.normal;
    return { thing: body.thing, body, distance: found.timeOfImpact, point: ray.at(found.timeOfImpact, new THREE.Vector3()), normal: new THREE.Vector3(x, y, z) };
  }

  /** The nearest surface along the ray, of the shop or of something loose. */
  surface(ray, far, except) {
    const fixed = this.solids.hit(ray, far);
    return this.hit(ray, fixed?.distance ?? far, except) ?? fixed;
  }

  /** Whatever is straight below a point, loose or fixed. */
  ground(point, far, except) {
    const found = this.world.castRayAndGetNormal(new this.engine.Ray(point, { x: 0, y: -1, z: 0 }), far, true, undefined, among(FIXED | LOOSE), undefined, this.of.get(except)?.rigid);
    return found && { y: point.y - found.timeOfImpact, level: Math.abs(found.normal.y) > 0.9 };
  }

  settleArrivals(dt) {
    this.arriving = this.arriving.filter((each) => {
      const { thing, kind, spin } = each;
      each.seconds += dt;
      if (thing.position.distanceTo(thing.goal.position) > ARRIVED && each.seconds < LONGEST_REACH_SECONDS) return true;
      for (let i = 0; i < 12 && !this.free(kind, thing.position, thing.quaternion); i++) thing.position.y += 0.015;
      this.add(thing, kind, { velocity: new THREE.Vector3(), spin: new THREE.Vector3().randomDirection().multiplyScalar(spin) });
      return false;
    });
  }

  swims({ middle, half, square }, x, z) {
    const [a, b] = [Math.abs(x - middle.x) / half.x, Math.abs(z - middle.y) / half.y];
    return square ? Math.max(a, b) < 1 : Math.hypot(a, b) < 1.25;
  }

  spitOn(ray, reach) {
    return this.spits.flatMap(({ surface }) => surface.intersect(ray, reach) ?? []).sort((a, b) => a.distance - b.distance)[0];
  }

  overWater({ x, y, z }) {
    return this.pools.find((pool) => this.swims(pool, x, z) && Math.abs(pool.level() - y) < 0.2);
  }

  /** Holds up what is under water and lets a flush whirl it round. */
  float(body, dt) {
    const { rigid, kind, thing } = body;
    const pool = this.pools.find((each) => this.swims(each, thing.position.x, thing.position.z) && Math.abs(each.level() - thing.position.y) < 0.35);
    let sunk = 0;
    if (pool || body.pool) rigid.resetForces(false);
    if (pool) {
      const level = pool.level();
      const reach = Math.cbrt(kind.volume) * 0.35;
      for (const floater of kind.floaters) {
        this.at.copy(floater).applyQuaternion(thing.quaternion).add(thing.position);
        const share = THREE.MathUtils.clamp((level - this.at.y + reach) / (2 * reach), 0, 1) / kind.floaters.length;
        if (!share) continue;
        sunk += share;
        rigid.addForceAtPoint({ x: 0, y: Math.min(WATER.density * kind.volume, kind.mass * WATER.most) * 9.81 * share, z: 0 }, this.at, false);
      }
    }
    const wet = sunk > 0.02 ? pool : null;
    if (wet && wet !== body.pool) {
      const hard = Math.min(1, body.speed.length() / 2);
      for (const floater of kind.floaters) {
        this.at.copy(floater).applyQuaternion(thing.quaternion).add(thing.position);
        if (this.swims(wet, this.at.x, this.at.z)) wet.poke(this.at.setY(wet.level()).clone());
      }
      if (hard > 0.15) this.ambience.splat(thing.position, !wet.hot);
      if (wet.hot) this.ambience.sizzle(thing.position);
    }
    if (wet || body.pool) {
      rigid.setLinearDamping(wet ? WATER.drag * Math.max(sunk, 0.3) : 0.05);
      rigid.setAngularDamping(wet ? WATER.drag : 0.5);
    }
    body.pool = wet;
    if (!wet) return;
    this.calm(rigid);
    kind.soak?.(thing, wet, dt);
    const whirl = wet.whirl();
    if (whirl < 0.02) return;
    const [x, z] = [thing.position.x - wet.middle.x, thing.position.z - wet.middle.y];
    const carried = whirl * kind.mass * Math.min(1, SWIRLED / kind.radius);
    rigid.addForce({ x: (-z * 60 - x * 40) * carried, y: 0, z: (x * 60 - z * 40) * carried }, true);
    if (wet.swallows && kind.radius < 0.05 && whirl > 0.5 && Math.hypot(x, z) < 0.06) kind.lost?.(thing);
  }

  /** A narrow bowl squeezes things out faster than any water would. */
  calm(rigid) {
    const { x, y, z } = rigid.linvel();
    const drift = Math.min(1, WATER.drifts / (Math.hypot(x, z) || 1));
    if (y > WATER.rises || drift < 1) rigid.setLinvel({ x: x * drift, y: Math.min(y, WATER.rises), z: z * drift }, true);
  }

  /** The first touch between two bodies wakes both, so what was put in its place is laid to rest once it touches its neighbours, unless one of those was moving already. */
  layToRest() {
    if (!this.placed.length) return;
    const moving = new Set([...this.of.values()].filter(({ rigid }) => !rigid.isSleeping()));
    this.world.timestep = INSTANT;
    this.world.step();
    this.world.timestep = STEP;
    const seen = new Set();
    for (const body of this.placed) {
      if (seen.has(body) || this.of.get(body.thing) !== body) continue;
      const cluster = [...this.touching(body)];
      cluster.forEach((each) => seen.add(each));
      if (cluster.some((each) => moving.has(each))) continue;
      for (const { rigid } of cluster) {
        rigid.setLinvel({ x: 0, y: 0, z: 0 }, false);
        rigid.setAngvel({ x: 0, y: 0, z: 0 }, false);
        rigid.sleep();
      }
    }
    this.placed = [];
  }

  /** Notices what only trembles on the spot. */
  still(body, dt) {
    const { thing } = body;
    const here = body.resting;
    if (!here || body.pool || here.position.distanceTo(thing.position) > TREMBLE || here.quaternion.angleTo(thing.quaternion) > TREMBLE * 10) {
      body.resting = { position: thing.position.clone(), quaternion: thing.quaternion.clone(), seconds: 0 };
      return;
    }
    here.seconds += dt;
  }

  /** Every awake body that touches this one, directly or through others. */
  touching(body) {
    const found = new Set([body]);
    for (const each of found) {
      for (const collider of each.colliders) {
        this.world.contactPairsWith(collider, (other) => {
          const beside = this.byHandle.get(other.parent()?.handle);
          if (beside && !beside.rigid.isSleeping()) found.add(beside);
        });
      }
    }
    return found;
  }

  /** Puts tremblers to sleep, but only together with all they touch: Rapier lets a body fall through its support when it sleeps while its neighbours are awake. */
  lull(active) {
    const calm = ({ resting }) => resting?.seconds >= TREMBLING_SECONDS;
    const seen = new Set();
    for (const body of active) {
      if (seen.has(body) || !calm(body) || this.of.get(body.thing) !== body || body.rigid.isSleeping()) continue;
      const cluster = [...this.touching(body)];
      cluster.forEach((each) => seen.add(each));
      if (!cluster.every(calm)) continue;
      for (const each of cluster) {
        each.resting = null;
        each.rigid.sleep();
      }
    }
  }

  swing() {
    for (const door of this.doors) {
      const { hinge, body, turn } = door;
      if (hinge.quaternion.angleTo(turn) < 1e-4) continue;
      turn.copy(hinge.quaternion);
      body.setNextKinematicRotation(turn);
      this.stale = 2;
    }
  }

  /** Feet nudge light things along the floor and lean on heavy ones. */
  kick() {
    const { player } = this;
    player.obstacles = [];
    const walking = player.velocity.length();
    for (const body of this.of.values()) {
      const { thing, kind } = body;
      if (Math.hypot(thing.position.x - player.position.x, thing.position.z - player.position.y) > 1.4) continue;
      const box = this.boxOf(body);
      const [dx, dz] = [(box.min.x + box.max.x) / 2 - player.position.x, (box.min.z + box.max.z) / 2 - player.position.y];
      const near = Math.hypot(dx, dz);
      if (kind.mass >= HEAVY) {
        if (box.min.y > 0.5 || body.speed.length() > PUSHED_ASIDE) continue;
        player.obstacles.push({ x0: box.min.x, x1: box.max.x, z0: box.min.z, z1: box.max.z });
        const gap = Math.hypot(Math.max(box.min.x - player.position.x, player.position.x - box.max.x, 0), Math.max(box.min.z - player.position.y, player.position.y - box.max.z, 0));
        const towards = (player.velocity.x * dx + player.velocity.y * dz) / (near || 1);
        if (gap < FEET.radius + 0.02 && towards > 0.3 && player.wanting) {
          this.nudge(body, player.velocity.x * SHOVE, player.velocity.y * SHOVE);
          body.rigid.setAngvel({ x: 0, y: body.rigid.angvel().y, z: 0 }, true);
        }
      } else if (box.min.y < FEET.height && near < FEET.radius + kind.radius && walking > 0.2) {
        const push = walking * 1.25;
        this.nudge(body, (dx / (near || 1)) * push * 0.6 + player.velocity.x * 0.5, (dz / (near || 1)) * push * 0.6 + player.velocity.y * 0.5);
      }
    }
  }

  nudge({ rigid }, x, z) {
    const { y } = rigid.linvel();
    rigid.setLinvel({ x, y, z }, true);
    this.stale = 2;
  }

  middleOf({ kind }, position, quaternion) {
    return kind.bounds.getCenter(new THREE.Vector3()).applyQuaternion(quaternion).add(position);
  }

  /** Surfaces have no thickness, so a thin thing could sink through one: its middle never may. */
  keepOutside(body) {
    const { rigid, thing } = body;
    const before = this.middleOf(body, thing.position, thing.quaternion);
    const way = this.middleOf(body, this.at, this.turn).sub(before);
    const far = way.length();
    if (far < 1e-6) return;
    const crossed = this.world.castRayAndGetNormal(new this.engine.Ray(before, way.divideScalar(far)), far, true, undefined, (LOOSE << 16) | FIXED, undefined, rigid);
    if (!crossed || crossed.timeOfImpact === 0) return;
    const { x, y, z } = crossed.normal;
    const normal = new THREE.Vector3(x, y, z);
    const { x: vx, y: vy, z: vz } = rigid.linvel();
    const speed = new THREE.Vector3(vx, vy, vz);
    speed.addScaledVector(normal, -1.2 * Math.min(0, speed.dot(normal)));
    this.at.copy(thing.position).addScaledVector(normal, 0.001);
    this.turn.copy(thing.quaternion);
    rigid.setTranslation(this.at, true);
    rigid.setRotation(this.turn, true);
    rigid.setLinvel(speed, true);
    rigid.setAngvel({ x: 0, y: 0, z: 0 }, true);
  }

  follow(body, dt) {
    const { rigid, thing, kind } = body;
    const { x, y, z } = rigid.translation();
    const turn = rigid.rotation();
    this.at.set(x, y, z);
    this.turn.set(turn.x, turn.y, turn.z, turn.w);
    if (!body.shifted) {
      const { settles = UNMOVED } = kind;
      if (this.at.distanceTo(body.from) < settles.moved && this.turn.angleTo(body.facing) < settles.turned) return;
      body.shifted = true;
    }
    this.keepOutside(body);
    thing.position.copy(this.at);
    thing.quaternion.copy(this.turn);
    const speed = rigid.linvel();
    this.was.copy(body.speed);
    body.speed.set(speed.x, speed.y, speed.z);
    const jolt = this.was.setY(this.was.y - 9.81 * dt).distanceTo(body.speed);
    if (jolt > HEARD.from && this.clock - body.heard > HEARD.apart && !body.pool) {
      body.heard = this.clock;
      this.ring(kind, thing.position, Math.min(1, (jolt / HEARD.full) * Math.min(1, 0.35 + kind.mass)));
    }
    kind.moved?.(thing);
    if (y < -0.8) kind.lost?.(thing);
  }

  ring({ sound }, position, volume) {
    if (sound === 'thud' && volume > 0.45) this.ambience.thud(position);
    else if (sound === 'clink') this.ambience.clink(position, volume);
    else this.ambience.pat(position, volume);
  }

  update(dt) {
    if (!this.ready) return;
    this.clock += dt;
    this.settleArrivals(dt);
    this.layToRest();
    this.swing();
    this.kick();
    for (const pool of this.pools) if (pool.whirl() > 0.02) for (const body of this.of.values()) if (body.pool === pool) body.rigid.wakeUp();
    let busy = this.stale > 0;
    this.world.forEachActiveRigidBody((rigid) => (busy ||= rigid.isDynamic()));
    if (!busy) return void (this.owed = 0);
    this.stale--;
    if (this.awake.size) this.measureSpits();
    this.owed = Math.min(this.owed + dt, MOST_STEPS * STEP);
    this.forewarn(dt);
    const active = new Set();
    for (; this.owed >= STEP; this.owed -= STEP) this.world.step();
    this.world.forEachActiveRigidBody((rigid) => this.byHandle.has(rigid.handle) && active.add(this.byHandle.get(rigid.handle)));
    for (const body of new Set([...active, ...this.awake])) if (this.of.get(body.thing) === body) this.follow(body, dt);
    for (const body of active) {
      if (this.of.get(body.thing) !== body) continue;
      this.float(body, dt);
      this.still(body, dt);
    }
    this.lull(active);
    this.awake = new Set([...active].filter((body) => this.of.get(body.thing) === body));
  }
}

/** A spread of the outermost points of a shape, enough to span its hull. */
export function outermost(points, count = 220) {
  const found = new Set();
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const angle = i * 2.39996;
    const [x, z] = [Math.cos(angle) * Math.sqrt(1 - y * y), Math.sin(angle) * Math.sqrt(1 - y * y)];
    let best = 0;
    let far = -Infinity;
    for (let k = 0; k < points.length; k += 3) {
      const reach = points[k] * x + points[k + 1] * y + points[k + 2] * z;
      if (reach > far) [far, best] = [reach, k];
    }
    found.add(best);
  }
  return new Float32Array([...found].flatMap((k) => [points[k], points[k + 1], points[k + 2]]));
}

/** The outline of points in plan, without corners that hardly stand out. */
function outline(points) {
  const sorted = [...points].sort((p, q) => p.x - q.x || p.z - q.z);
  const turn = (o, a, b) => (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);
  const half = (from) => {
    const kept = [];
    for (const point of from) {
      while (kept.length > 1 && turn(kept.at(-2), kept.at(-1), point) <= 0) kept.pop();
      kept.push(point);
    }
    return kept.slice(0, -1);
  };
  const round = [...half(sorted), ...half(sorted.reverse())];
  return round.filter((point, i) => {
    const before = round[(i + round.length - 1) % round.length];
    const after = round[(i + 1) % round.length];
    return turn(before, point, after) / (Math.hypot(after.x - before.x, after.z - before.z) || 1) > STANDS_OUT;
  });
}

/** Cuts a shape off flat at a height. Only the rim of the cut counts: points inside it would spoil the hull. */
export function levelled(points, top) {
  const corners = Array.from({ length: points.length / 3 }, (_, i) => new THREE.Vector3().fromArray(points, i * 3));
  const below = corners.filter(({ y }) => y < top - LEVEL_BAND);
  const rim = outline(corners.filter(({ y }) => y >= top - LEVEL_BAND));
  return new Float32Array([...below, ...rim.map(({ x, z }) => new THREE.Vector3(x, top, z))].flatMap((point) => point.toArray()));
}

export const upright = (quaternion) => UP.clone().applyQuaternion(quaternion).y;
