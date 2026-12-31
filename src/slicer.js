import * as THREE from 'three';
import { PIECE_LENGTH } from './flakes.js';
import { BLADE_RADIUS } from './meat.js';
import { directlyOver } from './pointing.js';

const REACH = 1.75;
const DOCK_POSITION = new THREE.Vector3(0.36, 0.905, -2.06);
const HANG_HEIGHT = 0.315;
const CARRIED = new THREE.Vector3(0.20, -0.15, -0.42);
const FLAKE_VOLUME = 1.4;
const MOST_FLAKES_PER_SECOND = 16;
const GUARD_RADIUS = 0.062;
const STRIPS = { most: 3, apart: 0.28, starved: 0.2, shortest: 0.055, longest: 0.080, clearOfNeck: [0.016, 0.031, 0.045] };

function pickBox(size, centre) {
  const box = new THREE.Mesh(new THREE.BoxGeometry(...size));
  box.position.copy(centre);
  box.updateMatrixWorld();
  return box;
}

/** The electric döner knife: hangs on its holder, gets picked up, carried, and pressed against the meat. */
export class Slicer {
  constructor({ scene, camera, model, surfaces, flakes, ambience, environment }) {
    Object.assign(this, { scene, camera, surfaces, flakes, ambience });
    this.tool = model.getObjectByName('slicer');
    this.dock = model.getObjectByName('dock');
    this.dock.position.copy(DOCK_POSITION);
    this.dock.rotation.y = Math.PI / 2;
    this.materials = [];
    model.traverse((node) => {
      if (!node.isMesh) return;
      node.frustumCulled = false;
      node.material = node.material.clone();
      node.material.envMap = environment;
      const inTool = this.tool.getObjectById(node.id) !== undefined;
      node.material.envMapIntensity = inTool ? 0.9 : 0.5;
      if (!inTool) Object.assign(node.material, { metalness: 0.3, roughness: 0.75 }).color.multiplyScalar(0.35);
      this.materials.push({ material: node.material, inTool });
    });
    scene.add(this.dock, this.tool);
    this.rest = {
      position: DOCK_POSITION.clone().add(new THREE.Vector3(0, HANG_HEIGHT, 0)),
      quaternion: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)),
    };
    this.tool.position.copy(this.rest.position);
    this.tool.quaternion.copy(this.rest.quaternion);
    this.target = pickBox([0.24, 0.42, 0.24], DOCK_POSITION.clone().add(new THREE.Vector3(0, 0.2, 0)));
    this.addShadow();

    this.held = false;
    this.pressing = false;
    this.aim = new THREE.Vector2();
    this.caster = new THREE.Raycaster();
    this.volume = 0;
    this.allowance = 0;
    this.strips = [];
    this.sinceStrip = 0;
    this.goal = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
    this.basis = new THREE.Matrix4();
    this.glow = 0;
  }

  addShadow() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const context = canvas.getContext('2d');
    const gradient = context.createRadialGradient(32, 32, 4, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(0,0,0,0.75)');
    gradient.addColorStop(0.55, 'rgba(0,0,0,0.42)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.17, 0.24).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false }),
    );
    shadow.position.copy(DOCK_POSITION).add(new THREE.Vector3(0, 0.0015, 0));
    this.scene.add(shadow);
  }

  castFrom(pointer) {
    this.camera.updateMatrixWorld();
    this.caster.setFromCamera(pointer, this.camera);
    return this.caster.ray;
  }

  /** The holder or the meat along the ray, with its distance and what pressing it does, or null. */
  under(ray) {
    this.caster.ray.copy(ray);
    const holder = this.caster.intersectObject(this.target)[0];
    const meat = this.meatOn(ray);
    if (holder && holder.distance < REACH && !(meat && meat.distance < holder.distance)) return { holder: true, over: directlyOver(this.held ? this.dock : this.tool, ray), distance: holder.distance, act: () => this.toggle() };
    return this.held && meat ? { distance: meat.distance, press: (pointer) => this.press(pointer) } : null;
  }

  meatOn(ray) {
    let nearest = null;
    for (const surface of this.surfaces) {
      const hit = surface.intersect(ray, REACH);
      if (hit && (!nearest || hit.distance < nearest.distance)) nearest = { ...hit, surface };
    }
    return nearest;
  }

  toggle() {
    this.held = !this.held;
    if (this.held) this.onTake?.();
    this.pressing = false;
    this.ambience.clack();
  }

  press(pointer) {
    this.aim.copy(pointer);
    this.pressing = this.held;
  }

  release() {
    this.pressing = false;
    this.surfaces.forEach((surface) => surface.release());
  }

  update(dt, time, hovered) {
    this.surfaces.forEach((surface) => (surface.uniforms.cutTime.value = time));
    const contact = this.pressing ? this.meatOn(this.castFrom(this.aim)) : null;
    let cutting = 0;
    if (contact) {
      this.lay(contact, time);
      const near = this.tool.position.distanceTo(this.goal.position) < 0.035;
      if (near) cutting = this.cut(contact, dt, time);
      else this.breakOff(() => true);
    } else if (this.held) {
      this.carry(time);
    } else {
      this.goal.position.copy(this.rest.position);
      this.goal.quaternion.copy(this.rest.quaternion);
    }
    const ease = 1 - Math.exp(-(contact ? 17 : this.held ? 15 : 9) * dt);
    this.tool.position.lerp(this.goal.position, ease);
    this.tool.quaternion.slerp(this.goal.quaternion, ease);
    if (this.pressing) this.tool.position.addScaledVector(new THREE.Vector3(Math.sin(time * 190), Math.sin(time * 233), Math.sin(time * 271)), cutting ? 0.00035 : 0.00015);
    if (!contact) this.breakOff(() => true);
    this.ambience.motor(this.pressing, cutting);
    this.flakes.update(dt);

    const inviting = Boolean(hovered?.holder && hovered.over);
    this.glow = THREE.MathUtils.lerp(this.glow, inviting ? 1 : 0, 1 - Math.exp(-10 * dt));
    for (const { material, inTool } of this.materials) {
      material.emissive.set(0xffc27a);
      material.emissiveIntensity = inTool === !this.held ? this.glow * 0.16 : 0;
    }
  }

  carry(time) {
    const { camera, goal } = this;
    goal.position.copy(CARRIED);
    goal.position.x *= Math.min(1, camera.aspect * 0.85);
    goal.position.y += Math.sin(time * 1.4) * 0.002;
    goal.position.applyMatrix4(camera.matrixWorld);
    goal.quaternion.setFromEuler(new THREE.Euler(-0.32, 0.5, 0.30)).premultiply(camera.quaternion);
  }

  lay({ surface, angle, y }, time) {
    const height = THREE.MathUtils.clamp(y, BLADE_RADIUS * 0.6, surface.height - BLADE_RADIUS * 0.5);
    const { radius, slope } = surface.contact(angle, height, time);
    const outward = new THREE.Vector3(Math.cos(angle), 0, -Math.sin(angle));
    const normal = outward.clone().addScaledVector(new THREE.Vector3(0, 1, 0), -slope).normalize();
    this.goal.position.copy(surface.axis).addScaledVector(outward, radius + 0.001);
    this.goal.position.y += height;
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
    const handle = new THREE.Vector3(0, -1, 0).addScaledVector(right, 0.75);
    handle.addScaledVector(normal, -handle.dot(normal)).normalize();
    const up = handle.negate();
    const side = new THREE.Vector3().crossVectors(up, normal);
    this.goal.quaternion.setFromRotationMatrix(this.basis.makeBasis(side, up, normal));
    const free = right.addScaledVector(outward, -right.dot(outward)).setY(0).normalize().negate();
    this.contactFrame = { outward, normal, up, height, free };
  }

  cut({ surface, angle }, dt, time) {
    const { outward, height, free } = this.contactFrame;
    const removed = surface.shave(angle, height, time);
    this.volume = Math.min(this.volume + removed, 40);
    this.allowance = Math.min(this.allowance + dt * MOST_FLAKES_PER_SECOND, 2);
    this.growStrips({ surface, outward, free, removed }, dt, time);
    while (this.volume > FLAKE_VOLUME && this.allowance >= 1) {
      this.volume -= FLAKE_VOLUME * (0.7 + Math.random() * 0.7);
      this.allowance -= 1;
      const aside = THREE.MathUtils.lerp(STRIPS.clearOfNeck[0], STRIPS.clearOfNeck[2], Math.random());
      this.flakes.spawn(surface, this.belowGuard(aside, 0.018 + Math.random() * 0.012), outward, free);
    }
    return removed;
  }

  /** Meat that keeps feeding the blade peels off in strips, each hanging on until it is too long or the cut ends. */
  growStrips({ surface, outward, free, removed }, dt, time) {
    this.sinceStrip += dt;
    this.unfed = removed ? 0 : (this.unfed ?? 0) + dt;
    this.breakOff(({ piece, limit }) => piece.surface !== surface || piece.length >= limit || this.unfed > STRIPS.starved);
    if (removed && this.strips.length < STRIPS.most && this.sinceStrip > STRIPS.apart) {
      this.sinceStrip = 0;
      const piece = this.flakes.add(surface, this.goal.position, outward, { size: 0.80 + Math.random() * 0.35, length: 0.006 });
      piece.hanging = true;
      const taken = this.strips.map(({ slot }) => slot);
      this.strips.push({
        piece,
        slot: [0, 1, 2].find((slot) => !taken.includes(slot)),
        limit: THREE.MathUtils.lerp(STRIPS.shortest, STRIPS.longest, Math.random()),
        speed: 0.055 + Math.random() * 0.03,
        phase: Math.random() * 6,
      });
    }
    for (const strip of this.strips) {
      const { piece, slot, speed, phase } = strip;
      const growth = this.unfed ? 0 : speed * dt;
      piece.length += growth;
      this.volume = Math.max(0, this.volume - (growth / PIECE_LENGTH) * FLAKE_VOLUME);
      this.flakes.hang(piece, this.belowGuard(STRIPS.clearOfNeck[slot], 0), outward, free, 0.05 + Math.sin(time * 9 + phase) * 0.04);
      Object.assign(strip, { outward, free });
    }
  }

  /** A point under the wire guard on the side the handle leaves open. */
  belowGuard(aside, lower) {
    const { outward, free } = this.contactFrame;
    const point = this.tool.position.clone().addScaledVector(outward, 0.001).addScaledVector(free, aside);
    point.y -= Math.sqrt(GUARD_RADIUS ** 2 - aside ** 2) + lower;
    return point;
  }

  breakOff(done) {
    this.strips = this.strips.filter((strip) => {
      if (!strip.free || !done(strip)) return true;
      this.flakes.drop(strip.piece, strip.outward, strip.free, 5);
      return false;
    });
  }
}
