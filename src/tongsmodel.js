import * as THREE from 'three';

export const LENGTH = 0.27;
const SHEET = 0.0010;
const SCOOP_FROM = 0.78;
const FACES = 10;
const ROUND = [0.25, 0.5, 0.75];
const WHITE = new THREE.Color(1, 1, 1);
const SCORCHED = new THREE.Color(0.66, 0.52, 0.38);

/** The inside of an arm at this share of its length: half its width, how far its middle bows out and how much further in its edges are. */
export function profileAt(s) {
  const scoop = THREE.MathUtils.smoothstep(s, 0.80, 0.90);
  const rounded = Math.sqrt(Math.max(0, 1 - Math.max(0, (s - 0.93) / 0.07) ** 2.4));
  const scallop = 1 + 0.07 * scoop * Math.cos(s * 230);
  return {
    half: (0.0068 + 0.0016 * Math.sin(s * Math.PI) + 0.0075 * scoop) * scallop * Math.max(rounded, 0.12),
    middle: 0.007 + 0.0115 * Math.sin(Math.min(1, s * 1.1) * Math.PI) + 0.004 * scoop,
    cupped: 0.0060,
    scoop,
  };
}

/** A point on the arm's inside, moved outwards by `out`. */
function surfaceAt(s, v, out) {
  const { half, middle, cupped, scoop } = profileAt(s);
  const steepness = THREE.MathUtils.lerp(4, 2, scoop);
  const bent = Math.abs(v) ** steepness;
  const flute = 0.0007 * scoop * v * v * (1 + Math.cos(s * 230));
  const slope = (cupped * steepness * Math.abs(v) ** (steepness - 1) * Math.sign(v)) / half;
  const size = Math.hypot(1, slope);
  return [middle - cupped * bent + flute + out / size, v * half + (out * slope) / size, -s * LENGTH];
}

