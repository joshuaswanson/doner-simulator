import * as THREE from 'three';
import { boxProjection } from './materials.js';

const CELLS = 64;
const STEP = 1 / 120;
const SECTIONS = 8;
const toHalf = THREE.DataUtils.toHalfFloat;

/** A small wave-equation height field; heights are metres. */
class Ripples {
  constructor(width, depth, speed, damping) {
    this.width = width;
    this.depth = depth;
    this.damping = damping;
    this.kx = ((speed * STEP) / (width / CELLS)) ** 2;
    this.kz = ((speed * STEP) / (depth / CELLS)) ** 2;
    const limit = Math.min(1, 0.45 / (this.kx + this.kz));
    this.kx *= limit;
    this.kz *= limit;
    this.height = new Float32Array(CELLS * CELLS);
    this.motion = new Float32Array(CELLS * CELLS);
    this.texels = new Uint16Array(CELLS * CELLS);
    this.texture = new THREE.DataTexture(this.texels, CELLS, CELLS, THREE.RedFormat, THREE.HalfFloatType);
    this.texture.minFilter = this.texture.magFilter = THREE.LinearFilter;
    this.texture.needsUpdate = true;
    this.pending = 0;
    this.energy = 0;
  }

  /** u and v run from 0 to 1 across the surface. */
  poke(u, v, push, radius = 0.05) {
    const reach = Math.ceil(radius * CELLS * 2);
    const [cx, cz] = [u * CELLS, v * CELLS];
    for (let z = Math.max(1, Math.floor(cz - reach)); z < Math.min(CELLS - 1, cz + reach); z++) {
      for (let x = Math.max(1, Math.floor(cx - reach)); x < Math.min(CELLS - 1, cx + reach); x++) {
        const d = Math.hypot(x - cx, z - cz) / (radius * CELLS);
        this.motion[z * CELLS + x] -= push * (1 - d * d) * Math.exp(-d * d);
      }
    }
    this.energy = 1;
  }

  advance(dt) {
    if (this.energy < 1e-4) return;
    this.pending = Math.min(this.pending + dt, 0.05);
    const { height, motion, kx, kz } = this;
    const keep = Math.exp(-this.damping * STEP);
    for (; this.pending >= STEP; this.pending -= STEP) {
      for (let z = 0; z < CELLS; z++) {
        for (let x = 0; x < CELLS; x++) {
          const i = z * CELLS + x;
          const h = height[i];
          const west = x ? height[i - 1] : h;
          const east = x < CELLS - 1 ? height[i + 1] : h;
          const north = z ? height[i - CELLS] : h;
          const south = z < CELLS - 1 ? height[i + CELLS] : h;
          motion[i] = (motion[i] + (west + east - 2 * h) * kx + (north + south - 2 * h) * kz) * keep;
        }
      }
      for (let i = 0; i < height.length; i++) height[i] = (height[i] + motion[i]) * 0.9995;
    }
    let peak = 0;
    for (let i = 0; i < height.length; i++) {
      peak = Math.max(peak, Math.abs(height[i]), Math.abs(motion[i]));
      this.texels[i] = toHalf(height[i] * 1000);
    }
    this.energy = peak > 2e-6 ? 1 : 0;
    this.texture.needsUpdate = true;
  }
}

const vertexShader = /* glsl */ `
  uniform sampler2D waves;
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4( position, 1.0 );
    world.y += textureLod( waves, uv, 0.0 ).r * 0.001;
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`;

