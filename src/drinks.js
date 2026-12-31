import * as THREE from 'three';
import { CABINETS } from './fridges.js';
import { carriedInFront, drawBack } from './inhand.js';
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
const MASS = { can: 0.35, bottle: 0.55, cup: 0.27 };
const WIDEST = 0.0375;
const OUT_OF_PLACE = 0.02;
const ABOVE = { ground: 0.012, water: 0.06, floor: 0.10 };
const FLOOR = 0.3;
const UPRIGHT = new THREE.Quaternion();

const spotlight = { value: new THREE.Vector4() };
const spotlightFrom = { value: 0 };
const spotlightTurn = { value: new THREE.Matrix3() };

/** Lets one drink at a time light up under the pointer. */
export function highlightable(material) {
  if (!PARTS.test(material.name)) return material;
  const dress = material.onBeforeCompile;
  const key = material.customProgramCacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    dress.call(material, shader, renderer);
    Object.assign(shader.uniforms, { spotlight, spotlightFrom, spotlightTurn });
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec4 spotlight; uniform float spotlightFrom; uniform mat3 spotlightTurn;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 fromBase = spotlightTurn * ( vWorld - spotlight.xyz );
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

/** The cans, bottles and cups in the fridges: each can be taken out, carried and set down on anything flat. */
export class Drinks {
  constructor({ scene, camera, shop, fridges, solids, physics, ambience, droplets, steam, rightHandBusy, handTaken }) {
    Object.assign(this, { camera, fridges, solids, physics, ambience, droplets, steam, rightHandBusy, handTaken });
    this.opening = [];
    this.hand = null;
    this.aside = 0;
    this.loose = [];
    this.missing = [];
    this.group = new THREE.Group();
    scene.add(this.group);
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
      slot.drink = { kind: name, home: slot, slot, position: slot.base.clone(), quaternion: new THREE.Quaternion() };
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
      kind.solid = this.solidOf(kind);
    }
  }

  solidOf({ height, radius, closure }) {
    const slim = Math.min(radius, WIDEST);
    return {
      cylinder: { radius: slim, height }, mass: MASS[closure.type], sound: 'clink', friction: 0.45, bounce: 0.25, shade: 1,
      bounds: new THREE.Box3(new THREE.Vector3(-slim, 0, -slim), new THREE.Vector3(slim, height, slim)), radius: Math.hypot(slim, height / 2), across: slim, height,
      moved: (drink) => this.adrift(drink),
      lost: (drink) => {
        this.physics.remove(drink);
        this.discard(drink);
      },
      binned: (drink) => {
        this.physics.remove(drink);
        return this.fallingIn(drink);
      },
    };
  }

  kindOf(drink) {
    return this.kinds[drink.kind].solid;
  }

  /** Gives every drink in the fridges its place among the other bodies. */
  enlist() {
    for (const { drink } of this.slots) if (drink) this.physics.add(drink, this.kindOf(drink));
    this.enlisted = true;
  }

  adrift(drink) {
    this.free(drink);
    drink.resting = true;
    if (drink.slot && drink.position.distanceTo(drink.slot.base) > OUT_OF_PLACE) {
      drink.slot.drink = null;
      drink.slot = null;
    }
    this.show(drink);
  }

  show({ body, position, quaternion }) {
    body.position.copy(position);
    body.quaternion.copy(quaternion);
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
    drink.goal = { position: drink.position.clone(), quaternion: drink.quaternion.clone() };
    Object.assign(drink, { route: [], stiffness: 12, resting: true, thrown: false });
    this.group.add(drink.body);
    this.loose.push(drink);
  }

  /** Makes a drink that is back in its own place part of the shop's model again. */
  settleHome(drink) {
    drink.home.parts.forEach(({ mesh, triangles, corners }) => {
      triangles.forEach((t, k) => { for (let i = 0; i < 3; i++) mesh.geometry.index.setX(t * 3 + i, corners[k * 3 + i]); });
      mesh.geometry.index.needsUpdate = true;
    });
    if (drink.body) {
      this.group.remove(drink.body);
      this.loose.splice(this.loose.indexOf(drink), 1);
    }
    drink.position.copy(drink.home.base);
    drink.quaternion.identity();
    Object.assign(drink, { body: null, slot: drink.home, resting: true, thrown: false, opened: false });
    drink.home.drink = drink;
    this.physics.remove(drink, true);
    this.physics.add(drink, this.kindOf(drink));
  }

  dress(drink, look) {
    const { closure, [look]: materials } = this.kinds[drink.kind];
    closure.pieces.forEach(({ material }, i) => (drink.body.children[i].material = materials[material]));
  }

  take(drink) {
    this.physics.remove(drink, Boolean(drink.slot));
    this.free(drink);
    if (drink.slot) {
      drink.route = [drink.position.clone().setZ(DOORWAY).add(new THREE.Vector3(0, 0.012, 0))];
      drink.slot.drink = null;
    }
    Object.assign(drink, { slot: null, resting: false, stiffness: 14 });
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
    return this.fallingIn(this.letGo());
  }

  fallingIn(drink) {
    Object.assign(drink, { thrown: true, resting: false, route: [], stiffness: 12 });
    drink.goal.quaternion.setFromEuler(new THREE.Euler(1.2, 0, 0.3));
    return { thing: drink, gone: () => this.discard(drink) };
  }

  discard(drink) {
    this.group.remove(drink.body);
    this.loose.splice(this.loose.indexOf(drink), 1);
    drink.body = null;
    this.missing.push(drink);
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

  /** The ray as it runs in the drink's own space, upright round its foot. */
  beside(ray, { position, quaternion }) {
    const upright = quaternion.clone().invert();
    return new THREE.Ray(ray.origin.clone().sub(position).applyQuaternion(upright).add(position), ray.direction.clone().applyQuaternion(upright));
  }

  meet(ray, drink) {
    const { origin, direction } = this.beside(ray, drink);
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
    if (this.solids.ready && this.solids.hit(ray, found.distance - 0.01, true)) return null;
    const before = this.physics.hit(ray, found.distance - 0.012);
    if (before && before.thing !== found.drink) return null;
    const drink = found.drink.slot ? this.lane(found.drink.slot).find((slot) => slot.drink).drink : found.drink;
    const { from } = this.kinds[drink.kind].closure;
    const onLid = !drink.slot && !drink.opened && this.beside(ray, drink).at(found.distance, new THREE.Vector3()).y - drink.position.y > from - 0.004;
    return { drink, from: onLid ? from : 0, distance: found.distance, act: () => (onLid ? this.open(drink) : this.take(drink)) };
  }

  /** What is held can be put where the ray leads, and opened by tapping it or when nothing is in reach. */
  holdingUnder(ray) {
    if (this.hand.opened) return this.placeUnder(ray);
    const act = () => this.open(this.hand);
    const distance = this.meet(ray, this.hand);
    return Number.isFinite(distance) ? { distance, act } : this.placeUnder(ray) ?? { distance: WITHIN_NOTHING_ELSE, act };
  }

  placeUnder(ray) {
    if (!this.physics.ready) return null;
    const fixed = this.physics.surface(ray, REACH, this.hand);
    const drink = this.pointed(ray);
    const onDrink = drink && drink.distance < (fixed?.distance ?? Infinity);
    if (!onDrink && !fixed) return null;
    const distance = onDrink ? drink.distance : fixed.distance;
    const point = ray.at(distance, new THREE.Vector3());
    if (INSIDE.containsPoint(point.clone().addScaledVector(ray.direction, 0.004))) return this.slotUnder(point, distance);

    const { radius, height } = this.kinds[this.hand.kind];
    const others = this.loose.flatMap((other) => {
      if (other === this.hand || other.slot || other.thrown) return [];
      const { x, y, z } = other.position;
      const size = this.kinds[other.kind];
      return { x, z, wide: size.radius * 0.7, deep: size.radius * 0.7, low: y, high: y + size.height };
    });
    const at = onDrink ? { point: drink.drink.position, normal: new THREE.Vector3(0, 1, 0) } : fixed;
    const spot = this.solids.spotNear(at, ray, radius, height, others);
    if (spot && this.physics.free(this.kindOf(this.hand), spot.clone().setY(spot.y + 0.003), UPRIGHT)) return { distance, act: () => this.setDown(spot, spot.clone().add(new THREE.Vector3(0, 0.07, 0))) };
    const over = point.clone();
    if (Math.abs(fixed?.normal.y ?? 1) < 0.7) over.addScaledVector(fixed.normal, (fixed.normal.dot(ray.direction) > 0 ? -1 : 1) * (radius + 0.012));
    over.y += this.physics.overWater(point) ? ABOVE.water : point.y < FLOOR ? ABOVE.floor : ABOVE.ground;
    return { distance, drops: true, act: () => this.drop(over) };
  }

  /** Lets go of what is held where it cannot stand. */
  drop(point) {
    const drink = this.setDown(point, point.clone().add(new THREE.Vector3(0, 0.05, 0)));
    drink.dropped = true;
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
    drawBack(goal.position, this.pull);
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
    this.show(drink);
    if (drink === this.hand || drink.thrown || drink.route.length || drink.position.distanceTo(drink.goal.position) > (drink.dropped ? 0.02 : 0.0015)) return;
    drink.resting = true;
    if (drink.slot === drink.home && !drink.opened) {
      this.ambience.clink(drink.position, 1);
      this.settleHome(drink);
      return;
    }
    if (!drink.dropped) {
      drink.position.copy(drink.goal.position);
      this.ambience.clink(drink.position, 1);
    }
    const spin = new THREE.Vector3().randomDirection().multiplyScalar(drink.dropped ? 1.2 : 0);
    drink.dropped = false;
    this.physics.add(drink, this.kindOf(drink), { velocity: new THREE.Vector3(), spin });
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
    if (this.physics.ready && !this.enlisted) this.enlist();
    if (this.hand) this.carry(dt, time);
    for (const drink of [...this.loose]) if (!drink.resting) this.move(drink, dt);
    const lit = hovered?.drink;
    if (lit) {
      if (lit !== this.lit || hovered.from !== spotlightFrom.value) spotlight.value.w = 0;
      spotlightFrom.value = hovered.from;
      const { x, y, z } = lit.position;
      spotlight.value.set(x, y, z, spotlight.value.w);
      spotlightTurn.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(lit.quaternion.clone().invert()));
    }
    this.lit = lit ?? this.lit;
    spotlight.value.w = THREE.MathUtils.damp(spotlight.value.w, lit ? 1 : 0, 10, dt);
    this.opening = this.opening.filter((each) => each.update(dt));
    if (this.missing.length) this.restockUnseen();
  }
}
