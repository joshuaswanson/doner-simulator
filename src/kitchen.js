import * as THREE from 'three';
import { LOAF, LoafBatch } from './bread.js';
import { BreadKnife } from './breadknife.js';
import { drawBack } from './inhand.js';
import { Oven, slotCentre } from './oven.js';
import { directlyOver } from './pointing.js';
import { Steam } from './steam.js';
import { Tumble } from './tumble.js';

const REACH = 1.75;
const SHELF = 1.3468;
const COUNTER_BOARD = 0.9425;
const COLUMNS = [
  { x: 1.80, z: -2.010, y: SHELF, full: 3 },
  { x: 1.80, z: -2.206, y: SHELF, full: 3 },
  { x: 1.80, z: -2.402, y: SHELF, full: 2 },
  { x: 1.95, z: -1.020, y: COUNTER_BOARD, full: 4 },
];
const SPARE = 20;
const LET_GO = { surface: 0.045, water: 0.10, floor: 0.32, side: LOAF.radius + 0.02 };
const DRAGGED = { speed: [0.25, 0.6], astray: 1.6 };
const ORIGIN = new THREE.Vector2();
const FLOOR = 0.3;
const TOSS_REACH = 2.5;
const BOARD = new THREE.Vector3(0.42, 0.9355, -3.70);
const HELD = new THREE.Vector3(0, -0.175, -0.40);
const HELD_ASIDE = new THREE.Vector3(-0.175, -0.155, -0.40);

const HELD_TURN = (() => {
  const x = new THREE.Vector3(0.42, 0.80, 0.20).normalize();
  const y = new THREE.Vector3(-0.40, 0.10, 0.90);
  y.addScaledVector(x, -y.dot(x)).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, new THREE.Vector3().crossVectors(x, y)));
})();

function pickBox(size, centre) {
  const box = new THREE.Mesh(new THREE.BoxGeometry(...size));
  box.position.copy(centre);
  box.updateMatrixWorld();
  return box;
}

/** Everything done with bread: taking it from a pile, toasting it in the oven, and slicing it open on the board. */
export class Kitchen {
  constructor({ scene, camera, model, ovenParts, solids, physics, ambience, rightHandBusy, handTaken }) {
    Object.assign(this, { camera, solids, physics, ambience, rightHandBusy, handTaken });
    this.steam = new Steam(scene);
    this.oven = new Oven(scene, ovenParts, ambience, this.steam);
    this.knife = new BreadKnife(scene, camera, model, ambience);
    const stocked = COLUMNS.reduce((sum, { full }) => sum + full, 0);
    this.batch = new LoafBatch(scene, model, stocked + SPARE);
    this.spare = [...this.batch.loaves];
    this.tumble = new Tumble({ physics, discard: (loaf) => this.discard(loaf), knocked: (loaf) => this.knockedAway(loaf) });
    this.columns = COLUMNS.map((column) => ({
      ...column, loaves: [],
      box: pickBox([0.19, 1, 0.19], new THREE.Vector3(column.x, column.y, column.z)),
    }));
    this.columns.forEach((column) => this.stock(column));
    this.hand = null;
    this.aside = 0;
    this.onBoard = null;
    this.aim = new THREE.Vector2();
    this.cutting = false;
    this.caster = new THREE.Raycaster();
    this.boxes = {
      board: pickBox([0.40, 0.06, 0.40], new THREE.Vector3(0.40, 0.935, -3.70)),
      oven: pickBox([0.51, 0.37, 0.43], new THREE.Vector3(0.304, 1.10, -2.36)),
      loaf: new THREE.Mesh(new THREE.BoxGeometry(0.19, LOAF.height, 0.19)),
    };
    this.frustum = new THREE.Frustum();
    this.shape = new THREE.Mesh(new THREE.CylinderGeometry(LOAF.radius * 0.8, LOAF.radius, LOAF.height, 32));
  }

  stock(column) {
    while (column.loaves.length < column.full && this.spare.length) {
      const loaf = this.spare.pop();
      loaf.renew();
      column.loaves.push(loaf);
      const level = column.loaves.length - 1;
      const lean = () => (Math.random() - 0.5) * 0.008;
      loaf.lay(column.x + lean(), column.y + level * LOAF.spacing, column.z + lean(), Math.random() * Math.PI * 2);
      loaf.settle();
    }
    this.arrange(column);
  }

