import * as THREE from 'three';
import { bendInstances, surfacePattern } from './flakes.js';
import { lightAt } from './lightvolume.js';

const REACH = 1.9;
const TRAYS = {
  kinds: [['onion', 'carrot', 'feta', 'jalapeno', 'corn'], ['red_cabbage', 'lettuce', 'tomato', 'cucumber', 'white_cabbage']],
  x: [1.655, 1.985], z: -2.118, apart: 0.376, half: { x: 0.144, z: 0.168 }, floor: 0.868, top: 0.965,
};
const HEAPED = { red_cabbage: 0.055, white_cabbage: 0.055, carrot: 0.055, lettuce: 0.055, onion: 0.055, corn: 0.045, feta: 0.040, jalapeno: 0.040, tomato: 0.030, cucumber: 0.030 };
const GROUND = { x: 1.50, z: -3.83, wide: 0.64, deep: 1.92, cell: 0.01 };
const WIDE = Math.round(GROUND.wide / GROUND.cell);
const DEEP = Math.round(GROUND.deep / GROUND.cell);
const SCOOP = { radius: 0.060, depth: 0.020 };
const MOST_TAKEN = 0.8;
const STEEPEST = 0.75;
const LOOSE_ON_TOP = { corn: { count: 620, deep: 0.006 }, jalapeno: { count: 300, deep: 0.006, tipped: 0.5 }, feta: { count: 130, deep: 0.006 } };
const HELPING = 10.5;
const FULL_LIGHT = 0.62;
const ROWS = ['red_cabbage', 'white_cabbage', 'lettuce', 'onion', 'carrot', 'feta', 'jalapeno', 'meat', 'corn'];
const TAU = Math.PI * 2;
const none = new THREE.Color(0, 0, 0);

function seeded(seed) {
  let state = seed * 7919 + 13;
  return () => ((state = (state * 16807) % 2147483647) / 2147483647);
}

const inRow = (kind, u, w) => [u, (ROWS.indexOf(kind) + 0.2 + 0.6 * THREE.MathUtils.clamp(w, 0, 1)) / 32];

