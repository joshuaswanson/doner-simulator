import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { boxProjection } from './materials.js';

const CELLS = 160;
const STEP = 1 / 360;
const MOST_STEPS = 8;
const WAVE_SPEED = 0.25;
const RAYS = 150;
const CAUSTIC_TEXELS = 320;
const SECTIONS = 8;
const LAMP = new THREE.Vector3(2.10, 2.44, -8.55);
const STILL_AFTER_SECONDS = 5;

const bowl = /* glsl */ `
  uniform vec3 sections[ ${SECTIONS} ];
  uniform vec2 span;
  uniform vec2 extent;
  uniform vec3 toLamp;
  uniform float relief;
  float outside( vec3 p ) {
    float k = clamp( ( p.y - span.x ) / ( span.y - span.x ), 0.0, 1.0 ) * ${SECTIONS - 1}.0;
    int low = int( min( k, ${SECTIONS - 2}.0 ) );
    vec3 s = mix( sections[ low ], sections[ low + 1 ], k - float( low ) );
    return max( length( vec2( p.x / s.x, ( p.z - s.z ) / s.y ) ) - 1.0, ( span.x - p.y ) * 40.0 );
  }
  float travel( vec3 start, vec3 ray ) {
    float near = 0.0, far = 0.0;
    for ( int i = 0; i < 24; i ++ ) {
      far += 0.012;
      if ( outside( start + ray * far ) > 0.0 ) break;
      near = far;
    }
    for ( int i = 0; i < 8; i ++ ) {
      float middle = 0.5 * ( near + far );
      if ( outside( start + ray * middle ) > 0.0 ) far = middle; else near = middle;
    }
    return near;
  }
  vec3 onSurface( vec2 at ) { return vec3( ( at.x - 0.5 ) * extent.x, 0.0, ( 0.5 - at.y ) * extent.y ); }
  vec2 slopeAt( sampler2D water, vec2 at ) {
    vec2 cell = vec2( 1.0 / ${CELLS}.0 );
    float east = texture2D( water, at + vec2( cell.x, 0.0 ) ).r, west = texture2D( water, at - vec2( cell.x, 0.0 ) ).r;
    float north = texture2D( water, at + vec2( 0.0, cell.y ) ).r, south = texture2D( water, at - vec2( 0.0, cell.y ) ).r;
    return 0.001 * relief * vec2( ( east - west ) / ( 2.0 * cell.x * extent.x ), - ( north - south ) / ( 2.0 * cell.y * extent.y ) );
  }`;

const flat = 'varying vec2 at; void main() { at = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';

/** State texture: r height in mm, g its velocity, b foam. */
const simulate = /* glsl */ `
  uniform sampler2D water;
  uniform vec2 pull;
  uniform float swirl;
  uniform float foam;
  uniform float centre;
  uniform float time;
  uniform float drag;
  varying vec2 at;
  ${bowl}
  float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
  float grain( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
  float beside( vec2 where, float own ) { return outside( onSurface( where ) ) > 0.0 ? own : texture2D( water, where ).r; }
  void main() {
    vec4 state = texture2D( water, at );
    vec3 p = onSurface( at );
    vec2 cell = vec2( 1.0 / ${CELLS}.0 );
    if ( outside( p ) > 0.0 ) { gl_FragColor = vec4( texture2D( water, at + normalize( 0.5 - at ) * cell * 1.5 ).r, 0.0, 0.0, 0.0 ); return; }
    float across = beside( at + vec2( cell.x, 0.0 ), state.r ) + beside( at - vec2( cell.x, 0.0 ), state.r ) - 2.0 * state.r;
    float along = beside( at + vec2( 0.0, cell.y ), state.r ) + beside( at - vec2( 0.0, cell.y ), state.r ) - 2.0 * state.r;
    state.g = ( state.g + across * pull.x + along * pull.y ) * drag;

    vec2 around = p.xz - vec2( 0.0, centre );
    float r = length( around ) + 1e-4;
    vec2 sideways = vec2( - around.y, around.x ) / r;
    if ( swirl > 0.001 ) {
      float funnel = - 15.0 * exp( - r * r / 0.0011 ) + 3.0 * smoothstep( 0.03, 0.10, r );
      float arms = sin( atan( around.y, around.x ) * 3.0 + 34.0 * sqrt( r ) + time * 13.0 ) * 2.6 * smoothstep( 0.012, 0.05, r );
      float chop = ( grain( p.xz * 95.0 + time * vec2( 3.1, - 2.3 ) ) - 0.5 ) * 6.0;
      state.g += ( swirl * ( funnel + arms + chop ) - state.r ) * 0.0040 * swirl;
    }
    state.r = ( state.r + state.g ) * 0.99985;

    float turning = swirl * 0.55 * smoothstep( 0.0, 0.03, r ) / ( 1.0 + r * 9.0 );
    vec2 back = p.xz - ( sideways * turning - around / r * swirl * 0.06 ) * ${STEP.toFixed(6)};
    float carried = texture2D( water, vec2( back.x / extent.x + 0.5, 0.5 - back.y / extent.y ) ).b;
    float rim = smoothstep( - 0.42, - 0.05, outside( p ) );
    float churned = foam * ( 0.25 + 1.1 * rim ) * smoothstep( 0.42, 0.75, grain( p.xz * 60.0 - time * vec2( 4.0, 2.7 ) ) );
    state.b = clamp( carried * 0.9975 + churned * 0.012, 0.0, 1.0 );
    gl_FragColor = state;
  }`;

