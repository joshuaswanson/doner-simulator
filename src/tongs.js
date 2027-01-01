import * as THREE from 'three';
import { LOAF } from './bread.js';
import { carriedInFront, drawBack } from './inhand.js';
import { lightAt } from './lightvolume.js';
import { bend } from './limp.js';
import { Squeeze } from './squeeze.js';
import { useBakedLight } from './materials.js';
import { CLUMP, bulkOf } from './scraps.js';
import { LENGTH, armGeometry, gripGeometry, hingeParts, profileAt, siliconeMaterial, steelMaterial } from './tongsmodel.js';

const REACH = 1.9;
const REST = { position: new THREE.Vector3(0.62, 0.9225, -1.305), forward: new THREE.Vector3(-1, -0.03, 0) };
const CARRIED = new THREE.Vector3(0.185, -0.205, -0.27);
const CARRIED_FORWARD = new THREE.Vector3(-0.30, 0.10, -1);
const SPREAD = { shut: 0.012, idle: 0.085, wide: 0.27 };
const WAD = { thick: 0.0200, high: 0.033, long: 0.034 };
const SCOOP = { at: LENGTH * 0.95, inside: 0.0100 };
const WAD_MIDDLE = new THREE.Vector3(0, -0.005, -SCOOP.at);
const WAD_REACH = new THREE.Vector3(0, WAD.high, WAD.long);
const CLEAR = { side: 0.0015, edge: 0.0065, tip: 0.0065 };
const RINGS = 140;
const SQUEEZE_SECONDS = 0.7;
const ARRIVED = { still: 0.018, moving: 0.045 };
const LONGEST_REACH_SECONDS = 0.7;
const MOUTH = { point: new THREE.Vector3(0.085, 0.040, 0), forward: new THREE.Vector3(-1, -0.35, -1) };
const ABOVE = { ground: 0.085, water: 0.17, bread: 0.012 };

/** A strip's corners round its own middle. */
function cornersOf(piece) {
  const { geometry } = piece.shape.mesh;
  const corners = geometry.getAttribute('position');
  const [long, wide] = [piece.length / piece.shape.unit, piece.size];
  return geometry.userData.touching.map((i) => new THREE.Vector3(corners.getX(i) * long, corners.getY(i) * wide, corners.getZ(i) * wide));
}

const RING_COUNT = RINGS + 1 + Math.ceil((CLEAR.tip / LENGTH) * RINGS);
const EDGE_RINGS = Math.ceil((CLEAR.edge / LENGTH) * RINGS);
const rings = Array.from({ length: RING_COUNT }, (_, i) => profileAt(Math.min(1, i / RINGS)));
const inner = rings.map(({ half, middle, cupped }, i) => {
  const near = rings.slice(Math.max(0, i - 3), i + 4);
  return {
    narrow: Math.min(...near.map((ring) => ring.half)),
    middle: Math.min(...near.map((ring) => ring.middle)) - CLEAR.side,
    cupped,
    beside: Math.max(...rings.slice(Math.max(0, i - EDGE_RINGS), i + EDGE_RINGS + 1).map((ring) => ring.half)) + CLEAR.edge,
  };
});
const NEAREST = Math.min(...inner.slice(Math.floor(RINGS * 0.6)).map(({ middle, cupped }) => middle - cupped));

/** How far a point in the tongs' space has sunk into the arm on this side, or gone past it. */
function depthInArm({ x, y, z }, side, cos, sin) {
  const across = side * x * cos + z * sin;
  const ring = inner[Math.round(((side * x * sin - z * cos) / LENGTH) * RINGS)];
  if (!ring || across < ring.middle - ring.cupped || Math.abs(y) > ring.beside) return 0;
  const v = Math.min(1, Math.abs(y) / ring.narrow);
  return Math.max(0, across - ring.middle + ring.cupped * v * v);
}

/** Turns -z to `forward`, with the arms opening sideways. */
function pointing(forward, up = new THREE.Vector3(0, 1, 0)) {
  const back = forward.clone().normalize().negate();
  const right = new THREE.Vector3().crossVectors(up, back).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, new THREE.Vector3().crossVectors(back, right), back));
}

const RESTING = pointing(REST.forward);

