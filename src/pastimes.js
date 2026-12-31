import * as THREE from 'three';
import { split } from './split.js';
import { switchedOff } from './switchable.js';

const REACH = 3.0;
const GRAVITY = 9.81;
const LADLES = { x: 0.045, y: 1.564, z: [-3.56, -3.73, -3.90], radius: [0.050, 0.042, 0.050], length: 0.30 };
const PUSH = 2.0;

const box = (centre, size, turn = 0) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size));
  mesh.position.set(...centre);
  mesh.rotation.z = turn;
  mesh.updateMatrixWorld();
  return mesh;
};

/** How brightly a neon tube burns this long after being switched on. */
const strike = (seconds) => (seconds > 0.9 ? 1 : seconds < 0.08 || (seconds > 0.16 && seconds < 0.40) || (seconds > 0.52 && seconds < 0.62) ? 0.04 : 0.75);
const steady = (seconds) => Math.min(1, seconds * 6);

/** Signs, screens and lamps that can be switched off and on, and ladles that swing when nudged. */
export class Pastimes {
  constructor({ scene, shop, backroom, solids, ambience }) {
    Object.assign(this, { solids, ambience });
    this.caster = new THREE.Raycaster();
    const glowing = new Map();
    for (const model of [shop, backroom]) model.traverse((node) => node.isMesh && glowing.set(node.material.name, node.material));
    const device = (name, look, target, { rise = steady, sound, dark }) => {
      const material = glowing.get(name);
      material.setValues({ map: null, ...look });
      return { material, target, rise, sound, dark, full: material.emissiveIntensity, on: true, since: Infinity };
    };
    const click = (at) => ambience.button(at);
    this.tv = device('tv_screen', { color: 0x050506, roughness: 0.18, metalness: 0 }, box([4.485, 2.13, -4.66], [0.05, 0.58, 1.0]), { sound: click });
    this.devices = [
      this.tv,
      device('neon', { color: 0xc9a9a2, roughness: 0.25, metalness: 0 }, box([4.555, 1.86, -2.12], [0.05, 0.26, 1.78]), { dark: switchedOff.neon, rise: strike, sound: (at, on) => ambience.neon(at, on) }),
      device('register_screen', { color: 0x050506, roughness: 0.2, metalness: 0 }, box([1.715, 1.145, -4.36], [0.05, 0.26, 0.38], -0.42), { sound: click }),
      device('br_bulb', { color: 0xe8e2d6, roughness: 0.3, metalness: 0 }, box([-1.71, 1.18, -4.18], [0.20, 0.17, 0.20]), { dark: switchedOff.deskLamp, sound: click }),
    ];
    this.ladles = this.unhook(scene, shop);
  }

  unhook(scene, shop) {
    const meshes = [];
    shop.traverse((node) => node.isMesh && node.material.name === 'chrome' && node.geometry.getAttribute('baked') && meshes.push(node));
    return LADLES.z.map((z, i) => {
      const hook = new THREE.Group();
      hook.position.set(LADLES.x, LADLES.y, z);
      const inside = (p) => p.x > 0.02 && p.x < 0.19 && p.y > 1.18 && p.y < 1.60 && Math.abs(p.z - z) < 0.07;
      for (const mesh of meshes) {
        const part = split(mesh, (a, b, c) => inside(a) && inside(b) && inside(c));
        if (!part) continue;
        part.position.sub(hook.position);
        hook.add(part);
      }
      const target = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.36, 0.09).translate(0.05, -0.17, 0));
      target.visible = false;
      hook.add(target);
      scene.add(hook);
      return { hook, target, radius: LADLES.radius[i], angle: 0, speed: 0 };
    });
  }

  switch(device) {
    device.on = !device.on;
    device.since = 0;
    device.sound(device.target.position, device.on);
  }

  nudge(ladle, along) {
    ladle.speed += along * PUSH * (0.85 + Math.random() * 0.3);
    this.ambience.clink(ladle.hook.position, 0.35);
  }

  under(ray) {
    this.caster.ray.copy(ray);
    const found = [];
    for (const device of this.devices) {
      const hit = this.caster.intersectObject(device.target)[0];
      if (hit) found.push({ distance: hit.distance, act: () => this.switch(device) });
    }
    for (const ladle of this.ladles) {
      const hit = this.caster.intersectObject(ladle.target)[0];
      if (hit) found.push({ distance: hit.distance, act: () => this.nudge(ladle, hit.point.z > ladle.hook.position.z ? 1 : -1) });
    }
    const nearest = found.sort((a, b) => a.distance - b.distance)[0];
    if (!nearest || nearest.distance > REACH || !this.solids.ready || this.solids.hit(ray, nearest.distance - 0.03)) return null;
    return nearest;
  }

  swing(dt) {
    const steps = Math.max(1, Math.ceil(dt / 0.006));
    for (let step = 0; step < steps; step++) {
      for (const ladle of this.ladles) {
        ladle.speed += (-(GRAVITY / LADLES.length) * Math.sin(ladle.angle) - ladle.speed * 0.55) * (dt / steps);
        ladle.angle += ladle.speed * (dt / steps);
      }
      for (let i = 0; i < this.ladles.length - 1; i++) this.knock(this.ladles[i], this.ladles[i + 1]);
    }
    for (const { hook, angle } of this.ladles) hook.rotation.x = angle;
  }

  /** Lets two neighbours strike each other; `near` hangs at the greater z, and a positive angle swings towards smaller z. */
  knock(near, far) {
    const gap = near.hook.position.z - far.hook.position.z - near.radius - far.radius;
    const overlap = near.angle - far.angle - gap / LADLES.length;
    if (overlap <= 0) return;
    near.angle -= overlap / 2;
    far.angle += overlap / 2;
    const closing = near.speed - far.speed;
    if (closing <= 0) return;
    near.speed -= closing * 0.92;
    far.speed += closing * 0.92;
    if (closing > 0.12) this.ambience.clink(near.hook.position, Math.min(0.9, closing * 0.5));
  }

  update(dt) {
    for (const device of this.devices) {
      device.since += dt;
      const share = device.on ? device.rise(device.since) : Math.max(0, 1 - device.since * 14);
      device.material.emissiveIntensity = device.full * share;
      if (device.dark) device.dark.value = 1 - share;
    }
    this.swing(dt);
  }
}
