import * as THREE from 'three';
import { inHandDepth, inHandHead, inHandUniforms } from './inhand.js';
import { bendGlsl } from './limp.js';
import { doneness } from './meat.js';
import { Overlap } from './overlap.js';

const PER_SHAPE = 250;
const SHAPES = 6;
const GRID = 56;
const GRAVITY = 9.81;
export const PAN = { x0: 0.17, x1: 0.625, halfDepth: 0.245, y: 0.957 };
const DISH = { radius: 0.15, y: 0.998 };
const PIECE_THICKNESS = 0.0042;
export const PIECE_LENGTH = 0.042;
const TUCKED = 0.06;
const UNBEND_RATE = 7;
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
  const along = 40;
  const across = 10;
  const [bend, twist, wave, pleat] = [(random() - 0.5) * 1.1 + 0.75, (random() - 0.5) * 1.3, random() * 6, 0.5 + random()];
  const [swell, sway] = [random() * 6, random() * 6];
  const torn = () => {
    const [a, b, c] = [random() * 6, random() * 6, random() * 6];
    return (t) => 0.17 * Math.sin(a + t * 13) + 0.10 * Math.sin(b + t * 37) + 0.06 * Math.sin(c + t * 71) + (random() - 0.5) * 0.16;
  };
  const edges = [torn(), torn()];
  const outline = Array.from({ length: along + 1 }, (_, i) => {
    const t = i / along;
    const width = 0.0080 * Math.sin(Math.PI * (0.03 + 0.94 * t)) ** 0.45 * (0.90 + 0.24 * Math.sin(swell + t * 6.5));
    return { left: width * (1 + edges[0](t)), right: width * (1 + edges[1](t)), shift: 0.0018 * Math.sin(sway + t * 6) };
  });
  const positions = [];
  const spots = [];
  const crusts = [];
  const indices = [];
  const touching = [];
  for (const side of [1, -1]) {
    const base = positions.length / 3;
    for (let i = 0; i <= along; i++) {
      const t = i / along - 0.5;
      const angle = t * bend;
      const radius = PIECE_LENGTH / Math.max(Math.abs(bend), 0.2);
      const { left, right, shift } = outline[i];
      for (let j = 0; j <= across; j++) {
        const s = (j / across - 0.5) * 2;
        const z = s * (s < 0 ? left : right) + shift;
        const tapered = Math.min(1, (0.5 - Math.abs(t)) * 9 + 0.12);
        const thickness = 0.0013 * Math.sqrt(1 - s * s * 0.97) * (1 + 0.35 * Math.sin(sway + t * 9 + s)) * tapered * side;
        const lumps = side * 0.00035 * Math.sin(t * 34 + s * 3 + wave) * Math.sin(s * 5 + t * 19) * (1 - s * s);
        const curl = 0.0022 * s * s + 0.0019 * pleat * Math.sin(wave + t * 12 + s * 2.4) + 0.0008 * s * Math.sin(sway + t * 31);
        const lift = radius * (1 - Math.cos(angle)) * Math.sign(bend) + curl + z * Math.sin(t * twist) + thickness + lumps;
        const onRim = (j % across === 0 && i % 2 === 0) || (i % along === 0 && j % 2 === 0);
        const inMiddle = i % 3 === 0 && j % 3 === 2;
        if (inMiddle || (onRim && side > 0)) touching.push(positions.length / 3);
        positions.push(radius * Math.sin(angle), lift, z * Math.cos(t * twist));
        spots.push(t, s);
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
  geometry.setAttribute('spot', new THREE.Float32BufferAttribute(spots, 2));
  geometry.userData.touching = touching;
  geometry.setAttribute('crust', new THREE.Float32BufferAttribute(crusts, 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export const surfacePattern = /* glsl */ `
  varying float vCooked; varying float vCrust; varying vec4 vGlow; varying float vTone; varying vec2 vSpot;
  float hashed( vec2 p ) { vec3 q = fract( p.xyx * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
  float grainy( vec2 p ) {
    vec2 i = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( hashed( i ), hashed( i + vec2( 1, 0 ) ), f.x ), mix( hashed( i + vec2( 0, 1 ) ), hashed( i + 1.0 ), f.x ), f.y );
  }
  float cloudy( vec2 p ) { return 0.55 * grainy( p ) + 0.30 * grainy( p * 2.3 + 7.0 ) + 0.15 * grainy( p * 5.1 + 19.0 ); }
  vec3 bumped( vec3 surface, vec3 facing, vec2 at, vec2 bumps ) {
    vec3 q0 = dFdx( surface ), q1 = dFdy( surface );
    vec2 st0 = dFdx( at ), st1 = dFdy( at );
    vec3 q1perp = cross( q1, facing ), q0perp = cross( facing, q0 );
    vec3 T = q1perp * st0.x + q0perp * st1.x, B = q1perp * st0.y + q0perp * st1.y;
    float det = max( dot( T, T ), dot( B, B ) );
    return normalize( ( T * bumps.x + B * bumps.y ) * ( det == 0.0 ? 0.0 : inversesqrt( det ) ) + facing );
  }`;

const meatPattern = /* glsl */ `
  ${doneness}
  ${surfacePattern}
  uniform sampler2D crustFace, crustRelief, cutFace, cutRelief;`;

/** Places an instanced piece: bent by its flex, and drawn in front while carried. `unit` is the length its shape was made at. */
export function bendInstances(shader, unit) {
  Object.assign(shader.uniforms, inHandUniforms);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${inHandHead}\n${bendGlsl}\nattribute vec3 flex; attribute float carried; attribute float crust; attribute vec2 spot; attribute vec4 glow; attribute float tone; attribute float cooked; varying float vCooked; varying float vCrust; varying vec4 vGlow; varying float vTone; varying vec2 vSpot;`)
    .replace('#include <beginnormal_vertex>', /* glsl */ `#include <beginnormal_vertex>
      vec3 sized = max( vec3( length( instanceMatrix[ 0 ].xyz ), length( instanceMatrix[ 1 ].xyz ), length( instanceMatrix[ 2 ].xyz ) ), 1e-4 );
      vec3 bent = position * sized;
      bend( bent, objectNormal, ${unit} * sized.x, flex );`)
    .replace('#include <begin_vertex>', 'vec3 transformed = bent / sized;')
    .replace('#include <project_vertex>', `#include <project_vertex>${inHandDepth('carried')}\nvCrust = crust; vGlow = glow; vTone = tone; vCooked = cooked; vSpot = spot;`);
}

function flakeMaterial({ crust, crustRelief, face, relief }) {
  const skins = { crustFace: { value: crust }, crustRelief: { value: crustRelief }, cutFace: { value: face }, cutRelief: { value: relief } };
  const material = new THREE.MeshStandardMaterial({ roughness: 0.5, envMapIntensity: 0 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, skins);
    bendInstances(shader, PIECE_LENGTH);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${meatPattern}`)
      .replace('#include <map_fragment>', /* glsl */ `
        vec2 inMillimetres = vec2( vSpot.x * 42.0, vSpot.y * 8.0 );
        vec2 onCrust = inMillimetres / vec2( 575.0, 719.0 ) + vec2( vTone * 7.31, vTone * 3.77 );
        vec2 onCut = inMillimetres / vec2( 575.0, 359.0 ) + vec2( vTone * 5.13, vTone * 9.41 );
        vec3 section = texture2D( cutRelief, onCut ).rgb;
        float blotch = cloudy( inMillimetres * 0.16 + vTone * 40.0 );
        float rim = smoothstep( 0.70, 1.02, max( abs( vSpot.y ), abs( vSpot.x ) * 2.0 ) + ( blotch - 0.5 ) * 0.5 );
        float browned = clamp( vCrust * smoothstep( 0.18, 0.34, blotch + 0.22 * vTone ) + rim * 0.55, 0.0, 1.0 ) * smoothstep( 0.45, 0.85, vCooked + 0.3 * ( blotch - 0.5 ) );
        vec3 inner = texture2D( cutFace, onCut ).rgb;
        vec3 seared = texture2D( crustFace, onCrust ).rgb;
        float juice = smoothstep( 0.46, 0.72, cloudy( inMillimetres * 0.22 + 30.0 + vTone * 17.0 ) );
        diffuseColor.rgb = mix( cookedThrough( inner, 1.0 - clamp( vCooked * ( 0.8 + 0.3 * vTone ), 0.0, 1.0 ) ), seared, browned );
        diffuseColor.rgb *= ( 0.35 + 0.65 * section.b ) * ( 1.0 - 0.16 * juice );`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix( 0.62, 0.24, juice );')
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
        vec2 bumps = mix( section.xy, texture2D( crustRelief, onCrust ).xy, browned ) * 2.0 - 1.0;
        normal = bumped( - vViewPosition, normal, inMillimetres, bumps * 1.15 );`)
      .replace('#include <lights_fragment_maps>', /* glsl */ `
        float facing = dot( normal, normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ) );
        float buried = vGlow.a * ( 0.58 + 0.46 * facing );
        float grazing = 1.0 - abs( dot( normal, geometryViewDir ) );
        irradiance += vGlow.rgb * PI * buried * mix( vec3( 1.0 ), vec3( 1.35, 0.86, 0.62 ), rim * 0.5 + grazing * 0.35 );
        vec3 lamp = normalize( geometryViewDir + normalize( ( viewMatrix * vec4( 0.25, 1.0, 0.0, 0.0 ) ).xyz ) );
        vec3 heat = normalize( geometryViewDir + normalize( ( viewMatrix * vec4( -1.0, 0.35, 0.25, 0.0 ) ).xyz ) );
        float sheen = pow( max( dot( normal, lamp ), 0.0 ), mix( 14.0, 60.0, juice ) ) + 0.5 * pow( max( dot( normal, heat ), 0.0 ), mix( 14.0, 50.0, juice ) );
        radiance += vGlow.rgb * buried * ( 0.35 + mix( 1.0, 13.0, juice ) * sheen );`);
  };
  return material;
}

/** Strips of cut meat: they tumble off the blade, bounce off the cone and settle on a growing heap. */
export class Flakes {
  constructor(scene, skins, others = []) {
    const material = flakeMaterial(skins);
    material.side = THREE.DoubleSide;
    const strips = Array.from({ length: SHAPES }, (_, i) => ({ geometry: flakeGeometry(i + 1), material, room: PER_SHAPE, unit: PIECE_LENGTH, half: 0.0072, limp: 1, bulk: 1, near: 0.014, meat: true }));
    let first = 0;
    this.shapes = [...strips, ...others].map(({ geometry, material, room, ...traits }) => {
      const mesh = new THREE.InstancedMesh(geometry, material, room);
      mesh.frustumCulled = false;
      mesh.count = 0;
      for (const [name, size] of Object.entries({ glow: 4, flex: 3, carried: 1, cooked: 1, tone: 1 })) geometry.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(room * size), size));
      scene.add(mesh);
      first += room;
      return { mesh, room, first: first - room, next: 0, pieces: [], ...traits };
    });
    const plane = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.strength = new THREE.InstancedBufferAttribute(new Float32Array(first), 1);
    plane.setAttribute('strength', this.strength);
    this.shadows = new THREE.InstancedMesh(plane, new THREE.ShaderMaterial({ ...shadowShader, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), first);
    this.shadows.frustumCulled = false;
    for (let i = 0; i < first; i++) this.shadows.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    scene.add(this.shadows);
    this.overlap = new Overlap();
    this.reshade = false;
    this.turn = 0;
    this.heaps = new Map();
    this.unbending = new Set();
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

  add(surface, point, outward, { size, length, cooked }) {
    const light = surface.lightAt(Math.atan2(-outward.z, outward.x), (point.y - surface.axis.y) / surface.height);
    return this.claim(this.shapes[this.turn++ % SHAPES], { surface, size, length, light, position: point.clone(), curl: TUCKED, resting: false }, cooked);
  }

  /** A new piece of this shape, in place of the oldest when there are too many. */
  claim(shape, traits, cooked = 0) {
    const index = shape.next;
    shape.next = (shape.next + 1) % shape.room;
    shape.mesh.count = Math.max(shape.mesh.count, index + 1);
    const replaced = shape.pieces[index];
    if (replaced?.landedAt !== undefined) this.pile(replaced, -1);
    if (replaced) {
      replaced.gone = true;
      this.lift(replaced);
    }
    const piece = { shape, index, velocity: new THREE.Vector3(), quaternion: new THREE.Quaternion(), flex: new THREE.Vector3(), spin: new THREE.Vector3(), hanging: false, slide: null, ...traits };
    shape.pieces[index] = piece;
    this.flex(piece);
    for (const [name, value] of Object.entries({ tone: Math.random(), cooked })) {
      const attribute = shape.mesh.geometry.getAttribute(name);
      attribute.setX(index, value);
      attribute.needsUpdate = true;
    }
    this.paint(shape, piece, 1);
    this.show(piece, false);
    return piece;
  }

  /** Lays a piece's shadow on the surface it comes to rest on. */
  cast(piece, position, quaternion, ground, normal = UP) {
    const i = piece.shape.first + piece.index;
    const along = new THREE.Vector3(1, 0, 0).applyQuaternion(quaternion).projectOnPlane(normal);
    const lying = along.length();
    if (lying < 0.05) along.set(1, 0, 0).projectOnPlane(normal);
    along.normalize();
    const turn = new THREE.Quaternion().setFromRotationMatrix(this.matrix.makeBasis(along, normal, new THREE.Vector3().crossVectors(along, normal)));
    const height = Math.max(0, position.y - ground);
    const at = position.clone().setY(ground).addScaledVector(normal, 0.0010);
    const spread = 0.010 + height * 0.35;
    this.scale.set(piece.length * 0.5 * lying + spread, 1, piece.shape.half * piece.size + spread);
    this.shadows.setMatrixAt(i, this.matrix.compose(at, turn, this.scale));
    this.shadows.instanceMatrix.needsUpdate = true;
    this.overlap.set(i, at, Math.sqrt(this.scale.x * this.scale.z), 0.50 * Math.exp(-height * 34));
    this.reshade = true;
  }

  lift(piece) {
    const i = piece.shape.first + piece.index;
    this.overlap.remove(i);
    this.strength.setX(i, 0);
    this.reshade = true;
  }

  /** Draws a piece as bent as it is. */
  flex(piece) {
    const attribute = piece.shape.mesh.geometry.getAttribute('flex');
    attribute.setXYZ(piece.index, ...piece.flex);
    attribute.needsUpdate = true;
  }

  /** Lets go of a bent piece, which slackens until it lies flat. */
  slacken(piece) {
    this.unbending.add(piece);
  }

  unbend(dt) {
    for (const piece of this.unbending) {
      if (piece.gone || piece.held || piece.flex.lengthSq() < 1e-5) {
        this.unbending.delete(piece);
        continue;
      }
      piece.flex.multiplyScalar(Math.exp(-UNBEND_RATE * dt));
      this.flex(piece);
    }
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
      if (away.lengthSq() - distance * distance < piece.shape.near ** 2) nearest = { piece, distance };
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
    this.scale.set(piece.length / piece.shape.unit, piece.size * pressed, piece.size).multiplyScalar(size);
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
    this.unbend(dt);
    if (this.reshade) this.overlap.share(this.strength);
    this.reshade = false;
    for (const shape of this.shapes) {
      let moved = false;
      for (const piece of shape.pieces) {
        if (!piece || piece.resting) continue;
        moved = true;
        const steps = Math.ceil(dt / 0.008);
        for (let i = 0; i < steps && !piece.settling && !piece.hanging; i++) this.fall(piece, dt / steps);
        if (piece.settling) this.settle(shape, piece, dt);
        if (!piece.hanging && !piece.slide) piece.curl = Math.min(1, piece.curl + dt * 5);
        this.scale.set(piece.length / piece.shape.unit, piece.size * piece.curl, piece.size);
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