  /** A loaf that is hit leaves its pile or the board. */
  knockedAway(loaf) {
    if (this.onBoard === loaf) this.onBoard = null;
    const column = this.columns.find(({ loaves }) => loaves.includes(loaf));
    if (!column) return;
    column.loaves.splice(column.loaves.indexOf(loaf), 1);
    this.arrange(column);
  }

  /** Whatever has come to rest in its place can be hit there. */
  settlePlaced() {
    for (const loaf of [...this.columns.flatMap(({ loaves }) => loaves), ...(this.onBoard ? [this.onBoard] : [])]) {
      if (!loaf.route && loaf.position.distanceTo(loaf.goal.position) < 0.001) this.tumble.place(loaf);
    }
  }

  roomFor({ x, y, z }) {
    return !this.physics.ready || this.physics.free(this.tumble.kind, new THREE.Vector3(x, y + 0.003, z), new THREE.Quaternion());
  }

  arrange(column) {
    column.loaves.forEach((loaf, level) => {
      loaf.below = 1;
      loaf.above = level < column.loaves.length - 1 ? 1 : 0;
      loaf.support = level ? null : column.y;
    });
    const height = Math.max(column.loaves.length * LOAF.spacing, 0.03);
    column.box.scale.y = height;
    column.box.position.y = column.y + height / 2;
    column.box.updateMatrixWorld();
  }

  restockUnseen() {
    const empty = this.columns.filter(({ loaves }) => !loaves.length);
    if (!empty.length || this.spare.length < 5) return;
    this.frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
    for (const column of empty) {
      const seen = this.frustum.intersectsSphere(new THREE.Sphere(new THREE.Vector3(column.x, column.y + 0.08, column.z), 0.25));
      if (!seen && this.roomFor(column)) this.stock(column);
    }
  }

  hold(loaf, quietly) {
    this.tumble.take(loaf, quietly);
    this.hand = loaf;
    Object.assign(loaf, { support: null, route: null, above: 0, below: 0, gapeGoal: loaf.slit >= 1 ? 0.44 : 0 });
    this.ambience.pat(loaf.position, 0.6);
  }

  letGo(volume = 1) {
    const loaf = this.hand;
    this.hand = null;
    loaf.stiffness = 11;
    if (volume) this.ambience.pat(loaf.goal.position, volume);
    return loaf;
  }

  /** Pulls a loaf out of a pile; those that lay on it are dragged along a little and fall. */
  pullFrom(column, loaf) {
    const above = column.loaves.splice(column.loaves.indexOf(loaf)).slice(1);
    this.arrange(column);
    this.hold(loaf, !above.length);
    const towards = new THREE.Vector2(this.camera.position.x - column.x, this.camera.position.z - column.z).normalize();
    for (const each of above) this.tumble.drag(each, towards.clone().rotateAround(ORIGIN, (Math.random() - 0.5) * DRAGGED.astray), THREE.MathUtils.lerp(...DRAGGED.speed, Math.random()));
  }

  columnTarget(column, ray) {
    if (!this.hand && !this.handTaken() && column.loaves.length) {
      const loaf = (this.physics.ready && this.loafOn(ray, column.loaves)?.loaf) || column.loaves.at(-1);
      return { loaf, act: () => this.pullFrom(column, loaf) };
    }
    const top = { x: column.x, y: column.y + column.loaves.length * LOAF.spacing, z: column.z };
    if (this.hand?.raw && column.loaves.length < 6 && this.roomFor(top)) {
      return { loaf: column.loaves.at(-1), puts: true, act: () => {
        const loaf = this.letGo();
        column.loaves.push(loaf);
        loaf.lay(column.x, column.y + (column.loaves.length - 1) * LOAF.spacing, column.z, Math.random() * 6);
        this.arrange(column);
      } };
    }
    return null;
  }

  boardTarget() {
    const loaf = this.onBoard;
    if (!loaf) {
      return this.hand && { puts: true, act: () => {
        this.onBoard = this.letGo();
        this.onBoard.lay(BOARD.x, BOARD.y, BOARD.z);
        Object.assign(this.onBoard, { below: 1, gapeGoal: this.onBoard.slit >= 1 ? 0.34 : 0 });
      } };
    }
    const cuttable = this.knife.held && loaf.slit < 1;
    const free = !this.hand && !this.handTaken();
    if (!cuttable && !free) return null;
    return {
      loaf,
      ...(cuttable && { press: (pointer) => { this.aim.copy(pointer); this.cutting = true; } }),
      ...(free && { act: () => { this.onBoard = null; this.hold(loaf); } }),
    };
  }

