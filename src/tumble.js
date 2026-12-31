import * as THREE from 'three';
import { LOAF } from './bread.js';
import { BASIN } from './sink.js';

const GRAVITY = 9.81;
const STEP = 1 / 240;
const MOST_STEPS = 12;
const ROUNDS = 5;
const FRICTION = 0.6;
const BOUNCE = 0.22;
const BOUNCES_ABOVE = 0.5;
const SLOP = 0.0006;
const MIDDLE = new THREE.Vector3(0, 0.033, 0);
const SPIN_EASE = { flat: 1 / 0.0042, over: 1 / 0.0026 };
const NEAR = 0.16;
const MOVED = 0.03;
const MOST_TRIANGLES = 1400;
const CALM = 0.0022;
const CALM_SECONDS = 0.3;
const LONGEST_FALL_SECONDS = 12;
const BUOYANCY = 2.6;
const UP = new THREE.Vector3(0, 1, 0);

const ringOf = (count, far, high, radius) => Array.from({ length: count }, (_, i) => {
  const angle = (i / count) * Math.PI * 2;
  return { at: new THREE.Vector3(Math.cos(angle) * far, high, Math.sin(angle) * far), radius };
});
/** Balls that together fill the shape of a loaf. */
const BALLS = [...ringOf(10, 0.070, 0.022, 0.022), ...ringOf(8, 0.055, 0.036, 0.028), { at: new THREE.Vector3(0, 0.037, 0), radius: 0.037 }];

const ballsOf = ({ position, quaternion }) => BALLS.map(({ at, radius }) => ({ at: at.clone().applyQuaternion(quaternion).add(position), radius }));
const closest = new THREE.Vector3();
const away = new THREE.Vector3();
const flow = new THREE.Vector3();
const push = new THREE.Vector3();
const turning = new THREE.Vector3();
const spun = new THREE.Quaternion();
const inverse = new THREE.Quaternion();

/** Loaves let go anywhere in the shop: they fall, bounce, roll and float until they lie still. */
export class Tumble {
  constructor({ solids, player, ambience, loaves }) {
    Object.assign(this, { solids, player, ambience, loaves });
    this.bodies = [];
    this.scraps = this.drinks = null;
    this.spits = [];
  }

  has(loaf) {
    return this.bodies.some((body) => body.loaf === loaf);
  }

  /** The loaves that can be picked up from where they came to lie. */
  get lying() {
    return this.bodies.map(({ loaf }) => loaf);
  }

  /** Carries the loaf to a point and lets go of it there. */
  drop(loaf, point, spin) {
    loaf.goal.position.copy(point);
    loaf.goal.quaternion.setFromAxisAngle(UP, Math.random() * Math.PI * 2);
    Object.assign(loaf, { support: null, route: null, stiffness: 15, above: 0, below: 0, gapeGoal: loaf.slit >= 1 ? 0.12 : 0 });
    this.bodies.push({ loaf, reaching: 0, spin: new THREE.Vector3().randomDirection().multiplyScalar(spin), velocity: new THREE.Vector3(), asleep: false, calm: 0, falling: 0, leaning: [], wet: null });
  }

  take(loaf) {
    const body = this.bodies.find((each) => each.loaf === loaf);
    if (!body) return;
    this.unblock(body);
    loaf.adrift = false;
    this.bodies.splice(this.bodies.indexOf(body), 1);
  }

  release(body) {
    const { loaf } = body;
    loaf.adrift = true;
    body.reaching = null;
    body.middle = MIDDLE.clone().applyQuaternion(loaf.quaternion).add(loaf.position);
    this.surround(body);
    for (let i = 0; i < 8 && this.touching(body).some(({ depth }) => depth > 0.004); i++) {
      body.middle.y += 0.02;
      this.settlePose(body);
    }
  }

