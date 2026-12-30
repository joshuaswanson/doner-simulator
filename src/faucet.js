import * as THREE from 'three';
import { lightNear } from './liquid.js';
import { probes, washroomConstants } from './materials.js';
import { Water } from './water.js';

const EMPTY = -0.012;
const BASIN = [[0.751, 0.018, 0.018], [0.757, 0.050, 0.060], [0.764, 0.068, 0.090], [0.771, 0.082, 0.114], [0.778, 0.092, 0.129], [0.785, 0.097, 0.137], [0.792, 0.101, 0.144], [0.799, 0.105, 0.150]];

const streamShader = {
  vertexShader: /* glsl */ `
    uniform float time;
    uniform float head;
    uniform float tail;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    varying float vFall;
    void main() {
      vFall = uv.y;
      float slim = mix( 1.0, 0.66, sqrt( vFall ) );
      float wobble = 1.0 + 0.05 * vFall * sin( vFall * 30.0 - time * 34.0 ) + 0.06 * sin( uv.x * 12.566 + vFall * 14.0 - time * 9.0 );
      vec3 p = position;
      p.xz *= slim * wobble;
      p.x += 0.0012 * vFall * sin( time * 11.0 );
      vNormalWorld = normal;
      vec4 world = modelMatrix * vec4( p, 1.0 );
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: /* glsl */ `
    uniform float time;
    uniform float head;
    uniform float tail;
    uniform vec3 light;
    uniform samplerCube surroundings;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    varying float vFall;
    void main() {
      if ( vFall > head || vFall < tail ) discard;
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 normal = normalize( normalize( vNormalWorld ) + vec3( 0.0, 0.22 * vFall * sin( vFall * 30.0 - time * 34.0 ) + 0.08 * sin( vFall * 71.0 - time * 60.0 ), 0.0 ) );
      float facing = abs( dot( view, normal ) );
      float fresnel = 0.03 + 0.97 * pow( 1.0 - facing, 4.0 );
      vec3 through = textureCube( surroundings, refract( view, normal, 0.75 ) ).rgb;
      vec3 mirrored = min( textureCube( surroundings, reflect( view, normal ) ).rgb, vec3( 12.0 ) );
      vec3 colour = mix( mix( through, light * 0.75, 0.35 ), mirrored, fresnel );
      gl_FragColor = vec4( colour, mix( 0.50, 0.95, 1.0 - facing * facing ) );
    }`,
};

export class Faucet {
  constructor({ x, y, wall, spout, basin }, model, fixtures, ambience, renderer) {
    this.ambience = ambience;
    this.running = false;
    this.suds = 0;
    this.depth = 0;
    this.nozzle = new THREE.Vector3(wall - spout[0], spout[1], -y);
    const position = new THREE.Vector3(x, basin, -y);
    const light = lightNear(fixtures, position, 0.16);
    const porcelain = new THREE.Vector3(1.30, 1.20, 1.08);
    const low = BASIN[0][0] - basin;
    this.level = basin;
    this.pool = new Water({
      renderer, position, light: porcelain, extent: new THREE.Vector2(0.21, 0.30), surroundings: probes.washroomSharp, room: washroomConstants, absorb: new THREE.Vector3(2.2, 0.7, 0.5), damping: 1.6, relief: 2.4,
      sections: BASIN.map(([, a, b]) => new THREE.Vector3(a, b, 0)), span: new THREE.Vector2(low, BASIN.at(-1)[0] - basin), throat: new THREE.Vector2(0.004, 0.8), plughole: new THREE.Vector3(0, 0, 0.021),
    });
    this.fall = this.nozzle.y - basin;
    const geometry = new THREE.CylinderGeometry(0.0062, 0.0062, this.fall, 18, 48, true).translate(0, -this.fall / 2, 0);
    const uv = geometry.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
    this.stream = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      ...streamShader, transparent: true, depthWrite: false,
      uniforms: { time: this.pool.uniforms.time, head: { value: 0 }, tail: { value: 0 }, light: { value: light }, surroundings: probes.washroomSharp },
    }));
    this.stream.position.copy(this.nozzle);
    this.stream.visible = this.pool.mesh.visible = false;
    model.add(this.pool.mesh, this.stream);
  }

  toggle() {
    this.running = !this.running;
    const { head, tail } = this.stream.material.uniforms;
    if (this.running) head.value = tail.value = 0;
    this.ambience.faucet(this.nozzle, this.running);
  }

  update(dt, time) {
    const { head, tail } = this.stream.material.uniforms;
    if (this.running) head.value = Math.min(1, head.value + dt * 7);
    else tail.value = Math.min(1, tail.value + dt * 7);
    this.stream.visible = tail.value < 1 && head.value > 0;
    const landing = head.value >= 1 && tail.value < 1;
    this.depth = THREE.MathUtils.clamp(this.depth + dt * (landing ? 0.22 : -0.16), 0, 1);
    const { mesh, uniforms } = this.pool;
    mesh.visible = this.depth > 0.01;
    if (!mesh.visible) return;
    mesh.position.y = this.level + EMPTY * (1 - THREE.MathUtils.smoothstep(this.depth, 0, 1));
    this.suds = Math.max(0, this.suds - dt / 5);
    uniforms.swirl.value = landing ? 0 : 0.22 * this.depth;
    uniforms.foam.value = landing ? 0.05 + 0.75 * this.suds : 0;
    if (landing) {
      const splash = this.nozzle.clone();
      splash.x += (Math.random() - 0.5) * 0.012;
      splash.z += (Math.random() - 0.5) * 0.012;
      this.pool.poke(splash, 0.0014 + Math.random() * 0.0018, 0.06);
    }
    this.pool.update(dt, time);
  }
}