const shapes = {
  bowl: /* glsl */ `
    uniform vec3 sections[ ${SECTIONS} ];
    uniform vec2 span;
    uniform vec2 throat;
    float outside( vec3 p ) {
      float k = clamp( ( p.y - span.x ) / ( span.y - span.x ), 0.0, 1.0 ) * ${SECTIONS - 1}.0;
      int low = int( min( k, ${SECTIONS - 2}.0 ) );
      vec3 s = mix( sections[ low ], sections[ low + 1 ], k - float( low ) );
      return max( length( vec2( p.x / s.x, ( p.z - s.z ) / s.y ) ) - 1.0, ( span.x - p.y ) * 40.0 );
    }
    float travel( vec3 start, vec3 ray ) {
      float near = 0.0, far = 0.0;
      for ( int i = 0; i < 22; i ++ ) {
        far += 0.013;
        if ( outside( start + ray * far ) > 0.0 ) break;
        near = far;
      }
      for ( int i = 0; i < 6; i ++ ) {
        float middle = 0.5 * ( near + far );
        if ( outside( start + ray * middle ) > 0.0 ) far = middle; else near = middle;
      }
      return near;
    }
    vec3 wall( vec3 hit, vec3 start ) {
      float depth = smoothstep( span.x - throat.x * 0.25, span.x + throat.x, hit.y );
      vec3 glaze = mix( vec3( 0.66, 0.57, 0.41 ), vec3( 0.84, 0.81, 0.74 ), smoothstep( 0.2, 0.9, depth ) );
      float scale = smoothstep( 0.45, 0.85, grain( hit.xz * 60.0 + hit.y * 30.0 ) ) * ( 1.0 - depth ) * 0.4;
      return glaze * ( 1.0 - scale ) * mix( throat.y, 0.94, depth );
    }
    vec2 meniscus( vec3 start ) {
      vec2 off = start.xz - vec2( 0.0, sections[ 5 ].z );
      return normalize( off + 1e-5 ) * smoothstep( - 0.075, 0.0, outside( start ) ) * 0.9;
    }`,
  tank: /* glsl */ `
    uniform vec3 tank;
    float travel( vec3 start, vec3 ray ) {
      vec3 safe = mix( ray, vec3( 1e-5 ), vec3( lessThan( abs( ray ), vec3( 1e-5 ) ) ) );
      vec3 far = max( ( vec3( tank.x, 0.0, tank.z ) - start ) / safe, ( vec3( - tank.x, - tank.y, - tank.z ) - start ) / safe );
      if ( ray.y > 0.0 ) far.y = 1.0;
      return max( min( min( far.x, far.y ), far.z ), 0.0 );
    }
    vec3 wall( vec3 hit, vec3 start ) {
      vec3 steel = vec3( 0.46, 0.44, 0.41 ) * ( 0.8 + 0.3 * grain( hit.xz * vec2( 14.0, 190.0 ) ) );
      float across = hit.z / tank.z * 2.0;
      float bars = abs( fract( across ) - 0.5 );
      float loops = step( abs( hit.x ), tank.x - 0.035 ) * step( abs( across ), 1.9 );
      float element = ( 1.0 - smoothstep( 0.03, 0.12, bars ) ) * loops * step( hit.y, - tank.y + 0.004 );
      float corner = min( tank.x - abs( hit.x ), tank.z - abs( hit.z ) );
      return mix( steel, vec3( 0.07, 0.06, 0.055 ), element * 0.34 ) * mix( 0.55, 1.0, smoothstep( 0.0, 0.035, corner ) );
    }
    vec2 meniscus( vec3 start ) {
      vec2 gap = vec2( tank.x, tank.z ) - abs( start.xz );
      return sign( start.xz ) * exp( - gap * 420.0 ) * 0.9;
    }`,
};

