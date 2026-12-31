import * as THREE from 'three';
import { upright } from './physics.js';

const REACH = 2.5;
const TAP_SECONDS = 0.18;
const FULL_SECONDS = 0.75;
const SPEED = { least: 2.2, most: 11 };
const LIFT = 0.10;
const FLOOR = 0.3;
const TOSS = 0.12;
const FLICK = { least: 0.45, full: 2.4 };
const EYE_CLEAR = 0.10;

/** Puts down or throws whatever is in the hands, harder the longer it is held back. */
export class Thrower {
  constructor({ camera, solids, physics, kitchen, drinks, props, tongs, tools, ambience }) {
    Object.assign(this, { camera, solids, physics, kitchen, drinks, props, tongs, tools, ambience });
    this.seconds = 0;
    this.drawing = false;
    this.pull = 0;
    this.ray = new THREE.Ray();
    this.caster = new THREE.Raycaster();
  }

  /** What would leave the hands first. */
  get holding() {
    const { kitchen, drinks, props, tongs, tools } = this;
    if (!this.physics.ready || !this.solids.ready) return null;
    if (tongs.held && tongs.clump.length) return { owner: tongs, meat: true };
    for (const owner of [props, kitchen, drinks]) if (owner.hand) return { owner, thing: owner.hand };
    const tool = tools.find(({ held }) => held);
    return tool ? { owner: tool, tool: true } : null;
  }

  begin(pointer) {
    if (!this.holding) return false;
    this.pointer = pointer;
    this.drawing = true;
    this.seconds = 0;
    return true;
  }

  cancel() {
    this.drawing = false;
  }

  get tapped() {
    return this.seconds < TAP_SECONDS;
  }

  /** Lets fly along the pointer. */
  release(power = THREE.MathUtils.clamp((this.seconds - TAP_SECONDS) / (FULL_SECONDS - TAP_SECONDS), 0, 1)) {
    this.drawing = false;
    const { holding } = this;
    if (!holding) return;
    this.camera.updateMatrixWorld();
    this.caster.setFromCamera(this.pointer, this.camera);
    this.throw(holding, this.caster.ray, THREE.MathUtils.lerp(SPEED.least, SPEED.most, Math.sqrt(power)));
  }

  throw({ owner, meat, tool, thing }, ray, speed) {
    const { physics } = this;
    if (meat) return owner.fling(ray.direction.clone().multiplyScalar(speed * 0.6).add(new THREE.Vector3(0, speed * LIFT * 0.6, 0)));
    const kind = tool ? owner.loose.kind : owner.kindOf?.(thing) ?? thing.kind;
    const quaternion = (tool ? owner.loose.node.quaternion : thing.quaternion).clone();
    const middle = kind.bounds.getCenter(new THREE.Vector3());
    const start = this.start(kind, middle, quaternion, ray);
    if (!start) return;
    const flying = tool ? owner.loose.letGo() : owner.letGo(0);
    flying.position.copy(start);
    flying.quaternion.copy(quaternion);
    const velocity = ray.direction.clone().multiplyScalar(speed / (1 + kind.mass * 0.16));
    velocity.y += velocity.length() * LIFT;
    const spin = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion).multiplyScalar(-velocity.length() * (0.5 + Math.random() * 0.7) / (1 + kind.radius * 4)).add(new THREE.Vector3().randomDirection().multiplyScalar(0.8));
    physics.add(flying, kind, { velocity, spin });
    this.ambience.pat(start, 0.5);
  }

  /** Somewhere before the eyes where the thing touches nothing. */
  start(kind, middle, quaternion, ray) {
    const eye = this.camera.position;
    const offset = middle.clone().applyQuaternion(quaternion);
    const side = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
    const at = new THREE.Vector3();
    for (const ahead of [kind.radius + EYE_CLEAR + 0.12, kind.radius + 0.05, kind.radius * 0.6, 0.05, -kind.radius * 0.5]) {
      for (const [across, below] of [[0, 0.10], [0, 0.35], [0, -0.05], [0.25, 0.2], [-0.25, 0.2], [0, 0.65]]) {
        at.copy(eye).addScaledVector(ray.direction, ahead).addScaledVector(side, across);
        at.y -= below;
        const way = new THREE.Ray(eye, at.clone().sub(eye).normalize());
        if (this.solids.hit(way, eye.distanceTo(at), true)) continue;
        at.sub(offset);
        if (this.physics.free(kind, at, quaternion)) return at.clone();
      }
    }
    return null;
  }

  /** Where the ray leads, what is in the hand can be put down there. */
  under(ray) {
    const thing = this.props.hand;
    if (!thing || !this.physics.ready || !this.solids.ready) return null;
    const { kind } = thing;
    const fixed = this.solids.hit(ray, REACH);
    if (!fixed) return { distance: REACH, drops: true, act: () => this.throw({ owner: this.props, thing }, ray.clone(), SPEED.least * (1 + TOSS)) };
    const { distance, point, normal } = fixed;
    const over = point.clone();
    const { min, max } = kind.bounds;
    const pool = this.physics.overWater(point);
    if (pool && Math.abs(normal.y) < 0.7) over.set(pool.middle.x, Math.max(point.y, pool.level()), pool.middle.y);
    else if (Math.abs(normal.y) < 0.7) over.addScaledVector(normal, (normal.dot(ray.direction) > 0 ? -1 : 1) * (kind.across + 0.015));
    over.y -= min.y;
    over.y += pool ? 0.06 : point.y < FLOOR ? Math.min(0.10, max.y) : 0.012;
    return { distance, drops: true, act: () => this.putDown(over) };
  }

  putDown(point) {
    const thing = this.props.letGo();
    thing.goal.position.copy(point);
    const facing = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ').y);
    thing.goal.quaternion.copy(facing).multiply(thing.held);
    if (upright(thing.goal.quaternion) < 0.8) thing.goal.quaternion.copy(facing);
    this.physics.receive(thing, thing.kind, { spin: 0.05 });
  }

  /** Whether a finger is on the thing in the hand. */
  grips(ray) {
    const { holding } = this;
    if (!holding) return false;
    const node = holding.tool ? holding.owner.loose.node : holding.meat ? holding.owner.body : null;
    const position = node?.position ?? holding.thing.position;
    const radius = Math.min(0.13, holding.tool ? holding.owner.loose.kind.radius * 0.7 : holding.meat ? 0.1 : (holding.owner.kindOf?.(holding.thing) ?? holding.thing.kind).radius);
    return ray.distanceToPoint(position) < radius;
  }

  /** A quick upward swipe, in screen heights a second, throws straight ahead. */
  flick(speed) {
    if (speed < FLICK.least || !this.holding) return false;
    this.pointer = new THREE.Vector2(0, 0.05);
    this.release(THREE.MathUtils.clamp((speed - FLICK.least) / (FLICK.full - FLICK.least), 0, 1));
    return true;
  }

  update(dt) {
    if (this.drawing) this.seconds += dt;
    const { holding } = this;
    const wanted = this.drawing && holding ? THREE.MathUtils.smoothstep(this.seconds, TAP_SECONDS * 0.6, FULL_SECONDS) : 0;
    this.pull = THREE.MathUtils.damp(this.pull, wanted, wanted > this.pull ? 14 : 22, dt);
    for (const owner of [this.props, this.kitchen, this.drinks, this.tongs, ...this.tools]) owner.pull = owner === holding?.owner ? this.pull : 0;
  }
}
