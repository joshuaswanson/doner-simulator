import * as THREE from 'three';
import { LOAF } from './bread.js';

const HINGE = new THREE.Vector3(0.565, 0.955, -2.36);
const OPEN_ANGLE = -Math.PI / 2;
const STONE = 0.9854;
const SLOTS = [-2.262, -2.458];
const SLOT_X = 0.430;
const SECONDS_TO_GOLDEN = 14;
const GOLDEN = [0.85, 1.4];
const WAITING = new THREE.Color(1.0, 0.16, 0.01);
const READY = new THREE.Color(0.05, 1.0, 0.16);
const smooth = THREE.MathUtils.smoothstep;

/** The countertop stone oven: a door folding down on its lower edge, room for two loaves, and a lamp that turns green when they are golden. */
export class Oven {
  constructor(scene, { door, glass, elements }, ambience, steam) {
    Object.assign(this, { ambience, steam, elements });
    this.hinge = new THREE.Group();
    this.hinge.position.copy(HINGE);
    scene.add(this.hinge);
    this.materials = [];
    for (const part of [door, glass]) {
      part.removeFromParent();
      part.position.copy(HINGE).negate();
      part.traverse((node) => (node.matrixAutoUpdate = true));
      this.hinge.add(part);
    }
    door.traverse((node) => node.isMesh && this.materials.push(node.material));
    this.doorBox = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.25, 0.43).translate(0.02, 0.125, 0));
    this.doorBox.visible = false;
    this.hinge.add(this.doorBox);
    this.lamp = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 16, 10).scale(0.5, 1, 1), new THREE.MeshBasicMaterial());
    this.lamp.position.set(0.561, 1.244, -2.34);
    scene.add(this.lamp);
    this.elementGlow = elements.map((material) => material.emissiveIntensity);
    this.slots = SLOTS.map((z) => ({ z, loaf: null }));
    Object.assign(this, { angle: 0, speed: 0, open: false, fresh: false, glow: 0, inviting: false, ready: false });
  }

  get loaves() {
    return this.slots.flatMap(({ loaf }) => loaf ?? []);
  }

  get shut() {
    return !this.open && this.angle > -0.03;
  }

  freeSlot(point) {
    const free = this.slots.filter(({ loaf }) => !loaf);
    return free.sort((a, b) => Math.abs(a.z - point.z) - Math.abs(b.z - point.z))[0];
  }

  place(loaf, slot) {
    slot.loaf = loaf;
    loaf.slide(new THREE.Vector3(0.80, STONE + 0.030, slot.z), SLOT_X, STONE, slot.z);
    loaf.gapeGoal = loaf.slit >= 1 ? 0.10 : 0;
    loaf.below = 1;
    loaf.inOven = true;
    this.fresh = true;
  }

  remove(loaf) {
    this.slots.find((slot) => slot.loaf === loaf).loaf = null;
    loaf.inOven = false;
    if (!this.loaves.length) this.fresh = false;
  }

  toggle() {
    this.open = !this.open;
    if (this.open) {
      this.ambience.latch(HINGE);
      const hottest = Math.max(0, ...this.loaves.map(({ toast }) => toast));
      if (hottest > 0.2) for (let i = 0; i < 10; i++) this.vent(smooth(hottest, 1.4, 2.3), Math.random() * 0.4);
    } else this.fresh = false;
  }

  swing(dt) {
    const goal = this.open ? OPEN_ANGLE : 0;
    const before = this.angle;
    this.speed += ((goal - this.angle) * 34 - this.speed * 10.5) * dt;
    this.angle = THREE.MathUtils.clamp(this.angle + this.speed * dt, OPEN_ANGLE, 0);
    if (!this.open && this.angle > -0.03 && before <= -0.03) this.ambience.thud(HINGE);
    if (this.angle === OPEN_ANGLE || this.angle === 0) this.speed = 0;
    this.hinge.rotation.z = this.angle;
  }

  vent(smoke, inward = 0) {
    this.steam.release(new THREE.Vector3(0.585 - inward * 0.2, 1.195 - inward * 0.1, HINGE.z + (Math.random() - 0.5) * 0.36), smoke, 0.022 + Math.random() * 0.018);
  }

  update(dt, time) {
    this.swing(dt);
    const { loaves } = this;
    let darkest = 0;
    for (const loaf of loaves) {
      if (loaf.position.distanceTo(loaf.goal.position) < 0.02) loaf.toast = Math.min(3, loaf.toast + (dt * (this.shut ? 1 : 0.12)) / SECONDS_TO_GOLDEN);
      loaf.heat = Math.min(1, loaf.heat + dt * 0.4);
      darkest = Math.max(darkest, loaf.toast);
    }
    const smoke = smooth(darkest, 1.4, 2.3);
    if (loaves.length && this.shut && Math.random() < dt * (0.8 * Math.min(darkest, 1) + 13 * smoke)) this.vent(smoke);

    const ready = loaves.some(({ toast }) => toast > GOLDEN[0]) && !loaves.some(({ toast }) => toast >= GOLDEN[1]);
    if (ready && !this.ready) this.ambience.ding(this.lamp.position);
    this.ready = ready;
    this.lamp.material.color.copy(ready ? READY : WAITING).multiplyScalar(ready ? 5 : 3);
    this.elements.forEach((material, i) => (material.emissiveIntensity = this.elementGlow[i] * (1 + 0.03 * Math.sin(time * 5.1))));
    this.glow = THREE.MathUtils.lerp(this.glow, this.inviting ? 1 : 0, 1 - Math.exp(-10 * dt));
    for (const material of this.materials) {
      material.emissive.set(0xffc27a);
      material.emissiveIntensity = this.glow * 0.06;
    }
  }
}

export const slotCentre = (slot) => new THREE.Vector3(SLOT_X, STONE + LOAF.height / 2, slot.z);
