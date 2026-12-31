import * as THREE from 'three';
import { LOAF, lipAt } from './bread.js';
import { PAN } from './flakes.js';
import { lightAt } from './lightvolume.js';
import { BASIN } from './sink.js';

const GRAVITY = 9.81;
const FARTHEST_FALL = 3;
const STEEP = 0.74;
const CELL = 0.012;
const LAYER = 0.0030;
const HIGHEST = 0.05;
export const CLUMP = 36;
const MOST_IN_BREAD = CLUMP * 3;
const UP = new THREE.Vector3(0, 1, 0);

const lightOn = (point) => lightAt(point).toArray().map((c) => c * 0.62);
const anyTurn = () => new THREE.Quaternion().setFromAxisAngle(UP, Math.random() * Math.PI * 2);
const flatOn = (normal, loose) => {
  const tilted = normal.clone().add(new THREE.Vector3((Math.random() - 0.5) * loose, 0, (Math.random() - 0.5) * loose)).normalize();
  if (Math.random() < 0.45) tilted.negate();
  return new THREE.Quaternion().setFromUnitVectors(UP, tilted).multiply(anyTurn());
};

/** Cut meat that has left the pan: on the floor, afloat, in the sink or tucked into bread. */
export class Scraps {
  constructor({ flakes, surfaces, solids, kitchen, sink, pools, ambience }) {
    Object.assign(this, { flakes, surfaces, solids, kitchen, sink, pools, ambience });
    this.falling = [];
    this.wet = [];
    this.inBread = [];
    this.heaps = new Map();
    this.at = new THREE.Vector3();
    this.turn = new THREE.Quaternion();
  }

  /** Picks up a clump round a point, of those pieces that `within` accepts. */
  grab(point, within) {
    const taken = this.flakes.gather(point, 0.056, CLUMP, within);
    for (const piece of taken) {
      if (piece.heap) this.heaps.set(piece.heap, Math.max(0, this.heaps.get(piece.heap) - LAYER));
      piece.heap = null;
    }
    this.wet = this.wet.filter(({ piece }) => !piece.held);
    this.inBread = this.inBread.filter(({ piece }) => !piece.held);
    this.countFillings();
    return taken;
  }

  countFillings() {
    for (const loaf of this.kitchen.batch.loaves) loaf.filled = this.inBread.filter((each) => each.loaf === loaf && each.inside).length / CLUMP;
  }

  hasRoom(loaf) {
    return loaf.slit >= 1 && loaf.filled * CLUMP + CLUMP / 2 < MOST_IN_BREAD;
  }

  /** Lets go of pieces in mid-air. */
  release(pieces) {
    let sounded = false;
    for (const piece of pieces) {
      if (piece.gone) continue;
      this.flakes.show(piece, false);
      this.flakes.slacken(piece);
      const { x, y, z } = piece.position;
      const pan = this.surfaces.find(({ axis }) => x > PAN.x0 && x < PAN.x1 && Math.abs(z - axis.z) < PAN.halfDepth && y > PAN.y);
      if (pan) {
        this.flakes.returnTo(piece, pan);
        continue;
      }
      const landing = this.landing(x + (Math.random() - 0.5) * 0.07, y, z + (Math.random() - 0.5) * 0.07);
      if (!landing) {
        this.flakes.vanish(piece);
        continue;
      }
      piece.held = false;
      piece.resting = true;
      const seconds = Math.sqrt((2 * Math.max(0.01, y - landing.point.y)) / GRAVITY);
      this.falling.push({
        piece, landing, speed: Math.random() * 0.15, delay: Math.random() * 0.07, sounds: !sounded, settle: 0,
        drift: new THREE.Vector2(landing.point.x - x, landing.point.z - z).divideScalar(seconds),
        axis: new THREE.Vector3().randomDirection(), spin: 2 + Math.random() * 7,
      });
      sounded = true;
    }
  }