const drop = /* glsl */ `
  uniform sampler2D water;
  uniform vec4 fall;
  varying vec2 at;
  ${bowl}
  void main() {
    vec4 state = texture2D( water, at );
    float near = max( 0.0, 1.0 - length( ( at - fall.xy ) * extent ) / fall.z );
    state.r -= fall.w * ( 0.5 - 0.5 * cos( near * 3.14159265 ) );
    gl_FragColor = state;
  }`;

/** Light through a flat surface against light through the wavy one: where rays bunch up on the porcelain it brightens. */
const caustics = {
  vertexShader: /* glsl */ `
    uniform sampler2D water;
    uniform bool resting;
    varying vec3 vCalm;
    varying vec3 vBent;
    ${bowl}
    void main() {
      vec3 start = onSurface( uv );
      if ( outside( start ) > 0.0 ) { gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 ); return; }
      vec2 slope = resting ? vec2( 0.0 ) : slopeAt( water, uv );
      vec3 straight = refract( - toLamp, vec3( 0.0, 1.0, 0.0 ), 0.75 );
      vec3 bent = refract( - toLamp, normalize( vec3( - slope.x, 1.0, - slope.y ) ), 0.75 );
      vCalm = start + straight * travel( start, straight );
      vBent = start + bent * travel( start, bent );
      gl_Position = vec4( vBent.x / extent.x * 2.0, - vBent.z / extent.y * 2.0, 0.0, 1.0 );
    }`,
  fragmentShader: /* glsl */ `
    varying vec3 vCalm;
    varying vec3 vBent;
    void main() {
      float calm = length( cross( dFdx( vCalm ), dFdy( vCalm ) ) );
      float bent = length( cross( dFdx( vBent ), dFdy( vBent ) ) );
      gl_FragColor = vec4( min( calm / max( bent, 1e-9 ), 9.0 ), 0.0, 0.0, 1.0 );
    }`,
};

