import * as THREE from 'three';
import { lightNear } from './liquid.js';
import { probes, washroomConstants } from './materials.js';
import { Stream } from './stream.js';
import { Water } from './water.js';

const EMPTY = -0.012;
const BASIN = [[0.751, 0.018, 0.018], [0.757, 0.050, 0.060], [0.764, 0.068, 0.090], [0.771, 0.082, 0.114], [0.778, 0.092, 0.129], [0.785, 0.097, 0.137], [0.792, 0.101, 0.144], [0.799, 0.105, 0.150]];

export class Faucet {
  constructor({ x, y, wall, spout, basin }, model, fixtures, ambience, renderer) {
    this.ambience = ambience;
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
    this.stream = new Stream({ nozzle: this.nozzle, fall: this.nozzle.y - basin, radius: 0.0062, light, surroundings: probes.washroomSharp, time: this.pool.uniforms.time });
    this.pool.mesh.visible = false;
    model.add(this.pool.mesh, this.stream.mesh);
  }

  get running() {
    return this.stream.running;
  }

  toggle() {
    this.stream.toggle();
    this.ambience.faucet('basin', this.nozzle, this.running);
  }

  update(dt, time) {
    this.stream.update(dt);
    const { landing } = this.stream;
    this.depth = THREE.MathUtils.clamp(this.depth + dt * (landing ? 0.22 : -0.16), 0, 1);
    const { mesh, uniforms } = this.pool;
    mesh.visible = this.depth > 0.01;
    if (!mesh.visible) return;
    mesh.position.y = this.level + EMPTY * (1 - THREE.MathUtils.smoothstep(this.depth, 0, 1));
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