  /** Where something let go here comes to lie; from a steep side it slides on down. */
  landing(x, y, z) {
    const loaf = this.kitchen.batch.loaves.find(({ position, support }) => support !== null && position.y < y && Math.hypot(position.x - x, position.z - z) < LOAF.radius * 0.85);
    if (loaf) {
      const rise = LOAF.height * Math.sqrt(1 - (Math.hypot(loaf.position.x - x, loaf.position.z - z) / LOAF.radius) ** 2 * 0.8);
      return { point: new THREE.Vector3(x, loaf.position.y + rise + 0.003, z), normal: UP, loaf };
    }
    const { centre, half } = BASIN;
    const within = (value, middle, reach) => THREE.MathUtils.clamp(value, middle - reach + 0.03, middle + reach - 0.03);
    if (y > centre.y && Math.abs(x - centre.x) < half.x && Math.abs(z - centre.z) < half.z) {
      return this.onTop({ point: new THREE.Vector3(within(x, centre.x, half.x), centre.y - half.y, within(z, centre.z, half.z)), normal: UP, basin: true });
    }
    let from = y;
    let found = null;
    for (let i = 0; i < 14; i++) {
      const hit = this.solids.under(x, from, z, FARTHEST_FALL);
      if (!hit) break;
      found = hit;
      const pool = this.pools.find((each) => this.swims(each, x, z) && each.level() > hit.point.y - 0.004);
      if (pool) return { point: new THREE.Vector3(x, pool.level(), z), normal: UP, pool };
      if (hit.normal.y > STEEP) break;
      const down = Math.hypot(hit.normal.x, hit.normal.z);
      x += (hit.normal.x / down) * 0.016;
      z += (hit.normal.z / down) * 0.016;
      from = hit.point.y + 0.012;
    }
    return found && this.onTop(found);
  }

  swims({ middle, half, square }, x, z) {
    const [a, b] = [Math.abs(x - middle.x) / half.x, Math.abs(z - middle.y) / half.y];
    return square ? Math.max(a, b) < 1 : Math.hypot(a, b) < 1.15;
  }

  /** Adds a layer to what already lies on this spot. */
  onTop(landing) {
    const { point, normal } = landing;
    const heap = [point.x, point.y * 0.2, point.z].map((v) => Math.round(v / CELL)).join();
    const height = Math.min(this.heaps.get(heap) ?? 0, HIGHEST);
    this.heaps.set(heap, height + LAYER);
    return { ...landing, heap, ground: point.y, point: point.clone().addScaledVector(normal, 0.0030 + height) };
  }

  /** Tucks pieces between the halves of a sliced loaf. */
  stuff(pieces, loaf) {
    const before = Math.round(loaf.filled * CLUMP);
    pieces.filter(({ gone }) => !gone).forEach((piece, i) => {
      const share = (before + i) / MOST_IN_BREAD;
      const depth = LOAF.hinge + 0.010 + 0.058 * Math.sqrt(Math.random());
      const width = Math.sqrt(Math.max(0.0004, 0.098 ** 2 - depth ** 2)) * 0.88;
      const spot = new THREE.Vector3(depth, 0.10 + ((share * 3.1) % 0.86), (Math.random() * 2 - 1) * width);
      Object.assign(piece, { held: false, resting: true });
      this.flakes.slacken(piece);
      this.flakes.show(piece, false);
      this.inBread.push({ piece, loaf, inside: true, spot, turn: flatOn(UP, 0.5), blend: -i * 0.03, start: piece.position.clone(), startTurn: piece.quaternion.clone() });
    });
    this.countFillings();
    this.ambience.splat(loaf.position, false);
  }

  update(dt, time) {
    this.falling = this.falling.filter((each) => !each.piece.gone && !each.piece.held && this.fall(each, dt));
    this.wet = this.wet.filter((each) => !each.piece.gone && this.drift(each, dt, time));
    this.follow(dt);
  }

  fall(each, dt) {
    const { piece, landing } = each;
    if ((each.delay -= dt) > 0) return true;
    this.at.copy(piece.position);
    if (this.at.y > landing.point.y && !each.settle) {
      each.speed += GRAVITY * dt;
      this.at.y = Math.max(landing.point.y, this.at.y - each.speed * dt);
      this.at.x += each.drift.x * dt;
      this.at.z += each.drift.y * dt;
      this.turn.setFromAxisAngle(each.axis, each.spin * dt).multiply(piece.quaternion);
      this.flakes.place(piece, this.at, this.turn);
      return true;
    }
    if (!each.settle) {
      each.end = flatOn(landing.normal, landing.pool ? 0.15 : 0.45);
      if (landing.ground !== undefined) this.flakes.cast(piece, landing.point, each.end, landing.ground, landing.normal);
      if (landing.pool) landing.pool.poke(landing.point);
      if (each.sounds) this.ambience.splat(landing.point, landing.pool && !landing.pool.hot);
      if (each.sounds && landing.pool?.hot) this.ambience.sizzle(landing.point);
      this.flakes.relight(piece, lightOn(landing.point.clone().addScaledVector(UP, 0.03)), landing.basin ? 0.7 : 0.9);
    }
    each.settle += dt;
    const ease = 1 - Math.exp(-24 * dt);
    this.flakes.place(piece, this.at.lerp(landing.point, ease), this.turn.copy(piece.quaternion).slerp(each.end, ease));
    if (each.settle < 0.3) return true;
    piece.heap = landing.heap;
    if (landing.loaf) {
      const spot = landing.point.clone().sub(landing.loaf.position).applyQuaternion(landing.loaf.quaternion.clone().invert());
      this.inBread.push({ piece, loaf: landing.loaf, spot, turn: landing.loaf.quaternion.clone().invert().multiply(each.end), blend: 1 });
    }
    const pool = landing.pool ?? this.pools.find((other) => this.swims(other, landing.point.x, landing.point.z) && Math.abs(landing.point.y - 0.77) < 0.08);
    if (pool || landing.basin) this.wet.push({ piece, pool, basin: landing.basin, floor: landing.pool ? -Infinity : landing.point.y, ground: landing.ground, phase: Math.random() * 6 });
    return false;
  }

