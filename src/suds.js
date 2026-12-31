import * as THREE from 'three';
import { boxProjection, probes, washroomConstants } from './materials.js';

const MOST = 320;
const POOL = { across: 0.092, along: 0.132 };
const LIGHT = new THREE.Vector3(1.30, 1.20, 1.08);
const POP_SECONDS = 0.07;

const shader = {
  vertexShader: /* glsl */ `
    attribute vec3 bubble;
    varying vec3 vWorld;
    varying vec3 vFacing;
    varying vec3 vBubble;
    void main() {
      vec4 world = modelMatrix * instanceMatrix * vec4( position, 1.0 );
      vWorld = world.xyz;
      vFacing = position;
      vBubble = bubble;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: /* glsl */ `
    uniform samplerCube surroundings;
    uniform vec3 light;
    uniform float time;
    varying vec3 vWorld;
    varying vec3 vFacing;
    varying vec3 vBubble;
    ${boxProjection}
    void main() {
      vec3 normal = normalize( vFacing );
      vec3 view = normalize( vWorld - cameraPosition );
      float facing = abs( dot( view, normal ) );
      float edge = pow( 1.0 - facing, 3.0 );
      vec3 front = min( textureCube( surroundings, boxProject( reflect( view, normal ), vWorld, probeCustomer ) ).rgb, vec3( 14.0 ) );
      vec3 behind = min( textureCube( surroundings, boxProject( reflect( view, - normal * vec3( 1.0, - 1.0, 1.0 ) ), vWorld, probeCustomer ) ).rgb, vec3( 14.0 ) );
      float film = 1.3 + 1.1 * normal.y + 0.5 * sin( normal.x * 4.0 + vBubble.x * 20.0 + time * 0.9 ) + 0.35 * sin( normal.z * 6.0 - time * 0.6 );
      vec3 rainbow = 0.5 + 0.5 * cos( 6.28318 * ( film * ( 0.55 + 0.45 * facing ) * vec3( 1.0, 1.22, 1.45 ) + vBubble.x ) );
      vec3 sheen = ( front + behind * 0.45 ) * mix( vec3( 1.0 ), rainbow * 1.6, 0.65 ) * ( 0.045 + 0.75 * edge );
      float rim = smoothstep( 0.62, 0.16, facing );
      float milky = vBubble.y * ( 0.30 + 0.45 * rim );
      vec3 colour = sheen + vec3( 0.96, 0.95, 0.95 ) * light * milky * ( 0.62 + 0.38 * normal.y ) * ( 1.0 - 0.42 * rim );
      float cover = clamp( milky + 0.05 + 0.40 * edge, 0.0, 1.0 );
      gl_FragColor = vec4( colour, cover ) * vBubble.z;
    }`,
};

/** Lather in the basin: bubbles whipped up where the tap hits soapy water, gathering on the surface, some drifting off into the room. */
export class Suds {
  constructor(model, faucet) {
    this.faucet = faucet;
    const sphere = new THREE.IcosahedronGeometry(1, 3);
    this.look = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 3), 3).setUsage(THREE.DynamicDrawUsage);
    sphere.setAttribute('bubble', this.look);
    this.uniforms = { ...washroomConstants, surroundings: probes.washroomSharp, light: { value: LIGHT }, time: { value: 0 } };
    this.mesh = new THREE.InstancedMesh(sphere, new THREE.ShaderMaterial({ ...shader, uniforms: this.uniforms, transparent: true, depthWrite: false, premultipliedAlpha: true }), MOST);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.mesh.count = 0;
    model.add(this.mesh);
    this.bubbles = [];
    this.lather = 0;
    this.matrix = new THREE.Matrix4();
    this.upright = new THREE.Quaternion();
    this.scale = new THREE.Vector3();
  }

  feed(amount) {
    this.lather = Math.min(1, this.lather + amount);
  }

  whip(airborne) {
    if (this.bubbles.length >= MOST) return;
    const { nozzle, pool } = this.faucet;
    const angle = Math.random() * Math.PI * 2;
    const away = 0.010 + Math.random() * 0.022;
    this.bubbles.push({
      position: new THREE.Vector3(nozzle.x + Math.cos(angle) * away, pool.mesh.position.y + (airborne ? 0.012 : 0), nozzle.z + Math.sin(angle) * away),
      velocity: airborne ? new THREE.Vector3((Math.random() - 0.65) * 0.09, 0.10 + Math.random() * 0.10, (Math.random() - 0.5) * 0.10) : new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)).multiplyScalar(0.05 + Math.random() * 0.10),
      size: airborne ? 0.004 + Math.random() ** 2 * 0.009 : 0.0016 + Math.random() ** 3 * 0.0085,
      life: airborne ? 2.5 + Math.random() * 4 : 3 + Math.random() * 7,
      airborne, grown: 0, popping: 0, tint: Math.random(), lift: Math.random() ** 2,
    });
  }

  update(dt) {
    const { pool, running, depth } = this.faucet;
    const pouring = running && depth > 0.15;
    if (pouring && this.lather > 0.02) {
      const amount = this.lather * dt;
      for (let due = amount * 240; due > Math.random(); due--) this.whip(false);
      if (Math.random() < amount * 3.2) this.whip(true);
    }
    if (pouring) this.lather = Math.max(0, this.lather - dt / 9);
    this.faucet.suds = this.lather;
    this.uniforms.time.value += dt;
    const centre = pool.mesh.position;
    for (const bubble of this.bubbles) {
      bubble.grown = Math.min(1, bubble.grown + dt * 6);
      bubble.life -= dt;
      if (bubble.airborne) this.drift(bubble, dt);
      else this.float(bubble, centre, depth, dt);
      if (bubble.life < 0) bubble.popping += dt;
    }
    this.huddle(dt);
    this.bubbles = this.bubbles.filter(({ popping }) => popping < POP_SECONDS);
    this.draw();
  }

  drift(bubble, dt) {
    const { position, velocity, size, tint } = bubble;
    const time = this.uniforms.time.value;
    velocity.y += (0.075 - size * 4 - velocity.y) * dt * 0.8;
    velocity.x += (Math.sin(time * 1.1 + tint * 30) * 0.035 - velocity.x) * dt * 0.7;
    velocity.z += (Math.cos(time * 0.8 + tint * 50) * 0.045 - velocity.z) * dt * 0.7;
    position.addScaledVector(velocity, dt);
  }

  float(bubble, centre, depth, dt) {
    const { position, velocity, size, lift } = bubble;
    velocity.multiplyScalar(Math.exp(-2.2 * dt));
    const x = position.x - centre.x;
    const z = position.z - centre.z;
    if (!this.faucet.running) {
      velocity.x += (-x * 0.8 - z * 1.6) * dt * depth;
      velocity.z += (-z * 0.8 + x * 1.6) * dt * depth;
      if (depth < 0.05) bubble.life -= dt * 2;
    }
    position.addScaledVector(velocity, dt);
    const shrunk = 0.55 + 0.45 * depth;
    const out = Math.hypot((position.x - centre.x) / (POOL.across * shrunk), (position.z - centre.z) / (POOL.along * shrunk));
    if (out > 1) {
      position.x = centre.x + (position.x - centre.x) / out;
      position.z = centre.z + (position.z - centre.z) / out;
    }
    position.y = centre.y + size * (0.35 + 0.9 * lift * Math.min(1, bubble.crowd ?? 0));
  }

  huddle(dt) {
    const floating = this.bubbles.filter(({ airborne }) => !airborne);
    for (const bubble of floating) bubble.crowd = 0;
    for (let i = 0; i < floating.length; i++) {
      const a = floating[i];
      for (let j = i + 1; j < floating.length; j++) {
        const b = floating[j];
        const dx = a.position.x - b.position.x;
        const dz = a.position.z - b.position.z;
        const reach = a.size + b.size;
        const square = dx * dx + dz * dz;
        if (square > reach * reach * 4) continue;
        const apart = Math.sqrt(square) || 1e-5;
        a.crowd += 0.2;
        b.crowd += 0.2;
        const pull = ((apart < reach * 0.8 ? 1.4 : -0.25) * dt * reach) / apart;
        a.position.x += dx * pull;
        a.position.z += dz * pull;
        b.position.x -= dx * pull;
        b.position.z -= dz * pull;
      }
    }
  }

  draw() {
    this.mesh.count = this.bubbles.length;
    this.mesh.visible = this.mesh.count > 0;
    this.bubbles.forEach((bubble, i) => {
      const burst = bubble.popping / POP_SECONDS;
      this.scale.setScalar(bubble.size * bubble.grown * (1 + 0.35 * burst));
      this.mesh.setMatrixAt(i, this.matrix.compose(bubble.position, this.upright, this.scale));
      this.look.setXYZ(i, bubble.tint, bubble.airborne ? 0 : 1, 1 - burst);
    });
    this.mesh.instanceMatrix.needsUpdate = this.look.needsUpdate = true;
  }
}