  /** Gathers the fixed surfaces round a body, the largest first where there are very many. */
  surround(body) {
    const { x, y, z } = body.middle;
    const found = [];
    for (const { a, b, c } of this.solids.near(x - NEAR, z - NEAR, x + NEAR, z + NEAR)) {
      const box = [Math.min(a.x, b.x, c.x), Math.min(a.y, b.y, c.y), Math.min(a.z, b.z, c.z), Math.max(a.x, b.x, c.x), Math.max(a.y, b.y, c.y), Math.max(a.z, b.z, c.z)];
      if (box[0] > x + NEAR || box[3] < x - NEAR || box[1] > y + NEAR || box[4] < y - NEAR || box[2] > z + NEAR || box[5] < z - NEAR) continue;
      found.push({ box, size: (box[3] - box[0]) + (box[4] - box[1]) + (box[5] - box[2]), triangle: new THREE.Triangle(a.clone(), b.clone(), c.clone()) });
    }
    if (found.length > MOST_TRIANGLES) found.sort((p, q) => q.size - p.size).length = MOST_TRIANGLES;
    body.around = found;
    body.gatheredAt = body.middle.clone();
    body.things = this.thingsNear(body);
  }

  /** Other loose things a loaf can lie against, each as a set of balls. */
  thingsNear({ loaf, middle }) {
    const loaves = this.loaves.filter((other) => other !== loaf && !other.carried && other.position.distanceTo(middle) < 0.36).map((thing) => ({ thing, moving: this.bodies.some((body) => body.loaf === thing && !body.asleep), balls: ballsOf(thing) }));
    const drinks = this.drinks.standing().filter(({ position }) => position.distanceTo(middle) < 0.42).map((thing) => {
      const { radius, height } = this.drinks.kinds[thing.kind];
      const count = Math.ceil(height / radius);
      return { thing, moving: false, balls: Array.from({ length: count }, (_, i) => ({ radius, at: thing.position.clone().add(new THREE.Vector3(0, THREE.MathUtils.lerp(radius, height - radius, i / (count - 1)), 0)) })) };
    });
    return [...loaves, ...drinks];
  }

  /** Everywhere the loaf's shape touches something, as outward normal, depth and arm from its middle. */
  touching(body) {
    const contacts = [];
    const { middle, loaf, around, things } = body;
    const meet = (at, radius, normal, depth, thing) => contacts.push({ normal: normal.clone(), depth, arm: at.clone().addScaledVector(normal, -radius).sub(middle), thing, pressed: 0 });
    for (const { at, radius } of ballsOf(loaf)) {
      const first = contacts.length;
      const { x, y, z } = at;
      for (const { box, triangle } of around) {
        if (box[0] > x + radius || box[3] < x - radius || box[1] > y + radius || box[4] < y - radius || box[2] > z + radius || box[5] < z - radius) continue;
        triangle.closestPointToPoint(at, closest);
        const distance = away.subVectors(at, closest).length();
        if (distance >= radius || distance < 1e-6 || this.overBasin(closest)) continue;
        away.divideScalar(distance);
        const same = contacts.slice(first).find(({ normal }) => normal.dot(away) > 0.92);
        if (!same) meet(at, radius, away, radius - distance);
        else if (radius - distance > same.depth) {
          same.depth = radius - distance;
          same.normal.copy(away);
        }
      }
      this.meetBasin(at, radius, meet);
      for (const { thing, balls } of things) {
        for (const other of balls) {
          const distance = away.subVectors(at, other.at).length();
          if (distance < radius + other.radius && distance > 1e-6) meet(at, radius, away.divideScalar(distance), radius + other.radius - distance, thing);
        }
      }
      for (const spit of this.spits) {
        const { axis, height } = spit;
        if (y < axis.y || y > axis.y + height) continue;
        away.set(x - axis.x, 0, z - axis.z);
        const distance = away.length();
        const depth = spit.radiusAt(Math.atan2(-away.z, away.x), y - axis.y) + radius - distance;
        if (depth > 0) meet(at, radius, away.divideScalar(distance), depth);
      }
    }
    return contacts;
  }

  /** The worktop is drawn with an opening over the basin, but its surface is whole. */
  overBasin({ x, y, z }) {
    const { centre, half } = BASIN;
    return Math.abs(x - centre.x) < half.x && Math.abs(z - centre.z) < half.z && y > 0.70 && y < centre.y + 0.002;
  }

