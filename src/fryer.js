import * as THREE from 'three';
import { Liquid, lightNear } from './liquid.js';
import { probes, shopConstants, useBakedLight } from './materials.js';
import { split } from './split.js';

const MIDDLE = 0.395;
const SURFACE = 0.9355;
const SIZE = new THREE.Vector2(0.452, 0.222);
const DEPTH = 0.10;
const REACH = 1.9;
const APART = 0.29;
const LIFT = 0.168;
const RAISED = { z: -3.195, low: 1.034, high: 1.215 };
const LOWERED = { z: -2.905, low: 0.864, high: 1.047 };
const SECONDS_TO_GOLDEN = 24;
const GOLDEN = [0.85, 1.35];
const BURNT = 2.2;
const DRIPPING_SECONDS = 6;
const FRESH_FRIES_AFTER = 60;
const LOOKS = [[0, new THREE.Color(1.30, 2.05, 3.6)], [1, new THREE.Color(1, 1, 1)], [1.5, new THREE.Color(0.55, 0.40, 0.34)], [BURNT, new THREE.Color(0.13, 0.09, 0.10)]];
const WAITING = new THREE.Color(1.0, 0.16, 0.01);
const READY = new THREE.Color(0.05, 1.0, 0.16);
const smooth = THREE.MathUtils.smoothstep;

function within({ z, low, high }, from, to) {
  const inside = (p) => p.x > from && p.x < to && p.y > low && p.y < high && Math.abs(p.z - z) < 0.105;
  return (a, b, c) => inside(a) && inside(b) && inside(c);
}

/** Two wells of hot oil, each with a basket of fries that can be let down into it and lifted out. */
export class Fryer {
  constructor({ shop, smallProps, camera, ambience, steam, droplets }) {
    Object.assign(this, { camera, ambience, steam, droplets });
    this.caster = new THREE.Raycaster();
    this.frustum = new THREE.Frustum();
    const model = this.takeApart(shop);
    this.wells = [LOWERED, RAISED].map((place) => this.fill(place, model, shop, smallProps));
  }

  takeApart(shop) {
    const meshes = [];
    shop.traverse((node) => node.isMesh && meshes.push(node));
    const model = { wires: [], fries: [], afloat: [], lamps: new Map() };
    for (const mesh of meshes) {
      const { name, lightMap } = mesh.material;
      if (lightMap && (name === 'chrome' || name === 'black')) {
        const part = split(mesh, within(RAISED, 0.19, 0.80));
        if (part) model.wires.push(part);
        split(mesh, within(LOWERED, 0.19, 0.80));
      } else if (mesh.geometry.getAttribute('baked')) {
        const fries = split(mesh, within(RAISED, 0.15, 0.56));
        if (fries) model.fries.push(fries);
        const afloat = split(mesh, within(LOWERED, 0.15, 0.56));
        if (afloat) model.afloat.push(afloat);
      } else if (name === 'indicator') {
        for (const place of [RAISED, LOWERED]) model.lamps.set(place, split(mesh, (a) => a.x > 0.13 && a.x < 0.15 && a.y > 1.07 && a.y < 1.09 && Math.abs(a.z - place.z) < 0.08));
      }
    }
    const steel = model.wires.map(({ material }) => useBakedLight(Object.assign(material.clone(), { lightMap: null }), 'volume'));
    model.wires.forEach((part, i) => (part.material = steel[i]));
    return model;
  }

