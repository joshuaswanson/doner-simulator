import * as THREE from 'three';
import { upright } from './physics.js';

const REACH = 2.5;
const TAP_SECONDS = 0.18;
const FULL_SECONDS = 0.75;
const SPEED = { least: 2.2, most: 11 };
const LIFT = 0.10;
const FLOOR = 0.3;
const EYE_CLEAR = 0.10;

/** Puts down or throws whatever is in the hands, harder the longer it is wound up. */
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

  /** The thing or, with nothing else in the hands, the tool that would be put down. */
  get laying() {
    const thing = this.props.hand;
    if (thing) return { owner: this.props, thing, kind: thing.kind };
    const { holding } = this;
    return holding?.tool ? { ...holding, kind: holding.owner.loose.kind } : null;
  }

  /** Where the ray leads, what is in the hand can be put down there. */
  under(ray) {
    if (!this.physics.ready || !this.solids.ready) return null;
    const { laying } = this;
    const fixed = laying && this.solids.hit(ray, REACH);
    if (!fixed) return null;
    const { distance, point, normal } = fixed;
    return { distance, drops: true, act: () => this.putDown(laying, point, normal, ray.direction) };
  }

  putDown({ owner, thing, tool, kind }, point, normal, direction) {
    const turn = tool ? owner.loose.resting() : this.standing(thing);
    const { min, max } = kind.bounds.clone().applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(turn));
    const over = point.clone();
    const pool = this.physics.overWater(point);
    if (pool && Math.abs(normal.y) < 0.7) over.set(pool.middle.x, Math.max(point.y, pool.level()), pool.middle.y);
    else if (Math.abs(normal.y) < 0.7) over.addScaledVector(normal, (normal.dot(direction) > 0 ? -1 : 1) * (kind.across + 0.015));
    over.x -= (min.x + max.x) / 2;
    over.z -= (min.z + max.z) / 2;
    over.y -= min.y;
    over.y += pool ? 0.06 : point.y < FLOOR && !tool ? Math.min(0.10, max.y) : 0.012;
    const laid = tool ? owner.loose.letGo() : owner.letGo();
    laid.goal.position.copy(over);
    laid.goal.quaternion.copy(turn);
    this.physics.receive(laid, kind, { spin: tool ? 0 : 0.05 });
  }

  standing(thing) {
    const facing = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ').y);
    const turn = facing.clone().multiply(thing.held);
    return upright(turn) < 0.8 ? facing : turn;
  }

  update(dt) {
    if (this.drawing) this.seconds += dt;
    const { holding } = this;
    const wanted = this.drawing && holding ? THREE.MathUtils.smoothstep(this.seconds, TAP_SECONDS * 0.6, FULL_SECONDS) : 0;
    this.pull = THREE.MathUtils.damp(this.pull, wanted, wanted > this.pull ? 14 : 22, dt);
    for (const owner of [this.props, this.kitchen, this.drinks, this.tongs, ...this.tools]) owner.pull = owner === holding?.owner ? this.pull : 0;
  }
}
