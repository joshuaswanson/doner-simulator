import * as THREE from 'three';
import { lightAt } from './lightvolume.js';
import { probes } from './materials.js';
import { split } from './split.js';
import { Stream } from './stream.js';

const REACH = 1.8;
export const BASIN = { centre: new THREE.Vector3(0.365, 0.9122, -4.30), half: new THREE.Vector3(0.195, 0.165, 0.20) };
const NOZZLE = new THREE.Vector3(0.32, 1.128, -4.30);
const JET = 0.0078;
const LEVER = { foot: new THREE.Vector3(0.09, 0.955, -4.30), tip: new THREE.Vector3(0.13, 0.985, -4.37), radius: 0.0075, turn: -0.75 };

/** Cuts the opening for the basin out of the worktop. */
export function openWorktop(material) {
  const dress = material.onBeforeCompile;
  const key = material.customProgramCacheKey;
  const { centre, half } = BASIN;
  const span = (axis) => `abs( vWorld.${axis} - ( ${centre[axis].toFixed(4)} ) ) < ${half[axis].toFixed(4)}`;
  material.onBeforeCompile = (shader, renderer) => {
    dress.call(material, shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if ( ${span('x')} && ${span('z')} && vWorld.y > 0.70 && vWorld.y < ${centre.y.toFixed(4)} ) discard;`);
  };
  material.customProgramCacheKey = () => `${key.call(material)}-sink`;
  return material;
}

/** Looks through the opening into a steel basin below the worktop; its depth is that of the steel, so that things can lie inside. */
const basinShader = {
  vertexShader: 'varying vec3 vWorld; void main() { vWorld = ( modelMatrix * vec4( position, 1.0 ) ).xyz; gl_Position = projectionMatrix * viewMatrix * vec4( vWorld, 1.0 ); }',
  fragmentShader: /* glsl */ `
    uniform vec3 origin;
    uniform vec3 halfSize;
    uniform vec3 light;
    uniform vec3 nozzle;
    uniform mat4 projectionMatrix;
    uniform float time;
    uniform float wet;
    uniform float drumming;
    uniform samplerCube surroundings;
    varying vec3 vWorld;
    const vec2 DRAIN = vec2( 0.055, 0.0 );
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float grain( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
    float surfaceAt( vec2 p ) {
      float r = length( p - nozzle.xz );
      float rings = sin( r * 330.0 - time * 46.0 ) * exp( - r * 20.0 ) * smoothstep( 0.008, 0.03, r );
      float jump = 0.052 + 0.007 * grain( vec2( atan( p.y - nozzle.z, p.x - nozzle.x ) * 2.0, time * 5.0 ) );
      float ridge = exp( - pow( ( r - jump ) / 0.007, 2.0 ) );
      vec2 along = normalize( DRAIN - p + 1e-4 ) * 0.05;
      float running = 0.0;
      for ( float turn = 0.0; turn < 2.0; turn ++ ) {
        float age = time * 1.7 + turn * 0.5, share = fract( age );
        vec2 q = p - along * ( share - 0.5 ) + 3.7 * floor( age ) + turn * 9.1;
        running += ( grain( q * 38.0 ) + 0.3 * grain( q * 90.0 ) ) * ( 1.0 - abs( share * 2.0 - 1.0 ) );
      }
      return drumming * ( rings * 0.0006 + ridge * 0.0026 ) + running * 0.0010 * smoothstep( jump * 0.8, jump * 1.3, r + 1.0 - drumming );
    }
    vec3 roomAlong( vec3 from, vec3 ray, float blur, vec3 steel ) {
      vec2 leaving = abs( from.xz + ray.xz * ( - from.y / max( ray.y, 1e-3 ) ) ) / halfSize.xz;
      float open = step( 0.0, ray.y ) * ( 1.0 - smoothstep( 0.86, 1.10 + blur * 0.05, max( leaving.x, leaving.y ) ) );
      return mix( steel * light * 0.42, min( textureLod( surroundings, ray, blur ).rgb, vec3( 9.0 ) ), open );
    }
    void main() {
      vec3 start = vWorld - origin;
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 safe = mix( view, vec3( 1e-5 ), vec3( lessThan( abs( view ), vec3( 1e-5 ) ) ) );
      vec3 far = max( ( halfSize - start ) / safe, ( - halfSize - start ) / safe );
      if ( view.y > 0.0 ) far.y = 1e3;
      float path = min( min( far.x, far.y ), far.z );
      vec3 hit = start + view * path;

      vec3 gap = vec3( halfSize.x - abs( hit.x ), hit.y + halfSize.y, halfSize.z - abs( hit.z ) );
      vec3 bend = 1.0 - smoothstep( vec3( 0.0 ), vec3( 0.036 ), gap );
      vec3 normal = normalize( vec3( - sign( hit.x ) * bend.x, bend.y, - sign( hit.z ) * bend.z ) + 1e-4 );
      float ground = smoothstep( 0.6, 0.97, normal.y );
      float brushed = grain( ( ground > 0.5 ? hit.xz : hit.y * vec2( 1.0, 0.0 ) + ( hit.x + hit.z ) * vec2( 0.0, 1.0 ) ) * vec2( 26.0, 620.0 ) );
      normal = normalize( normal + vec3( 0.0, 0.0, 0.05 ) * ( brushed - 0.5 ) );

      float r = length( hit.xz - DRAIN );
      float flange = ground * ( 1.0 - smoothstep( 0.041, 0.043, r ) );
      vec2 around = vec2( atan( hit.z - DRAIN.y, hit.x - DRAIN.x ), r );
      float inner = length( vec2( ( fract( around.x / 6.28318 * 6.0 ) - 0.5 ) * 6.28318 / 6.0 * 0.013, r - 0.013 ) );
      float outer = length( vec2( ( fract( around.x / 6.28318 * 12.0 ) - 0.5 ) * 6.28318 / 12.0 * 0.024, r - 0.024 ) );
      float holes = flange * ( 1.0 - smoothstep( 0.0028, 0.0036, min( inner, outer ) ) );
      float groove = ground * exp( - pow( ( r - 0.042 ) / 0.0016, 2.0 ) ) + flange * exp( - pow( ( r - 0.033 ) / 0.0012, 2.0 ) ) * 0.6;

      float film = wet * ground;
      vec2 slope = vec2( 0.0 );
      if ( film > 0.001 ) {
        float e = 0.0025, here = surfaceAt( hit.xz );
        slope = vec2( surfaceAt( hit.xz + vec2( e, 0.0 ) ) - here, surfaceAt( hit.xz + vec2( 0.0, e ) ) - here ) / e;
      }
      vec3 watery = normalize( normal + vec3( - slope.x, 0.0, - slope.y ) * film );

      vec3 steel = vec3( 0.60, 0.59, 0.57 ) * ( 0.90 + 0.16 * brushed ) * mix( 1.0, 1.15, flange );
      steel *= 1.0 - 0.18 * ground * smoothstep( 0.45, 0.75, grain( hit.xz * 38.0 ) );
      float depth = - hit.y / halfSize.y;
      float sky = mix( 1.0, 0.50, depth ) * mix( 1.0, 0.62, max( bend.x * bend.y, bend.z * bend.y ) );
      vec3 mirrored = roomAlong( hit, reflect( view, watery ), mix( 4.6, 3.6, film ), steel );
      vec3 colour = mix( steel * light * sky, steel * mirrored * 1.25, 0.52 );
      colour *= 1.0 - 0.65 * groove;
      colour = mix( colour, vec3( 0.006 ), holes );
      float shine = 0.025 + 0.975 * pow( 1.0 - clamp( dot( - view, watery ), 0.0, 1.0 ), 5.0 );
      colour = mix( colour, min( roomAlong( hit, reflect( view, watery ), 1.0, steel ), light * 2.5 ), film * shine );
      colour *= 1.0 + film * clamp( ( slope.x + slope.y ) * 0.9, - 0.35, 0.8 );

      gl_FragColor = vec4( colour, 1.0 );
      vec4 clip = projectionMatrix * viewMatrix * vec4( origin + hit, 1.0 );
      gl_FragDepth = clip.z / clip.w * 0.5 + 0.5;
    }`,
};

/** The sink in the worktop behind the counter, with a mixer tap that opens at a touch. */
export class KitchenSink {
  drain = new THREE.Vector2(BASIN.centre.x + 0.055, BASIN.centre.z);

  constructor({ scene, shop, ambience }) {
    this.ambience = ambience;
    const { centre, half } = BASIN;
    const light = lightAt(new THREE.Vector3(centre.x, 1.0, centre.z)).clone();
    const lit = new THREE.Vector3(light.r, light.g, light.b);
    this.time = { value: 0 };
    this.stream = new Stream({ nozzle: NOZZLE, fall: NOZZLE.y - centre.y + half.y, radius: JET, light: lit, surroundings: probes.staffSharp, time: this.time });
    this.wet = { value: 0 };
    this.drumming = { value: 0 };
    this.basin = new THREE.Mesh(new THREE.PlaneGeometry(half.x * 2, half.z * 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      ...basinShader,
      uniforms: {
        origin: { value: centre }, halfSize: { value: half }, light: { value: lit }, nozzle: { value: NOZZLE.clone().sub(centre) },
        time: this.time, wet: this.wet, drumming: this.drumming, surroundings: probes.staffSharp,
      },
    }));
    this.basin.position.copy(centre);
    scene.add(this.basin, this.stream.mesh);
    this.hangLever(scene, shop);
    const within = ({ x, y, z }) => Math.abs(x - centre.x) < half.x + 0.001 && Math.abs(z - centre.z) < half.z + 0.001 && Math.abs(y - centre.y) < 0.002;
    shop.traverse((node) => node.isMesh && node.material.name === 'black' && node.material.lightMap && split(node, (a, b, c) => within(a) && within(b) && within(c)));

    this.boxes = [[[0.34, 0.36, 0.16], [0.21, 1.10, -4.31]], [[half.x * 2, 0.02, half.z * 2], centre.toArray()]].map(([size, at]) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(...size));
      box.position.fromArray(at);
      box.updateMatrixWorld();
      return box;
    });
    this.caster = new THREE.Raycaster();
  }

  hangLever(scene, shop) {
    const axis = new THREE.Line3(LEVER.foot, LEVER.tip);
    const nearest = new THREE.Vector3();
    const along = (point) => axis.closestPointToPoint(point, true, nearest).distanceTo(point) < LEVER.radius;
    const meshes = [];
    shop.traverse((node) => node.isMesh && node.material.name === 'chrome' && node.material.lightMap && meshes.push(node));
    this.lever = new THREE.Group();
    this.lever.position.copy(LEVER.foot);
    for (const mesh of meshes) {
      const part = split(mesh, (a, b, c) => along(a) && along(b) && along(c));
      if (!part) continue;
      part.position.sub(LEVER.foot);
      this.lever.add(part);
    }
    scene.add(this.lever);
  }

  under(ray) {
    this.caster.ray.copy(ray);
    const hit = this.caster.intersectObjects(this.boxes)[0];
    return hit && hit.distance < REACH ? { distance: hit.distance, vessel: hit.object === this.boxes[1], act: () => this.toggle() } : null;
  }

  toggle() {
    this.stream.toggle();
    this.ambience.tick(LEVER.foot);
    this.ambience.steelSink(BASIN.centre, this.stream.running);
  }

  update(dt, time) {
    this.time.value = time % 600;
    this.stream.update(dt);
    const { landing, running } = this.stream;
    this.drumming.value = THREE.MathUtils.damp(this.drumming.value, landing ? 1 : 0, 9, dt);
    this.wet.value = THREE.MathUtils.clamp(this.wet.value + dt * (landing ? 3 : -0.35), 0, 1);
    this.lever.rotation.y = THREE.MathUtils.damp(this.lever.rotation.y, running ? LEVER.turn : 0, 14, dt);
  }
}
