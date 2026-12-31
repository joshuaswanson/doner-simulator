import * as THREE from 'three';
import { carriedInFront, drawBack } from './inhand.js';
import { markLifted } from './lifted.js';
import { useBakedLight } from './materials.js';
import { levelled, outermost } from './physics.js';
import { hideTriangles } from './split.js';

const REACH = 2.2;
const NUMBER = '_prop';
const HELD = new THREE.Vector3(0.02, -0.165, -0.36);
const HELD_ASIDE = new THREE.Vector3(-0.17, -0.165, -0.38);
const LARGE = 0.17;
const PER_FRAME_MS = 3;
const GLOW = new THREE.Color(1.0, 0.76, 0.48);
const FORGOTTEN_SECONDS = 25;
const SOUNDS = {
  clink: /^(knife|tongs|pot|tray|jar|tin|shaker|dispenser|mug|can|teapot|ashtray|cap|pail)$/,
  thud: /^(chair|carton|crate|sack|jug|wood|bucket|binder|plant)$/,
};
const BOUNCY = { onion: 0.35, lemon: 0.35, can: 0.3, cap: 0.4, napkin: 0.05, sack: 0.02, bag: 0.05, cushion: 0.1 };
const STANDS = /^sign$/;
const ROUND = /^(tin|pail|can)$/;
const SQUARE = /^(foam|carton|binder)$/;
const STUD = { half: 0.004, beyond: 0.006, apart: 0.05 };
const FLAT = /^(knife|wood)$/;
const UP = new THREE.Vector3(0, 1, 0);

const lit = Object.fromEntries(['shop', 'washroom', 'backroom'].map((room) => [room, { value: -1 }]));
const glow = { value: 0 };

