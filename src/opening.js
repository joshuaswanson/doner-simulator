import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const CAN = { tab: 0.11130, reach: 0.0175, pivot: 0.1118, mouth: 0.0118, mouthHeight: 0.11132 };
const CUP = { radius: 0.0362, foil: 0.0912, curl: 0.0095, peeled: 1.72 };
const BOTTLE = { neck: 0.2121, opening: 0.0108, outer: 0.0132 };
const SECONDS = { can: 0.55, bottle: 0.75, cup: 1.3 };
const FIZZ = { can: 26, bottle: 12, cup: 0 };
const GRAVITY = 9.81;
const smooth = THREE.MathUtils.smoothstep;

/** Shares out a shape's triangles by where their middles lie. */
function divide(shape, belongs) {
  const position = shape.getAttribute('position');
  const [taken, left] = [[], []];
  const middle = new THREE.Vector3();
  const corner = new THREE.Vector3();
  for (let i = 0; i < shape.index.count; i += 3) {
    const corners = [0, 1, 2].map((k) => shape.index.getX(i + k));
    middle.set(0, 0, 0);
    corners.forEach((c) => middle.add(corner.fromBufferAttribute(position, c)));
    (belongs(middle.divideScalar(3)) ? taken : left).push(...corners);
  }
  return [taken, left].map((index) => {
    const part = new THREE.BufferGeometry();
    for (const [name, attribute] of Object.entries(shape.attributes)) part.setAttribute(name, attribute.clone());
    part.setIndex(index);
    return part;
  });
}

/** Which way the finger end of a tab points from the middle of the lid. */
function fingerEnd(tab) {
  const position = tab.getAttribute('position');
  const sum = new THREE.Vector3();
  for (const i of new Set(tab.index.array)) {
    const [x, z] = [position.getX(i), position.getZ(i)];
    if (Math.hypot(x, z) > 0.0125) sum.add(new THREE.Vector3(x, 0, z));
  }
  return sum.lengthSq() ? sum.normalize() : new THREE.Vector3(0, 0, 1);
}

const flat = (geometry, height) => geometry.rotateX(-Math.PI / 2).translate(0, height, 0);

