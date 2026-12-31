import * as THREE from 'three';
import { useBakedLight } from './materials.js';

const REACH = 1.9;
const FOOT = new THREE.Vector3(2.795, 0.64, -6.995);
const WIDE = 0.28;
const DEEP = 0.37;
const SHEET = 0.008;
const SLOPE = { from: [0, 0.06], to: [0.24, 0.26] };
const LENGTH = Math.hypot(SLOPE.to[0] - SLOPE.from[0], SLOPE.to[1] - SLOPE.from[1]);
const TILT = Math.atan2(SLOPE.to[1] - SLOPE.from[1], SLOPE.to[0] - SLOPE.from[0]);
const FLAP = { wide: 0.226, long: 0.250, margin: 0.027 };
const OPEN = 1.15;
const AJAR = 0.30;
const LARGEST = 0.17;

const inFront = (away) => new THREE.Vector3(FOOT.x, FOOT.y + 0.15 + Math.cos(TILT) * away, FOOT.z - 0.13 + Math.sin(TILT) * away);
const APPROACH = inFront(0.15);
const THROUGH = inFront(-0.15);
const BOTTOM = THROUGH.clone().setY(0.35);

function label() {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [452, 500];
  const pen = canvas.getContext('2d');
  pen.fillStyle = '#c9cac8';
  pen.fillRect(0, 0, 452, 500);
  pen.strokeStyle = pen.fillStyle = '#1b1d1e';
  pen.lineWidth = 17;
  pen.lineJoin = pen.lineCap = 'round';
  pen.beginPath();
  pen.moveTo(146, 128); pen.lineTo(306, 128);
  pen.moveTo(200, 124); pen.lineTo(200, 98); pen.lineTo(252, 98); pen.lineTo(252, 124);
  pen.moveTo(163, 156); pen.lineTo(176, 326); pen.lineTo(276, 326); pen.lineTo(289, 156);
  for (const [top, bottom] of [[203, 208], [226, 226], [249, 244]]) { pen.moveTo(top, 182); pen.lineTo(bottom, 298); }
  pen.stroke();
  pen.font = '700 76px "DIN Condensed", "Arial Narrow", Arial, sans-serif';
  pen.textAlign = 'center';
  pen.fillText('ABFALL', 226, 430);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** The waste bin between the WC and the fridges, with a flap that gives way to whatever is thrown in. */
export class Bin {
  constructor({ scene, ambience, hands, physics }) {
    Object.assign(this, { ambience, hands, physics });
    this.falling = [];
    this.angle = this.speed = 0;
    const material = (options) => useBakedLight(new THREE.MeshStandardMaterial(options), 'volume');
    const shell = material({ color: 0x1c1d1e, roughness: 0.42 });
    const steel = material({ color: 0xb9bab8, roughness: 0.38, metalness: 0.6 });
    const printed = material({ map: label(), roughness: 0.42, metalness: 0.15 });

    const hood = new THREE.Group();
    hood.position.copy(FOOT);
    const slab = (wide, high, deep, x, y, z, parent = hood) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(wide, high, deep), shell);
      mesh.position.set(x, y, z);
      parent.add(mesh);
    };
    const outline = new THREE.Shape([[0, 0], SLOPE.from, SLOPE.to, [DEEP, SLOPE.to[1]], [DEEP, 0]].map(([deep, high]) => new THREE.Vector2(deep, high)));
    for (const x of [-WIDE / 2, WIDE / 2 - SHEET]) {
      const side = new THREE.Mesh(new THREE.ExtrudeGeometry(outline, { depth: SHEET, bevelEnabled: false }).rotateY(Math.PI / 2), shell);
      side.position.x = x;
      hood.add(side);
    }
    const between = WIDE - 2 * SHEET;
    slab(between, SLOPE.from[1], SHEET, 0, SLOPE.from[1] / 2, -SHEET / 2);
    slab(between, SLOPE.to[1], SHEET, 0, SLOPE.to[1] / 2, -DEEP + SHEET / 2);
    slab(between, SHEET, DEEP - SLOPE.to[0], 0, SLOPE.to[1] - SHEET / 2, -(DEEP + SLOPE.to[0]) / 2);

    const face = new THREE.Group();
    face.position.set(0, SLOPE.from[1], 0);
    face.rotation.x = TILT;
    hood.add(face);
    const rest = LENGTH - FLAP.long - FLAP.margin;
    slab(between, SHEET, rest, 0, -SHEET / 2, -rest / 2, face);
    slab(between, SHEET, FLAP.margin, 0, -SHEET / 2, -LENGTH + FLAP.margin / 2, face);
    const post = (between - FLAP.wide) / 2;
    for (const side of [-1, 1]) slab(post, SHEET, FLAP.long, (side * (between - post)) / 2, -SHEET / 2, -LENGTH + FLAP.margin + FLAP.long / 2, face);

    this.hinge = new THREE.Group();
    this.hinge.position.set(0, -0.004, -LENGTH + FLAP.margin);
    const flap = new THREE.Mesh(new THREE.BoxGeometry(FLAP.wide - 0.004, 0.005, FLAP.long - 0.004), [steel, steel, printed, shell, steel, steel]);
    flap.position.z = FLAP.long / 2;
    this.hinge.add(flap);
    face.add(this.hinge);
    scene.add(hood);

    this.box = new THREE.Mesh(new THREE.BoxGeometry(WIDE, 0.90, DEEP));
    this.box.position.set(FOOT.x, 0.45, FOOT.z - DEEP / 2);
    this.box.updateMatrixWorld();
    this.caster = new THREE.Raycaster();
  }

  under(ray) {
    this.caster.ray.copy(ray);
    const hit = this.caster.intersectObject(this.box)[0];
    if (!hit || hit.distance > REACH) return null;
    const holder = this.hands.find(({ hand }) => hand);
    return { distance: hit.distance, bin: Boolean(holder), puts: Boolean(holder), act: () => (holder ? this.swallow(holder.handOver()) : this.nudge()) };
  }

  /** Takes in what is thrown at the flap. */
  catch() {
    for (const { thing, kind, speed } of [...this.physics.awake]) {
      if (!kind.binned || kind.radius > LARGEST) continue;
      const at = kind.bounds.getCenter(new THREE.Vector3()).applyQuaternion(thing.quaternion).add(thing.position).sub(FOOT);
      const beforeFlap = Math.cos(TILT) * (at.y - SLOPE.from[1]) + Math.sin(TILT) * at.z;
      const aside = Math.abs(at.x) > WIDE / 2 || at.y < SLOPE.from[1] - 0.02 || at.y > SLOPE.to[1] + 0.06;
      if (aside || beforeFlap > kind.radius + 0.04 || beforeFlap < -0.1 || speed.y * Math.cos(TILT) + speed.z * Math.sin(TILT) > 0.3) continue;
      const { thing: caught, gone } = kind.binned(thing);
      caught.goal.position.copy(THROUGH);
      this.falling.push({ thing: caught, gone, route: [BOTTOM] });
      this.ambience.pat(FOOT, 1);
    }
  }

  nudge() {
    this.speed = 7;
    this.ambience.pat(FOOT, 1);
  }

  swallow({ thing, gone }) {
    thing.goal.position.copy(APPROACH);
    this.falling.push({ thing, gone, route: [THROUGH, BOTTOM] });
  }

  update(dt, hovered) {
    this.catch();
    this.falling = this.falling.filter((each) => {
      const { thing, gone, route } = each;
      if (thing.position.distanceTo(thing.goal.position) > 0.05) return true;
      if (route.length) {
        if (route.length === 2) this.ambience.pat(FOOT, 1);
        thing.goal.position.copy(route.shift());
        return true;
      }
      this.ambience.thud(BOTTOM);
      gone();
      return false;
    });
    const pushed = this.falling.some(({ route }) => route.length < 2);
    const wanted = pushed ? OPEN : hovered?.bin ? AJAR : 0;
    const [pull, drag] = pushed ? [420, 34] : [70, 4.5];
    for (let left = Math.min(dt, 0.1); left > 1e-6; left -= 1 / 240) {
      const step = Math.min(left, 1 / 240);
      this.speed += ((wanted - this.angle) * pull - this.speed * drag) * step;
      this.angle = Math.min(this.angle + this.speed * step, OPEN + 0.1);
    }
    this.hinge.rotation.x = this.angle;
  }
}
