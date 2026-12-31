import * as THREE from 'three';
import { inHandDepth, inHandHead, inHandUniforms } from './inhand.js';
import { useBakedLight } from './materials.js';

const BAKED = { equator: 0.0145, height: 0.052 };
export const LOAF = { radius: 0.092, height: 0.074, equator: 0.0175, hinge: 0.031, crease: 0.012, spacing: 0.0690 };
const DOME_STEPS = 24;
const UP = new THREE.Vector3(0, 1, 0);

/** How far the upper lip of a cut loaf is raised at x, and how steeply it rises there. */
export function lipAt(x, gape) {
  const past = x - LOAF.hinge;
  const { crease } = LOAF;
  if (past <= -crease) return { lift: 0, slope: 0 };
  if (past >= crease) return { lift: gape * past, slope: gape };
  return { lift: (gape * (past + crease) ** 2) / (4 * crease), slope: (gape * (past + crease)) / (2 * crease) };
}

/** Height of a baked loaf's top at evenly spaced distances from its middle. */
function domeOf(geometry) {
  const positions = geometry.getAttribute('position');
  const heights = new Array(DOME_STEPS + 1).fill(0);
  for (let i = 0; i < positions.count; i++) {
    const step = Math.min(DOME_STEPS, Math.round((Math.hypot(positions.getX(i), positions.getZ(i)) / LOAF.radius) * DOME_STEPS));
    heights[step] = Math.max(heights[step], positions.getY(i));
  }
  for (let step = DOME_STEPS - 1; step >= 0; step--) heights[step] = Math.max(heights[step], heights[step + 1]);
  return heights;
}

/** Lets the dough rise to the loaf's full height, the dome more than the base. */
function risen(geometry) {
  const [positions, normals] = [geometry.getAttribute('position'), geometry.getAttribute('normal')];
  const base = LOAF.equator / BAKED.equator;
  const dome = (LOAF.height - LOAF.equator) / (BAKED.height - BAKED.equator);
  const normal = new THREE.Vector3();
  for (let i = 0; i < positions.count; i++) {
    const above = positions.getY(i) - BAKED.equator;
    const stretch = above > 0 ? dome : base;
    positions.setY(i, LOAF.equator + above * stretch);
    normal.fromBufferAttribute(normals, i);
    normal.y /= stretch;
    normals.setXYZ(i, ...normal.normalize());
  }
  return geometry;
}

const vertexHead = /* glsl */ `
  attribute vec4 part;
  attribute float toasted;
  attribute vec4 pose;
  attribute vec2 covered;
  attribute float carried;
  ${inHandHead}
  varying vec4 vPart;
  varying float vToasted;
  varying vec4 vPose;
  varying vec2 vCovered;
  varying vec3 vLocal;
  vec2 lipAt( float x ) {
    float past = x - ${LOAF.hinge};
    float crease = ${LOAF.crease};
    float eased = clamp( past + crease, 0.0, 2.0 * crease );
    return pose.x * part.r * vec2( eased * eased / ( 4.0 * crease ) + max( past - crease, 0.0 ), eased / ( 2.0 * crease ) );
  }`;

const colour = /* glsl */ `
  float kind = vPart.g;
  bool crumbSide = kind < 0.15;
  bool seed = kind > 0.15 && kind < 0.8;
  vec3 dough = diffuseColor.rgb;
  float patchy = dot( dough, vec3( 0.4, 0.4, 0.2 ) );
  if ( seed ) dough = kind > 0.45 ? vec3( 0.80, 0.64, 0.38 ) : vec3( 0.028, 0.024, 0.026 );
  if ( crumbSide ) dough = mix( dough, vec3( 0.52, 0.27, 0.10 ), smoothstep( 0.965, 0.99, vPart.b ) );
  float toast = vToasted;
  float raised = smoothstep( 0.018, 0.066, vLocal.y );
  float uneven = 0.5 + 0.5 * sin( vLocal.x * 61.0 + 2.0 * sin( vLocal.z * 47.0 ) ) * sin( vLocal.z * 53.0 + 1.3 );
  float exposed = crumbSide ? 0.30 * smoothstep( 0.50, 1.0, vPart.b ) : 0.55 + 0.30 * raised + 0.25 * uneven - 0.9 * ( patchy - 0.36 );
  float golden = smoothstep( 0.0, 1.0, toast ) * clamp( exposed, 0.0, 1.0 );
  float dark = smoothstep( 0.55, 1.5, toast + 0.5 * ( exposed - 0.75 ) ) * ( crumbSide ? 0.25 : 1.0 );
  float charred = smoothstep( 1.4, 2.6, toast + 0.35 * ( exposed - 0.7 ) );
  if ( ! crumbSide && ! seed ) dough = mix( dough * vec3( 0.55, 0.58, 0.62 ) + vec3( 0.34, 0.255, 0.150 ), dough, smoothstep( 0.0, 0.8, toast ) );
  dough = mix( dough, dough * vec3( 0.86, 0.62, 0.36 ), golden );
  dough = mix( dough, vec3( 0.20, 0.075, 0.022 ), dark * 0.62 );
  dough = mix( dough, vec3( 0.014, 0.011, 0.010 ), charred * ( crumbSide ? 0.75 : 0.96 ) );
  float dusty = vPose.z * smoothstep( 0.0, 0.5, vPose.z + ( crumbSide ? - 0.25 : 0.15 ) * uneven + 0.25 * raised );
  diffuseColor.rgb = mix( dough, vec3( 0.90, 0.885, 0.84 ), dusty );`;

