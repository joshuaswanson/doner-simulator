import * as THREE from 'three';
import { CABINETS } from './fridges.js';
import { carriedInFront } from './inhand.js';
import { useBakedLight } from './materials.js';
import { closureOf, OpeningDrink } from './opening.js';
import { eachTriangle, hideTriangles } from './split.js';

const REACH = 2.0;
const PARTS = /^(can_|bottle_|label_(wasser|spezi)|nazar_blue$|yellow$|tin$)/;
const KIND = /^(can_(?!metal)|label_)/;
const SHELVES = { first: 0.187, apart: 0.305, count: 5 };
const ROWS = { front: -6.81, apart: 0.076, count: 3 };
const LANES = { first: 0.080, apart: 0.077, count: 8 };
const INSIDE = new THREE.Box3(new THREE.Vector3(2.98, 0.16, -7.36), new THREE.Vector3(4.46, 1.70, -6.72));
const DOORWAY = -6.60;
const HELD = new THREE.Vector3(0.015, -0.225, -0.40);
const HELD_ASIDE = new THREE.Vector3(-0.17, -0.215, -0.40);
const HELD_TURN = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.16, 0.10, -0.05));
const LOOK_AGAIN_SECONDS = 0.07;
const CARRIED_LOW = 0.30;
const WITHIN_NOTHING_ELSE = 50;

const spotlight = { value: new THREE.Vector4() };
const spotlightFrom = { value: 0 };