  fill(place, model, shop, smallProps) {
    const lowered = place === LOWERED;
    const position = new THREE.Vector3(MIDDLE, SURFACE, place.z);
    const liquid = new Liquid({
      shape: 'tank', position, extent: SIZE, surroundings: probes.staffSharp, room: { ...shopConstants, probeCustomer: shopConstants.probeStaff },
      light: lightNear(smallProps, new THREE.Vector3(0.35, 1.07, -3.195), 0.16).multiplyScalar(1.15),
      bend: 1.47, absorb: new THREE.Vector3(0.7, 3.3, 17), body: new THREE.Vector3(0.42, 0.20, 0.035), cloudy: 1.7, speed: 0.2, damping: 3.2,
      shapeUniforms: { tank: { value: new THREE.Vector3(SIZE.x / 2, DEPTH, SIZE.y / 2) } },
    });
    liquid.uniforms.frying.value.set(0, 0, 0.35 - MIDDLE, 0);
    shop.add(liquid.mesh);

    const basket = new THREE.Group();
    const afloat = new THREE.Group();
    basket.position.z = place.z - RAISED.z;
    afloat.position.z = place.z - LOWERED.z;
    const potato = [];
    const copy = (part, group, material = part.material) => {
      const mesh = new THREE.Mesh(part.geometry, material);
      mesh.applyMatrix4(part.matrix);
      mesh.frustumCulled = false;
      group.add(mesh);
    };
    for (const part of model.wires) copy(part, basket);
    for (const [parts, group] of [[model.fries, basket], [model.afloat, afloat]]) {
      for (const part of parts) {
        const material = useBakedLight(part.material.clone(), 'vertex');
        potato.push(material);
        copy(part, group, material);
      }
    }
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.12, 0.19).translate(0.35, 1.09, RAISED.z));
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.05).translate(0.65, 1.175, RAISED.z));
    for (const box of [body, handle]) {
      box.visible = false;
      basket.add(box);
    }
    shop.add(basket, afloat);

    const lamp = model.lamps.get(place);
    lamp.material = new THREE.MeshBasicMaterial();
    shop.add(lamp);
    return {
      place, liquid, basket, afloat, potato, lamp, boxes: [body, handle], lowered, height: lowered ? -LIFT : 0, speed: 0,
      doneness: lowered ? 1 : 0, tended: false, boil: lowered ? 1 : 0, dripping: 0, unseen: 0, ready: false,
    };
  }

  get pools() {
    return this.wells.map(({ liquid, place }) => ({
      hot: true, middle: new THREE.Vector2(MIDDLE, place.z), half: new THREE.Vector2(SIZE.x / 2, SIZE.y / 2), square: true,
      level: () => SURFACE, whirl: () => 0, poke: (point) => liquid.poke(point, 0.0010, 0.05),
    }));
  }

  under(ray) {
    this.caster.ray.copy(ray);
    return this.wells.flatMap((well) => {
      const hit = this.caster.intersectObjects(well.boxes)[0];
      return hit && hit.distance < REACH ? { distance: hit.distance, swings: true, act: () => this.toggle(well) } : [];
    }).sort((a, b) => a.distance - b.distance)[0] ?? null;
  }

  toggle(well) {
    well.lowered = !well.lowered;
    well.tended = true;
    well.dripping = well.lowered ? 0 : DRIPPING_SECONDS;
    this.ambience.clink(well.liquid.mesh.position, 0.6);
  }

  move(well, dt) {
    const before = well.height;
    well.speed += (((well.lowered ? -LIFT : 0) - well.height) * 60 - well.speed * 13) * dt;
    well.height += well.speed * dt;
    const under = -LIFT * 0.55;
    if (before > under && well.height <= under) {
      this.ambience.sizzle(well.liquid.mesh.position);
      for (let i = 0; i < 5; i++) well.liquid.pokeAnywhere(0.0009, 0.05);
    }
    well.basket.position.y = well.height;
    well.afloat.visible = well.height < -LIFT * 0.93;
  }

  drip(well, dt) {
    well.dripping -= dt;
    if (Math.random() > dt * 26 * (well.dripping / DRIPPING_SECONDS) ** 2) return;
    const from = new THREE.Vector3(0.21 + Math.random() * 0.28, 1.037 + well.height, well.place.z + (Math.random() - 0.5) * 0.16);
    if (from.y < SURFACE + 0.02) return;
    this.droplets.throw(from, new THREE.Vector3(), { colour: 0xc87a1e, size: 0.0019, floor: SURFACE, landed: (at) => well.liquid.poke(at, 0.0005, 0.03) });
  }

  cook(well, dt) {
    if (well.lowered && well.height < -LIFT * 0.6 && (well.tended || well.doneness < 1)) well.doneness = Math.min(BURNT, well.doneness + dt / SECONDS_TO_GOLDEN);
    const next = Math.max(1, LOOKS.findIndex(([at]) => at >= well.doneness));
    const [[from, a], [to, b]] = [LOOKS[next - 1], LOOKS[next]];
    for (const { color } of well.potato) color.lerpColors(a, b, (well.doneness - from) / (to - from));
    const ready = well.lowered && well.tended && well.doneness > GOLDEN[0] && well.doneness < GOLDEN[1];
    if (ready && !well.ready) this.ambience.ding(well.lamp.position.clone().set(0.142, 1.08, well.place.z));
    well.ready = ready;
    well.lamp.material.color.copy(ready ? READY : WAITING).multiplyScalar(4);
  }

  refillUnseen(well, dt) {
    if (well.lowered || well.doneness === 0) return void (well.unseen = 0);
    const seen = this.frustum.intersectsSphere(new THREE.Sphere(well.liquid.mesh.position, 0.4));
    well.unseen = seen ? 0 : well.unseen + dt;
    if (well.unseen > FRESH_FRIES_AFTER) well.doneness = 0;
  }

  update(dt, time) {
    this.frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
    let loudest = 0;
    for (const well of this.wells) {
      const { liquid, doneness } = well;
      this.move(well, dt);
      this.cook(well, dt);
      this.refillUnseen(well, dt);
      if (well.dripping > 0) this.drip(well, dt);
      const sunk = smooth(-well.height, LIFT * 0.5, LIFT * 0.9);
      well.boil = THREE.MathUtils.damp(well.boil, sunk * (0.72 + 0.28 * (1 - smooth(doneness, 0, 1))), sunk ? 5 : 1.6, dt);
      loudest = Math.max(loudest, well.boil);
      liquid.uniforms.simmer.value = 0.45 + 0.55 * well.boil;
      liquid.uniforms.frying.value.x = well.boil;
      const near = this.camera.position.distanceToSquared(liquid.mesh.position) < 9;
      if (near && Math.random() < dt * 30 * well.boil) liquid.pokeAnywhere(0.00006 + Math.random() * 0.00008, 0.03);
      const smoke = smooth(doneness, GOLDEN[1], BURNT) * sunk;
      if (near && Math.random() < dt * (well.tended ? 3.5 * well.boil + 9 * smoke : 0.8 * well.boil)) {
        this.steam.release(new THREE.Vector3(0.24 + Math.random() * 0.24, SURFACE + 0.03, well.place.z + (Math.random() - 0.5) * 0.14), smoke, 0.026 + Math.random() * 0.02);
      }
      liquid.update(near ? dt : 0, time);
    }
    this.ambience.frying(loudest);
  }
}