/** A closed skin round a bent sheet lying between two distances outside the arm's inner face. */
function sheet(stations, inside, outside, tint) {
  const positions = [];
  const uvs = [];
  const colors = [];
  const indices = [];
  const section = [];
  for (let j = 0; j <= FACES; j++) section.push([(j / FACES) * 2 - 1, 0, 0]);
  for (const r of ROUND) section.push([1, r, Math.sin(r * Math.PI)]);
  for (let j = FACES; j >= 0; j--) section.push([(j / FACES) * 2 - 1, 1, 0]);
  for (const r of ROUND) section.push([-1, 1 - r, Math.sin(r * Math.PI)]);
  const around = section.length;
  for (const s of stations) {
    const [low, high] = [inside(s), outside(s)];
    section.forEach(([v, share, round], j) => {
      const [x, y, z] = surfaceAt(s, v, THREE.MathUtils.lerp(low, high, share));
      positions.push(x, y + v * round * (high - low) * 0.5, z);
      uvs.push((s * LENGTH) / 0.09, (v * 0.5 + share * 0.37) * 0.3);
      colors.push(...tint(s, v));
    });
  }
  const last = (stations.length - 1) * around;
  for (let i = 0; i < stations.length - 1; i++) {
    for (let j = 0; j < around; j++) {
      const [a, b] = [i * around + j, i * around + ((j + 1) % around)];
      indices.push(a, b, a + around, b, b + around, a + around);
    }
  }
  for (let j = 0; j < FACES; j++) {
    const [a, b] = [j, j + 1];
    const [c, d] = [2 * FACES + 1 + ROUND.length - j, 2 * FACES + ROUND.length - j];
    indices.push(a, c, b, b, c, d, last + a, last + b, last + c, last + b, last + d, last + c);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const between = (from, to, count) => Array.from({ length: count + 1 }, (_, i) => THREE.MathUtils.lerp(from, to, i / count));

export function armGeometry() {
  const stamped = (s) => SHEET + 0.0006 * THREE.MathUtils.smoothstep(s, 0.58, 0.61) * (1 - THREE.MathUtils.smoothstep(s, 0.74, 0.78));
  const scorch = (s, v) => {
    const uneven = 0.5 + 0.5 * Math.sin(s * 61 + v * 2.3) * Math.sin(s * 37 - v * 4.1);
    return WHITE.clone().lerp(SCORCHED, THREE.MathUtils.smoothstep(s + uneven * 0.07, 0.86, 1.05) * 0.8);
  };
  return sheet([...between(0, SCOOP_FROM, 44).slice(0, -1), ...between(SCOOP_FROM, 1, 84)], () => 0, stamped, scorch);
}

export function gripGeometry() {
  const [from, to] = [0.10, 0.56];
  const thickness = (s) => {
    const end = Math.min(s - from, to - s) / 0.018;
    const swelling = Math.sqrt(1 - (1 - Math.min(1, Math.max(0, end))) ** 2);
    const ribbed = THREE.MathUtils.smoothstep(s, 0.20, 0.22) * (1 - THREE.MathUtils.smoothstep(s, 0.46, 0.48));
    return SHEET + 0.0002 + 0.0019 * swelling + 0.0005 * ribbed * Math.sin(s * 260);
  };
  return sheet([...between(from, from + 0.018, 6).slice(0, -1), ...between(from + 0.018, to - 0.018, 150).slice(0, -1), ...between(to - 0.018, to, 6)], () => SHEET, thickness, () => WHITE);
}

/** The pin, its rivet heads, the coil spring round it and the ring that locks the arms shut. */
export function hingeParts() {
  const clip = new THREE.CylinderGeometry(0.0078, 0.0078, 0.0134, 28, 1, true, -Math.PI / 2, Math.PI);
  const pin = new THREE.CylinderGeometry(0.0017, 0.0017, 0.0170, 16);
  const heads = [1, -1].map((side) => new THREE.SphereGeometry(0.0030, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.55, 1).rotateX(side > 0 ? 0 : Math.PI).translate(0, side * 0.0082, 0));
  const turns = 6;
  const coil = new THREE.CatmullRomCurve3(Array.from({ length: turns * 12 + 1 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(angle) * 0.0036, (i / (turns * 12) - 0.5) * 0.0105, Math.sin(angle) * 0.0036);
  }));
  const loop = new THREE.CatmullRomCurve3([[0.0012, 0.0070], [0.0022, 0.012], [0.0078, 0.018], [0.0086, 0.026], [0, 0.0325], [-0.0086, 0.026], [-0.0078, 0.018], [-0.0022, 0.012], [-0.0012, 0.0070]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
  return [clip, pin, ...heads, new THREE.TubeGeometry(coil, turns * 20, 0.00075, 8), new THREE.TubeGeometry(loop, 72, 0.0011, 10)];
}

function noiseField(width, height, stretchX, stretchY) {
  const [columns, rows] = [Math.ceil(width / stretchX), Math.ceil(height / stretchY)];
  const values = Float32Array.from({ length: columns * rows }, () => Math.random());
  return (x, y) => {
    const [u, v] = [x / stretchX, y / stretchY];
    const [i, j] = [Math.floor(u), Math.floor(v)];
    const at = (a, b) => values[(b % rows) * columns + (a % columns)];
    const [f, g] = [THREE.MathUtils.smoothstep(u - i, 0, 1), THREE.MathUtils.smoothstep(v - j, 0, 1)];
    return THREE.MathUtils.lerp(THREE.MathUtils.lerp(at(i, j), at(i + 1, j), f), THREE.MathUtils.lerp(at(i, j + 1), at(i + 1, j + 1), f), g);
  };
}

function texture(width, height, colorSpace, valueAt) {
  const data = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) data.set([...valueAt(x, y).map((v) => THREE.MathUtils.clamp(v, 0, 1) * 255), 255], (y * width + x) * 4);
  const made = new THREE.DataTexture(data, width, height);
  Object.assign(made, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 8, colorSpace, needsUpdate: true });
  return made;
}

/** Brushed stainless steel with greasy smears. */
export function steelMaterial() {
  const [width, height] = [512, 256];
  const [fine, long, smear, blot] = [noiseField(width, height, 64, 1), noiseField(width, height, 256, 2), noiseField(width, height, 64, 32), noiseField(width, height, 16, 16)];
  const brushed = (x, y) => 0.6 * fine(x, y) + 0.4 * long(x, y);
  const greasy = (x, y) => THREE.MathUtils.smoothstep(0.7 * smear(x, y) + 0.3 * blot(x, y), 0.48, 0.72);
  return new THREE.MeshStandardMaterial({
    metalness: 1, roughness: 1, color: 0xcfd0cf, vertexColors: true, bumpScale: 0.12,
    map: texture(width, height, THREE.SRGBColorSpace, (x, y) => [1, 0.985, 0.95].map((c, i) => c * (0.93 + 0.07 * brushed(x, y) - greasy(x, y) * [0.07, 0.10, 0.15][i]))),
    roughnessMap: texture(width, height, THREE.NoColorSpace, (x, y) => [0, 0.20 + 0.10 * brushed(x, y) + 0.22 * greasy(x, y), 1]),
    bumpMap: texture(width, height, THREE.NoColorSpace, (x, y) => [brushed(x, y), 0, 0]),
  });
}

export function siliconeMaterial() {
  const [grain, worn] = [noiseField(256, 256, 2, 2), noiseField(256, 256, 32, 32)];
  return new THREE.MeshStandardMaterial({
    color: 0x1b1b1c, roughness: 1, bumpScale: 0.25,
    roughnessMap: texture(256, 256, THREE.NoColorSpace, (x, y) => [0, 0.46 + 0.10 * grain(x, y) + 0.22 * worn(x, y), 1]),
    bumpMap: texture(256, 256, THREE.NoColorSpace, (x, y) => [grain(x, y), 0, 0]),
  });
}