/** Lets one drink at a time light up under the pointer. */
export function highlightable(material) {
  if (!PARTS.test(material.name)) return material;
  const dress = material.onBeforeCompile;
  const key = material.customProgramCacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    dress.call(material, shader, renderer);
    Object.assign(shader.uniforms, { spotlight, spotlightFrom });
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec4 spotlight; uniform float spotlightFrom;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 fromBase = vWorld - spotlight.xyz;
        if ( length( fromBase.xz ) < 0.0385 && fromBase.y > spotlightFrom - 0.004 && fromBase.y < 0.24 ) totalEmissiveRadiance += vec3( 1.0, 0.50, 0.14 ) * spotlight.w * 0.07;`);
  };
  material.customProgramCacheKey = () => `${key.call(material)}-spotlit`;
  return material;
}

function slotAt(x, y, z) {
  const cabinet = CABINETS.findLastIndex((each) => x > each.x);
  const near = (value, { count }) => THREE.MathUtils.clamp(Math.round(value), 0, count - 1);
  const lane = near((x - CABINETS[Math.max(cabinet, 0)].x - LANES.first) / LANES.apart, LANES);
  const shelf = near(Math.floor((y - SHELVES.first + 0.01) / SHELVES.apart), SHELVES);
  return { cabinet: Math.max(cabinet, 0), shelf, lane, row: near((ROWS.front - z) / ROWS.apart, ROWS) };
}

const numberOf = ({ cabinet, shelf, lane, row }) => ((cabinet * SHELVES.count + shelf) * LANES.count + lane) * ROWS.count + row;

/** One drink's triangles out of a merged mesh, moved to stand on the origin. */
function cutOut({ mesh, triangles }, base) {
  const source = mesh.geometry;
  const corners = [...new Set(triangles.flatMap((t) => [0, 1, 2].map((i) => source.index.getX(t * 3 + i))))];
  const renumbered = new Map(corners.map((corner, i) => [corner, i]));
  const geometry = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'uv']) {
    const attribute = source.getAttribute(name);
    if (!attribute) continue;
    const values = new Float32Array(corners.length * attribute.itemSize);
    corners.forEach((corner, i) => { for (let k = 0; k < attribute.itemSize; k++) values[i * attribute.itemSize + k] = attribute.getComponent(corner, k); });
    geometry.setAttribute(name, new THREE.BufferAttribute(values, attribute.itemSize));
  }
  geometry.setIndex(triangles.flatMap((t) => [0, 1, 2].map((i) => renumbered.get(source.index.getX(t * 3 + i)))));
  return geometry.applyMatrix4(mesh.matrixWorld).translate(-base.x, -base.y, -base.z);
}

/** How far a label is turned away from facing the front, read from where its print begins. */
function turnOf(shape) {
  const position = shape.getAttribute('position');
  const uv = shape.getAttribute('uv');
  const [forwards, backwards] = [1, -1].map((way) => {
    const sum = new THREE.Vector2();
    for (let i = 0; i < position.count; i++) {
      const angle = Math.atan2(-position.getZ(i), position.getX(i)) - way * uv.getX(i) * Math.PI * 2;
      sum.add(new THREE.Vector2(Math.cos(angle), Math.sin(angle)));
    }
    return sum.divideScalar(position.count);
  });
  const best = forwards.length() > backwards.length() ? forwards : backwards;
  return best.length() > 0.8 ? best.angle() - Math.PI : 0;
}

const shadowShader = {
  vertexShader: 'varying vec2 vAt; void main() { vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
  fragmentShader: 'varying vec2 vAt; void main() { gl_FragColor = vec4( 0.0, 0.0, 0.0, 0.72 * ( 1.0 - smoothstep( 0.45, 1.0, length( vAt ) ) ) ); }',
};

/** The cans, bottles and cups in the fridges: each can be taken out, carried and set down on anything flat. */
export class Drinks {
  constructor({ scene, camera, shop, fridges, solids, player, ambience, droplets, steam, rightHandBusy, handTaken }) {
    Object.assign(this, { camera, fridges, solids, player, ambience, droplets, steam, rightHandBusy, handTaken });
    this.opening = [];
    this.hand = null;
    this.aside = 0;
    this.loose = [];
    this.missing = [];
    this.group = new THREE.Group();
    scene.add(this.group);
    this.shadowMaterial = new THREE.ShaderMaterial({ ...shadowShader, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    this.shadowShape = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.frustum = new THREE.Frustum();
    this.cylinderHit = new THREE.Vector3();
    this.looked = { at: -1, ray: new THREE.Ray(), target: null };
    this.clock = 0;
    this.stockFrom(shop);
  }

  stockFrom(shop) {
    this.slots = [];
    for (let i = 0; i < CABINETS.length * SHELVES.count * LANES.count * ROWS.count; i++) {
      const row = i % ROWS.count;
      const lane = Math.floor(i / ROWS.count) % LANES.count;
      const shelf = Math.floor(i / ROWS.count / LANES.count) % SHELVES.count;
      const cabinet = Math.floor(i / ROWS.count / LANES.count / SHELVES.count);
      const base = new THREE.Vector3(CABINETS[cabinet].x + LANES.first + lane * LANES.apart, SHELVES.first + shelf * SHELVES.apart, ROWS.front - row * ROWS.apart);
      this.slots.push({ i, row, lane, shelf, cabinet, base, parts: [], drink: null });
    }
    const middle = new THREE.Vector3();
    shop.traverse((mesh) => {
      if (!mesh.isMesh || !PARTS.test(mesh.material.name) || !mesh.geometry.getAttribute('baked')) return;
      const owned = new Uint8Array(mesh.geometry.index.count / 3);
      eachTriangle(mesh, (triangle, a, b, c) => {
        middle.copy(a).add(b).add(c).divideScalar(3);
        if (!INSIDE.containsPoint(middle)) return;
        owned[triangle] = 1;
        const { parts } = this.slots[numberOf(slotAt(middle.x, middle.y, middle.z))];
        if (parts.at(-1)?.mesh !== mesh) parts.push({ mesh, triangles: [] });
        parts.at(-1).triangles.push(triangle);
      });
      this.solids.ignored.set(mesh, owned);
    });
    const detail = ({ parts }) => parts.reduce((sum, { triangles }) => sum + triangles.length, 0);
    this.kinds = {};
    for (const slot of this.slots) {
      const name = slot.parts.map(({ mesh }) => mesh.material.name).find((each) => KIND.test(each));
      if (!name) continue;
      slot.drink = { kind: name, home: slot, slot, position: slot.base };
      if (!this.kinds[name] || detail(slot) > detail(this.kinds[name].model)) this.kinds[name] = { model: slot };
      slot.parts.forEach((part) => (part.corners = part.triangles.flatMap((t) => [0, 1, 2].map((i) => part.mesh.geometry.index.getX(t * 3 + i)))));
    }
    for (const [name, kind] of Object.entries(this.kinds)) {
      const { parts, base } = kind.model;
      kind.shapes = parts.map((part) => cutOut(part, base));
      const turn = turnOf(kind.shapes[parts.findIndex(({ mesh }) => KIND.test(mesh.material.name))]);
      kind.shapes.forEach((shape) => shape.rotateY(-turn));
      kind.closure = closureOf(name, kind.shapes, parts.map(({ mesh }) => mesh.material.name));
      const lit = () => [...parts.map(({ mesh }) => mesh.material.clone()), ...kind.closure.extraMaterials()].map((material) => highlightable(useBakedLight(material, 'volume')));
      kind.standing = lit();
      kind.carried = lit();
      carriedInFront(kind.carried).value = 1;
      const bounds = new THREE.Box3();
      for (const shape of kind.shapes) {
        shape.computeBoundingBox();
        bounds.union(shape.boundingBox);
      }
      kind.height = bounds.max.y;
      kind.radius = Math.max(bounds.max.x, bounds.max.z, -bounds.min.x, -bounds.min.z);
    }
  }

  /** Turns a drink that is still part of the shop's model into one that can move. */
  free(drink) {
    if (drink.body) return;
    drink.home.parts.forEach(({ mesh, triangles }) => hideTriangles(mesh, triangles));
    const { closure, standing } = this.kinds[drink.kind];
    drink.body = new THREE.Group();
    for (const { shape, material, hidden, height = 0 } of closure.pieces) {
      const mesh = new THREE.Mesh(shape, standing[material]);
      mesh.visible = !hidden;
      mesh.position.y = height;
      drink.body.add(mesh);
    }
    drink.shadow = new THREE.Mesh(this.shadowShape, this.shadowMaterial);
    drink.position = drink.home.base.clone();
    drink.quaternion = new THREE.Quaternion();
    drink.goal = { position: drink.position.clone(), quaternion: new THREE.Quaternion() };
    Object.assign(drink, { route: [], support: drink.position.y, stiffness: 12, resting: true, thrown: false });
    this.group.add(drink.body, drink.shadow);
    this.loose.push(drink);
  }

  /** Makes a drink that is back in its own place part of the shop's model again. */
  settleHome(drink) {
    drink.home.parts.forEach(({ mesh, triangles, corners }) => {
      triangles.forEach((t, k) => { for (let i = 0; i < 3; i++) mesh.geometry.index.setX(t * 3 + i, corners[k * 3 + i]); });
      mesh.geometry.index.needsUpdate = true;
    });
    if (drink.body) {
      this.group.remove(drink.body, drink.shadow);
      this.loose.splice(this.loose.indexOf(drink), 1);
    }
    Object.assign(drink, { body: null, shadow: null, position: drink.home.base, slot: drink.home, resting: true, thrown: false, opened: false });
    drink.home.drink = drink;
  }

  dress(drink, look) {
    const { closure, [look]: materials } = this.kinds[drink.kind];
    closure.pieces.forEach(({ material }, i) => (drink.body.children[i].material = materials[material]));
  }

  take(drink) {
    this.free(drink);
    this.unblock(drink);
    if (drink.slot) {
      drink.route = [drink.position.clone().setZ(DOORWAY).add(new THREE.Vector3(0, 0.012, 0))];
      drink.slot.drink = null;
    }
    Object.assign(drink, { slot: null, support: null, resting: false, stiffness: 14 });
    this.dress(drink, 'carried');
    this.hand = drink;
    this.looked.at = -1;
    this.ambience.clink(drink.position, 0.5);
  }

  open(drink) {
    drink.opened = true;
    this.looked.at = -1;
    this.opening.push(new OpeningDrink({ drink, kind: this.kinds[drink.kind], scene: this.group, solids: this.solids, camera: this.camera, droplets: this.droplets, steam: this.steam, ambience: this.ambience }));
  }

  letGo() {
    const drink = this.hand;
    this.hand = null;
    this.looked.at = -1;
    drink.stiffness = 12;
    this.dress(drink, 'standing');
    return drink;
  }

  setDown(position, route) {
    const drink = this.letGo();
    drink.route = [route];
    drink.support = position.y;
    drink.goal.position.copy(position);
    const facing = Math.atan2(this.camera.position.x - position.x, this.camera.position.z - position.z);
    drink.goal.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), facing);
    return drink;
  }

  putBack(slot) {
    const drink = this.setDown(slot.base, slot.base.clone().setZ(DOORWAY).add(new THREE.Vector3(0, 0.012, 0)));
    drink.goal.quaternion.identity();
    drink.slot = slot;
    slot.drink = drink;
  }

  /** Gives up what is in the hand to be thrown away. */
  handOver() {
    const drink = this.letGo();
    drink.thrown = true;
    drink.goal.quaternion.setFromEuler(new THREE.Euler(1.2, 0, 0.3));
    return { thing: drink, gone: () => {
      this.group.remove(drink.body, drink.shadow);
      this.loose.splice(this.loose.indexOf(drink), 1);
      drink.body = null;
      this.missing.push(drink);
    } };
  }

  /** Keeps feet out of a drink that stands on the floor. */
  block(drink) {
    if (drink.support > 0.3 || drink.slot) return;
    drink.barrier = { x: drink.goal.position.x, z: drink.goal.position.z, dx: 1, dz: 0, length: 0, thickness: this.kinds[drink.kind].radius };
    this.player.barriers.push(drink.barrier);
  }

  unblock(drink) {
    if (!drink.barrier) return;
    this.player.barriers.splice(this.player.barriers.indexOf(drink.barrier), 1);
    drink.barrier = null;
  }

  lane(slot) {
    const first = slot.i - slot.row;
    return this.slots.slice(first, first + ROWS.count);
  }

  reachable(slot) {
    return !this.fridges.doors[slot.cabinet].shut;
  }

  /** Every drink within reach that is not in the hand or on its way into the bin. */
  standing() {
    return [...this.slots.flatMap((slot) => (slot.drink && this.reachable(slot) ? [slot.drink] : [])), ...this.loose.filter((drink) => !drink.slot && !drink.thrown && drink !== this.hand)];
  }

  /** The nearest drink along the ray with its distance. */
  pointed(ray) {
    let nearest = null;
    for (const drink of this.standing()) {
      const distance = this.meet(ray, drink);
      if (distance < (nearest?.distance ?? REACH)) nearest = { drink, distance };
    }
    return nearest;
  }

  meet({ origin, direction }, drink) {
    const { radius, height } = this.kinds[drink.kind];
    const [x, y, z] = [origin.x - drink.position.x, origin.y - drink.position.y, origin.z - drink.position.z];
    const a = direction.x ** 2 + direction.z ** 2;
    const b = x * direction.x + z * direction.z;
    const inside = b * b - a * (x * x + z * z - radius * radius);
    if (inside > 0) {
      const side = (-b - Math.sqrt(inside)) / a;
      const level = y + direction.y * side;
      if (side > 0 && level > 0 && level < height) return side;
    }
    const lid = (height - y) / direction.y;
    return lid > 0 && Math.hypot(x + direction.x * lid, z + direction.z * lid) < radius ? lid : Infinity;
  }

  under(ray) {
    const { looked } = this;
    const same = looked.ray.origin.distanceToSquared(ray.origin) < 1e-8 && looked.ray.direction.distanceToSquared(ray.direction) < 1e-8;
    if (looked.at >= 0 && (same ? this.clock - looked.at < 0.5 : this.hand && this.clock - looked.at < LOOK_AGAIN_SECONDS && looked.ray.direction.dot(ray.direction) > 0.99999)) return looked.target;
    looked.target = this.hand ? this.holdingUnder(ray) : this.drinkUnder(ray);
    looked.ray.copy(ray);
    looked.at = this.clock;
    return looked.target;
  }

  drinkUnder(ray) {
    const found = this.handTaken() ? null : this.pointed(ray);
    if (!found) return null;
    if (this.solids.ready && this.solids.hit(ray, found.distance - 0.01)) return null;
    const drink = found.drink.slot ? this.lane(found.drink.slot).find((slot) => slot.drink).drink : found.drink;
    const { from } = this.kinds[drink.kind].closure;
    const onLid = !drink.slot && !drink.opened && ray.origin.y + ray.direction.y * found.distance - drink.position.y > from - 0.004;
    return { drink, from: onLid ? from : 0, distance: found.distance, act: () => (onLid ? this.open(drink) : this.take(drink)) };
  }

  /** What is held can be put where the ray leads, and opened by tapping it or when nothing is in reach. */
  holdingUnder(ray) {
    if (this.hand.opened) return this.placeUnder(ray);
    const act = () => this.open(this.hand);
    const upright = this.hand.quaternion.clone().invert();
    const seen = new THREE.Ray(ray.origin.clone().sub(this.hand.position).applyQuaternion(upright).add(this.hand.position), ray.direction.clone().applyQuaternion(upright));
    const distance = this.meet(seen, this.hand);
    return Number.isFinite(distance) ? { distance, act } : this.placeUnder(ray) ?? { distance: WITHIN_NOTHING_ELSE, act };
  }

  placeUnder(ray) {
    if (!this.solids.ready) return null;
    const fixed = this.solids.hit(ray, REACH);
    const drink = this.pointed(ray);
    const onDrink = drink && drink.distance < (fixed?.distance ?? Infinity);
    if (!onDrink && !fixed) return null;
    const distance = onDrink ? drink.distance : fixed.distance;
    const point = ray.at(distance, new THREE.Vector3());
    if (INSIDE.containsPoint(point.clone().addScaledVector(ray.direction, 0.004))) return this.slotUnder(point, distance);

    const { radius, height } = this.kinds[this.hand.kind];
    const others = this.loose.flatMap((other) => {
      if (other === this.hand || other.slot || other.thrown) return [];
      const { x, y, z } = other.goal.position;
      const size = this.kinds[other.kind];
      return { x, z, wide: size.radius * 0.7, deep: size.radius * 0.7, low: y, high: y + size.height };
    });
    const at = onDrink ? { point: drink.drink.position, normal: new THREE.Vector3(0, 1, 0) } : fixed;
    const spot = this.solids.spotNear(at, ray, radius, height, others);
    return spot && { distance, act: () => this.setDown(spot, spot.clone().add(new THREE.Vector3(0, 0.07, 0))) };
  }

  /** The free place nearest to where the shelf is pointed at that can be reached from the front. */
  slotUnder(point, distance) {
    const aimed = slotAt(point.x, point.y, point.z);
    const first = numberOf({ ...aimed, lane: 0, row: 0 });
    if (!this.reachable(this.slots[first])) return null;
    const open = this.slots.slice(first, first + LANES.count * ROWS.count).filter((slot) => slot.row === 0).flatMap((front) => {
      const taken = this.lane(front).findIndex((slot) => slot.drink);
      return taken === 0 ? [] : [this.slots[front.i + (taken < 0 ? ROWS.count : taken) - 1]];
    });
    const slot = open.sort((a, b) => Math.abs(a.base.x - point.x) - Math.abs(b.base.x - point.x))[0];
    return slot ? { distance, act: () => this.putBack(slot) } : null;
  }

  carry(dt, time) {
    const { goal } = this.hand;
    this.aside = THREE.MathUtils.damp(this.aside, this.rightHandBusy() ? 1 : 0, 9, dt);
    const { height } = this.kinds[this.hand.kind];
    goal.position.lerpVectors(HELD, HELD_ASIDE, this.aside);
    goal.position.x *= Math.min(1, this.camera.aspect * 0.80);
    goal.position.y += Math.sin(time * 1.4 + 1) * 0.002 - Math.max(0, height - 0.12) * CARRIED_LOW;
    goal.position.applyMatrix4(this.camera.matrixWorld);
    goal.quaternion.copy(HELD_TURN).premultiply(this.camera.quaternion);
    if (!this.hand.route.length) this.hand.stiffness = THREE.MathUtils.damp(this.hand.stiffness, this.hand.position.distanceTo(goal.position) < 0.05 ? 26 : 12, 6, dt);
  }

  move(drink, dt) {
    const next = drink.route[0] ?? drink.goal.position;
    const ease = 1 - Math.exp(-drink.stiffness * dt);
    drink.position.lerp(next, ease);
    drink.quaternion.slerp(drink.goal.quaternion, ease);
    if (drink.route.length && drink.position.distanceTo(next) < 0.025) drink.route.shift();
    drink.body.position.copy(drink.position);
    drink.body.quaternion.copy(drink.quaternion);
    const drop = drink.support === null || drink.thrown ? 1 : drink.position.y - drink.support;
    drink.shadow.visible = drop < 0.03;
    if (drink.shadow.visible) {
      drink.shadow.position.copy(drink.position).setY(drink.support + 0.0012);
      drink.shadow.scale.setScalar(this.kinds[drink.kind].radius * 1.55);
    }
    if (drink.resting || drink === this.hand || drink.thrown || drink.route.length || drink.position.distanceTo(drink.goal.position) > 0.0015) return;
    drink.resting = true;
    drink.position.copy(drink.goal.position);
    this.ambience.clink(drink.position, 1);
    this.block(drink);
    if (drink.slot === drink.home && !drink.opened) this.settleHome(drink);
  }

  restockUnseen() {
    const drink = this.missing.find(({ home }) => !home.drink);
    if (!drink) return;
    this.frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
    if (this.frustum.intersectsBox(INSIDE)) return;
    this.missing.splice(this.missing.indexOf(drink), 1);
    this.settleHome(drink);
  }

  update(dt, time, hovered) {
    this.clock += dt;
    if (this.hand) this.carry(dt, time);
    for (const drink of [...this.loose]) if (!drink.resting) this.move(drink, dt);
    const lit = hovered?.drink;
    if (lit) {
      if (lit !== this.lit || hovered.from !== spotlightFrom.value) spotlight.value.w = 0;
      spotlightFrom.value = hovered.from;
      const { x, y, z } = lit.position;
      spotlight.value.set(x, y, z, spotlight.value.w);
    }
    this.lit = lit ?? this.lit;
    spotlight.value.w = THREE.MathUtils.damp(spotlight.value.w, lit ? 1 : 0, 10, dt);
    this.opening = this.opening.filter((each) => each.update(dt));
    if (this.missing.length) this.restockUnseen();
  }
}
