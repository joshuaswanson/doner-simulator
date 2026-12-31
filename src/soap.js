import * as THREE from 'three';
import { boxProjection, probes, washroomConstants } from './materials.js';
import { Suds } from './suds.js';

const MOST = 40;
const MOST_THREADS = 14;
const PUSH_SECONDS = 0.42;
const PER_PUSH = 11;
const EMIT_SECONDS = 0.30;
const SAG = 4.2;
const LONGEST_THREAD = 0.075;
const BASIN = { x: 0.205, back: 0.100, front: 0.130, half: 0.166 };
const PROFILE = [[0, 0.7515], [0.10, 0.7525], [0.30, 0.7565], [0.55, 0.7655], [0.75, 0.7780], [0.90, 0.7970], [1.0, 0.8200], [1.12, 0.8480]];
const PORCELAIN_LIGHT = new THREE.Vector3(1.30, 1.20, 1.08);
const TO_LAMP = new THREE.Vector3(-0.25, 0.95, 0.18).normalize();

function basinHeight(r) {
  const i = Math.max(1, PROFILE.findIndex(([at]) => at >= r));
  const [[r0, y0], [r1, y1]] = [PROFILE[i - 1], PROFILE[i]];
  return THREE.MathUtils.lerp(y0, y1, THREE.MathUtils.clamp((r - r0) / (r1 - r0), 0, 1));
}

const gelShader = {
  vertexShader: /* glsl */ `
    varying vec3 vWorld;
    void main() {
      vec4 world = modelMatrix * vec4( position, 1.0 );
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec4 beads[ ${MOST} ];
    uniform int beadCount;
    uniform vec4 threadFrom[ ${MOST_THREADS} ];
    uniform vec4 threadTo[ ${MOST_THREADS} ];
    uniform int threadCount;
    uniform vec3 low;
    uniform vec3 high;
    uniform vec3 light;
    uniform vec3 toLamp;
    uniform float pixel;
    uniform mat4 projectionMatrix;
    uniform samplerCube surroundings;
    varying vec3 vWorld;
    ${boxProjection}
    float melt( float a, float b ) {
      float h = max( 0.0070 - abs( a - b ), 0.0 ) / 0.0070;
      return min( a, b ) - h * h * 0.0070 * 0.25;
    }
    float gel( vec3 p ) {
      float d = 1.0;
      for ( int i = 0; i < beadCount; i ++ ) d = melt( d, length( p - beads[ i ].xyz ) - beads[ i ].w );
      for ( int i = 0; i < threadCount; i ++ ) {
        vec3 along = threadTo[ i ].xyz - threadFrom[ i ].xyz, from = p - threadFrom[ i ].xyz;
        float h = clamp( dot( from, along ) / max( dot( along, along ), 1e-9 ), 0.0, 1.0 );
        d = melt( d, length( from - along * h ) - mix( threadFrom[ i ].w, threadTo[ i ].w, h ) );
      }
      return d;
    }
    vec3 normalAt( vec3 p ) {
      vec2 e = vec2( 0.0004, - 0.0004 );
      return normalize( e.xyy * gel( p + e.xyy ) + e.yyx * gel( p + e.yyx ) + e.yxy * gel( p + e.yxy ) + e.xxx * gel( p + e.xxx ) );
    }
    void main() {
      vec3 ray = normalize( vWorld - cameraPosition );
      vec3 a = ( low - cameraPosition ) / ray, b = ( high - cameraPosition ) / ray;
      vec3 near = min( a, b ), far = max( a, b );
      float t = max( max( max( near.x, near.y ), near.z ), 0.0 ), end = min( min( far.x, far.y ), far.z );
      float closest = 1e3, at = t;
      for ( int i = 0; i < 44; i ++ ) {
        float d = gel( cameraPosition + ray * t );
        float relative = d / ( t * pixel );
        if ( relative < closest ) { closest = relative; at = t; }
        if ( d < 0.00012 || t > end ) break;
        t += max( d * 0.9, 0.00015 );
      }
      float cover = 1.0 - smoothstep( 0.3, 1.3, closest );
      if ( cover < 0.02 ) discard;
      vec3 p = cameraPosition + ray * at;
      vec3 normal = normalAt( p );
      vec3 inward = refract( ray, normal, 1.0 / 1.40 );
      float depth = 0.0;
      for ( int i = 1; i <= 7; i ++ ) depth += clamp( 0.5 - gel( p + inward * float( i ) * 0.0018 ) / 0.0024, 0.0, 1.0 ) * 0.0018;
      vec3 stained = exp( - vec3( 8.0, 175.0, 92.0 ) * ( depth + 0.0012 ) );
      float wrap = 0.62 + 0.38 * dot( normal, toLamp );
      vec3 milk = vec3( 0.84, 0.27, 0.41 ) * light * wrap;
      vec3 clear = vec3( 0.86, 0.84, 0.80 ) * light * stained * ( 0.85 + 0.35 * pow( max( dot( inward, - toLamp ), 0.0 ), 2.0 ) );
      vec3 colour = mix( clear, milk, 1.0 - exp( - depth * 85.0 ) ) * mix( 0.62, 1.0, smoothstep( 0.0, 0.55, normal.y ) );
      vec3 mirrored = min( textureCube( surroundings, boxProject( reflect( ray, normal ), p, probeCustomer ) ).rgb, vec3( 14.0 ) );
      float fresnel = 0.028 + 0.972 * pow( 1.0 - max( dot( - ray, normal ), 0.0 ), 5.0 );
      float glint = pow( max( dot( reflect( ray, normal ), toLamp ), 0.0 ), 260.0 ) * 5.0;
      gl_FragColor = vec4( mix( colour, mirrored, fresnel ) + glint, cover );
      vec4 clip = projectionMatrix * viewMatrix * vec4( p, 1.0 );
      gl_FragDepth = clip.z / clip.w * 0.5 + 0.5;
    }`,
};