  ovenTarget(ray) {
    const { oven } = this;
    const toggle = { door: true, act: () => oven.toggle() };
    if (!oven.open) return toggle;
    const pointed = oven.slots.find((slot) => slot.loaf && this.hit(this.loafBox(slotCentre(slot)), ray));
    if (this.hand) {
      const point = this.hit(this.boxes.oven, ray)?.point;
      const slot = point && oven.freeSlot(point);
      return slot ? { door: false, puts: true, act: () => oven.place(this.letGo(), slot) } : toggle;
    }
    if (pointed && !oven.fresh && !this.handTaken()) return { loaf: pointed.loaf, act: () => { const { loaf } = pointed; oven.remove(loaf); this.hold(loaf); } };
    return toggle;
  }

  loafBox(centre) {
    this.boxes.loaf.position.copy(centre);
    this.boxes.loaf.updateMatrixWorld();
    return this.boxes.loaf;
  }

  hit(box, ray) {
    this.caster.ray.copy(ray);
    return this.caster.intersectObject(box)[0];
  }

  fit(loaf) {
    this.shape.quaternion.copy(loaf.quaternion);
    this.shape.position.set(0, LOAF.height / 2, 0).applyQuaternion(loaf.quaternion).add(loaf.position);
    this.shape.updateMatrixWorld();
    return this.shape;
  }

  /** The nearest of these loaves lying in the open along the ray. */
  loafOn(ray, loaves = this.batch.loaves) {
    this.caster.ray.copy(ray);
    let nearest = null;
    for (const loaf of loaves) {
      if (loaf.carried || loaf.inOven) continue;
      const hit = this.caster.intersectObject(this.fit(loaf))[0];
      if (hit && !(nearest?.distance <= hit.distance)) nearest = { loaf, distance: hit.distance, point: hit.point };
    }
    return nearest;
  }

  /** A loaf that was let go somewhere, to be picked up again. */
  strayUnder(ray) {
    if (this.hand || this.handTaken() || !this.solids.ready) return null;
    const found = this.loafOn(ray, this.tumble.lying);
    if (!found || found.distance > TOSS_REACH || this.solids.hit(ray, found.distance - 0.03, true)) return null;
    const before = this.physics.hit(ray, found.distance - 0.03);
    if (before && before.thing !== found.loaf) return null;
    return { loaf: found.loaf, distance: found.distance, act: () => this.hold(found.loaf) };
  }

  /** Wherever the ray leads, the loaf in the hand can be let go there. */
  dropUnder(ray) {
    if (!this.hand || !this.physics.ready) return null;
    const fixed = this.physics.surface(ray, TOSS_REACH);
    const other = this.loafOn(ray);
    const spit = this.physics.spitOn(ray, fixed?.distance ?? TOSS_REACH);
    if (spit && !(other?.distance < spit.distance)) return this.tossing(spit.distance, ray.at(spit.distance - LET_GO.side, new THREE.Vector3()), 0.3);
    const onLoaf = other && other.distance < (fixed?.distance ?? TOSS_REACH);
    if (!onLoaf && !fixed) return null;
    const { distance, point } = onLoaf ? other : fixed;
    const over = point.clone();
    if (onLoaf) over.y = other.loaf.position.y + LOAF.height;
    else if (Math.abs(fixed.normal.y) < 0.7) over.addScaledVector(fixed.normal, (fixed.normal.dot(ray.direction) > 0 ? -1 : 1) * LET_GO.side);
    over.y += this.physics.overWater(over) ? LET_GO.water : over.y < FLOOR ? LET_GO.floor : LET_GO.surface;
    return this.tossing(distance, over, point.y < FLOOR ? 2.5 : 0.3);
  }

  tossing(distance, point, spin) {
    return { distance, drops: true, act: () => this.tumble.drop(this.letGo(0), point, spin) };
  }

  knifeTarget() {
    return { knife: true, puts: this.knife.held, act: () => this.knife.toggle() };
  }