const surface = {
  vertexShader: /* glsl */ `
    uniform sampler2D water;
    varying vec3 vWorld;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vec4 world = modelMatrix * vec4( position, 1.0 );
      world.y += textureLod( water, uv, 0.0 ).r * 0.001;
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D water;
    uniform sampler2D caustic;
    uniform sampler2D restingCaustic;
    uniform samplerCube surroundings;
    uniform vec3 origin;
    uniform vec3 light;
    uniform vec3 absorb;
    uniform vec2 throat;
    uniform vec3 plughole;
    uniform float shore;
    varying vec3 vWorld;
    varying vec2 vUv;
    ${boxProjection}
    ${bowl}
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float bubbles( vec2 p ) {
      vec2 cell = floor( p );
      float nearest = 1.0;
      for ( int x = - 1; x <= 1; x ++ ) for ( int y = - 1; y <= 1; y ++ ) {
        vec2 c = cell + vec2( x, y );
        nearest = min( nearest, length( p - c - 0.2 - 0.6 * vec2( hash( c ), hash( c + 5.3 ) ) ) / ( 0.35 + 0.45 * hash( c + 9.1 ) ) );
      }
      return smoothstep( 1.0, 0.55, nearest ) * ( 0.72 + 0.28 * smoothstep( 0.35, 0.75, nearest ) );
    }
    vec3 porcelain( vec3 hit, float path ) {
      float depth = smoothstep( span.x - throat.x * 0.25, span.x + throat.x, hit.y );
      float drain = 1.0 - smoothstep( 0.55, 1.05, length( ( hit.xz - vec2( 0.0, sections[ 0 ].z ) ) / max( sections[ 0 ].xy, vec2( 0.004 ) ) ) * ( 1.0 + 0.6 * depth ) );
      float plug = 1.0 - smoothstep( plughole.z * 0.82, plughole.z * 1.05 + 1e-4, length( hit.xz - plughole.xy ) );
      vec2 landing = vec2( hit.x / extent.x + 0.5, 0.5 - hit.z / extent.y );
      float focused = ( texture2D( caustic, landing ).r + 0.15 ) / ( texture2D( restingCaustic, landing ).r + 0.15 );
      float lit = mix( throat.y, 1.0, depth ) * ( 0.26 + 0.74 * focused );
      return vec3( 0.87, 0.86, 0.82 ) * light * lit * mix( 1.0, 0.10, max( plug, drain * step( 0.02, throat.x ) ) ) * exp( - absorb * ( path + max( - hit.y, 0.0 ) ) );
    }
    vec3 seenAlong( vec3 start, vec3 ray ) {
      float path = travel( start, ray );
      return porcelain( start + ray * path, path );
    }
    void main() {
      vec3 local = vWorld - origin;
      vec4 state = texture2D( water, vUv );
      vec2 slope = slopeAt( water, vUv );
      float toWall = outside( vec3( local.x, 0.0, local.z ) );
      slope += normalize( local.xz + 1e-5 ) * smoothstep( - 0.035, 0.0, toWall ) * 0.55;
      vec3 normal = normalize( vec3( - slope.x, 1.0, - slope.y ) );
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 through = vec3(
        seenAlong( local, refract( view, normal, 1.0 / 1.329 ) ).r,
        seenAlong( local, refract( view, normal, 1.0 / 1.333 ) ).g,
        seenAlong( local, refract( view, normal, 1.0 / 1.340 ) ).b );
      vec3 bounce = reflect( view, normal );
      bounce.y = abs( bounce.y );
      vec3 mirrored = min( textureCube( surroundings, boxProject( bounce, vWorld, probeCustomer ) ).rgb, vec3( 16.0 ) );
      float fresnel = 0.022 + 0.978 * pow( 1.0 - clamp( dot( - view, normal ), 0.0, 1.0 ), 5.0 );
      vec3 colour = mix( through, mirrored, fresnel );
      float froth = smoothstep( 0.03, 0.62, state.b );
      if ( froth > 0.0 ) {
        float cells = max( bubbles( local.xz * 210.0 ) * smoothstep( 0.10, 0.45, froth ), bubbles( local.xz * 430.0 + 3.0 ) * smoothstep( 0.0, 0.7, froth ) );
        colour = mix( colour, vec3( 0.93, 0.95, 0.95 ) * light * ( 0.80 + 0.25 * normal.x ), clamp( cells * 0.75 + froth * froth * 0.80, 0.0, 0.94 ) );
      }
      float shallow = travel( vec3( local.x, 0.0, local.z ), vec3( 0.0, - 1.0, 0.0 ) );
      gl_FragColor = vec4( colour, smoothstep( 0.0, shore, shallow ) );
    }`,
};