/** The dispenser over the basin: a push draws out a strand of gel that folds up in the basin, creeps to the drain and lathers under the tap. */
export class Soap {
  constructor({ y, wall, soap }, model, faucet, ambience) {
    Object.assign(this, { faucet, ambience });
    this.pump = model.getObjectByName('wcpump');
    this.pump.traverse((node) => (node.matrixAutoUpdate = true));
    this.spout = new THREE.Vector3(wall - soap[1], soap[2] - 0.003, -(y + soap[0]));
    this.drain = new THREE.Vector3(wall - BASIN.x, 0, -y);
    this.box = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.24, 0.13));
    this.box.position.set(wall - 0.07, 1.065, this.spout.z);
    this.box.updateMatrixWorld();
    const vectors = (count) => Array.from({ length: count }, () => new THREE.Vector4());
    this.uniforms = {
      beads: { value: vectors(MOST) }, beadCount: { value: 0 }, threadFrom: { value: vectors(MOST_THREADS) }, threadTo: { value: vectors(MOST_THREADS) }, threadCount: { value: 0 },
      low: { value: new THREE.Vector3() }, high: { value: new THREE.Vector3() }, light: { value: PORCELAIN_LIGHT }, toLamp: { value: TO_LAMP }, pixel: { value: 0.001 }, surroundings: probes.washroomSharp, ...washroomConstants,
    };
    this.gel = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.ShaderMaterial({ ...gelShader, uniforms: this.uniforms, transparent: true, side: THREE.BackSide }));
    this.gel.frustumCulled = false;
    this.gel.visible = false;
    this.gel.onBeforeRender = (renderer, scene, camera) => {
      this.uniforms.pixel.value = 2 / (camera.projectionMatrix.elements[5] * (renderer.getRenderTarget()?.height ?? innerHeight));
      this.uniforms.pixel.needsUpdate = true;
    };
    model.add(this.gel);
    this.suds = new Suds(model, faucet);
    this.beads = [];
    this.toEmit = 0;
    this.pushed = Infinity;
  }

  push() {
    if (this.pushed < PUSH_SECONDS * 0.7) return;
    this.pushed = 0;
    this.toEmit = PER_PUSH;
    this.last = null;
    this.landed = false;
    this.ambience.squirt(this.spout);
  }

  emit() {
    const share = 1 - this.toEmit / PER_PUSH;
    const lingering = this.toEmit === 1;
    this.toEmit -= 1;
    const position = this.spout.clone();
    position.x += (Math.random() - 0.5) * 0.0006;
    const bead = {
      position, falling: true, speed: 0.10, held: lingering ? 0.9 + Math.random() * 0.8 : 0, ahead: this.last,
      size: lingering ? 0.0022 : 0.0030 + 0.0022 * Math.sin(Math.PI * Math.min(1, share + 0.15)), pace: 0.45 + Math.random() * 0.9, flat: 0, side: Math.random() * Math.PI * 2,
    };
    this.last = bead;
    this.beads.push(bead);
    if (this.beads.length > MOST) this.beads.shift();
  }

  update(dt) {
    this.pushed += dt;
    const t = Math.min(1, this.pushed / PUSH_SECONDS);
    this.pump.position.x = 0.011 * Math.sin(Math.PI * Math.min(1, t * 1.05)) ** 0.7 || 0;
    while (this.toEmit > 0 && this.pushed >= 0.05 + (1 - this.toEmit / PER_PUSH) * EMIT_SECONDS) this.emit();
    for (const bead of this.beads) (bead.falling ? this.fall : this.creep).call(this, bead, dt);
    this.spread(dt);
    this.beads = this.beads.filter(({ size }) => size > 0.0007);
    this.draw();
    this.suds.update(dt);
  }

  inBasin({ x, z }) {
    const across = x - this.drain.x;
    const along = z - this.drain.z;
    return Math.hypot(across / (across > 0 ? BASIN.back : BASIN.front), along / BASIN.half);
  }

  fall(bead, dt) {
    if (bead.held > 0) {
      bead.held -= dt;
      bead.position.y = this.spout.y - bead.size * 0.6;
      return;
    }
    bead.speed += SAG * dt;
    bead.position.y -= bead.speed * dt;
    const floor = basinHeight(this.inBasin(bead.position));
    if (bead.position.y > floor + bead.size * 0.5) return;
    bead.position.y = floor;
    bead.position.x += Math.cos(bead.side) * 0.0035;
    bead.position.z += Math.sin(bead.side) * 0.0035;
    bead.falling = false;
    if (!this.landed) this.ambience.pat(bead.position, 0.35);
    this.landed = true;
  }

  creep(bead, dt) {
    const { position } = bead;
    const washing = this.faucet.running;
    bead.flat = Math.min(1, bead.flat + dt * 4);
    const r = this.inBasin(position);
    const slide = Math.min(1, (dt * bead.pace * (washing ? 0.75 : 0.030 + 0.085 * r)) / Math.max(r, 0.02));
    position.x -= (position.x - this.drain.x) * slide;
    position.z -= (position.z - this.drain.z) * slide;
    if (washing) {
      bead.size -= dt * 0.0024;
      this.suds.feed(dt * 0.16);
    } else if (r < 0.10) bead.size -= dt * 0.0016;
  }

  /** Gel that has landed pushes its neighbours aside, so a pile slumps into a puddle. */
  spread(dt) {
    const resting = this.beads.filter(({ falling }) => !falling);
    for (let i = 0; i < resting.length; i++) {
      for (let j = i + 1; j < resting.length; j++) {
        const [a, b] = [resting[i], resting[j]];
        const dx = a.position.x - b.position.x;
        const dz = a.position.z - b.position.z;
        const apart = Math.hypot(dx, dz) || 1e-5;
        const room = (a.size + b.size) * 0.85 - apart;
        if (room <= 0) continue;
        const push = (Math.min(1, dt * 5) * room * 0.5) / apart;
        a.position.x += dx * push;
        a.position.z += dz * push;
        b.position.x -= dx * push;
        b.position.z -= dz * push;
      }
    }
    for (const bead of resting) bead.position.y = basinHeight(this.inBasin(bead.position));
  }

  draw() {
    const { beads, beadCount, threadFrom, threadTo, threadCount, low, high } = this.uniforms;
    this.gel.visible = this.beads.length > 0;
    if (!this.gel.visible) return;
    low.value.setScalar(Infinity);
    high.value.setScalar(-Infinity);
    this.beads.forEach(({ position, size, flat }, i) => {
      const radius = size * (0.78 + 0.97 * flat);
      beads.value[i].set(position.x, position.y + size * (0.5 - 0.90 * flat), position.z, radius);
      low.value.min(position);
      high.value.max(position);
    });
    beadCount.value = this.beads.length;
    let threads = 0;
    for (const bead of this.beads) {
      const { ahead } = bead;
      if (!ahead || !bead.falling || threads === MOST_THREADS) continue;
      const length = bead.position.distanceTo(ahead.position);
      if (length > LONGEST_THREAD || ahead.size < 0.001) {
        bead.ahead = null;
        continue;
      }
      const thin = 1 / Math.sqrt(1 + length / 0.014);
      const strain = 1 - (length / LONGEST_THREAD) ** 3;
      threadFrom.value[threads].set(...bead.position, bead.size * thin * strain);
      threadTo.value[threads].set(...ahead.position, ahead.size * thin * strain);
      threads++;
    }
    threadCount.value = threads;
    low.value.subScalar(0.016);
    high.value.addScalar(0.016);
    this.gel.position.addVectors(low.value, high.value).multiplyScalar(0.5);
    this.gel.scale.subVectors(high.value, low.value);
    this.gel.updateMatrix();
  }
}