/** Kitchen tongs that pick clumps of cut meat out of the pan and put them down anywhere. */
export class Tongs {
  constructor({ scene, camera, slicer, scraps, salad, solids, physics, ambience }) {
    Object.assign(this, { camera, slicer, scraps, salad, solids, physics, ambience });
    const steel = steelMaterial();
    const fittings = new THREE.MeshStandardMaterial({ color: 0xb9b9b6, metalness: 1, roughness: 0.22, side: THREE.DoubleSide });
    const grip = siliconeMaterial();
    this.materials = [steel, fittings, grip];
    this.materials.forEach((material) => useBakedLight(material, 'volume'));
    this.carried = carriedInFront(this.materials);
    this.body = new THREE.Group();
    const [armShape, gripShape] = [armGeometry(), gripGeometry()];
    this.arms = [1, -1].map((side) => {
      const arm = new THREE.Group();
      const mirrored = new THREE.Group();
      mirrored.scale.x = side;
      mirrored.add(new THREE.Mesh(armShape, steel), new THREE.Mesh(gripShape, grip));
      arm.add(mirrored);
      this.body.add(arm);
      return { arm, side };
    });
    this.body.add(...hingeParts().map((part) => new THREE.Mesh(part, fittings)));
    this.body.traverse((node) => (node.frustumCulled = false));
    this.body.position.copy(REST.position);
    this.body.quaternion.copy(RESTING);
    scene.add(this.body);

    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.075).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { strength: { value: 0 } },
      vertexShader: 'varying vec2 vAt; void main() { vAt = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
      fragmentShader: 'uniform float strength; varying vec2 vAt; void main() { gl_FragColor = vec4( 0.0, 0.0, 0.0, strength * ( 1.0 - smoothstep( 0.2, 1.0, abs( vAt.y ) ) ) * ( 1.0 - smoothstep( 0.8, 1.0, abs( vAt.x ) ) ) ); }',
    }));
    this.shadow.position.set(REST.position.x - LENGTH / 2, 0.9062, REST.position.z);
    scene.add(this.shadow);

    this.box = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.10));
    this.box.position.set(REST.position.x - LENGTH / 2, 0.925, REST.position.z);
    this.box.updateMatrixWorld();
    this.caster = new THREE.Raycaster();
    this.goal = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
    this.held = false;
    this.clump = [];
    this.squeezing = 0;
    this.task = null;
    this.tossed = [];
    this.spread = SPREAD.shut;
    this.grip = SPREAD.shut;
    this.glow = 0;
    this.sinceLit = 0;
  }

  get tip() {
    return new THREE.Vector3(0, 0, -LENGTH * 0.94).applyQuaternion(this.body.quaternion).add(this.body.position);
  }

  /** What the bin may take: a clump, but not the tongs. */
  get hand() {
    return this.clump.length > 0;
  }

  handOver() {
    const thing = { position: this.tip, goal: { position: new THREE.Vector3() } };
    const from = thing.position.clone();
    const pieces = this.clump.map(({ piece }) => ({ piece, offset: piece.position.clone().sub(from) }));
    this.clump = [];
    const toss = { thing, pieces };
    this.tossed.push(toss);
    return { thing, gone: () => {
      pieces.forEach(({ piece }) => piece.gone || this.scraps.flakes.vanish(piece));
      this.tossed.splice(this.tossed.indexOf(toss), 1);
    } };
  }

  /** Puts the clump into the cut loaf in the other hand. */
  get filling() {
    const { scraps, task, held, clump } = this;
    const loaf = scraps.kitchen.hand;
    if (!held || task || !clump.length || !loaf || !scraps.hasRoom(loaf, this.pieces)) return null;
    return { distance: 0, meat: true, loaf, act: () => this.reach({ loaf, inHand: true, point: loaf.position }) };
  }

  toggle() {
    this.held = !this.held;
    this.task = null;
    if (this.held) this.onTake?.();
    else this.letFall();
    this.ambience.clink(this.body.position, 0.8);
  }

  /** Flings the clump away; the tongs stay in the hand. */
  fling(velocity) {
    this.scraps.fling(this.pieces, velocity);
    this.clump = [];
    this.ambience.clink(this.body.position, 0.4);
  }

  get pieces() {
    return this.clump.map(({ piece }) => piece);
  }

  letFall() {
    this.scraps.release(this.pieces);
    this.clump = [];
  }

  under(ray) {
    this.caster.ray.copy(ray);
    const rest = this.caster.intersectObject(this.box)[0];
    if (rest && !this.loose?.lying && rest.distance < REACH && !this.clump.length) return { distance: rest.distance, tongs: true, puts: this.held, act: () => this.toggle() };
    if (!this.held || this.task || !this.solids.ready) return null;
    return this.clump.length ? this.dropUnder(ray) : this.meatUnder(ray) ?? this.saladUnder(ray);
  }

  saladUnder(ray) {
    const found = this.salad.along(ray, this.solids);
    if (!found || this.physics.hit(ray, found.distance)) return null;
    const { distance, point, tray } = found;
    return { distance, meat: true, act: () => this.reach({ point, grab: true, tray }) };
  }

  meatUnder(ray) {
    const found = this.scraps.flakes.along(ray, REACH);
    if (!found) return null;
    const { piece, distance } = found;
    if (this.scraps.inBread.some((each) => each.piece === piece && each.loaf.carried)) return null;
    const inSink = this.scraps.wet.some((each) => each.basin && each.piece === piece);
    if (!inSink && this.solids.hit(ray, distance - 0.03)) return null;
    if (this.slicer.meatOn(ray)?.distance < distance) return null;
    return { distance, meat: true, act: () => this.reach({ point: piece.position.clone(), grab: true }) };
  }

  dropUnder(ray) {
    if (this.caster.intersectObject(this.bin.box).length) return null;
    const { scraps } = this;
    const { kitchen } = scraps;
    const loaf = kitchen.onBoard;
    if (loaf && scraps.hasRoom(loaf, this.pieces)) {
      const box = this.caster.intersectObject(kitchen.loafBox(loaf.position.clone().setY(loaf.position.y + 0.03)))[0];
      if (box?.distance < REACH) {
        return { distance: box.distance, meat: true, loaf, over: true, act: () => this.reach({ loaf, point: loaf.position.clone().add(MOUTH.point) }) };
      }
    }
    const fixed = this.physics.surface(ray, REACH);
    const onBread = kitchen.loafOn(ray);
    if (onBread && onBread.distance < Math.min(REACH, fixed?.distance ?? Infinity)) {
      const point = onBread.point.clone().setY(onBread.loaf.position.y + LOAF.height + ABOVE.ground);
      return { distance: onBread.distance, meat: true, act: () => this.reach({ point }) };
    }
    const onSpit = this.slicer.meatOn(ray);
    if (onSpit && onSpit.distance < (fixed?.distance ?? Infinity)) return { distance: onSpit.distance, meat: true, act: () => this.reach({ point: ray.at(onSpit.distance - 0.05, new THREE.Vector3()) }) };
    if (!fixed) return null;
    const outwards = fixed.normal.dot(ray.direction) > 0 ? -1 : 1;
    const point = fixed.point.clone();
    if (Math.abs(fixed.normal.y) < 0.7) point.addScaledVector(fixed.normal, outwards * 0.035);
    const water = scraps.pools.some((pool) => scraps.swims(pool, point.x, point.z) && Math.abs(pool.level() - point.y) < 0.2);
    point.y += water ? ABOVE.water : ABOVE.ground;
    return { distance: fixed.distance, meat: true, act: () => this.reach({ point }) };
  }

  reach(task) {
    this.task = { ...task, seconds: 0, done: false, linger: 0.13 };
  }

  /** Tips to the spot, leaning in from where the player stands. */
  lean({ point, loaf, inHand }) {
    const { goal, camera } = this;
    if (inHand) {
      const into = MOUTH.forward.clone().normalize().applyQuaternion(loaf.quaternion);
      goal.quaternion.copy(pointing(into, new THREE.Vector3(0, 1, 0).applyQuaternion(loaf.quaternion)));
      goal.position.copy(MOUTH.point).applyQuaternion(loaf.quaternion).add(loaf.position).addScaledVector(into, -LENGTH * 0.94);
      return;
    }
    const forward = point.clone().sub(camera.position).setY(0).normalize();
    forward.y = loaf ? -0.35 : -1.15;
    goal.quaternion.copy(pointing(forward));
    goal.position.copy(point).addScaledVector(forward.normalize(), -LENGTH * 0.94);
  }

  carry(time) {
    const { goal, camera } = this;
    goal.position.copy(CARRIED);
    goal.position.x *= Math.min(1, camera.aspect * 0.85);
    drawBack(goal.position, this.pull);
    goal.position.y += Math.sin(time * 1.4) * 0.002;
    goal.position.applyMatrix4(camera.matrixWorld);
    goal.quaternion.copy(pointing(CARRIED_FORWARD)).premultiply(camera.quaternion);
  }

  work(dt) {
    const { task } = this;
    task.seconds += dt;
    if (!task.done && this.body.position.distanceTo(this.goal.position) > (task.inHand ? ARRIVED.moving : ARRIVED.still) && task.seconds < LONGEST_REACH_SECONDS) return;
    task.arrived = true;
    if (!task.done) {
      if (!task.grab && this.spread < SPREAD.wide * 0.8) return;
      task.done = true;
      if (task.grab) this.close(task);
      else if (task.loaf) {
        this.scraps.stuff(this.pieces, task.loaf);
        this.clump = [];
      } else this.letFall();
      this.ambience.clink(task.point, 0.35);
    }
    task.linger -= dt;
    if (task.linger < 0) this.task = null;
  }

  close({ point, tray }) {
    const inverse = this.body.quaternion.clone().invert();
    const placed = (piece) => ({
      piece, length: piece.length, limp: piece.shape.limp, flex: piece.flex, corners: cornersOf(piece),
      at: piece.position.clone().sub(this.body.position).applyQuaternion(inverse), facing: inverse.clone().multiply(piece.quaternion),
    });
    const [cos, sin] = [Math.cos(this.spread), Math.sin(this.spread)];
    const reached = new THREE.Vector3();
    const betweenArms = (piece) => {
      const { corners, at, facing } = placed(piece);
      return corners.every((corner) => {
        reached.copy(corner);
        bend(reached, piece.length, piece.flex).applyQuaternion(facing).add(at);
        return !depthInArm(reached, 1, cos, sin) && !depthInArm(reached, -1, cos, sin);
      });
    };
    const taken = tray ? this.salad.serve(tray, point, this.body, WAD_MIDDLE, WAD_REACH) : this.scraps.grab(point, betweenArms);
    this.clump = taken.map(placed);
    const thick = WAD.thick * Math.cbrt(bulkOf(taken) / CLUMP);
    this.grip = Math.max(0.004, (thick - SCOOP.inside) / SCOOP.at);
    this.squeeze = new Squeeze(this.clump, { depthInArm, nearest: NEAREST, centre: WAD_MIDDLE, reach: WAD_REACH });
    this.squeezing = SQUEEZE_SECONDS;
  }

  press(dt) {
    if (this.squeezing <= 0 || !this.clump.length) return;
    this.squeeze.step(dt, this.spread);
    for (let more = Infinity, i = 0; more > 0 && i < 14; i++) this.spread += more = this.squeeze.jam(this.spread) * 1.05;
  }

  carryClump(dt) {
    this.clump = this.clump.filter(({ piece }) => !piece.gone);
    if (!this.clump.length) return;
    const at = new THREE.Vector3();
    const turn = new THREE.Quaternion();
    this.sinceLit += dt;
    const relight = this.sinceLit > 0.15;
    if (relight) this.sinceLit = 0;
    const light = relight && lightAt(this.tip).toArray().map((c) => c * 0.80);
    for (const each of this.clump) {
      at.copy(each.at).applyQuaternion(this.body.quaternion).add(this.body.position);
      turn.copy(each.facing).premultiply(this.body.quaternion);
      this.scraps.flakes.place(each.piece, at, turn, 1, each.flat);
      if (this.squeezing > 0) this.scraps.flakes.flex(each.piece);
      this.scraps.flakes.show(each.piece, this.carried.value > 0);
      if (relight) this.scraps.flakes.relight(each.piece, light, 0.42 + 0.58 * Math.min(1, Math.hypot(each.at.y / WAD.high, (each.at.z + SCOOP.at) / WAD.long)) ** 1.5);
    }
  }

  spreadWanted(hovered) {
    const { task } = this;
    if (task?.grab) return task.done ? this.grip : SPREAD.wide;
    if (task) return task.arrived ? SPREAD.wide : this.grip;
    if (this.clump.length) return this.grip;
    if (!this.held) return SPREAD.shut;
    return hovered?.meat ? SPREAD.wide : SPREAD.idle;
  }

  update(dt, time, hovered) {
    if (this.task?.inHand && !this.task.done && this.scraps.kitchen.hand !== this.task.loaf) this.task = null;
    const { goal, body, task } = this;
    if (task) this.lean(task);
    else if (this.held) this.carry(time);
    else {
      goal.position.copy(REST.position);
      goal.quaternion.copy(RESTING);
    }
    const ease = 1 - Math.exp(-(this.held ? 15 : 9) * dt);
    body.position.lerp(goal.position, ease);
    body.quaternion.slerp(goal.quaternion, ease);
    this.loose?.place(dt);
    if (task) this.work(dt);

    const away = body.position.distanceTo(REST.position);
    this.carried.value = (!task || task.inHand) && !this.loose?.lying && (this.held || away > 0.15) ? 1 : 0;
    const wanted = this.spreadWanted(hovered);
    this.spread = THREE.MathUtils.damp(this.spread, wanted, 22, dt);
    this.press(dt);
    for (const { arm, side } of this.arms) arm.rotation.y = -side * this.spread;
    this.carryClump(dt);
    this.squeezing -= dt;
    for (const { thing, pieces } of this.tossed) {
      thing.position.lerp(thing.goal.position, 1 - Math.exp(-11 * dt));
      for (const { piece, offset } of pieces) if (!piece.gone) this.scraps.flakes.place(piece, thing.position.clone().add(offset), piece.quaternion);
    }
    this.shadow.material.uniforms.strength.value = 0.6 * Math.exp(-away * 40);
    const { filling } = this;
    for (const loaf of this.scraps.kitchen.batch.loaves) loaf.offered = loaf === task?.loaf || loaf === filling?.loaf || (Boolean(hovered?.meat) && loaf === hovered.loaf);
    this.glow = THREE.MathUtils.damp(this.glow, (hovered?.tongs && !this.held) || hovered?.tool === this ? 1 : 0, 10, dt);
    for (const material of this.materials) material.emissive.set(0xffc27a).multiplyScalar(this.glow * 0.045);
  }
}