/** Clear water standing in a porcelain bowl: a wave field stepped on the GPU, refraction traced into the bowl, and the caustics it throws. */
export class Water {
  constructor({ renderer, position, extent, surroundings, room, light, absorb, sections, span, throat, plughole = new THREE.Vector3(), shore = 0.004, relief = 1, damping = 1.1 }) {
    this.renderer = renderer;
    this.extent = extent;
    const options = { type: THREE.HalfFloatType, depthBuffer: false };
    this.states = [0, 1].map(() => new THREE.WebGLRenderTarget(CELLS, CELLS, options));
    [this.light, this.restingLight] = [0, 1].map(() => new THREE.WebGLRenderTarget(CAUSTIC_TEXELS, CAUSTIC_TEXELS, options));
    const limit = Math.min(1, 0.48 / this.stiffness(extent.x, extent.y).reduce((a, b) => a + b));
    const [kx, kz] = this.stiffness(extent.x, extent.y).map((k) => k * limit);

    this.uniforms = {
      ...room, surroundings, sections: { value: sections }, span: { value: span }, throat: { value: throat }, plughole: { value: plughole }, shore: { value: shore }, relief: { value: relief }, extent: { value: extent },
      toLamp: { value: LAMP.clone().sub(position).normalize() },
      water: { value: null }, caustic: { value: this.light.texture }, restingCaustic: { value: this.restingLight.texture }, resting: { value: false }, origin: { value: position.clone() }, light: { value: light }, absorb: { value: absorb },
      pull: { value: new THREE.Vector2(kx, kz) }, drag: { value: Math.exp(-damping * STEP) },
      swirl: { value: 0 }, foam: { value: 0 }, centre: { value: 0 }, time: { value: 0 }, fall: { value: new THREE.Vector4() },
    };
    const pass = (fragmentShader) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: flat, fragmentShader, depthTest: false, depthWrite: false }));
    this.simulation = pass(simulate);
    this.dropping = pass(drop);
    this.rays = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1, RAYS, RAYS),
      new THREE.ShaderMaterial({ uniforms: this.uniforms, ...caustics, side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor }),
    );
    this.rays.frustumCulled = false;
    this.camera = new THREE.Camera();

    const disc = new THREE.CircleGeometry(0.5, 96).rotateX(-Math.PI / 2).scale(extent.x, 1, extent.y);
    this.mesh = new THREE.Mesh(disc, new THREE.ShaderMaterial({ uniforms: this.uniforms, ...surface, transparent: true }));
    this.mesh.position.copy(position);
    this.falls = [];
    this.pending = 0;
    this.restless = STILL_AFTER_SECONDS;
    this.uniforms.water.value = this.states[0].texture;
    this.uniforms.resting.value = true;
    this.castLight(this.restingLight);
    this.uniforms.resting.value = false;
  }

  castLight(target) {
    const { renderer } = this;
    const { autoClear } = renderer;
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.autoClear = false;
    renderer.render(this.rays, this.camera);
    renderer.autoClear = autoClear;
    renderer.setRenderTarget(null);
  }

  stiffness(width, depth) {
    return [width, depth].map((side) => ((WAVE_SPEED * STEP) / (side / CELLS)) ** 2);
  }

  /** Presses the surface down by `push` metres; `radius` is a share of the basin's width. */
  poke(point, push, radius) {
    this.falls.push(new THREE.Vector4((point.x - this.mesh.position.x) / this.extent.x + 0.5, 0.5 - (point.z - this.mesh.position.z) / this.extent.y, radius * this.extent.x, push * 1000));
  }

  pokeAnywhere(push, radius) {
    const { x, z } = this.mesh.position;
    this.poke({ x: x + (Math.random() - 0.5) * this.extent.x * 0.6, z: z + (Math.random() - 0.5) * this.extent.y * 0.6 }, push, radius);
  }

  pass(quad) {
    const [from, to] = this.states;
    this.uniforms.water.value = from.texture;
    this.renderer.setRenderTarget(to);
    quad.render(this.renderer);
    this.states.reverse();
  }

  update(dt, time) {
    const { uniforms, renderer } = this;
    if (this.falls.length || uniforms.swirl.value > 0.001 || uniforms.foam.value > 0.001) this.restless = STILL_AFTER_SECONDS;
    if (this.restless <= 0) return;
    this.restless -= dt;
    uniforms.time.value = time % 600;
    const target = renderer.getRenderTarget();
    for (const fall of this.falls) {
      uniforms.fall.value.copy(fall);
      this.pass(this.dropping);
    }
    this.falls.length = 0;
    this.pending = Math.min(this.pending + dt, MOST_STEPS * STEP);
    for (; this.pending >= STEP; this.pending -= STEP) this.pass(this.simulation);
    uniforms.water.value = this.states[0].texture;

    this.castLight(this.light);
    renderer.setRenderTarget(target);
  }
}