  /** The nearest bread-related thing along the ray, with its distance and what pressing it does. */
  under(ray) {
    const candidates = [
      ...this.columns.map((column) => [column.box, () => this.columnTarget(column, ray)]),
      [this.boxes.board, () => this.boardTarget()],
      [this.boxes.oven, () => this.ovenTarget(ray)],
      [this.oven.doorBox, () => this.ovenTarget(ray)],
      ...(this.knife.loose?.lying ? [] : [[this.knife.box, () => this.knifeTarget()]]),
    ];
    if (this.onBoard) candidates.push([this.loafBox(new THREE.Vector3(BOARD.x, BOARD.y + LOAF.height / 2, BOARD.z)), () => this.boardTarget()]);
    let nearest = null;
    for (const [box, resolve] of candidates) {
      const hit = this.hit(box, ray);
      if (!hit || hit.distance > REACH || (nearest && nearest.distance <= hit.distance)) continue;
      const target = resolve();
      if (target) nearest = { ...target, distance: hit.distance };
    }
    const stray = this.strayUnder(ray);
    if (stray && !(nearest?.distance <= stray.distance)) nearest = stray;
    nearest ??= this.dropUnder(ray);
    if (nearest) nearest.over = this.pointedAt(nearest, ray);
    return nearest;
  }

  pointedAt({ loaf, knife, door }, ray) {
    if (loaf) {
      return directlyOver(this.fit(loaf), ray);
    }
    if (knife) return directlyOver(this.knife.mesh, ray);
    return Boolean(door && this.hit(this.oven.doorBox, ray));
  }

  /** Gives up what is in the hand to be thrown away. */
  handOver() {
    const loaf = this.letGo();
    loaf.goal.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));
    return { thing: loaf, gone: () => this.discard(loaf) };
  }

  discard(loaf) {
    loaf.lay(0, -5, 0);
    loaf.settle();
    this.spare.push(loaf);
  }

  kindOf() {
    return this.tumble.kind;
  }

  release() {
    this.cutting = false;
  }

  update(dt, time, hovered) {
    for (const loaf of this.batch.loaves) {
      loaf.inviting = hovered?.loaf === loaf && hovered.over;
      loaf.carried = loaf === this.hand;
    }
    this.oven.inviting = Boolean(hovered?.door && hovered.over);
    this.knife.inviting = Boolean((hovered?.knife && hovered.over) || hovered?.tool === this.knife);
    this.oven.update(dt, time);

    const loaf = this.cutting && this.onBoard;
    if (loaf) {
      this.caster.setFromCamera(this.aim, this.camera);
      const aimed = this.hit(this.loafBox(new THREE.Vector3(BOARD.x, BOARD.y + LOAF.height / 2, BOARD.z)), this.caster.ray.clone());
      const cut = this.knife.update(dt, time, aimed && loaf.slit < 1 ? loaf : null);
      loaf.goal.position.z = BOARD.z + (cut ? Math.sin(this.knife.phase) * 0.0022 : 0);
      if (loaf.slit >= 1) {
        this.cutting = false;
        loaf.gapeGoal = 0.34;
      } else loaf.gapeGoal = loaf.slit * 0.10;
    } else this.knife.update(dt, time, null);

    if (this.hand) {
      const { goal } = this.hand;
      this.aside = THREE.MathUtils.lerp(this.aside, this.rightHandBusy() ? 1 : 0, 1 - Math.exp(-9 * dt));
      goal.position.lerpVectors(HELD, HELD_ASIDE, this.aside);
      goal.position.x *= Math.min(1, this.camera.aspect * 0.80);
      drawBack(goal.position, this.pull);
      goal.position.y += Math.sin(time * 1.4 + 1) * 0.002;
      goal.position.applyMatrix4(this.camera.matrixWorld);
      goal.quaternion.copy(HELD_TURN).premultiply(this.camera.quaternion);
      const far = this.hand.position.distanceTo(goal.position);
      this.hand.stiffness = THREE.MathUtils.lerp(this.hand.stiffness, far < 0.05 ? 26 : 12, 1 - Math.exp(-6 * dt));
    }

    for (const hot of this.batch.loaves) {
      if (hot.heat > 0.05 && !this.oven.loaves.includes(hot) && Math.random() < dt * 7 * hot.heat) {
        const from = new THREE.Vector3((Math.random() - 0.5) * 0.12, 0.03, (Math.random() - 0.5) * 0.12).applyQuaternion(hot.quaternion).add(hot.position);
        this.steam.release(from, THREE.MathUtils.smoothstep(hot.toast, 1.6, 2.6) * 0.8, 0.020);
      }
    }
    this.tumble.update();
    this.batch.update(dt);
    this.settlePlaced();
    this.steam.update(dt, time);
    this.restockUnseen();
  }
}
