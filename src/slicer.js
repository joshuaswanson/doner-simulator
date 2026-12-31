import * as THREE from 'three';
import { PIECE_LENGTH } from './flakes.js';
import { carriedInFront, drawBack } from './inhand.js';
import { BLADE_RADIUS, PALE_DEPTH } from './meat.js';
import { directlyOver } from './pointing.js';

const REACH = 1.75;
const DOCK_POSITION = new THREE.Vector3(0.36, 0.905, -2.06);
const AT_DOCK = 0.10;
const HANG_HEIGHT = 0.315;
const CARRIED = new THREE.Vector3(0.20, -0.15, -0.42);
const FLAKE_VOLUME = 1.4;
const MOST_FLAKES_PER_SECOND = 16;
const GUARD_RADIUS = 0.062;
const TUCK = { radius: 0.040, behind: 0.0062, lean: 0.17 };
const BITE = 0.001;
const OUTLINE = [
  ...Array.from({ length: 36 }, (_, i) => new THREE.Vector3(Math.cos((i / 36) * Math.PI * 2) * 0.0505, Math.sin((i / 36) * Math.PI * 2) * 0.0505, -0.001)),
  ...Array.from({ length: 17 }, (_, i) => (i / 16) * Math.PI).map((turn) => new THREE.Vector3(Math.cos(turn) * 0.057, -Math.sin(turn) * 0.057, 0.001)),
  ...[-0.08, -0.12, -0.16, -0.20, -0.24].flatMap((y) => [-0.02, 0.02].map((x) => new THREE.Vector3(x, y, 0.028))),
];
const STROKE = { memory: 0.10, least: 0.0015 };
const BLADE_TURNS_PER_SECOND = 11;
const STRIPS = { most: 3, apart: 0.28, starved: 0.2, shortest: 0.055, longest: 0.080, clearOfNeck: [0.016, 0.027, 0.038] };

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
    this.disc = model.getObjectByName('slicerblade');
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
    this.carried = carriedInFront(this.materials.filter(({ inTool }) => inTool).map(({ material }) => material));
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
    this.stroke = 0;
    this.spin = 0;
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
    if (holder && !this.loose?.lying && holder.distance < REACH && !(meat && meat.distance < holder.distance)) return { holder: true, puts: this.held, over: directlyOver(this.held ? this.dock : this.tool, ray), distance: holder.distance, act: () => this.toggle() };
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
    this.spin = THREE.MathUtils.lerp(this.spin, this.pressing ? 1 : 0, 1 - Math.exp(-6 * dt));
    this.disc.rotation.z += this.spin * BLADE_TURNS_PER_SECOND * Math.PI * 2 * dt;
    const contact = this.pressing ? this.meatOn(this.castFrom(this.aim)) : null;
    const stroking = this.follow(contact, dt);
    let cutting = 0;
    let laid = false;
    if (contact) {
      this.lay(contact, time);
      const near = this.tool.position.distanceTo(this.goal.position) < 0.035;
      laid = near;
      if (!near) this.breakOff(() => true);
    } else if (this.held) {
      this.carry(time);
    } else {
      this.goal.position.copy(this.rest.position);
      this.goal.quaternion.copy(this.rest.quaternion);
    }
    this.carried.value = !laid && !this.loose?.lying && (this.held || this.tool.position.distanceTo(this.rest.position) > AT_DOCK) ? 1 : 0;
    const ease = 1 - Math.exp(-(contact ? 17 : this.held ? 15 : 9) * dt);
    this.tool.position.lerp(this.goal.position, ease);
    this.tool.quaternion.slerp(this.goal.quaternion, ease);
    this.loose?.place(dt);
    if (this.pressing) this.tool.position.addScaledVector(new THREE.Vector3(Math.sin(time * 190), Math.sin(time * 233), Math.sin(time * 271)), laid ? 0.00035 : 0.00015);
    if (laid) {
      const { normal } = this.contactFrame;
      normal.set(0, 0, 1).applyQuaternion(this.tool.quaternion);
      this.tool.position.addScaledVector(normal, this.sunkBy(contact.surface, this.tool));
      if (stroking) cutting = this.cut(contact, dt, time);
      else this.growStrips({ surface: contact.surface, outward: this.contactFrame.outward, removed: 0 }, dt, time);
    }
    if (!contact) this.breakOff(() => true);
    this.ambience.motor(this.pressing, cutting);
    this.flakes.update(dt);

    const inviting = Boolean((hovered?.holder && hovered.over) || (hovered?.tool === this));
    this.glow = THREE.MathUtils.lerp(this.glow, inviting ? 1 : 0, 1 - Math.exp(-10 * dt));
    for (const { material, inTool } of this.materials) {
      material.emissive.set(0xffc27a);
      material.emissiveIntensity = inTool === !this.held ? this.glow * 0.16 : 0;
    }
  }

  /** Whether the hand is drawing the blade along the meat; the turning of the spit does not count. */
  follow(contact, dt) {
    if (!contact) {
      this.lastRay = null;
      this.stroke = 0;
      return false;
    }
    const { origin, direction } = this.caster.ray;
    if (this.lastRay) {
      const moved = new THREE.Vector3().subVectors(direction, this.lastRay.direction).multiplyScalar(contact.distance).add(origin).sub(this.lastRay.origin);
      moved.addScaledVector(direction, -moved.dot(direction));
      this.stroke = this.stroke * Math.exp(-dt / STROKE.memory) + moved.length();
    }
    this.lastRay = this.caster.ray.clone();
    return this.stroke > STROKE.least;
  }

  carry(time) {
    const { camera, goal } = this;
    goal.position.copy(CARRIED);
    goal.position.x *= Math.min(1, camera.aspect * 0.85);
    drawBack(goal.position, this.pull);
    goal.position.y += Math.sin(time * 1.4) * 0.002;
    goal.position.applyMatrix4(camera.matrixWorld);
    goal.quaternion.setFromEuler(new THREE.Euler(-0.32, 0.5, 0.30)).premultiply(camera.quaternion);
  }

  lay({ surface, angle, y }, time) {
    const height = THREE.MathUtils.clamp(y, BLADE_RADIUS * 0.6, surface.height - BLADE_RADIUS * 0.5);
    const { radius, slope, depth } = surface.contact(angle, height, time);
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
    this.goal.position.addScaledVector(normal, this.sunkBy(surface, this.goal));
    this.contactFrame = { depth, outward, normal, up, height, free };
  }

  /** How far the shaver sinks into the bumps around the cut when posed like this. */
  sunkBy(surface, { position, quaternion }) {
    const point = new THREE.Vector3();
    let deepest = 0;
    for (const corner of OUTLINE) {
      point.copy(corner).applyQuaternion(quaternion).add(position).sub(surface.axis);
      if (point.y < 0 || point.y > surface.height) continue;
      deepest = Math.max(deepest, surface.radiusAt(Math.atan2(-point.z, point.x), point.y) - Math.hypot(point.x, point.z));
    }
    return Math.max(0, deepest - BITE);
  }

  cut({ surface, angle }, dt, time) {
    const { outward, height, depth } = this.contactFrame;
    const cooked = 1 - THREE.MathUtils.clamp(depth / PALE_DEPTH, 0, 1);
    const removed = surface.shave(angle, height, time);
    this.volume = Math.min(this.volume + removed, 40);
    this.allowance = Math.min(this.allowance + dt * MOST_FLAKES_PER_SECOND, 2);
    this.growStrips({ surface, outward, removed, cooked }, dt, time);
    while (this.volume > FLAKE_VOLUME && this.allowance >= 1) {
      this.volume -= FLAKE_VOLUME * (0.7 + Math.random() * 0.7);
      this.allowance -= 1;
      const size = 0.65 + Math.random() * 0.60;
      const piece = this.flakes.add(surface, this.goal.position, outward, { size, length: PIECE_LENGTH * size, cooked });
      const aside = THREE.MathUtils.lerp(STRIPS.clearOfNeck[0], STRIPS.clearOfNeck[2], Math.random());
      this.letSlip(piece, this.tuckUnder(piece, aside, (Math.random() - 0.5) * 0.3, piece.length * 0.8), 11);
    }
    return removed;
  }

  /** Meat that keeps feeding the blade peels off in strips, each hanging on until it is too long or the cut ends. */
  growStrips({ surface, outward, removed, cooked }, dt, time) {
    this.sinceStrip += dt;
    this.unfed = removed ? 0 : (this.unfed ?? 0) + dt;
    this.breakOff(({ piece, limit }) => piece.surface !== surface || piece.length >= limit || this.unfed > STRIPS.starved);
    if (removed && this.strips.length < STRIPS.most && this.sinceStrip > STRIPS.apart) {
      this.sinceStrip = 0;
      const piece = this.flakes.add(surface, this.goal.position, outward, { size: 0.80 + Math.random() * 0.35, length: 0.006, cooked });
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
      strip.way = this.tuckUnder(piece, STRIPS.clearOfNeck[slot], 0.05 + Math.sin(time * 9 + phase) * 0.04, 0);
    }
  }

  /** Puts a piece between blade and meat, on the side the handle leaves open; returns the way out past the wire guard. */
  tuckUnder(piece, aside, sway, raised) {
    const { outward, normal, free } = this.contactFrame;
    const down = new THREE.Vector3(0, -1, 0).addScaledVector(normal, normal.y).normalize();
    const depth = Math.sqrt(TUCK.radius ** 2 - aside ** 2);
    const anchor = this.tool.position.clone().addScaledVector(free, aside).addScaledVector(down, depth - raised).addScaledVector(normal, -TUCK.behind - raised * TUCK.lean);
    const along = down.clone().addScaledVector(normal, TUCK.lean).addScaledVector(free, sway).normalize();
    this.flakes.tuck(piece, anchor, along, normal);
    return { along, distance: Math.sqrt(GUARD_RADIUS ** 2 - aside ** 2) - depth + raised, outward, aside: free };
  }

  letSlip(piece, way, tumble) {
    this.flakes.slip(piece, { ...way, tumble });
  }

  breakOff(done) {
    this.strips = this.strips.filter((strip) => {
      if (!strip.way || !done(strip)) return true;
      this.letSlip(strip.piece, strip.way, 5);
      return false;
    });
  }
}
