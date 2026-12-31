import * as THREE from 'three';
import { inHandDepth, inHandHead, inHandUniforms } from './inhand.js';

const PER_SHAPE = 500;
const SHAPES = 3;
const GRID = 56;
const GRAVITY = 9.81;
export const PAN = { x0: 0.17, x1: 0.625, halfDepth: 0.245, y: 0.957 };
const DISH = { radius: 0.15, y: 0.998 };
const PIECE_THICKNESS = 0.0042;
export const PIECE_LENGTH = 0.042;
const TUCKED = 0.06;
const UP = new THREE.Vector3(0, 1, 0);

const shadowShader = {
  vertexShader: 'attribute float strength; varying float vStrength; varying vec2 vAt; void main() { vStrength = strength; vAt = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4( position, 1.0 ); }',
  fragmentShader: 'varying float vStrength; varying vec2 vAt; void main() { float r = length( vAt ); gl_FragColor = vec4( 0.0, 0.0, 0.0, vStrength * ( 1.0 - smoothstep( 0.30, 1.0, r ) ) ); }',
};

function flakeGeometry(seed) {
  const random = (() => {
    let state = seed * 7919 + 13;
    return () => ((state = (state * 16807) % 2147483647) / 2147483647);
  })();
  const along = 14;
  const across = 4;
  const [bend, twist, wave] = [(random() - 0.5) * 1.1 + 0.75, (random() - 0.5) * 1.1, random() * 6];
  const [swell, sway] = [random() * 6, random() * 6];
  const outline = Array.from({ length: along + 1 }, (_, i) => {
    const t = i / along;
    const uneven = 0.96 + 0.20 * Math.sin(swell + t * 7.5) + 0.09 * Math.sin(sway + t * 19) + (random() - 0.5) * 0.10;
    return { width: 0.0072 * Math.sin(Math.PI * (0.05 + 0.90 * t)) ** 0.42 * uneven, shift: 0.0018 * Math.sin(sway + t * 6) };
  });
  const positions = [];
  const uvs = [];
  const crusts = [];
  const indices = [];
  for (const side of [1, -1]) {
    const base = positions.length / 3;
    for (let i = 0; i <= along; i++) {
      const t = i / along - 0.5;
      const angle = t * bend;
      const radius = PIECE_LENGTH / Math.max(Math.abs(bend), 0.2);
      for (let j = 0; j <= across; j++) {
        const s = (j / across - 0.5) * 2;
        const z = s * outline[i].width + outline[i].shift;
        const thickness = 0.0020 * Math.sqrt(1 - s * s * 0.92) * side;
        const curl = 0.0022 * s * s + 0.0016 * Math.sin(wave + t * 11 + s * 2);
        const lift = radius * (1 - Math.cos(angle)) * Math.sign(bend) + curl + z * Math.sin(t * twist) + thickness;
        positions.push(radius * Math.sin(angle), lift, z * Math.cos(t * twist));
        uvs.push(seed * 0.31 + t * 0.10, seed * 0.17 + s * 0.022);
        crusts.push(side > 0 ? 1 : 0);
      }
    }
    for (let i = 0; i < along; i++) {
      for (let j = 0; j < across; j++) {
        const a = base + i * (across + 1) + j;
        const b = a + across + 1;
        if (side > 0) indices.push(a, a + 1, b, b, a + 1, b + 1);
        else indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute('crust', new THREE.Float32BufferAttribute(crusts, 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function flakeMaterial(meat) {
  const material = new THREE.MeshStandardMaterial({ map: meat.map, roughness: 0.30, envMapIntensity: 0 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, inHandUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${inHandHead}\nattribute float carried; attribute float crust; attribute vec4 glow; attribute float tone; varying float vCrust; varying vec4 vGlow; varying float vTone; varying vec3 vUpward;`)
      .replace('#include <project_vertex>', `#include <project_vertex>${inHandDepth('carried')}\nvCrust = crust; vGlow = glow; vTone = tone; vUpward = normalize( mat3( modelMatrix ) * mat3( instanceMatrix ) * objectNormal );`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vCrust; varying vec4 vGlow; varying float vTone; varying vec3 vUpward;')
      .replace('#include <map_fragment>', /* glsl */ `
        vec3 grain = texture2D( map, vMapUv + vTone ).rgb;
        float fibre = dot( grain, vec3( 0.5, 0.4, 0.1 ) );
        vec3 juicy = mix( vec3( 0.50, 0.23, 0.115 ), vec3( 0.86, 0.50, 0.29 ), clamp( fibre * 2.4, 0.0, 1.0 ) );
        diffuseColor.rgb = mix( juicy, grain * 1.35, clamp( vCrust * 0.60 + vTone * 0.4 - 0.15, 0.0, 1.0 ) );`)
      .replace('#include <lights_fragment_maps>', /* glsl */ `
        float facing = gl_FrontFacing ? vUpward.y : - vUpward.y;
        float buried = vGlow.a * ( 0.62 + 0.38 * facing );
        irradiance += vGlow.rgb * PI * buried;
        vec3 halfway = normalize( geometryViewDir + normalize( ( viewMatrix * vec4( 0.25, 1.0, 0.0, 0.0 ) ).xyz ) );
        radiance += vGlow.rgb * buried * ( 0.5 + 12.0 * pow( max( dot( normal, halfway ), 0.0 ), 26.0 ) );`);
  };
  return material;
}

/** Strips of cut meat: they tumble off the blade, bounce off the cone and settle on a growing heap. */
export class Flakes {
  constructor(scene, meatMaterial) {
    const material = flakeMaterial(meatMaterial);
    material.side = THREE.DoubleSide;
    this.shapes = Array.from({ length: SHAPES }, (_, i) => {
      const mesh = new THREE.InstancedMesh(flakeGeometry(i + 1), material, PER_SHAPE);
      mesh.frustumCulled = false;
      mesh.count = 0;
      mesh.geometry.setAttribute('glow', new THREE.InstancedBufferAttribute(new Float32Array(PER_SHAPE * 4), 4));
      mesh.geometry.setAttribute('carried', new THREE.InstancedBufferAttribute(new Float32Array(PER_SHAPE), 1));
      mesh.geometry.setAttribute('tone', new THREE.InstancedBufferAttribute(new Float32Array(PER_SHAPE), 1));
      scene.add(mesh);
      return { mesh, next: 0, pieces: [] };
    });
    const plane = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.strength = new THREE.InstancedBufferAttribute(new Float32Array(PER_SHAPE * SHAPES), 1);
    plane.setAttribute('strength', this.strength);
    this.shadows = new THREE.InstancedMesh(plane, new THREE.ShaderMaterial({ ...shadowShader, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), PER_SHAPE * SHAPES);
    this.shadows.frustumCulled = false;
    for (let i = 0; i < PER_SHAPE * SHAPES; i++) this.shadows.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    scene.add(this.shadows);
    this.turn = 0;
    this.heaps = new Map();
    this.matrix = new THREE.Matrix4();
    this.scale = new THREE.Vector3();
    this.spun = new THREE.Quaternion();
  }

  heapFor(surface) {
    if (!this.heaps.has(surface)) {
      const heights = new Float32Array(GRID * GRID);
      for (let i = 0; i < GRID * GRID; i++) {
        const [x, z] = this.cellCentre(surface, i);
        heights[i] = Math.hypot(x - surface.axis.x, z - surface.axis.z) < DISH.radius ? DISH.y : PAN.y;
      }
      this.heaps.set(surface, heights);
    }
    return this.heaps.get(surface);
  }

  cellCentre(surface, index) {
    const column = index % GRID;
    const row = Math.floor(index / GRID);
    return [PAN.x0 + ((column + 0.5) / GRID) * (PAN.x1 - PAN.x0), surface.axis.z - PAN.halfDepth + ((row + 0.5) / GRID) * 2 * PAN.halfDepth];
  }

  cellIndex(surface, x, z) {
    const column = THREE.MathUtils.clamp(Math.floor(((x - PAN.x0) / (PAN.x1 - PAN.x0)) * GRID), 0, GRID - 1);
    const row = THREE.MathUtils.clamp(Math.floor(((z - surface.axis.z + PAN.halfDepth) / (2 * PAN.halfDepth)) * GRID), 0, GRID - 1);
    return row * GRID + column;
  }

  add(surface, point, outward, { size, length }) {
    const shape = this.shapes[this.turn++ % SHAPES];
    const index = shape.next;
    shape.next = (shape.next + 1) % PER_SHAPE;
    shape.mesh.count = Math.max(shape.mesh.count, index + 1);
    const light = surface.lightAt(Math.atan2(-outward.z, outward.x), (point.y - surface.axis.y) / surface.height);
    const replaced = shape.pieces[index];
    if (replaced?.landedAt !== undefined) this.pile(replaced, -1);
    if (replaced) {
      replaced.gone = true;
      this.lift(replaced);
    }
    const piece = {
      shape,
      surface,
      index,
      size,
      length,
      position: point.clone(),
      velocity: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(),
      spin: new THREE.Vector3(),
      light,
      hanging: false,
      slide: null,
      curl: TUCKED,
      resting: false,
    };
    shape.pieces[index] = piece;
    shape.mesh.geometry.getAttribute('tone').setX(index, Math.random());
    shape.mesh.geometry.getAttribute('tone').needsUpdate = true;
    this.paint(shape, piece, 1);
    this.show(piece, false);
    return piece;
  }

  /** Lays a piece's shadow on the surface it comes to rest on. */
  cast(piece, position, quaternion, ground, normal = UP) {
    const i = this.shapes.indexOf(piece.shape) * PER_SHAPE + piece.index;
    const along = new THREE.Vector3(1, 0, 0).applyQuaternion(quaternion).projectOnPlane(normal);
    const lying = along.length();
    if (lying < 0.05) along.set(1, 0, 0).projectOnPlane(normal);
    along.normalize();
    const turn = new THREE.Quaternion().setFromRotationMatrix(this.matrix.makeBasis(along, normal, new THREE.Vector3().crossVectors(along, normal)));
    const height = Math.max(0, position.y - ground);
    const at = position.clone().setY(ground).addScaledVector(normal, 0.0010);
    const spread = 0.010 + height * 0.35;
    this.scale.set(piece.length * 0.5 * lying + spread, 1, 0.0072 * piece.size + spread);
    this.shadows.setMatrixAt(i, this.matrix.compose(at, turn, this.scale));
    this.shadows.instanceMatrix.needsUpdate = true;
    this.strength.setX(i, 0.50 * Math.exp(-height * 34));
    this.strength.needsUpdate = true;
  }

  lift(piece) {
    this.strength.setX(this.shapes.indexOf(piece.shape) * PER_SHAPE + piece.index, 0);
    this.strength.needsUpdate = true;
  }

  /** Whether a piece is drawn as something in the player's hand. */
  show(piece, carried) {
    const attribute = piece.shape.mesh.geometry.getAttribute('carried');
    if (attribute.getX(piece.index) === Number(carried)) return;
    attribute.setX(piece.index, Number(carried));
    attribute.needsUpdate = true;
  }

  *lying() {
    for (const { pieces } of this.shapes) for (const piece of pieces) if (piece?.resting && !piece.gone && !piece.held) yield piece;
  }

  /** The nearest piece at rest that a ray passes close by, with its distance. */
  along({ origin, direction }, reach) {
    let nearest = null;
    const away = new THREE.Vector3();
    for (const piece of this.lying()) {
      away.subVectors(piece.position, origin);
      const distance = away.dot(direction);
      if (distance < 0 || distance > (nearest?.distance ?? reach)) continue;
      if (away.lengthSq() - distance * distance < 0.014 ** 2) nearest = { piece, distance };
    }
    return nearest;
  }

  /** Takes the uppermost pieces round a point out of wherever they lie. */
  gather(point, radius, count, within) {
    const close = [...this.lying()].filter(({ position }) => Math.hypot(position.x - point.x, position.z - point.z) < radius && Math.abs(position.y - point.y) < 0.05).filter(within);
    const taken = close.sort((a, b) => b.position.y - a.position.y).slice(0, count);
    for (const piece of taken) {
      if (piece.landedAt !== undefined) this.pile(piece, -1);
      piece.landedAt = undefined;
      piece.settling = null;
      this.lift(piece);
      piece.held = true;
    }
    for (const piece of this.lying()) {
      if (piece.position.distanceTo(point) > radius + 0.02 || !(piece.openness < 0.9)) continue;
      piece.openness = Math.min(0.9, piece.openness + 0.35);
      this.paint(piece.shape, piece, piece.openness);
    }
    return taken;
  }

  /** Puts a piece exactly here; `pressed` below 1 squeezes the curl out of it. */
  place(piece, position, quaternion, size = 1, pressed = 1) {
    piece.position.copy(position);
    piece.quaternion.copy(quaternion);
    this.scale.set(piece.length / PIECE_LENGTH, piece.size * pressed, piece.size).multiplyScalar(size);
    piece.shape.mesh.setMatrixAt(piece.index, this.matrix.compose(position, quaternion, this.scale));
    piece.shape.mesh.instanceMatrix.needsUpdate = true;
  }

  relight(piece, light, openness) {
    piece.light = light;
    piece.openness = openness;
    this.paint(piece.shape, piece, openness);
  }

  /** Lets a piece fall into the pan under a spit. */
  returnTo(piece, surface) {
    Object.assign(piece, { surface, held: false, resting: false, settling: null, slide: null, curl: 1, openness: undefined });
    piece.velocity.set((Math.random() - 0.5) * 0.1, 0, (Math.random() - 0.5) * 0.1);
    piece.spin.randomDirection().multiplyScalar(5);
  }

  vanish(piece) {
    this.lift(piece);
    this.place(piece, piece.position, piece.quaternion, 0);
    piece.gone = true;
  }

  /** Lays a piece flat against the blade's underside, its top end at the anchor. */
  tuck(piece, anchor, along, normal) {
    const away = normal.clone().addScaledVector(along, -normal.dot(along)).normalize();
    piece.quaternion.setFromRotationMatrix(this.matrix.makeBasis(along, away, new THREE.Vector3().crossVectors(along, away)));
    piece.position.copy(anchor).addScaledVector(along, piece.length / 2);
  }

  /** Lets go of a tucked piece: it slides out until clear of the shaver, then curls up and tumbles. */
  slip(piece, { along, distance, outward, aside, tumble }) {
    piece.hanging = false;
    piece.slide = { along, left: distance, speed: 0.12 + Math.random() * 0.2 };
    piece.velocity.copy(outward).multiplyScalar(0.03 + Math.random() * 0.13).addScaledVector(aside, Math.random() * 0.14);
    piece.spin.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(tumble);
  }

  paint(shape, piece, openness) {
    const glow = shape.mesh.geometry.getAttribute('glow');
    const luma = piece.light[0] * 0.3 + piece.light[1] * 0.55 + piece.light[2] * 0.15;
    const [r, g, b] = piece.light.map((c, i) => THREE.MathUtils.lerp(c, luma * [1.12, 1, 0.86][i], 0.40) * 1.7);
    glow.setXYZW(piece.index, r, g, b, openness);
    glow.needsUpdate = true;
  }

  update(dt) {
    for (const shape of this.shapes) {
      let moved = false;
      for (const piece of shape.pieces) {
        if (!piece || piece.resting) continue;
        moved = true;
        const steps = Math.ceil(dt / 0.008);
        for (let i = 0; i < steps && !piece.settling && !piece.hanging; i++) this.fall(piece, dt / steps);
        if (piece.settling) this.settle(shape, piece, dt);
        if (!piece.hanging && !piece.slide) piece.curl = Math.min(1, piece.curl + dt * 5);
        this.scale.set(piece.length / PIECE_LENGTH, piece.size * piece.curl, piece.size);
        shape.mesh.setMatrixAt(piece.index, this.matrix.compose(piece.position, piece.quaternion, this.scale));
      }
      if (moved) shape.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  fall(piece, dt) {
    const { position, velocity, surface, spin } = piece;
    if (piece.slide) {
      const { slide } = piece;
      slide.speed += GRAVITY * dt;
      position.addScaledVector(slide.along, slide.speed * dt);
      slide.left -= slide.speed * dt;
      if (slide.left > 0) return;
      velocity.addScaledVector(slide.along, slide.speed);
      piece.slide = null;
    }
    velocity.y -= GRAVITY * dt;
    velocity.multiplyScalar(1 - 1.5 * dt);
    position.addScaledVector(velocity, dt);
    this.spun.set(spin.x * dt * 0.5, spin.y * dt * 0.5, spin.z * dt * 0.5, 1).normalize();
    piece.quaternion.premultiply(this.spun);

    const dx = position.x - surface.axis.x;
    const dz = position.z - surface.axis.z;
    const y = position.y - surface.axis.y;
    if (y > 0 && y < surface.height) {
      const distance = Math.hypot(dx, dz) || 0.001;
      const wall = surface.radiusAt(Math.atan2(-dz, dx), y) + 0.006 * piece.curl;
      if (distance < wall) {
        position.x = surface.axis.x + (dx / distance) * wall;
        position.z = surface.axis.z + (dz / distance) * wall;
        velocity.x += (dx / distance) * 0.12;
        velocity.z += (dz / distance) * 0.12;
        velocity.y *= 0.72;
        spin.multiplyScalar(0.8);
      }
    }
    this.keepInPan(piece, position);

    const heights = this.heapFor(surface);
    if (position.y <= heights[this.cellIndex(surface, position.x, position.z)] + PIECE_THICKNESS) this.land(piece, heights);
  }

  keepInPan({ surface, length }, position) {
    const margin = Math.max(0.022, length * 0.42);
    position.x = THREE.MathUtils.clamp(position.x, PAN.x0 + margin, PAN.x1 - margin);
    position.z = THREE.MathUtils.clamp(position.z, surface.axis.z - PAN.halfDepth + margin, surface.axis.z + PAN.halfDepth - margin);
  }

  land(piece, heights) {
    const { surface, position } = piece;
    let cell = this.cellIndex(surface, position.x, position.z);
    for (let i = 0; i < 26; i++) {
      const row = Math.floor(cell / GRID);
      const column = cell % GRID;
      let best = cell;
      for (const [dr, dc] of [[2, 0], [-2, 0], [0, 2], [0, -2], [2, 2], [-2, 2], [2, -2], [-2, -2]]) {
        const r = THREE.MathUtils.clamp(row + dr, 2, GRID - 3);
        const c = THREE.MathUtils.clamp(column + dc, 2, GRID - 3);
        if (heights[r * GRID + c] < heights[best] - 0.0095 - Math.random() * 0.004) best = r * GRID + c;
      }
      if (best === cell) break;
      cell = best;
    }
    const [x, z] = this.cellCentre(surface, cell);
    const row = Math.floor(cell / GRID);
    const column = cell % GRID;
    const at = (dr, dc) => heights[THREE.MathUtils.clamp(row + dr, 0, GRID - 1) * GRID + THREE.MathUtils.clamp(column + dc, 0, GRID - 1)];
    const slope = new THREE.Vector3(at(0, -2) - at(0, 2), 0.034, at(-2, 0) - at(2, 0)).normalize();
    slope.x += (Math.random() - 0.5) * 0.5;
    slope.z += (Math.random() - 0.5) * 0.5;
    slope.normalize();
    const flip = Math.random() < 0.45 ? -1 : 1;
    piece.settling = {
      position: new THREE.Vector3(x + (Math.random() - 0.5) * 0.008, at(0, 0) + PIECE_THICKNESS * 0.7, z + (Math.random() - 0.5) * 0.008),
      quaternion: new THREE.Quaternion()
        .setFromUnitVectors(new THREE.Vector3(0, flip, 0), slope)
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * Math.PI * 2)),
      time: 0,
    };
    this.keepInPan(piece, piece.settling.position);
    const { x: atX, z: atZ } = piece.settling.position;
    const onDish = Math.hypot(atX - surface.axis.x, atZ - surface.axis.z) < DISH.radius;
    this.cast(piece, piece.settling.position, piece.settling.quaternion, onDish ? DISH.y : PAN.y);
    piece.landedAt = cell;
    this.pile(piece, 1);
    this.shadeNeighbours(piece);
  }

  pile({ surface, landedAt, size }, sign) {
    const heights = this.heapFor(surface);
    const row = Math.floor(landedAt / GRID);
    const column = landedAt % GRID;
    const reach = 3;
    for (let dr = -reach; dr <= reach; dr++) {
      for (let dc = -reach; dc <= reach; dc++) {
        const r = row + dr;
        const c = column + dc;
        const fade = 1 - Math.hypot(dr, dc) / (reach + 0.5);
        if (fade > 0 && r >= 0 && c >= 0 && r < GRID && c < GRID) heights[r * GRID + c] += sign * PIECE_THICKNESS * 1.25 * fade * size;
      }
    }
  }

  shadeNeighbours(fresh) {
    const target = fresh.settling.position;
    for (const shape of this.shapes) {
      for (const piece of shape.pieces) {
        if (!piece || piece === fresh || !(piece.resting || piece.settling)) continue;
        const depth = target.y - piece.position.y;
        const distance = Math.hypot(piece.position.x - target.x, piece.position.z - target.z);
        if (distance < 0.028 && depth > 0) {
          piece.openness = Math.max(0.24, (piece.openness ?? 1) - 0.09 * (1 - distance / 0.028));
          this.paint(shape, piece, piece.openness);
        }
      }
    }
  }

  settle(shape, piece, dt) {
    const { settling } = piece;
    settling.time += dt;
    const ease = 1 - Math.exp(-26 * dt);
    piece.position.lerp(settling.position, ease);
    piece.quaternion.slerp(settling.quaternion, ease);
    if (settling.time > 0.35) {
      piece.position.copy(settling.position);
      piece.quaternion.copy(settling.quaternion);
      piece.resting = true;
      const enclosed = piece.position.x < piece.surface.axis.x - 0.05 ? 0.6 : 0.92;
      piece.openness = Math.min(piece.openness ?? 1, enclosed);
      this.paint(shape, piece, piece.openness);
    }
  }
}