  /** Meat afloat bobs, and a flush whirls it down; in the kitchen sink running water nudges it to the drain. */
  drift({ piece, pool, basin, floor, ground, phase }, dt, time) {
    this.at.copy(piece.position);
    if (basin) {
      if (!this.sink.stream.landing) return true;
      const { x, y: z } = this.sink.drain;
      const [dx, dz] = [x - this.at.x, z - this.at.z];
      const far = Math.hypot(dx, dz);
      if (far < 0.016 + phase * 0.004) return true;
      this.at.x += (dx / far) * dt * 0.035;
      this.at.z += (dz / far) * dt * 0.035;
      this.flakes.place(piece, this.at, this.turn.setFromAxisAngle(UP, Math.sin(time * 7 + phase) * dt * 1.5).multiply(piece.quaternion));
      this.flakes.cast(piece, piece.position, piece.quaternion, ground);
      return true;
    }
    const whirl = pool.whirl();
    let [x, z] = [this.at.x - pool.middle.x, this.at.z - pool.middle.y];
    if (whirl > 0.02) {
      const angle = whirl * dt * 6;
      const shrink = Math.exp(-whirl * dt * 1.5);
      [x, z] = [(x * Math.cos(angle) - z * Math.sin(angle)) * shrink, (x * Math.sin(angle) + z * Math.cos(angle)) * shrink];
      if (pool.swallows && Math.hypot(x, z) < 0.022 && whirl > 0.3) {
        this.flakes.vanish(piece);
        return false;
      }
    }
    const level = pool.level();
    const y = Math.max(floor, level + 0.0012 + Math.sin(time * 2.1 + phase) * 0.0006);
    if (y === this.at.y && whirl <= 0.02) return true;
    this.flakes.lift(piece);
    this.at.set(pool.middle.x + x, y, pool.middle.y + z);
    this.flakes.place(piece, this.at, this.turn.setFromAxisAngle(UP, (whirl * 6 + 0.05) * dt).multiply(piece.quaternion));
    return true;
  }

  /** Keeps fillings and toppings with their bread. */
  follow(dt) {
    let lost = false;
    for (const each of this.inBread) {
      const { piece, loaf, inside, spot, turn } = each;
      if (piece.gone || loaf.position.y < -1) {
        if (!piece.gone) this.flakes.vanish(piece);
        lost = true;
        continue;
      }
      const still = each.blend >= 1 && each.gape === loaf.gape && each.carried === loaf.carried && each.last?.equals(loaf.position);
      if (still) continue;
      this.at.copy(spot);
      this.turn.copy(turn);
      if (inside) {
        const { lift, slope } = lipAt(spot.x, loaf.gape);
        this.at.set(spot.x, LOAF.equator + 0.0025 + lift * spot.y * 0.92, spot.z);
        this.turn.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.atan(slope * spot.y)));
      }
      this.at.applyQuaternion(loaf.quaternion).add(loaf.position);
      this.turn.premultiply(loaf.quaternion);
      if (each.blend < 1) {
        each.blend = Math.min(1, each.blend + dt * 4.5);
        const share = THREE.MathUtils.smoothstep(each.blend, 0, 1);
        this.at.lerpVectors(each.start, this.at, share);
        this.turn.slerpQuaternions(each.startTurn, this.turn.clone(), share);
      }
      this.flakes.place(piece, this.at, this.turn);
      this.flakes.show(piece, loaf.carried);
      if (each.blend >= 1 && (!each.last || each.last.distanceTo(loaf.position) > 0.002)) {
        const edge = inside ? THREE.MathUtils.smoothstep(Math.hypot(spot.x, spot.z), 0.050, 0.092) : 1;
        this.flakes.relight(piece, lightOn(this.at), 0.40 + 0.5 * edge);
      }
      Object.assign(each, { gape: loaf.gape, carried: loaf.carried, last: loaf.position.clone() });
    }
    if (!lost) return;
    this.inBread = this.inBread.filter(({ piece }) => !piece.gone);
    this.countFillings();
  }
}