/** Lets one numbered thing at a time light up in a merged mesh. */
export function liftable(material, room) {
  const dress = material.onBeforeCompile;
  const key = material.customProgramCacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    dress.call(material, shader, renderer);
    Object.assign(shader.uniforms, { litProp: lit[room], propGlow: glow });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute float ${NUMBER}; varying float vProp;`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvProp = ${NUMBER};`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float litProp; uniform float propGlow; varying float vProp;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if ( abs( vProp - litProp ) < 0.4 ) totalEmissiveRadiance += vec3( ${GLOW.toArray().join(', ')} ) * propGlow * 0.05;`);
  };
  material.customProgramCacheKey = () => `${key.call(material)}-prop`;
}

/** Adds a stud wherever the thing sticks out of its boxes, such as at the edge of a flap. */
function withCorners(boxes, points) {
  const studs = [];
  const outermostPoints = outermost(points, 80);
  const at = new THREE.Vector3();
  const local = new THREE.Vector3();
  for (let i = 0; i < outermostPoints.length; i += 3) {
    at.fromArray(outermostPoints, i);
    const covered = boxes.some(([x, y, z, a, b, c, qx, qy, qz, qw]) => {
      local.set(at.x - x, at.y - y, at.z - z).applyQuaternion(new THREE.Quaternion(-qx, -qy, -qz, qw));
      return Math.hypot(Math.max(Math.abs(local.x) - a, 0), Math.max(Math.abs(local.y) - b, 0), Math.max(Math.abs(local.z) - c, 0)) < STUD.beyond;
    });
    if (covered || studs.some((stud) => at.distanceTo(stud) < STUD.apart)) continue;
    studs.push(at.clone().addScaledVector(at.clone().normalize(), -STUD.half));
  }
  return [...boxes, ...studs.map(({ x, y, z }) => [x, y, z, STUD.half, STUD.half, STUD.half, 0, 0, 0, 1])];
}

/** The narrowest box round something that lies flat. */
function slab(points, bottom, top) {
  let best = null;
  for (let degrees = 0; degrees < 180; degrees += 2) {
    const [cos, sin] = [Math.cos(THREE.MathUtils.degToRad(degrees)), Math.sin(THREE.MathUtils.degToRad(degrees))];
    const [low, high] = [[Infinity, Infinity], [-Infinity, -Infinity]];
    for (let i = 0; i < points.length; i += 3) {
      const at = [points[i] * cos - points[i + 2] * sin, points[i] * sin + points[i + 2] * cos];
      at.forEach((value, k) => { low[k] = Math.min(low[k], value); high[k] = Math.max(high[k], value); });
    }
    const [wide, deep] = [high[0] - low[0], high[1] - low[1]];
    if (best && wide * deep >= best.area) continue;
    const [u, v] = [(low[0] + high[0]) / 2, (low[1] + high[1]) / 2];
    const half = THREE.MathUtils.degToRad(degrees) / 2;
    best = { area: wide * deep, box: [u * cos + v * sin, (bottom + top) / 2, v * cos - u * sin, wide / 2, (top - bottom) / 2, deep / 2, 0, Math.sin(half), 0, Math.cos(half)] };
  }
  return best.box;
}

/** The shape of a thing that stands in a stack, up to where the next one sits in it. */
function shapeUpTo({ name, kind: { points, bounds: { min, max } } }, top) {
  if (ROUND.test(name)) return { cylinder: { radius: (max.x - min.x + max.z - min.z) / 4, height: top - min.y, base: min.y } };
  if (SQUARE.test(name)) return { boxes: [slab(points, min.y, top)] };
  return { points: top < max.y ? levelled(points, top) : points };
}

function reshape({ kind, shapes }, way) {
  if (shapes) Object.assign(kind, { points: null, boxes: null, cylinder: null, shapes: null, floaters: null }, shapes[way]);
}

export const isLoose = (mesh) => mesh.geometry.hasAttribute(NUMBER);

/** Everything that stands or lies about in the three rooms: each thing can be picked up, put down and thrown. */
export class Props {
  constructor({ scene, camera, rooms, solids, physics, handTaken, rightHandBusy, emptyRightHand }) {
    Object.assign(this, { camera, solids, physics, handTaken, rightHandBusy, emptyRightHand });
    this.group = new THREE.Group();
    scene.add(this.group);
    this.all = [];
    this.hand = null;
    this.aside = 0;
    this.pull = 0;
    this.pointed = null;
    this.gone = [];
    this.moving = new Set();
    this.materials = new Map();
    this.frustum = new THREE.Frustum();
    this.raycaster = new THREE.Raycaster();
    for (const room of rooms) this.collect(room);
    this.measuring = this.measure();
    this.measured = false;
  }

  collect({ name, model, manifest: { first, props } }) {
    const things = props.map((prop, i) => ({ ...prop, number: first + i, room: name, parts: [], position: new THREE.Vector3(), quaternion: new THREE.Quaternion(), goal: { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() }, body: null }));
    model.traverse((mesh) => {
      if (!mesh.isMesh || !isLoose(mesh)) return;
      const number = mesh.geometry.getAttribute(NUMBER);
      const { index } = mesh.geometry;
      const owned = this.solids.ignored.get(mesh) ?? new Uint8Array(index.count / 3);
      for (let t = 0; t < index.count / 3; t++) {
        const thing = things[Math.round(number.getX(index.getX(t * 3))) - first];
        if (!thing) continue;
        owned[t] = 1;
        if (thing.parts.at(-1)?.mesh !== mesh) thing.parts.push({ mesh, triangles: [] });
        thing.parts.at(-1).triangles.push(t);
      }
      this.solids.ignored.set(mesh, owned);
    });
    this.all.push(...things.filter(({ parts }) => parts.length));
  }

  /** Works out where each thing is and how it is shaped, a little every frame. */
  *measure() {
    const point = new THREE.Vector3();
    for (const thing of this.all) {
      const points = [];
      for (const part of thing.parts) {
        const { index, attributes } = part.mesh.geometry;
        part.corners = Uint32Array.from({ length: part.triangles.length * 3 }, (_, i) => index.getX(part.triangles[(i / 3) | 0] * 3 + (i % 3)));
        for (const corner of new Set(part.corners)) points.push(...point.fromBufferAttribute(attributes.position, corner).applyMatrix4(part.mesh.matrixWorld).toArray());
        yield;
      }
      const box = new THREE.Box3().setFromArray(points);
      const middle = box.getCenter(new THREE.Vector3());
      for (let i = 0; i < points.length; i++) points[i] -= middle.getComponent(i % 3);
      thing.home = { position: middle, box };
      thing.position.copy(middle);
      const bounds = box.clone().translate(middle.clone().negate());
      const size = bounds.getSize(new THREE.Vector3());
      if (STANDS.test(thing.name)) for (const x of [bounds.min.x, bounds.max.x]) for (const z of [bounds.min.z, bounds.max.z]) points.push(x, bounds.min.y, z);
      thing.kind = {
        mass: thing.mass, bounds, radius: size.length() / 2, across: Math.hypot(size.x, size.z) / 2, height: size.y,
        sound: Object.keys(SOUNDS).find((sound) => SOUNDS[sound].test(thing.name)) ?? 'pat', bounce: BOUNCY[thing.name], shade: thing.name === 'chair' ? 0.55 : 1,
        ...(thing.boxes ? { boxes: withCorners(thing.boxes.map(([x, y, z, ...rest]) => [x - middle.x, y - middle.y, z - middle.z, ...rest]), points) } : FLAT.test(thing.name) ? { boxes: [slab(points, bounds.min.y, bounds.max.y)] } : { points: outermost(points) }),
        moved: (each) => this.adrift(each), lost: (each) => this.vanish(each), binned: (each) => this.fallingIn(each),
      };
      yield;
    }
    yield* this.squareStacks();
  }

  /** Things stacked into one another end, as bodies, where the next one begins, and are given shapes that stand firmly. */
  *squareStacks() {
    const free = this.all.filter(({ kind }) => kind.points);
    const stacked = new Map();
    for (const lower of free) {
      const { box, position } = lower.home;
      for (const upper of free) {
        const { x, y, z } = upper.home.position;
        const from = upper.home.box.min.y;
        if (y < position.y || from < box.min.y + 0.002 || from > box.max.y + 0.004 || x < box.min.x || x > box.max.x || z < box.min.z || z > box.max.z) continue;
        stacked.set(lower, Math.min(stacked.get(lower) ?? Infinity, from - position.y - 0.0005));
        if (!stacked.has(upper)) stacked.set(upper, Infinity);
      }
      yield;
    }
    for (const [thing, limit] of stacked) {
      const { max } = thing.kind.bounds;
      thing.shapes = { stacked: shapeUpTo(thing, Math.min(max.y, limit)), alone: shapeUpTo(thing, max.y) };
      reshape(thing, 'stacked');
    }
  }

  get ready() {
    return this.measured && this.physics.ready;
  }

  gather() {
    if (this.measured) return;
    const until = performance.now() + PER_FRAME_MS;
    while (performance.now() < until) if (this.measuring.next().done) return void (this.measured = true);
  }

  /** Gives everything its place among the other bodies. */
  enlist() {
    for (const thing of this.all) this.physics.add(thing, thing.kind);
    this.enlisted = true;
  }

  dressed(source, look, room) {
    if (source.isShaderMaterial) return source;
    if (!this.materials.has(source)) this.materials.set(source, {});
    const looks = this.materials.get(source);
    if (!looks[look]) {
      const material = (looks[look] = source.clone());
      material.lightMap = null;
      useBakedLight(material, 'volume', { setting: room });
      if (look === 'carried') carriedInFront([material]).value = 1;
      if (look === 'inviting') material.emissive = GLOW;
    }
    return looks[look];
  }

  /** Cuts a thing out of the merged model, so that it can move. */
  free(thing) {
    if (thing.body) return;
    thing.body = new THREE.Group();
    const { position: middle } = thing.home;
    for (const { mesh, triangles, corners } of thing.parts) {
      const source = mesh.geometry;
      const renumbered = new Map();
      const index = Array.from(corners, (corner) => {
        if (!renumbered.has(corner)) renumbered.set(corner, renumbered.size);
        return renumbered.get(corner);
      });
      const geometry = new THREE.BufferGeometry();
      for (const name of ['position', 'normal', 'uv']) {
        const attribute = source.getAttribute(name);
        if (!attribute) continue;
        const { itemSize } = attribute;
        const values = new Float32Array(renumbered.size * itemSize);
        for (const [corner, i] of renumbered) for (let k = 0; k < itemSize; k++) values[i * itemSize + k] = attribute.getComponent(corner, k);
        geometry.setAttribute(name, new THREE.BufferAttribute(values, itemSize));
      }
      geometry.setIndex(index);
      geometry.applyMatrix4(mesh.matrixWorld).translate(-middle.x, -middle.y, -middle.z);
      hideTriangles(mesh, triangles);
      const part = new THREE.Mesh(geometry, mesh.material);
      part.userData.source = mesh.material;
      thing.body.add(part);
    }
    this.dress(thing, 'standing');
    this.group.add(thing.body);
    this.relight();
  }

  dress(thing, look) {
    if (thing.look === look) return;
    thing.look = look;
    for (const part of thing.body.children) part.material = this.dressed(part.userData.source, look, thing.room);
  }

  relight() {
    markLifted(this.all.filter(({ body, away }) => body || away).map(({ home }) => home.box));
  }

  show(thing) {
    thing.body.position.copy(thing.position);
    thing.body.quaternion.copy(thing.quaternion);
  }

  adrift(thing) {
    this.free(thing);
    this.show(thing);
  }

  vanish(thing) {
    this.physics.remove(thing);
    this.group.remove(thing.body);
    for (const { geometry } of thing.body.children) geometry.dispose();
    Object.assign(thing, { body: null, look: null, away: 0 });
    this.gone.push(thing);
  }

  /** Puts what was thrown away back where it belongs, once nobody is looking and nothing is in its way. */
  restockUnseen(dt) {
    const thing = this.gone[0];
    if (!thing) return;
    thing.away += dt;
    if (thing.away < FORGOTTEN_SECONDS) return;
    this.gone.push(this.gone.shift());
    this.frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
    const { box, position } = thing.home;
    reshape(thing, 'stacked');
    const raised = position.clone().add(new THREE.Vector3(0, 0.004, 0));
    if (this.frustum.intersectsBox(box) || !this.physics.free(thing.kind, raised, new THREE.Quaternion())) return;
    this.gone.splice(this.gone.indexOf(thing), 1);
    for (const { mesh, triangles, corners } of thing.parts) {
      triangles.forEach((t, k) => { for (let i = 0; i < 3; i++) mesh.geometry.index.setX(t * 3 + i, corners[k * 3 + i]); });
      mesh.geometry.index.needsUpdate = true;
    }
    thing.away = undefined;
    thing.position.copy(position);
    thing.quaternion.identity();
    this.physics.add(thing, thing.kind);
    this.relight();
  }

  /** Whether the ray meets the thing's own surface, and how far along. */
  meets(thing, ray) {
    if (thing.body) {
      this.raycaster.ray.copy(ray);
      thing.body.updateMatrixWorld(true);
      return this.raycaster.intersectObject(thing.body, true)[0]?.distance ?? null;
    }
    const [a, b, c, found] = [0, 1, 2, 3].map(() => new THREE.Vector3());
    let nearest = null;
    for (const { mesh, corners } of thing.parts) {
      const position = mesh.geometry.getAttribute('position');
      const inverse = mesh.matrixWorld.clone().invert();
      const local = ray.clone().applyMatrix4(inverse);
      for (let i = 0; i < corners.length; i += 3) {
        a.fromBufferAttribute(position, corners[i]);
        b.fromBufferAttribute(position, corners[i + 1]);
        c.fromBufferAttribute(position, corners[i + 2]);
        if (!local.intersectTriangle(a, b, c, false, found)) continue;
        const distance = found.applyMatrix4(mesh.matrixWorld).distanceTo(ray.origin);
        if (distance < (nearest ?? Infinity)) nearest = distance;
      }
    }
    return nearest;
  }

  under(ray) {
    if (!this.ready || !this.solids.ready || this.hand || this.handTaken()) return null;
    const same = this.pointed && this.pointed.ray.origin.distanceToSquared(ray.origin) < 1e-8 && this.pointed.ray.direction.distanceToSquared(ray.direction) < 1e-8 && this.physics.clock - this.pointed.at < 0.2;
    if (!same) this.pointed = { ray: ray.clone(), at: this.physics.clock, target: this.find(ray) };
    return this.pointed.target;
  }

  find(ray) {
    const onward = ray.clone();
    const passed = [];
    for (let travelled = 0; travelled < REACH && passed.length < 4;) {
      const hit = this.physics.hit(onward, REACH - travelled, passed.at(-1));
      if (!hit) return null;
      travelled += hit.distance;
      const thing = hit.thing;
      if (!thing.parts) return null;
      const distance = this.meets(thing, ray);
      if (distance !== null) {
        if (distance > REACH || this.solids.hit(ray, distance - 0.012, true)) return null;
        return { prop: thing, distance, act: () => this.take(thing) };
      }
      passed.push(thing);
      onward.origin.copy(hit.point).addScaledVector(ray.direction, 0.004);
      travelled += 0.004;
    }
    return null;
  }

  take(thing) {
    this.physics.remove(thing);
    reshape(thing, 'alone');
    this.free(thing);
    if (thing.kind.radius > LARGE) this.emptyRightHand();
    this.hand = thing;
    this.pointed = null;
    this.moving.add(thing);
    const facing = new THREE.Quaternion().setFromAxisAngle(UP, new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ').y);
    const standing = UP.clone().applyQuaternion(thing.quaternion).y > 0.8 ? thing.quaternion.clone() : new THREE.Quaternion();
    thing.held = facing.invert().multiply(standing);
    thing.stiffness = 11;
    this.dress(thing, 'carried');
    this.physics.ring(thing.kind, thing.position, 0.35);
  }

  letGo() {
    const thing = this.hand;
    this.hand = null;
    this.moving.add(thing);
    this.dress(thing, 'standing');
    return thing;
  }

  carry(dt, time) {
    const { hand: thing, camera } = this;
    this.aside = THREE.MathUtils.damp(this.aside, this.rightHandBusy() ? 1 : 0, 9, dt);
    const { goal, kind } = thing;
    const { across, height } = kind;
    goal.position.lerpVectors(HELD, HELD_ASIDE, this.aside);
    goal.position.x *= Math.min(1, camera.aspect * 0.80);
    goal.position.y -= height * 0.30 + across * 0.12 - Math.sin(time * 1.4 + 1) * 0.002;
    goal.position.z -= across * 1.15 + height * 0.25;
    drawBack(goal.position, this.pull);
    goal.position.applyMatrix4(camera.matrixWorld);
    goal.quaternion.setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.10 + this.pull * 0.45).multiply(thing.held).premultiply(camera.quaternion);
  }

  /** What the bin has room for. */
  get small() {
    return this.hand && this.hand.kind.across < 0.115 && this.hand.kind.height < 0.24;
  }

  handOver() {
    return this.fallingIn(this.letGo());
  }

  fallingIn(thing) {
    this.physics.remove(thing);
    this.moving.add(thing);
    thing.goal.quaternion.copy(thing.quaternion);
    return { thing, gone: () => {
      this.moving.delete(thing);
      this.vanish(thing);
    } };
  }

  update(dt, time, hovered) {
    this.gather();
    if (this.ready && !this.enlisted) this.enlist();
    if (this.hand) this.carry(dt, time);
    const ease = 1 - Math.exp(-14 * dt);
    for (const thing of this.moving) {
      if (this.physics.of.has(thing)) {
        this.moving.delete(thing);
        continue;
      }
      thing.position.lerp(thing.goal.position, thing === this.hand && thing.position.distanceTo(thing.goal.position) < 0.06 ? 1 - Math.exp(-26 * dt) : ease);
      thing.quaternion.slerp(thing.goal.quaternion, ease);
      this.show(thing);
    }
    const over = hovered?.prop;
    if (over !== this.lit) {
      if (this.lit?.look === 'inviting') this.dress(this.lit, 'standing');
      for (const room of Object.values(lit)) room.value = -1;
      if (over?.body) this.dress(over, 'inviting');
      else if (over) lit[over.room].value = over.number;
      if (over) glow.value = 0;
      this.lit = over;
    }
    glow.value = THREE.MathUtils.damp(glow.value, over ? 1 : 0, 10, dt);
    for (const { inviting } of this.materials.values()) if (inviting) inviting.emissiveIntensity = glow.value * 0.05;
    this.restockUnseen(dt);
  }
}
