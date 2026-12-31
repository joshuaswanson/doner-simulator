import * as THREE from 'three';
import { outermost } from './physics.js';

const REACH = 2.3;

/** Lets a tool that has a place of its own be thrown, and picked up from wherever it ends up. */
export class LooseTool {
  constructor({ tool, node, mass, sound, stands = false, physics, solids, clear = () => true }) {
    Object.assign(this, { tool, node, mass, sound, stands, physics, solids, clear });
    this.position = new THREE.Vector3();
    this.quaternion = new THREE.Quaternion();
    this.goal = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
    this.raycaster = new THREE.Raycaster();
    tool.loose = this;
    this.lying = false;
  }

  get kind() {
    if (this.shape) return this.shape;
    this.node.updateMatrixWorld(true);
    const inverse = this.node.matrixWorld.clone().invert();
    const points = [];
    const point = new THREE.Vector3();
    this.node.traverse((mesh) => {
      if (!mesh.isMesh) return;
      const position = mesh.geometry.getAttribute('position');
      const local = inverse.clone().multiply(mesh.matrixWorld);
      for (let i = 0; i < position.count; i++) points.push(...point.fromBufferAttribute(position, i).applyMatrix4(local).toArray());
    });
    const bounds = new THREE.Box3().setFromArray(points);
    const size = bounds.getSize(new THREE.Vector3());
    return (this.shape = { points: outermost(points), mass: this.mass, sound: this.sound, bounds, radius: size.length() / 2, across: Math.hypot(size.x, size.z) / 2, height: size.y, lost: () => this.goHome() });
  }

  /** Leaves the hand; from now on the tool follows its body. */
  letGo() {
    this.position.copy(this.node.position);
    this.quaternion.copy(this.node.quaternion);
    this.lying = true;
    Object.assign(this.tool, { held: false });
    this.tool.release?.();
    return this;
  }

  place(dt) {
    if (!this.lying) return;
    if (!this.physics.of.has(this)) {
      const ease = 1 - Math.exp(-14 * dt);
      this.position.lerp(this.goal.position, ease);
      this.quaternion.slerp(this.goal.quaternion, ease);
    }
    this.node.position.copy(this.position);
    this.node.quaternion.copy(this.quaternion);
  }

  /** The turn in which it lies flat, or stands, pointing the way it is held. */
  resting() {
    const facing = new THREE.Euler().setFromQuaternion(this.node.quaternion, 'YXZ').y;
    if (this.stands) return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), facing);
    const size = this.kind.bounds.getSize(new THREE.Vector3()).toArray();
    const [thin] = [0, 1, 2].sort((a, b) => size[a] - size[b]).map((axis) => new THREE.Vector3().setComponent(axis, 1).applyQuaternion(this.node.quaternion));
    return new THREE.Quaternion().setFromUnitVectors(thin, new THREE.Vector3(0, thin.y < 0 ? -1 : 1, 0)).multiply(this.node.quaternion);
  }

  goHome() {
    this.physics.remove(this);
    this.lying = false;
  }

  under(ray) {
    if (!this.lying || !this.physics.of.has(this) || !this.clear()) return null;
    this.raycaster.ray.copy(ray);
    this.node.updateMatrixWorld(true);
    const hit = this.raycaster.intersectObject(this.node, true)[0] ?? (this.physics.hit(ray, REACH)?.thing === this ? this.physics.hit(ray, REACH) : null);
    if (!hit || hit.distance > REACH || this.solids.hit(ray, hit.distance - 0.02, true)) return null;
    return { distance: hit.distance, tool: this.tool, over: true, act: () => this.take() };
  }

  take() {
    this.goHome();
    this.tool.toggle();
  }
}