const fragment = (shape) => /* glsl */ `
  uniform sampler2D waves;
  uniform samplerCube surroundings;
  uniform vec3 origin;
  uniform vec2 extent;
  uniform vec3 light;
  uniform vec3 absorb;
  uniform vec3 body;
  uniform float cloudy;
  uniform float bend;
  uniform float time;
  uniform float foam;
  uniform float swirl;
  uniform float simmer;
  uniform vec4 frying;
  varying vec3 vWorld;
  varying vec2 vUv;
  ${boxProjection}
  float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
  float grain( vec2 p ) {
    vec2 cell = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( hash( cell ), hash( cell + vec2( 1, 0 ) ), f.x ), mix( hash( cell + vec2( 0, 1 ) ), hash( cell + vec2( 1, 1 ) ), f.x ), f.y );
  }
  ${shapes[shape]}

  vec4 bubble( vec2 p, float size, float seed, float amount ) {
    vec2 q = p / size;
    vec2 cell = floor( q );
    float beat = time * ( 0.9 + hash( cell + seed ) * 1.6 ) + hash( cell + seed + 5.0 ) * 9.0;
    float life = fract( beat );
    vec2 pick = cell + floor( beat ) * 13.7 + seed;
    vec2 centre = 0.5 + 0.44 * ( vec2( hash( pick ), hash( pick + 3.1 ) ) - 0.5 );
    float radius = ( 0.16 + 0.24 * hash( pick + 7.7 ) ) * smoothstep( 0.0, 0.25, life );
    vec2 off = ( fract( q ) - centre ) / max( radius, 0.001 );
    float inside = step( hash( pick + 1.3 ), amount ) * step( life, 0.93 ) * ( 1.0 - smoothstep( 0.92, 1.0, length( off ) ) );
    return vec4( off, inside, smoothstep( 0.55, 0.95, length( off ) ) * inside );
  }

  void main() {
    vec3 local = vWorld - origin;
    vec2 cell = vec2( 1.0 / ${CELLS}.0 );
    float here = texture2D( waves, vUv ).r;
    float east = texture2D( waves, vUv + vec2( cell.x, 0.0 ) ).r, west = texture2D( waves, vUv - vec2( cell.x, 0.0 ) ).r;
    float north = texture2D( waves, vUv + vec2( 0.0, cell.y ) ).r, south = texture2D( waves, vUv - vec2( 0.0, cell.y ) ).r;
    vec2 slope = 0.001 * vec2( ( east - west ) / ( 2.0 * cell.x * extent.x ), - ( north - south ) / ( 2.0 * cell.y * extent.y ) );
    float focus = - ( east + west + north + south - 4.0 * here );

    vec2 around = local.xz - vec2( 0.0, frying.w );
    float radius = length( around ) + 1e-4;
    float spiral = sin( atan( around.y, around.x ) * 3.0 + 26.0 * sqrt( radius ) * 2.2 + time * 15.0 );
    slope += swirl * ( normalize( around ) * ( 0.42 * exp( - radius * 26.0 ) + 0.20 * spiral * exp( - radius * 9.0 ) ) );
    if ( simmer > 0.0 ) {
      vec2 p = local.xz * 34.0;
      float a = grain( p + vec2( time * 0.5, - time * 0.35 ) ), b = grain( p + vec2( 0.35 + time * 0.5, - time * 0.35 ) ), c = grain( p + vec2( time * 0.5, 0.35 - time * 0.35 ) );
      slope += simmer * vec2( b - a, c - a ) * 0.10;
    }

    slope += meniscus( local );

    float edge = 0.0, froth = 0.0;
    if ( frying.x > 0.0 ) {
      vec2 zone = abs( local.xz - vec2( frying.z, 0.0 ) ) / vec2( 0.165, 0.092 );
      float amount = frying.x * ( 1.0 - smoothstep( 0.65, 1.18, max( zone.x, zone.y ) + 0.30 * ( grain( local.xz * 60.0 ) - 0.5 ) ) );
      vec4 big = bubble( local.xz, 0.0115, 1.0, amount * 0.75 );
      vec4 mid = bubble( local.xz + 0.013, 0.0068, 17.0, amount * 0.95 );
      vec4 tiny = bubble( local.xz + 0.031, 0.0038, 41.0, amount );
      vec4 seen = big.z > 0.0 ? big : mid.z > 0.0 ? mid : tiny;
      slope += seen.xy * seen.z * 0.85;
      edge = seen.w;
      froth = amount * 0.22 + seen.z * 0.10;
    }

    vec3 normal = normalize( vec3( - slope.x, 1.0, - slope.y ) );
    vec3 view = normalize( vWorld - cameraPosition );
    vec3 ray = refract( view, normal, 1.0 / bend );
    float path = travel( local, ray );
    vec3 hit = local + ray * path;
    float shimmer = simmer * ( pow( 1.0 - abs( 2.0 * grain( hit.xz * 55.0 + vec2( time * 0.30, 0.0 ) ) - 1.0 ), 5.0 ) + pow( 1.0 - abs( 2.0 * grain( hit.zx * 47.0 - vec2( time * 0.26, 3.0 ) ) - 1.0 ), 5.0 ) - 0.35 );
    float bright = clamp( 1.0 + focus * 9.0 + shimmer * 0.9, 0.55, 2.4 );
    vec3 colour = wall( hit, local ) * light * bright * exp( - absorb * path * 1.7 );
    colour += body * light * ( 1.0 - exp( - cloudy * path ) );

    if ( foam > 0.0 ) {
      vec2 drift = around * mat2( cos( time * 4.0 ), - sin( time * 4.0 ), sin( time * 4.0 ), cos( time * 4.0 ) );
      float white = grain( drift * 90.0 ) * 0.35 + grain( drift * 230.0 + time * 6.0 ) * 0.35 + grain( drift * 480.0 - time * 9.0 ) * 0.30;
      colour = mix( colour, vec3( 0.88 ) * light, foam * smoothstep( 0.12, 0.62, white ) );
    }
    colour = mix( colour, body * light * 1.8 + vec3( 0.20, 0.13, 0.05 ) * light, froth );
    colour += edge * light * vec3( 0.42, 0.28, 0.12 );

    vec3 bounce = reflect( view, normal );
    bounce.y = abs( bounce.y );
    float base = 2.2 * pow2( ( bend - 1.0 ) / ( bend + 1.0 ) );
    float fresnel = base + ( 1.0 - base ) * pow( 1.0 - clamp( dot( - view, normal ), 0.0, 1.0 ), 5.0 );
    vec3 mirrored = min( textureCube( surroundings, boxProject( bounce, vWorld, probeCustomer ) ).rgb, vec3( 14.0 ) );
    gl_FragColor = vec4( mix( colour, mirrored, fresnel ), 1.0 );
  }`;