function foilShape() {
  const [across, along] = [20, 44];
  const spots = [];
  const index = [];
  for (let i = 0; i <= along; i++) {
    const z = CUP.radius * Math.cos((i / along) * Math.PI);
    const half = Math.sqrt(Math.max(0, CUP.radius ** 2 - z * z));
    for (let j = 0; j <= across; j++) spots.push(((j / across) * 2 - 1) * half, CUP.foil, z);
  }
  for (let i = 0; i < along; i++) {
    for (let j = 0; j < across; j++) {
      const a = i * (across + 1) + j;
      index.push(a, a + 1, a + across + 1, a + 1, a + across + 2, a + across + 1);
    }
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
  shape.setIndex(index);
  shape.computeVertexNormals();
  return shape;
}

/** Rolls the foil back from its front edge as far as `peeled`. */
function curlFoil(shape, rest, peeled) {
  const position = shape.getAttribute('position');
  for (let i = 0; i < position.count; i++) {
    const s = CUP.radius - rest.getZ(i);
    const past = peeled - s;
    let [along, lift] = [s, 0];
    if (past > 0) {
      const angle = past / CUP.curl;
      if (angle < Math.PI) [along, lift] = [peeled - CUP.curl * Math.sin(angle), CUP.curl * (1 - Math.cos(angle))];
      else [along, lift] = [peeled + past - Math.PI * CUP.curl, 2 * CUP.curl];
    }
    position.setY(i, rest.getY(i) + lift);
    position.setZ(i, CUP.radius - along);
  }
  position.needsUpdate = true;
  shape.computeVertexNormals();
}

/** How a kind of drink is shut: its pieces, which of them come into view once it is open, and where its lid begins. */
export function closureOf(name, shapes, materials) {
  const plain = shapes.map((shape, material) => ({ shape, material }));
  const extra = shapes.length;
  if (name === 'can_ayran') {
    const lid = materials.indexOf('tin');
    const milk = new THREE.CircleGeometry(0.0338, 40);
    const rim = new THREE.RingGeometry(0.0325, CUP.radius, 40);
    return {
      type: 'cup', from: 0.086,
      extraMaterials: () => [new THREE.MeshStandardMaterial({ color: 0xf3efe6, roughness: 0.35 }), new THREE.MeshStandardMaterial({ color: 0xc9ccd0, metalness: 0.85, roughness: 0.34, side: THREE.DoubleSide })],
      pieces: plain.map((piece) => ({ ...piece, lid: piece.material === lid })).concat([
        { shape: flat(milk, 0.0868), material: extra, hidden: true, opening: true },
        { shape: flat(rim, 0.0884), material: extra, hidden: true, opening: true },
        { shape: foilShape(), material: extra + 1, hidden: true, foil: true },
      ]),
    };
  }
  if (name.startsWith('can_')) {
    const metal = materials.indexOf('can_metal');
    const [tab, rest] = divide(shapes[metal], ({ x, y, z }) => y > CAN.tab && Math.hypot(x, z) < CAN.reach);
    const finger = fingerEnd(tab);
    const mouth = flat(new THREE.CircleGeometry(1, 28).scale(0.0082, 0.0072, 1), 0).rotateY(Math.atan2(finger.x, finger.z));
    mouth.translate(-finger.x * CAN.mouth, CAN.mouthHeight, -finger.z * CAN.mouth);
    return {
      type: 'can', from: 0.105, hinge: new THREE.Vector3().crossVectors(finger, UP),
      extraMaterials: () => [new THREE.MeshStandardMaterial({ color: 0x080504, roughness: 0.95 })],
      pieces: plain.map((piece) => (piece.material === metal ? { ...piece, shape: rest } : piece)).concat([
        { shape: tab.translate(0, -CAN.pivot, 0), material: metal, tab: true, height: CAN.pivot },
        { shape: mouth, material: extra, hidden: true, opening: true },
      ]),
    };
  }
  const cap = materials.findIndex((each) => each === 'yellow' || each === 'nazar_blue');
  const body = materials.findIndex((each) => each.startsWith('bottle_'));
  shapes[cap].computeBoundingBox();
  const middle = shapes[cap].boundingBox.getCenter(new THREE.Vector3()).y;
  return {
    type: 'bottle', from: 0.200, capMiddle: middle,
    extraMaterials: () => [new THREE.MeshStandardMaterial({ color: 0x0b0a08, roughness: 0.95 })],
    pieces: plain.map((piece) => (piece.material === cap ? { ...piece, shape: piece.shape.clone().translate(0, -middle, 0), cap: true, height: middle } : piece)).concat([
      { shape: flat(new THREE.RingGeometry(BOTTLE.opening, BOTTLE.outer, 28), BOTTLE.neck), material: body, hidden: true, opening: true },
      { shape: flat(new THREE.CircleGeometry(BOTTLE.opening, 28), BOTTLE.neck - 0.0002), material: extra, hidden: true, opening: true },
    ]),
  };
}

/** One drink being opened, from the first touch until its cap has come to rest. */
export class OpeningDrink {
  constructor({ drink, kind, scene, solids, camera, droplets, steam, ambience }) {
    Object.assign(this, { drink, kind, scene, solids, camera, droplets, steam, ambience, seconds: 0, cap: null, burst: false });
    this.piece = (role) => drink.body.children[kind.closure.pieces.findIndex((piece) => piece[role])];
    const { type } = kind.closure;
    if (type === 'cup') {
      const foil = this.piece('foil');
      this.flatFoil = foil.geometry.getAttribute('position').clone();
      foil.geometry = foil.geometry.clone();
      foil.visible = true;
      this.piece('lid').visible = false;
      this.uncover();
    }
    ambience.open(drink.position, type);
  }

  uncover() {
    this.kind.closure.pieces.forEach(({ opening }, i) => opening && (this.drink.body.children[i].visible = true));
  }

  mouth() {
    return new THREE.Vector3(0, this.kind.height + 0.002, 0).applyQuaternion(this.drink.quaternion).add(this.drink.position);
  }

  fizz() {
    if (this.burst) return;
    this.burst = true;
    const at = this.mouth();
    const drops = FIZZ[this.kind.closure.type];
    for (let i = 0; i < drops; i++) {
      const out = new THREE.Vector3((Math.random() - 0.5) * 0.7, 0.35 + Math.random() * 0.75, (Math.random() - 0.5) * 0.7);
      this.droplets.throw(at, out, { colour: 0xe8dcc8, size: 0.0005 + Math.random() * 0.0008, floor: at.y - 0.12 });
    }
    for (let i = 0; i < drops / 6; i++) this.steam.release(at, 0, 0.007 + Math.random() * 0.006);
  }

  update(dt) {
    if (this.cap) return this.drop(dt);
    const { drink, kind } = this;
    if (!drink.body) return false;
    this.seconds += dt;
    const { type, hinge } = kind.closure;
    const share = Math.min(1, this.seconds / SECONDS[type]);
    if (type === 'can') {
      this.piece('tab').quaternion.setFromAxisAngle(hinge, 1.15 * smooth(share, 0, 0.45) - 1.03 * smooth(share, 0.55, 1));
      if (share > 0.35) {
        this.uncover();
        this.fizz();
      }
    } else if (type === 'cup') {
      curlFoil(this.piece('foil').geometry, this.flatFoil, CUP.radius * CUP.peeled * smooth(share, 0, 1));
    } else {
      const cap = this.piece('cap');
      cap.rotation.y = share * 9;
      cap.position.y = kind.closure.capMiddle + share * 0.010;
      if (share > 0.4) this.fizz();
      if (share === 1) return this.release(cap);
    }
    return share < 1;
  }

  /** Lets the unscrewed cap hop off and fall. */
  release(cap) {
    this.uncover();
    const { drink, kind, camera } = this;
    const loose = new THREE.Mesh(cap.geometry, kind.standing[kind.closure.pieces.find((piece) => piece.cap).material]);
    drink.body.updateMatrixWorld(true);
    cap.getWorldPosition(loose.position);
    cap.getWorldQuaternion(loose.quaternion);
    cap.visible = false;
    this.scene.add(loose);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    this.cap = { mesh: loose, velocity: right.multiplyScalar(0.35 + Math.random() * 0.2).setY(0.9), spin: new THREE.Vector3().randomDirection() };
    return true;
  }

  drop(dt) {
    const { mesh, velocity, spin } = this.cap;
    velocity.y -= GRAVITY * dt;
    const { x, y, z } = mesh.position;
    const ground = velocity.y < 0 ? this.solids.below(x, y, z, 3) : null;
    mesh.position.addScaledVector(velocity, dt);
    mesh.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(spin, 9 * dt));
    if (mesh.position.y < -0.5) {
      this.scene.remove(mesh);
      return false;
    }
    if (ground === null || mesh.position.y > ground + 0.0106) return true;
    mesh.position.y = ground + 0.0106;
    this.ambience.clink(mesh.position, 0.25);
    if (velocity.y < -0.6) {
      velocity.multiplyScalar(0.4).setY(-velocity.y * 0.3);
      return true;
    }
    mesh.quaternion.setFromAxisAngle(UP, Math.random() * 6);
    return false;
  }
}