const shade = /* glsl */ `
  float gap = max( vLocal.x - ${LOAF.hinge}, 0.0 ) * vPose.x;
  float enclosed = vPart.g < 0.15 ? 0.06 + 0.94 * smoothstep( 0.0, 0.026, gap ) : 1.0;
  float under = mix( 1.0, smoothstep( - 0.004, 0.016, vLocal.y ), vCovered.x * 0.88 );
  float over = mix( 1.0, 1.0 - smoothstep( 0.046, 0.073, vLocal.y ), vCovered.y * 0.94 );
  float side = vPart.g < 0.15 ? 1.0 : 0.62 + 0.38 * smoothstep( 0.0, 0.048, vLocal.y );
  baked *= enclosed * under * over * side;
  float reach = dot( baked, vec3( 0.3, 0.55, 0.15 ) );
  float fromAbove = 0.30 + 1.0 * smoothstep( - 0.25, 1.0, facingWorld.y );
  baked = mix( baked, vec3( 1.35, 0.92, 0.52 ) * ( 0.05 + reach * 1.25 ) * fromAbove, vPose.y * 0.85 );`;

function breadMaterial(source) {
  const material = source.clone();
  material.vertexColors = false;
  material.side = THREE.FrontSide;
  for (const map of [material.map, material.normalMap]) map.anisotropy = 8;
  material.normalScale.setScalar(0.8);
  useBakedLight(material, 'volume', { shade });
  const light = material.onBeforeCompile;
  material.onBeforeCompile = (shader) => {
    light(shader);
    Object.assign(shader.uniforms, inHandUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>${vertexHead}`)
      .replace('#include <project_vertex>', `#include <project_vertex>${inHandDepth('carried')}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        objectNormal.x -= lipAt( position.x ).y * objectNormal.y;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vPart = part; vToasted = toasted; vPose = pose; vCovered = covered; vLocal = position;
        transformed.y += lipAt( position.x ).x;`);
    const head = 'varying vec4 vPart; varying float vToasted; varying vec4 vPose; varying vec2 vCovered; varying vec3 vLocal;';
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${head}`)
      .replace('#include <map_fragment>', `#include <map_fragment>${colour}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( crumbSide ? 0.95 : seed ? 0.45 : roughnessFactor, 0.9, charred );')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3( 1.0, 0.66, 0.34 ) * vPose.w * 0.16;');
  };
  material.customProgramCacheKey = () => 'bread';
  return material;
}

const FILLED = 0.24;
const OFFERED = 0.80;

export class Loaf {
  constructor(index) {
    this.index = index;
    this.position = new THREE.Vector3(0, -5, 0);
    this.quaternion = new THREE.Quaternion();
    this.up = new THREE.Vector3();
    this.goal = { position: new THREE.Vector3(0, -5, 0), quaternion: new THREE.Quaternion() };
    this.renew();
  }

  renew() {
    Object.assign(this, { filled: 0, offered: false, toast: 0, heat: 0, slit: 0, gape: 0, gapeSpeed: 0, gapeGoal: 0, above: 0, below: 0, glow: 0, inviting: false, inOven: false, warmth: 0, powder: 0, carried: false, adrift: false, support: null, stiffness: 11 });
  }

  get raw() {
    return this.toast < 0.05 && this.slit === 0 && this.powder < 0.05;
  }

  /** Sends the loaf to rest on a surface at the given height. */
  lay(x, y, z, yaw = 0) {
    this.goal.position.set(x, y, z);
    this.goal.quaternion.setFromAxisAngle(UP, yaw);
    this.support = y;
    this.route = null;
  }

  /** Passes through a waypoint before coming to rest, to enter an opening from the front. */
  slide(via, x, y, z) {
    this.lay(x, y, z);
    this.route = { via, end: this.goal.position.clone() };
    this.goal.position.copy(via);
  }

  /** Height of its lowest point, whichever way up it lies. */
  get bottom() {
    return this.position.y + Math.min(0, this.up.set(0, 1, 0).applyQuaternion(this.quaternion).y) * LOAF.height;
  }

  settle() {
    this.position.copy(this.goal.position);
    this.quaternion.copy(this.goal.quaternion);
  }

  update(dt) {
    if (this.route && this.position.distanceTo(this.route.via) < 0.05) {
      this.goal.position.copy(this.route.end);
      this.route = null;
    }
    const ease = 1 - Math.exp(-this.stiffness * dt);
    if (!this.adrift) {
      this.position.lerp(this.goal.position, ease);
      this.quaternion.slerp(this.goal.quaternion, ease);
    }
    const gapeGoal = Math.max(this.gapeGoal, this.offered ? OFFERED : 0, this.filled * FILLED);
    this.gapeSpeed += ((gapeGoal - this.gape) * 130 - this.gapeSpeed * 13) * dt;
    this.gape = Math.max(0, this.gape + this.gapeSpeed * dt);
    this.glow = THREE.MathUtils.lerp(this.glow, this.inviting ? 1 : 0, 1 - Math.exp(-10 * dt));
    this.warmth = THREE.MathUtils.lerp(this.warmth, this.inOven ? 1 : 0, 1 - Math.exp(-6 * dt));
    this.heat = Math.max(0, this.heat - dt / 24);
  }
}

const shadowShader = {
  vertexShader: `attribute float strength; varying float vStrength; varying vec2 vAt;
    void main() { vStrength = strength; vAt = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4( position, 1.0 ); }`,
  fragmentShader: `varying float vStrength; varying vec2 vAt;
    void main() { gl_FragColor = vec4( 0.0, 0.0, 0.0, vStrength * ( 1.0 - smoothstep( 0.60, 1.0, length( vAt ) ) ) ); }`,
};

/** Draws every loaf in the shop, each with its own toasting, slit and pose, plus the soft shadow it rests in. */
export class LoafBatch {
  constructor(scene, model, count) {
    const source = model.getObjectByName('loaf');
    const geometry = risen(source.geometry.clone());
    this.dome = domeOf(geometry);
    geometry.setAttribute('part', geometry.getAttribute('color'));
    geometry.deleteAttribute('color');
    this.loaves = Array.from({ length: count }, (_, i) => new Loaf(i));
    this.attributes = {};
    for (const [name, size] of [['toasted', 1], ['pose', 4], ['covered', 2], ['carried', 1]]) {
      this.attributes[name] = new THREE.InstancedBufferAttribute(new Float32Array(count * size), size).setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute(name, this.attributes[name]);
    }
    this.mesh = new THREE.InstancedMesh(geometry, breadMaterial(source.material), count);
    const plane = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.strength = new THREE.InstancedBufferAttribute(new Float32Array(count), 1).setUsage(THREE.DynamicDrawUsage);
    plane.setAttribute('strength', this.strength);
    this.shadows = new THREE.InstancedMesh(plane, new THREE.ShaderMaterial({ ...shadowShader, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), count);
    this.mesh.frustumCulled = this.shadows.frustumCulled = false;
    scene.add(this.mesh, this.shadows);
    this.matrix = new THREE.Matrix4();
    this.flat = new THREE.Quaternion();
  }

  /** How high a whole loaf's top stands above its base, this far from its middle. */
  domeAt(far) {
    const at = Math.min(far / LOAF.radius, 1) * DOME_STEPS;
    const step = Math.min(DOME_STEPS - 1, Math.floor(at));
    return THREE.MathUtils.lerp(this.dome[step], this.dome[step + 1], at - step);
  }

  update(dt) {
    const { toasted, pose, covered, carried } = this.attributes;
    const size = new THREE.Vector3(1, 1, 1);
    for (const loaf of this.loaves) {
      const i = loaf.index;
      loaf.update(dt);
      this.mesh.setMatrixAt(i, this.matrix.compose(loaf.position, loaf.quaternion, size));
      toasted.setX(i, loaf.toast);
      pose.setXYZW(i, loaf.gape, loaf.warmth, loaf.powder, loaf.glow);
      covered.setXY(i, loaf.below, loaf.above);
      carried.setX(i, loaf.carried ? 1 : 0);
      const drop = loaf.support === null ? 1 : loaf.bottom - loaf.support;
      this.strength.setX(i, loaf.support === null ? 0 : 0.85 * Math.exp(-Math.max(drop, 0) * 26));
      const spread = 0.128 + Math.max(drop, 0) * 0.35;
      this.shadows.setMatrixAt(i, this.matrix.compose(new THREE.Vector3(loaf.position.x, (loaf.support ?? -5) + 0.0012, loaf.position.z), this.flat, new THREE.Vector3(spread, 1, spread)));
    }
    for (const attribute of [toasted, pose, covered, carried, this.strength, this.mesh.instanceMatrix, this.shadows.instanceMatrix]) attribute.needsUpdate = true;
  }
}