export class Liquid {
  constructor({ shape, position, extent, surroundings, room, light, bend, absorb, body, cloudy, speed = 0.32, damping = 1.6, shapeUniforms, round }) {
    this.ripples = new Ripples(extent.x, extent.y, speed, damping);
    const geometry = round ? new THREE.CircleGeometry(0.5, 72) : new THREE.PlaneGeometry(1, 1, 40, 40);
    geometry.rotateX(-Math.PI / 2).scale(extent.x, 1, extent.y);
    this.uniforms = {
      ...room,
      ...shapeUniforms,
      surroundings,
      waves: { value: this.ripples.texture },
      origin: { value: position.clone() },
      extent: { value: extent },
      light: { value: light },
      absorb: { value: absorb },
      body: { value: body },
      cloudy: { value: cloudy },
      bend: { value: bend },
      time: { value: 0 },
      foam: { value: 0 },
      swirl: { value: 0 },
      simmer: { value: 0 },
      frying: { value: new THREE.Vector4() },
    };
    this.mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader,
      fragmentShader: `float pow2( float x ) { return x * x; }\n${fragment(shape)}`,
    }));
    this.mesh.position.copy(position);
    this.extent = extent;
  }

  poke(point, push, radius) {
    this.ripples.poke((point.x - this.mesh.position.x) / this.extent.x + 0.5, 0.5 - (point.z - this.mesh.position.z) / this.extent.y, push, radius);
  }

  pokeAnywhere(push, radius) {
    this.ripples.poke(0.2 + Math.random() * 0.6, 0.2 + Math.random() * 0.6, push, radius);
  }

  update(dt, time) {
    this.uniforms.time.value = time % 600;
    this.ripples.advance(dt);
  }
}

/** Average baked light of the vertices around a point, in the units the liquid shader multiplies by. */
export function lightNear(meshes, point, reach) {
  const total = new THREE.Vector3();
  const at = new THREE.Vector3();
  let count = 0;
  for (const mesh of meshes) {
    const position = mesh.geometry.getAttribute('position');
    const baked = mesh.geometry.getAttribute('baked');
    if (!baked) continue;
    for (let i = 0; i < position.count; i++) {
      if (at.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld).distanceTo(point) > reach) continue;
      total.x += baked.getX(i) ** 2 * 16;
      total.y += baked.getY(i) ** 2 * 16;
      total.z += baked.getZ(i) ** 2 * 16;
      count++;
    }
  }
  return count ? total.divideScalar(count) : total.setScalar(0.5);
}