/** Builds a shape out of a grid of points: `at(i / rows, j / columns)` gives `{ point, skin, spot }`. */
function sheet(rows, columns, at, every) {
  const [positions, uvs, spots, indices, touching] = [[], [], [], [], []];
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= columns; j++) {
      const { point, skin, spot } = at(i / rows, j / columns);
      if (i % every === 0 && j % every === 0) touching.push(positions.length / 3);
      positions.push(...point);
      uvs.push(...skin);
      spots.push(...spot);
      if (i === rows || j === columns) continue;
      const [a, b] = [i * (columns + 1) + j, (i + 1) * (columns + 1) + j];
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute('spot', new THREE.Float32BufferAttribute(spots, 2));
  geometry.setAttribute('crust', new THREE.Float32BufferAttribute(new Float32Array(positions.length / 3), 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  joinSeams(geometry);
  geometry.userData.touching = touching;
  return geometry;
}

/** Gives points that lie in the same place the same normal. */
function joinSeams(geometry) {
  const [positions, normals] = [geometry.getAttribute('position'), geometry.getAttribute('normal')];
  const sums = new Map();
  const keyOf = (i) => [positions.getX(i), positions.getY(i), positions.getZ(i)].map((v) => Math.round(v * 2e6)).join();
  const normal = new THREE.Vector3();
  for (let i = 0; i < positions.count; i++) {
    const key = keyOf(i);
    if (!sums.has(key)) sums.set(key, new THREE.Vector3());
    sums.get(key).add(normal.fromBufferAttribute(normals, i));
  }
  for (let i = 0; i < positions.count; i++) normals.setXYZ(i, ...normal.copy(sums.get(keyOf(i))).normalize());
}

function shred(kind, seed, { length, width, thick, arc }) {
  const random = seeded(seed);
  const [swing, lift, phase, skin, band] = [(random() * 0.7 + 0.3) * arc * (random() < 0.5 ? -1 : 1), (random() - 0.5) * 0.5, random() * 6, random(), 0.25 + random() * 0.5];
  return sheet(16, 8, (t, around) => {
    const along = t - 0.5;
    const turn = around * TAU;
    const taper = Math.sqrt(Math.max(0, 1 - Math.abs(along * 2) ** 7)) * (1 - 0.35 * Math.abs(along * 2) ** 2) * (1 + 0.10 * Math.sin(phase + t * 17));
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const across = Math.sign(c) * Math.abs(c) ** 0.6;
    const over = Math.sign(s) * Math.abs(s) ** 0.6;
    const angle = along * swing * 2;
    const radius = swing ? length / (swing * 2) : 0;
    const side = across * width * 0.5 * taper;
    const rise = lift * length * (along * along - 0.08) + 0.0005 * Math.sin(phase + t * 23);
    return {
      point: [(radius - side) * Math.sin(angle), over * thick * 0.5 * taper + rise, radius * (1 - Math.cos(angle)) + side * Math.cos(angle) - radius * (1 - Math.cos(swing)) * 0.35],
      skin: inRow(kind, skin + t * 0.10, band + across * 0.2), spot: [along * 2, across],
    };
  }, 4);
}

function leaf(seed) {
  const random = seeded(seed);
  const [phase, curl, skin] = [random() * 6, 0.25 + random() * 0.35, random()];
  const edge = [random() * 6, random() * 6];
  return sheet(26, 12, (t, v) => {
    const s = v * 2 - 1;
    const along = t - 0.5;
    const ragged = 1 + 0.16 * Math.sin(edge[s > 0 ? 1 : 0] + t * 15) + 0.09 * Math.sin(edge[s > 0 ? 0 : 1] + t * 37);
    const width = 0.0135 * Math.sqrt(Math.max(0.02, 1 - Math.abs(along * 2) ** 3.2)) * ragged;
    const ruffle = (0.0042 * Math.sin(phase + t * 19 + s * 1.5) + 0.0018 * Math.sin(phase * 2 + t * 43 - s * 2)) * s * s;
    return { point: [along * 0.058, ruffle + curl * 0.022 * (along * along * 4 - 0.33) + 0.007 * s * s, s * width], skin: inRow('lettuce', skin + t * 0.12, 0.5 + s * 0.45), spot: [along * 2, s] };
  }, 3);
}

function slice(seed, { radius, thick, middle }) {
  const random = seeded(seed);
  const [phase, warp] = [random() * 6, (random() - 0.5) * 0.0020];
  const profile = [[0, 1], [0.35, 1], [0.7, 1], [0.90, 1], [0.965, 0.9], [0.995, 0.55], [1, 0], [0.995, -0.55], [0.965, -0.9], [0.90, -1], [0.7, -1], [0.35, -1], [0, -1]];
  return sheet(profile.length - 1, 40, (p, around) => {
    const [out, up] = profile[Math.round(p * (profile.length - 1))];
    const turn = around * TAU;
    const far = out * radius * (1 + 0.022 * Math.sin(turn * 3 + phase) + 0.010 * Math.sin(turn * 5 + phase * 2));
    const [x, z] = [far * Math.cos(turn), far * Math.sin(turn)];
    return {
      point: [x, up * thick * 0.5 + warp * out * out * Math.cos(turn * 2 + phase), z],
      skin: [middle[0] + Math.cos(turn) * out * 0.243, middle[1] + Math.sin(turn) * out * 0.243], spot: [out * Math.cos(turn) * 0.9, out * Math.sin(turn) * 0.9],
    };
  }, 4);
}

function ring(seed) {
  const random = seeded(seed);
  const [phase, skin] = [random() * 6, random()];
  return sheet(28, 10, (t, v) => {
    const [turn, around] = [t * TAU, v * TAU];
    const radius = 0.0083 * (1 + 0.07 * Math.sin(turn * 3 + phase) + 0.05 * Math.sin(turn * 2));
    const out = radius + 0.0024 * Math.cos(around);
    return { point: [out * Math.cos(turn), 0.0019 * Math.sign(Math.sin(around)) * Math.abs(Math.sin(around)) ** 0.7 + 0.0008 * Math.sin(turn * 2 + phase), -out * Math.sin(turn)], skin: inRow('jalapeno', skin + t * 0.06, 0.5 + 0.3 * Math.cos(around)), spot: [0, Math.cos(around)] };
  }, 3);
}

function lump(kind, seed, { radius, squash, square, rough }) {
  const random = seeded(seed);
  const [a, b, c, skin] = [random() * 6, random() * 6, random() * 6, random()];
  const [rows, columns] = square ? [16, 24] : [9, 12];
  const power = (value) => Math.sign(value) * Math.abs(value) ** square;
  return sheet(rows, columns, (t, v) => {
    const [down, around] = [t * Math.PI, v * TAU];
    const unit = [Math.sin(down) * Math.cos(around), Math.cos(down), -Math.sin(down) * Math.sin(around)];
    const shaped = square ? [power(Math.sin(down)) * power(Math.cos(around)), power(Math.cos(down)), -power(Math.sin(down)) * power(Math.sin(around))] : [unit[0], unit[1], unit[2] * (1 - 0.25 * unit[0])];
    const bumps = 1 + rough * (Math.sin(a + unit[0] * 5 + unit[1] * 3) + Math.sin(b + unit[1] * 7 - unit[2] * 4) + 0.6 * Math.sin(c + unit[2] * 13 + unit[0] * 11));
    return { point: shaped.map((value, i) => value * radius * squash[i] * bumps), skin: inRow(kind, skin + v * 0.05, 0.3 + 0.4 * t), spot: [unit[0], unit[2]] };
  }, 3);
}

const rgb = (r, g, b) => new THREE.Color(r, g, b);

const KINDS = {
  red_cabbage: { shapes: [1, 2, 3].map((seed) => shred('red_cabbage', seed, { length: 0.050, width: 0.0036, thick: 0.0021, arc: 0.55 })), room: 160, serving: 64, unit: 0.050, half: 0.004, limp: 0.55, rim: rgb(0.17, 0.02, 0.11), rimmed: 0.75, core: rgb(0.62, 0.42, 0.54), cored: 0.30, wet: 0.45, soft: 0.12 },
  white_cabbage: { shapes: [4, 5, 6].map((seed) => shred('white_cabbage', seed, { length: 0.050, width: 0.0036, thick: 0.0021, arc: 0.55 })), room: 160, serving: 64, unit: 0.050, half: 0.004, limp: 0.55, rim: rgb(0.58, 0.68, 0.34), rimmed: 0.35, core: rgb(0.86, 0.87, 0.74), cored: 0.4, wet: 0.5, soft: 0.28 },
  carrot: { shapes: [7, 8, 9].map((seed) => shred('carrot', seed, { length: 0.044, width: 0.0029, thick: 0.0025, arc: 0.40 })), room: 160, serving: 64, unit: 0.044, half: 0.003, limp: 0.45, rim: rgb(0.66, 0.17, 0.01), rimmed: 0.4, core: none, cored: 0, wet: 0.5, soft: 0.16 },
  onion: { shapes: [10, 11, 12].map((seed) => shred('onion', seed, { length: 0.046, width: 0.0052, thick: 0.0016, arc: 0.85 })), room: 130, serving: 50, unit: 0.046, half: 0.005, limp: 0.5, rim: rgb(0.34, 0.06, 0.18), rimmed: 0.55, core: rgb(0.86, 0.82, 0.78), cored: 0.5, wet: 0.8, soft: 0.34 },
  lettuce: { shapes: [13, 14, 15].map(leaf), room: 70, serving: 26, unit: 0.058, half: 0.012, limp: 0.9, near: 0.018, rim: rgb(0.13, 0.27, 0.03), rimmed: 0.45, core: rgb(0.64, 0.72, 0.36), cored: 0.8, wet: 0.55, soft: 0.30 },
  tomato: { shapes: [16, 17].map((seed) => slice(seed, { radius: 0.034, thick: 0.0046, middle: [0.25, 0.75] })), room: 26, serving: 5, unit: 0.068, half: 0.034, limp: 0.12, near: 0.030, flat: 0.0056, rim: none, rimmed: 0, core: none, cored: 0, wet: 1, soft: 0.20, chambers: 1 },
  cucumber: { shapes: [18, 19].map((seed) => slice(seed, { radius: 0.0255, thick: 0.0042, middle: [0.75, 0.75] })), room: 32, serving: 7, unit: 0.051, half: 0.025, limp: 0.06, near: 0.024, flat: 0.0050, rim: none, rimmed: 0, core: none, cored: 0, wet: 0.9, soft: 0.26 },
  feta: { shapes: [20, 21, 22].map((seed) => lump('feta', seed, { radius: 0.0088, squash: [1, 0.95, 1.05], square: 0.28, rough: 0.022 })), room: 50, serving: 13, unit: 0.018, half: 0.009, limp: 0, near: 0.014, rim: none, rimmed: 0, core: none, cored: 0, wet: 0.12, soft: 0.22 },
  jalapeno: { shapes: [23, 24].map(ring), room: 110, serving: 24, unit: 0.021, half: 0.010, limp: 0.1, near: 0.013, rim: rgb(0.15, 0.24, 0.02), rimmed: 0.6, core: none, cored: 0, wet: 0.95, soft: 0.28 },
  corn: { shapes: [25, 26].map((seed) => lump('corn', seed, { radius: 0.0048, squash: [1.05, 0.72, 0.86], square: 0, rough: 0.03 })), room: 260, serving: 75, unit: 0.010, half: 0.005, limp: 0, near: 0.010, rim: none, rimmed: 0, core: none, cored: 0, wet: 0.8, soft: 0.30 },
};

function saladMaterial({ unit, rim, rimmed, core, cored, wet, soft, chambers = 0 }, atlas) {
  const own = { atlas: { value: atlas }, unitLength: { value: unit }, rimTint: { value: rim }, coreTint: { value: core }, chambers: { value: chambers }, amounts: { value: new THREE.Vector4(rimmed, cored, wet, soft) } };
  const material = new THREE.MeshStandardMaterial({ roughness: 0.5, envMapIntensity: 0, side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, own);
    bendInstances(shader, 'unitLength');
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float unitLength; varying vec2 vSkin;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSkin = uv + vec2( uv.y < 0.5 ? tone * 7.3 : 0.0, 0.0 );');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${surfacePattern}
        uniform sampler2D atlas; uniform vec3 rimTint, coreTint; uniform vec4 amounts; uniform float chambers; varying vec2 vSkin;
        float paleness( vec2 at ) { return dot( texture2D( atlas, at ).rgb, vec3( 0.4, 0.5, 0.1 ) ); }`)
      .replace('#include <map_fragment>', /* glsl */ `
        vec2 inMillimetres = vSpot * 8.0 + vTone * 40.0;
        float across = abs( vSpot.y );
        diffuseColor.rgb = texture2D( atlas, vSkin ).rgb * ( 0.88 + 0.24 * vTone );
        diffuseColor.rgb = mix( diffuseColor.rgb, coreTint, amounts.y * ( 1.0 - smoothstep( 0.05, 0.55, across ) ) );
        diffuseColor.rgb = mix( diffuseColor.rgb, rimTint, amounts.x * smoothstep( 0.55, 1.0, across + 0.3 * ( cloudy( inMillimetres * 0.4 ) - 0.5 ) ) );
        float jelly = 0.0, seed = 0.0;
        if ( chambers > 0.5 ) {
          float out2 = length( vSpot ) / 0.9, turn = atan( vSpot.y, vSpot.x ) + vTone * 6.0;
          float wobble = cloudy( vSpot * 3.0 + vTone * 9.0 ) - 0.5;
          float sector = cos( 5.0 * turn + 0.6 * sin( 2.0 * turn ) + wobble * 2.0 );
          jelly = smoothstep( -0.05, 0.30, sector ) * smoothstep( 0.26, 0.36, out2 + wobble * 0.12 ) * ( 1.0 - smoothstep( 0.74, 0.82, out2 + wobble * 0.08 ) );
          vec2 cell = vSpot * 9.5 + vTone * 30.0;
          vec2 within = fract( cell ) - 0.5 - 0.22 * ( vec2( hashed( floor( cell ) ), hashed( floor( cell ) + 31.0 ) ) - 0.5 );
          vec2 outward = normalize( vSpot + 1e-4 );
          vec2 oriented = vec2( dot( within, outward ), dot( within, vec2( - outward.y, outward.x ) ) * 1.9 );
          seed = ( 1.0 - smoothstep( 0.24, 0.32, length( oriented ) ) ) * step( 0.25, hashed( floor( cell ) + 7.0 ) ) * smoothstep( 0.5, 0.9, jelly );
          vec3 flesh = mix( vec3( 0.66, 0.085, 0.035 ), vec3( 0.80, 0.20, 0.10 ), cloudy( vSpot * 7.0 + 3.0 ) );
          flesh = mix( flesh, vec3( 0.82, 0.42, 0.27 ), 0.65 * ( 1.0 - smoothstep( 0.04, 0.20, out2 ) ) );
          flesh = mix( flesh, vec3( 0.47, 0.13, 0.02 ), jelly * 0.85 );
          flesh = mix( flesh, vec3( 0.84, 0.66, 0.36 ), seed );
          diffuseColor.rgb = mix( flesh, vec3( 0.50, 0.025, 0.012 ), smoothstep( 0.93, 0.97, out2 ) );
        }
        float juice = amounts.z * smoothstep( 0.35, 0.70, cloudy( inMillimetres * 0.3 + 11.0 ) );
        juice = max( juice, jelly );`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix( 0.62, 0.22, juice );')
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
        vec2 step2 = vec2( 1.0 / 1024.0, 0.0 );
        float here = paleness( vSkin );
        vec2 slope = vec2( paleness( vSkin + step2.xy ) - here, paleness( vSkin + step2.yx ) - here );
        float raised = seed * 0.0006 - jelly * 0.0009;
        normal = bumped( - vViewPosition, normal, vSkin, - slope * 2.2 );
        if ( chambers > 0.5 ) {
          vec3 acrossX = dFdx( - vViewPosition ), acrossY = dFdy( - vViewPosition );
          vec3 r1 = cross( acrossY, normal ), r2 = cross( normal, acrossX );
          float det = dot( acrossX, r1 );
          normal = normalize( abs( det ) * normal - sign( det ) * ( dFdx( raised ) * r1 + dFdy( raised ) * r2 ) );
        }`)
      .replace('#include <lights_fragment_maps>', /* glsl */ `
        vec3 skyward = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
        float facing = dot( normal, skyward );
        float buried = vGlow.a * mix( 0.58 + 0.46 * facing, 0.80, amounts.w );
        irradiance += vGlow.rgb * PI * buried * ( 1.0 + amounts.w * 0.5 * pow( 1.0 - abs( dot( normal, geometryViewDir ) ), 2.0 ) );
        vec3 lamp = normalize( geometryViewDir + normalize( ( viewMatrix * vec4( 0.25, 1.0, 0.0, 0.0 ) ).xyz ) );
        vec3 window = normalize( geometryViewDir + normalize( ( viewMatrix * vec4( 0.8, 0.5, -0.3, 0.0 ) ).xyz ) );
        float sheen = pow( max( dot( normal, lamp ), 0.0 ), mix( 14.0, 90.0, juice ) ) + 0.35 * pow( max( dot( normal, window ), 0.0 ), mix( 14.0, 70.0, juice ) );
        radiance += vGlow.rgb * buried * ( 0.35 + mix( 0.6, 12.0, juice ) * sheen );`);
  };
  material.customProgramCacheKey = () => 'salad';
  return material;
}

/** The shapes salad comes in, for the flakes to keep track of. */
export function saladShapes(atlas) {
  return Object.entries(KINDS).flatMap(([kind, { shapes, room, serving, near = 0.012, unit, half, limp, flat, ...look }]) => {
    const material = saladMaterial({ unit, ...look }, atlas);
    return shapes.map((geometry) => ({ geometry, material, room, unit, half, limp, near, flat, kind, bulk: HELPING / serving }));
  });
}

const hollowing = {
  position: /* glsl */ `
    vec2 overTrays = ( position.xz - vec2( ${GROUND.x.toFixed(2)}, ${GROUND.z.toFixed(2)} ) ) / vec2( ${GROUND.wide.toFixed(2)}, ${GROUND.deep.toFixed(2)} );
    bool inTrays = all( greaterThan( overTrays, vec2( 0.0 ) ) ) && all( lessThan( overTrays, vec2( 1.0 ) ) ) && position.y > 0.84 && position.y < 1.0;
    vTaken = inTrays ? textureLod( taken, overTrays, 0.0 ).r : 0.0;
    transformed.y -= vTaken;`,
};

/** The trays of cut salad on the counter: every helping leaves a hollow. */
export class Salad {
  constructor({ scene, shop, flakes }) {
    this.flakes = flakes;
    this.depths = new Float32Array(WIDE * DEEP);
    this.texture = new THREE.DataTexture(new Uint16Array(WIDE * DEEP), WIDE, DEEP, THREE.RedFormat, THREE.HalfFloatType);
    this.texture.minFilter = this.texture.magFilter = THREE.LinearFilter;
    this.texture.needsUpdate = true;
    this.turn = 0;
    shop.traverse(({ isMesh, material }) => isMesh && material.name === 'veg' && this.hollow(material));
    this.toppings = Object.entries(LOOSE_ON_TOP).flatMap(([kind, scatter]) => this.top(kind, scatter));
    this.meshes = this.toppings.map(({ mesh }) => mesh);
    scene.add(...this.meshes);
    this.toppings.forEach((topping) => this.lay(topping));
  }

  /** Scatters single pieces over a tray. */
  top(kind, { count, deep, tipped }) {
    const row = TRAYS.kinds.findIndex((kinds) => kinds.includes(kind));
    const tray = { kind, x: TRAYS.x[row], z: TRAYS.z - TRAYS.kinds[row].indexOf(kind) * TRAYS.apart };
    const shapes = this.flakes.shapes.filter((shape) => shape.kind === kind);
    return shapes.map((shape) => {
      const share = Math.round(count / shapes.length);
      const geometry = new THREE.BufferGeometry().setIndex(shape.mesh.geometry.index);
      for (const name of ['position', 'normal', 'uv', 'spot', 'crust']) geometry.setAttribute(name, shape.mesh.geometry.getAttribute(name));
      const looks = { glow: new Float32Array(share * 4), flex: new Float32Array(share * 3), carried: new Float32Array(share), cooked: new Float32Array(share), tone: Float32Array.from({ length: share }, Math.random) };
      const pieces = Array.from({ length: share }, (_, i) => {
        const [x, z] = [tray.x + (Math.random() * 2 - 1) * TRAYS.half.x * 0.93, tray.z + (Math.random() * 2 - 1) * TRAYS.half.z * 0.94];
        const height = this.deepest(tray, x, z) / MOST_TAKEN + shape.half * 0.35 + Math.random() * deep;
        const turn = tipped ? new THREE.Quaternion().setFromEuler(new THREE.Euler((Math.random() - 0.5) * tipped * 2, Math.random() * TAU, (Math.random() - 0.5) * tipped * 2)) : new THREE.Quaternion().random();
        const position = new THREE.Vector3(x, TRAYS.floor + height, z);
        looks.glow.set([...lightAt(position.clone().setY(0.96)).multiplyScalar(1.5).toArray(), FULL_LIGHT + 0.38 * Math.random()], i * 4);
        return { position, turn, size: 0.85 + Math.random() * 0.3 };
      });
      for (const [name, values] of Object.entries(looks)) geometry.setAttribute(name, new THREE.InstancedBufferAttribute(values, values.length / share));
      const mesh = new THREE.InstancedMesh(geometry, shape.mesh.material, share);
      mesh.frustumCulled = false;
      return { mesh, pieces };
    });
  }

  lay({ mesh, pieces }) {
    const matrix = new THREE.Matrix4();
    const [at, scale] = [new THREE.Vector3(), new THREE.Vector3()];
    pieces.forEach(({ position, turn, size }, i) => {
      at.copy(position).setY(position.y - this.takenAt(position));
      mesh.setMatrixAt(i, matrix.compose(at, turn, scale.setScalar(size)));
    });
    mesh.instanceMatrix.needsUpdate = true;
  }

  /** Sinks the modelled heaps by as much as was taken. */
  hollow(material) {
    const dress = material.onBeforeCompile;
    const key = material.customProgramCacheKey;
    material.onBeforeCompile = (shader, renderer) => {
      dress.call(material, shader, renderer);
      shader.uniforms.taken = { value: this.texture };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform highp sampler2D taken; varying float vTaken;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>${hollowing.position}`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vTaken;')
        .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= 1.0 - 13.0 * min( vTaken, 0.05 );');
    };
    material.customProgramCacheKey = () => `${key.call(material)}-hollow`;
    material.needsUpdate = true;
  }

  /** Which tray a point is over, if any. */
  trayAt(x, z) {
    const { half, apart } = TRAYS;
    const row = TRAYS.x.findIndex((middle) => Math.abs(x - middle) < half.x);
    const column = Math.round((TRAYS.z - z) / apart);
    if (row < 0 || column < 0 || column > 4 || Math.abs(z - TRAYS.z + column * apart) > half.z) return null;
    return { kind: TRAYS.kinds[row][column], x: TRAYS.x[row], z: TRAYS.z - column * apart };
  }

  cellAt(x, z) {
    const column = THREE.MathUtils.clamp(Math.floor((x - GROUND.x) / GROUND.cell), 0, WIDE - 1);
    return THREE.MathUtils.clamp(Math.floor((z - GROUND.z) / GROUND.cell), 0, DEEP - 1) * WIDE + column;
  }

  /** How far the salad has sunk below its full heap here. */
  takenAt({ x, y, z }) {
    return y > 0.84 && y < TRAYS.top && this.trayAt(x, z) ? this.depths[this.cellAt(x, z)] : 0;
  }

  /** The tray a ray reaches, unless something solid is in the way. */
  along(ray, solids) {
    const found = solids.hit(ray, REACH);
    if (!found || found.point.y < 0.84 || found.point.y > TRAYS.top) return null;
    const tray = this.trayAt(found.point.x, found.point.z);
    return tray && { tray, distance: found.distance, point: found.point.clone().setY(found.point.y - this.takenAt(found.point)) };
  }

  /** How much may be dug out here before the tray would show. */
  deepest(tray, x, z) {
    const share = (away, half) => Math.sqrt(Math.max(0, 1 - Math.abs(away / half) ** 3));
    return MOST_TAKEN * HEAPED[tray.kind] * share(x - tray.x, TRAYS.half.x) * share(z - tray.z, TRAYS.half.z);
  }

  dig(tray, { x, z }) {
    const cells = [];
    for (let dz = -TRAYS.half.z; dz <= TRAYS.half.z; dz += GROUND.cell) {
      for (let dx = -TRAYS.half.x; dx <= TRAYS.half.x; dx += GROUND.cell) {
        const at = { x: tray.x + dx, z: tray.z + dz };
        const away = Math.hypot(at.x - x, at.z - z) / SCOOP.radius;
        const cell = this.cellAt(at.x, at.z);
        const most = this.deepest(tray, at.x, at.z);
        cells.push({ cell, most });
        if (away < 1) this.depths[cell] = Math.min(most, this.depths[cell] + SCOOP.depth * (1 - away * away) ** 2 * (0.8 + Math.random() * 0.4));
      }
    }
    for (let pass = 0; pass < 4; pass++) this.slump(cells);
    for (const { cell } of cells) this.texture.image.data[cell] = THREE.DataUtils.toHalfFloat(this.depths[cell]);
    this.texture.needsUpdate = true;
    this.toppings.forEach((topping) => this.lay(topping));
  }

  /** Lets steep sides of a hollow slide in. */
  slump(cells) {
    const steepest = STEEPEST * GROUND.cell;
    for (const { cell, most } of cells) {
      for (const next of [cell + 1, cell - 1, cell + WIDE, cell - WIDE]) {
        const over = this.depths[next] - this.depths[cell] - steepest;
        if (over <= 0) continue;
        const moved = Math.min(over / 2, most - this.depths[cell]);
        if (moved <= 0) continue;
        this.depths[cell] += moved;
        this.depths[next] -= moved;
      }
    }
  }

  /** A helping between the jaws: `jaws` turns places in the tongs' space into the shop's. */
  serve(tray, point, { position, quaternion }, middle, reach) {
    const { kind } = tray;
    const shapes = this.flakes.shapes.filter((shape) => shape.kind === kind);
    const light = lightAt(point).toArray().map((c) => c * 0.8);
    const { serving } = KINDS[kind];
    const spread = () => (Math.random() + Math.random() - 1);
    this.dig(tray, point);
    return Array.from({ length: serving }, (_, i) => {
      const shape = shapes[this.turn++ % shapes.length];
      const size = 0.86 + Math.random() * 0.26;
      const at = new THREE.Vector3(spread() * 0.022, spread() * reach.y, spread() * reach.z).add(middle);
      const facing = new THREE.Quaternion().random();
      if (shape.flat) {
        at.set((i - (serving - 1) / 2) * shape.flat, middle.y + (Math.random() - 0.5) * 0.012, middle.z + (Math.random() - 0.5) * 0.014);
        facing.setFromEuler(new THREE.Euler(Math.random() * TAU, 0, Math.PI / 2 + (Math.random() - 0.5) * 0.12, 'ZYX'));
      }
      const piece = this.flakes.claim(shape, { size, length: shape.unit * size, light, position: new THREE.Vector3(), curl: 1, resting: true, held: true });
      this.flakes.place(piece, at.applyQuaternion(quaternion).add(position), facing.premultiply(quaternion));
      return piece;
    });
  }
}
