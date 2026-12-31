import * as THREE from 'three';

const PASSES = 6;
const STRIP_GAP = 0.0046;
const BEADS = [-0.36, -0.12, 0.12, 0.36];
const GATHER_RATE = 9;
const FLATTENED = 0.62;
const ACROSS = new THREE.Vector3(1, 0, 0);

const lever = new THREE.Vector3();
const torque = new THREE.Vector3();
const between = new THREE.Vector3();
const twist = new THREE.Quaternion();
const nudge = new THREE.Vector3();

/** Rigid strips of meat pushed about by two closing arms and by each other, in the tongs' own space. */
export class Squeeze {
  /** `depthInArm(point, side, cos, sin)` says how far a point has sunk into an arm spread by that angle, whose inside starts `nearest` from its hinge line; the wad gathers round `centre` within `reach`. */
  constructor(strips, { depthInArm, nearest, centre, reach }) {
    Object.assign(this, { strips, depthInArm, nearest, centre, reach });
    for (const strip of strips) {
      strip.flat = 1;
      strip.radius = Math.max(...strip.corners.map((corner) => corner.length()));
      strip.world = strip.corners.map((corner) => corner.clone());
      strip.beads = BEADS.map(() => new THREE.Vector3());
    }
  }

  step(dt, spread) {
    this.centreUp(dt);
    for (const strip of this.strips) {
      strip.flat = THREE.MathUtils.damp(strip.flat, FLATTENED, GATHER_RATE, dt);
      this.gather(strip, dt);
    }
    for (let pass = 0; pass < PASSES; pass++) {
      this.pushApart();
      for (const strip of this.strips) this.pushOffArms(strip, spread);
    }
    for (let pass = 0; pass < PASSES; pass++) for (const strip of this.strips) this.pushOffArms(strip, spread);
  }

  /** Brings the middle of the wad between the jaws. */
  centreUp(dt) {
    const { strips, centre } = this;
    const ease = (1 - Math.exp(-GATHER_RATE * dt)) / strips.length;
    nudge.set(0, 0, 0);
    for (const { at } of strips) nudge.add(at);
    const [y, z] = [(centre.y * strips.length - nudge.y) * ease, (centre.z * strips.length - nudge.z) * ease];
    for (const { at } of strips) {
      at.y += y;
      at.z += z;
    }
  }

  gather({ at }, dt) {
    const y = (at.y - this.centre.y) / this.reach.y;
    const z = (at.z - this.centre.z) / this.reach.z;
    const out = Math.hypot(y, z);
    if (out <= 1) return;
    const ease = (1 - Math.exp(-GATHER_RATE * dt)) * (1 - 1 / out);
    at.y -= y * this.reach.y * ease;
    at.z -= z * this.reach.z * ease;
  }

  pushApart() {
    const { strips } = this;
    for (const { beads, at, facing, length } of strips) beads.forEach((bead, i) => bead.set(BEADS[i] * length, 0, 0).applyQuaternion(facing).add(at));
    for (let i = 0; i < strips.length; i++) {
      for (let j = i + 1; j < strips.length; j++) {
        if (strips[i].at.distanceTo(strips[j].at) > (strips[i].length + strips[j].length) / 2) continue;
        for (const a of strips[i].beads) {
          for (const b of strips[j].beads) {
            const apart = between.subVectors(a, b).length();
            if (apart >= STRIP_GAP || apart < 1e-6) continue;
            between.multiplyScalar((STRIP_GAP - apart) / apart / 4);
            this.push(strips[i], a, between);
            this.push(strips[j], b, between.negate());
          }
        }
      }
    }
  }

  pushOffArms(strip, spread) {
    for (const side of [1, -1]) {
      const { deepest, depth } = this.deepestIn(strip, side, spread);
      if (deepest) this.push(strip, deepest, nudge.copy(ACROSS).multiplyScalar(-side * depth));
    }
  }

  deepestIn(strip, side, spread) {
    let deepest = null;
    let depth = 0;
    const [cos, sin] = [Math.cos(spread), Math.sin(spread)];
    if (side * strip.at.x * cos + strip.at.z * sin + strip.radius < this.nearest) return { deepest, depth };
    this.trace(strip);
    for (const corner of strip.world) {
      const sunk = this.depthInArm(corner, side, cos, sin);
      if (sunk > depth) [deepest, depth] = [corner, sunk];
    }
    return { deepest, depth };
  }

  trace({ corners, world, at, facing, flat }) {
    corners.forEach((corner, i) => world[i].set(corner.x, corner.y * flat, corner.z).applyQuaternion(facing).add(at));
  }

  /** Moves the strip so that this point of it shifts by `by`, partly by sliding and partly by turning. */
  push(strip, point, by) {
    const distance = by.length();
    lever.subVectors(point, strip.at);
    torque.crossVectors(lever, by).divideScalar(distance);
    const ease = 12 / strip.length ** 2;
    const share = distance / (1 + torque.lengthSq() * ease);
    strip.at.addScaledVector(by, share / distance);
    const turn = torque.multiplyScalar(ease * share);
    twist.set(turn.x / 2, turn.y / 2, turn.z / 2, 1).normalize();
    strip.facing.premultiply(twist).normalize();
  }

  /** How much further apart the arms must be to clear every strip. */
  jam(spread) {
    let more = 0;
    for (const strip of this.strips) {
      for (const side of [1, -1]) {
        const { deepest, depth } = this.deepestIn(strip, side, spread);
        if (depth > 0) more = Math.max(more, depth / Math.max(0.05, -deepest.z));
      }
    }
    return more;
  }
}