  meetBasin({ x, y, z }, radius, meet) {
    const { centre, half } = BASIN;
    const [dx, dz] = [x - centre.x, z - centre.z];
    if (Math.abs(dx) > half.x || Math.abs(dz) > half.z || y > centre.y + radius || y < centre.y - half.y - 0.1) return;
    const at = new THREE.Vector3(x, y, z);
    const above = Math.max(0, y - centre.y);
    for (const [gap, inward] of [[half.x - Math.abs(dx), new THREE.Vector3(-Math.sign(dx), 0, 0)], [half.z - Math.abs(dz), new THREE.Vector3(0, 0, -Math.sign(dz))]]) {
      const distance = Math.hypot(gap, above);
      if (distance < radius) meet(at, radius, inward.multiplyScalar(gap).setY(above).normalize(), radius - distance);
    }
    const floor = y - (centre.y - half.y);
    if (floor < radius) meet(at, radius, UP, radius - floor);
  }

  /** Changes the speed of a body by a push at an arm from its middle. */
  strike({ velocity, spin, loaf }, arm, impulse) {
    velocity.add(impulse);
    this.spinBy(turning.crossVectors(arm, impulse), loaf.quaternion);
    spin.add(turning);
  }

  /** What a turning push does to the spin: a loaf is easier to tip over than to twirl. */
  spinBy(torque, quaternion) {
    torque.applyQuaternion(inverse.copy(quaternion).invert());
    torque.set(torque.x * SPIN_EASE.over, torque.y * SPIN_EASE.flat, torque.z * SPIN_EASE.over);
    return torque.applyQuaternion(quaternion);
  }

  yielding(arm, along, quaternion) {
    return 1 + this.spinBy(turning.crossVectors(arm, along), quaternion).cross(arm).dot(along);
  }

  spitOn(ray, reach) {
    return this.spits.map((spit) => spit.intersect(ray, reach)).filter(Boolean).sort((a, b) => a.distance - b.distance)[0];
  }

  overWater({ x, y, z }) {
    return this.scraps.pools.some((pool) => this.scraps.swims(pool, x, z) && Math.abs(pool.level() - y) < 0.2);
  }

  float(body) {
    const { velocity, spin, middle, loaf } = body;
    let pool = null;
    for (const { at, radius } of ballsOf(loaf)) {
      const found = this.scraps.pools.find((each) => this.scraps.swims(each, at.x, at.z) && at.y - radius < each.level() && at.y > each.level() - 0.2);
      if (!found) continue;
      pool = found;
      const sunk = Math.min(1, (found.level() - at.y + radius) / (2 * radius));
      const arm = at.sub(middle);
      flow.crossVectors(spin, arm).add(velocity).multiplyScalar(-4 * sunk * STEP);
      flow.y += GRAVITY * BUOYANCY * sunk * STEP;
      this.strike(body, arm, flow.divideScalar(BALLS.length));
    }
    if (pool && pool !== body.wet) {
      for (const { at } of ballsOf(loaf)) if (this.scraps.swims(pool, at.x, at.z)) pool.poke(at.setY(pool.level()));
      this.ambience.splat(middle, !pool.hot);
      if (pool.hot) this.ambience.sizzle(middle);
    }
    body.wet = pool ?? body.wet;
    body.level = pool?.level();
  }

  step(body) {
    const { velocity, spin, middle, loaf } = body;
    velocity.y -= GRAVITY * STEP;
    this.float(body);
    const contacts = this.touching(body);
    let hardest = 0;
    for (const contact of contacts) {
      const { normal, arm } = contact;
      const closing = -flow.crossVectors(spin, arm).add(velocity).dot(normal);
      hardest = Math.max(hardest, closing);
      contact.leave = closing > BOUNCES_ABOVE ? closing * BOUNCE : 0;
      contact.give = this.yielding(arm, normal, loaf.quaternion);
    }
    for (let round = 0; round < ROUNDS; round++) {
      for (const contact of contacts) {
        const { normal, arm, leave, give } = contact;
        const speed = flow.crossVectors(spin, arm).add(velocity).dot(normal);
        const pressed = Math.max(0, contact.pressed + (leave - speed) / give);
        this.strike(body, arm, push.copy(normal).multiplyScalar(pressed - contact.pressed));
        contact.pressed = pressed;
        flow.crossVectors(spin, arm).add(velocity).addScaledVector(normal, -flow.dot(normal));
        const sliding = flow.length();
        if (sliding < 1e-5) continue;
        flow.divideScalar(sliding);
        const held = Math.min(FRICTION * pressed / ROUNDS, sliding / this.yielding(arm, flow, loaf.quaternion));
        this.strike(body, arm, push.copy(flow).multiplyScalar(-held));
      }
    }
    if (contacts.length) {
      spin.multiplyScalar(Math.exp(-3.5 * STEP));
      velocity.multiplyScalar(Math.exp(-0.8 * STEP));
    }
    push.set(0, 0, 0);
    for (const { normal, depth } of contacts) push.addScaledVector(normal, Math.max(0, depth - SLOP - push.dot(normal)) * 0.25);
    middle.addScaledVector(velocity, STEP).add(push);
    spun.set(spin.x * STEP / 2, spin.y * STEP / 2, spin.z * STEP / 2, 1).normalize();
    loaf.quaternion.premultiply(spun).normalize();
    this.settlePose(body);
    if (hardest > 0.45 && body.falling - (body.heard ?? -1) > 0.09) {
      body.heard = body.falling;
      this.ambience.pat(middle, Math.min(1, hardest * 0.6));
    }
    const still = velocity.lengthSq() + spin.lengthSq() * 0.004 < CALM;
    body.calm = still && (contacts.length || body.level !== undefined) ? body.calm + STEP : 0;
    body.leaning = contacts.flatMap(({ thing }) => thing ?? []);
  }

