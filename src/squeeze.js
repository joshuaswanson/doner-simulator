import * as THREE from 'three';
import { bend, limitFlex } from './limp.js';

const PASSES = 4;
const STRIP_GAP = 0.0046;
const BEADS = [-0.36, -0.12, 0.12, 0.36];
const GATHER_RATE = 9;
const FLATTENED = 0.62;
const SPRING_RATE = 2.5;
const DROOP = 0.45;
const EASE = { turn: 12, curl: 180, ess: 2800, twist: 8e5 };
const ACROSS = new THREE.Vector3(1, 0, 0);
const DOWN = new THREE.Vector3(0, -1, 0);

const lever = new THREE.Vector3();
const torque = new THREE.Vector3();
const between = new THREE.Vector3();
const twist = new THREE.Quaternion();
const nudge = new THREE.Vector3();
const thin = new THREE.Vector3();

/** Limp strips of meat pushed about by two closing arms and by each other, in the tongs' own space. */
export class Squeeze {
  /** `depthInArm(point, side, cos, sin)` says how far a point has sunk into an arm spread by that angle, whose inside starts `nearest` from its hinge line; the wad gathers round `centre` within `reach`. */
  constructor(strips, { depthInArm, nearest, centre, reach }) {
    Object.assign(this, { strips, depthInArm, nearest, centre, reach });
    for (const strip of strips) {
      strip.flat = 1;
      strip.radius = Math.max(...strip.corners.map((corner) => corner.length())) * 1.15;
      strip.world = strip.corners.map((corner) => corner.clone());
      strip.beads = BEADS.map(() => new THREE.Vector3());
    }
  }

  step(dt, spread) {
    this.centreUp(dt);
    for (const strip of this.strips) {
      strip.flat = THREE.MathUtils.damp(strip.flat, FLATTENED, GATHER_RATE, dt);
      this.gather(strip, dt);
      this.sag(strip, dt);
      strip.moved = true;
    }
    for (let pass = 0; pass < PASSES; pass++) {
      this.pushApart();
      for (const strip of this.strips) this.pushOffArms(strip, spread);
    }
    let touching = this.strips;
    for (let pass = 0; pass < PASSES * 4 && touching.length; pass++) touching = touching.filter((strip) => this.pushOffArms(strip, spread));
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

  /** Springs back a little, with the ends hanging from where the strip is held. */
  sag({ flex, facing }, dt) {
    const hang = DROOP * thin.set(0, 1, 0).applyQuaternion(facing).dot(DOWN);
    const ease = 1 - Math.exp(-SPRING_RATE * dt);
    flex.x += (hang - flex.x) * ease;
    flex.y -= flex.y * ease;
    flex.z -= flex.z * ease;
  }

  pushApart() {
    const { strips } = this;
    for (const { beads, at, facing, length, flex } of strips) beads.forEach((bead, i) => bend(bead.set(BEADS[i] * length, 0, 0), length, flex).applyQuaternion(facing).add(at));
    for (let i = 0; i < strips.length; i++) {
      for (let j = i + 1; j < strips.length; j++) {
        if (strips[i].at.distanceTo(strips[j].at) > (strips[i].length + strips[j].length) / 2) continue;
        for (let m = 0; m < BEADS.length; m++) {
          for (let n = 0; n < BEADS.length; n++) {
            const [a, b] = [strips[i].beads[m], strips[j].beads[n]];
            const apart = between.subVectors(a, b).length();
            if (apart >= STRIP_GAP || apart < 1e-6) continue;
            between.multiplyScalar((STRIP_GAP - apart) / apart / 4);
            this.push(strips[i], a, between, BEADS[m], 0);
            this.push(strips[j], b, between.negate(), BEADS[n], 0);
          }
        }
      }
    }
  }

  /** Whether the strip was in the way of an arm. */
  pushOffArms(strip, spread) {
    let touched = false;
    for (const side of [1, -1]) {
      const { deepest, depth } = this.deepestIn(strip, side, spread);
      if (!deepest) continue;
      const corner = strip.corners[strip.world.indexOf(deepest)];
      this.push(strip, deepest, nudge.copy(ACROSS).multiplyScalar(-side * depth), corner.x / strip.length, corner.z);
      touched = true;
    }
    return touched;
  }

  deepestIn(strip, side, spread) {
    let deepest = null;
    let depth = 0;
    const [cos, sin] = [Math.cos(spread), Math.sin(spread)];
    if (side * strip.at.x * cos + strip.at.z * sin + strip.radius < this.nearest) return { deepest, depth };
    if (strip.moved) this.trace(strip);
    for (const corner of strip.world) {
      const sunk = this.depthInArm(corner, side, cos, sin);
      if (sunk > depth) [deepest, depth] = [corner, sunk];
    }
    return { deepest, depth };
  }

  trace(strip) {
    const { corners, world, at, facing, flat, length, flex } = strip;
    strip.moved = false;
    corners.forEach((corner, i) => bend(world[i].set(corner.x, corner.y * flat, corner.z), length, flex).applyQuaternion(facing).add(at));
  }

  /** Shifts one point of the strip by `by`, partly by sliding, partly by turning and partly by bending; `t` and `z` say where on the flat strip it is. */
  push(strip, point, by, t, z) {
    const { at, facing, flex, length } = strip;
    const distance = by.length();
    lever.subVectors(point, at);
    torque.crossVectors(lever, by).divideScalar(distance);
    const through = thin.set(0, 1, 0).applyQuaternion(facing).dot(by) / distance;
    const curl = through * (t * t - 1 / 12);
    const ess = through * (t * t * t - 0.15 * t);
    const twisted = through * z * t;
    const ease = EASE.turn / length ** 2;
    const share = distance / (1 + torque.lengthSq() * ease + EASE.curl * curl ** 2 + EASE.ess * ess ** 2 + EASE.twist * twisted ** 2);
    at.addScaledVector(by, share / distance);
    flex.x += (EASE.curl * curl * share) / length;
    flex.y += (EASE.ess * ess * share) / length;
    flex.z += EASE.twist * twisted * share;
    limitFlex(flex);
    strip.moved = true;
    const turn = torque.multiplyScalar(ease * share);
    twist.set(turn.x / 2, turn.y / 2, turn.z / 2, 1).normalize();
    facing.premultiply(twist).normalize();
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