  settlePose({ loaf, middle }) {
    loaf.position.copy(MIDDLE).applyQuaternion(loaf.quaternion).negate().add(middle);
    loaf.goal.position.copy(loaf.position);
    loaf.goal.quaternion.copy(loaf.quaternion);
  }

  rest(body) {
    const { loaf, middle } = body;
    body.asleep = true;
    body.velocity.set(0, 0, 0);
    body.spin.set(0, 0, 0);
    body.leaning = [...new Set(body.leaning)].map((thing) => ({ thing, position: thing.position.clone() }));
    const { centre, half } = BASIN;
    const inBasin = Math.abs(middle.x - centre.x) < half.x && Math.abs(middle.z - centre.z) < half.z && middle.y < centre.y + 0.03;
    const below = inBasin ? centre.y - half.y : this.solids.under(middle.x, middle.y, middle.z, 0.09)?.point.y;
    const upright = UP.clone().applyQuaternion(loaf.quaternion).y > 0.97;
    const lying = below !== undefined && body.level === undefined && !body.leaning.length;
    Object.assign(loaf, { support: lying ? below : null, below: lying && upright ? 1 : 0 });
    if (below < 0.3) this.block(body);
  }

  wake(body) {
    this.unblock(body);
    Object.assign(body, { asleep: false, calm: 0, falling: 0 });
    Object.assign(body.loaf, { support: null, below: 0 });
    this.surround(body);
  }

  /** Keeps feet out of a loaf on the floor. */
  block(body) {
    body.barrier = { x: body.middle.x, z: body.middle.z, dx: 1, dz: 0, length: 0, thickness: LOAF.radius };
    this.player.barriers.push(body.barrier);
  }

  unblock(body) {
    if (!body.barrier) return;
    this.player.barriers.splice(this.player.barriers.indexOf(body.barrier), 1);
    body.barrier = null;
  }

  unsettled({ leaning, level, wet }) {
    if (level !== undefined && Math.abs(wet.level() - level) > 0.004) return true;
    return leaning.some(({ thing, position }) => thing.carried || thing === this.drinks.hand || thing.position.distanceTo(position) > 0.006);
  }

  update(dt, lost) {
    for (const body of [...this.bodies]) {
      const { loaf } = body;
      if (body.reaching !== null) {
        body.reaching += dt;
        if (loaf.position.distanceTo(loaf.goal.position) < 0.025 || body.reaching > 0.6) this.release(body);
        continue;
      }
      if (body.wet?.hot && body.level !== undefined) loaf.toast = Math.min(2.4, loaf.toast + dt / 14);
      if (body.asleep) {
        if (this.unsettled(body)) this.wake(body);
        continue;
      }
      if (body.things.some(({ moving }) => moving)) body.things = this.thingsNear(body);
      const steps = Math.min(MOST_STEPS, Math.max(1, Math.round(dt / STEP)));
      for (let i = 0; i < steps; i++) {
        if (body.middle.distanceTo(body.gatheredAt) > MOVED) this.surround(body);
        this.step(body);
      }
      body.falling += dt;
      if (body.middle.y < -1) {
        this.take(loaf);
        lost(loaf);
      } else if (body.calm > CALM_SECONDS || body.falling > LONGEST_FALL_SECONDS) this.rest(body);
    }
  }
}
