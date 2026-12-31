import * as THREE from 'three';
import { Faucet } from './faucet.js';
import { SwingDoor } from './door.js';
import { lightNear } from './liquid.js';
import { probes, washroomConstants } from './materials.js';
import { Soap } from './soap.js';
import { Water } from './water.js';

const FLUSH_SECONDS = 8.5;
const ABSORB = new THREE.Vector3(1.7, 0.42, 0.34);
const BUTTON_TRAVEL = 0.0048;
const PAST_DOORWAY = -7.42;

const smooth = THREE.MathUtils.smoothstep;
const pulse = (t, a, b, c, d) => smooth(t, a, b) * (1 - smooth(t, c, d));

const sheetShader = {
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    void main() {
      vUv = uv;
      vNormalWorld = normal;
      vec4 world = modelMatrix * vec4( position, 1.0 );
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: /* glsl */ `
    uniform float time;
    uniform float flow;
    uniform vec3 light;
    uniform samplerCube surroundings;
    varying vec2 vUv;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float grain( vec2 p ) {
      vec2 cell = floor( p ), f = fract( p );
      cell.x = mod( cell.x, 64.0 );
      vec2 next = vec2( mod( cell.x + 1.0, 64.0 ), cell.y );
      f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( cell ), hash( next ), f.x ), mix( hash( cell + vec2( 0, 1 ) ), hash( next + vec2( 0, 1 ) ), f.x ), f.y );
    }
    float film( vec2 p ) {
      float slant = p.x * 64.0 + p.y * 5.0;
      return grain( vec2( slant, p.y * 3.0 + time * 6.5 ) ) * 0.6 + grain( vec2( slant * 2.0, p.y * 7.0 + time * 10.0 ) ) * 0.4;
    }
    void main() {
      float thick = film( vUv );
      float dx = film( vUv + vec2( 0.004, 0.0 ) ) - thick, dy = film( vUv + vec2( 0.0, 0.03 ) ) - thick;
      vec3 normal = normalize( vNormalWorld );
      vec3 along = normalize( cross( normal, vec3( 0.0, 1.0, 0.0 ) ) );
      normal = normalize( normal + along * dx * 1.6 + vec3( 0.0, dy * 1.0, 0.0 ) );
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 mirrored = min( textureCube( surroundings, reflect( view, normal ) ).rgb, vec3( 9.0 ) );
      float fresnel = 0.03 + 0.97 * pow( 1.0 - abs( dot( view, normal ) ), 5.0 );
      float cover = flow * smoothstep( 0.62 - 0.42 * flow, 0.80 - 0.30 * flow, thick + ( vUv.y - 0.5 ) * 0.25 );
      float white = smoothstep( 0.62, 0.86, thick );
      vec3 colour = light * mix( vec3( 0.66, 0.72, 0.72 ), vec3( 0.95 ), white ) + mirrored * fresnel;
      gl_FragColor = vec4( colour, cover * mix( 0.34, 0.80, white ) );
    }`,
};

function sheetGeometry({ x, wall, rings }) {
  const around = 72;
  const positions = [];
  const uvs = [];
  const indices = [];
  const top = rings.length - 1;
  rings.forEach(([z, centre, halfWidth, halfLength], row) => {
    for (let i = 0; i <= around; i++) {
      const angle = (i / around) * Math.PI * 2;
      positions.push(x + (halfWidth - 0.002) * Math.cos(angle), z, -(wall - centre) + (halfLength - 0.002) * Math.sin(angle));
      uvs.push(i / around, row / top);
    }
  });
  for (let row = 0; row < top; row++) {
    for (let i = 0; i < around; i++) {
      const a = row * (around + 1) + i;
      indices.push(a, a + 1, a + around + 1, a + 1, a + around + 2, a + around + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function pickBox(size, position) {
  const box = new THREE.Mesh(new THREE.BoxGeometry(...size));
  box.position.set(...position);
  box.updateMatrixWorld();
  return box;
}

class Flush {
  constructor(liquid, sheet, drop, position, ambience) {
    Object.assign(this, { liquid, sheet, drop, position, ambience });
    this.level = liquid.mesh.position.y;
    this.elapsed = Infinity;
  }

  start(amount = 1) {
    if (this.elapsed < FLUSH_SECONDS - 2) return;
    this.amount = amount;
    this.elapsed = 0;
    this.ambience.flush(this.position);
  }

  update(dt) {
    if (this.elapsed > FLUSH_SECONDS) return;
    this.elapsed += dt;
    const t = this.elapsed;
    const { uniforms, mesh } = this.liquid;
    const flow = pulse(t, 0.05, 0.35, 2.9, 4.3) + 0.35 * pulse(t, 3.6, 4.4, 6.0, 7.6);
    const height = this.drop * this.amount * (0.30 * pulse(t, 0.1, 0.9, 1.1, 1.8) - pulse(t, 1.1, 2.7, 3.7, 6.9));
    mesh.position.y = this.level + height;
    uniforms.origin.value.y = this.originLift === undefined ? mesh.position.y : this.originLift;
    uniforms.swirl.value = this.amount * pulse(t, 0.4, 1.5, 3.0, 4.6);
    uniforms.foam.value = this.amount * pulse(t, 0.15, 0.6, 2.7, 4.2);
    if (this.sheet) {
      this.sheet.material.uniforms.flow.value = Math.min(flow, 1);
      this.sheet.visible = flow > 0.002;
    }
    if (flow > 0.05) for (let i = 0; i < 2; i++) this.liquid.pokeAnywhere(0.0016 * flow * (Math.random() - 0.4), 0.10);
  }
}

/** The WC behind the shop: a door on a hinge, two flushing fixtures and their water. */
export class Washroom {
  constructor({ scene, model, shapes, ambience, player, fixtures, renderer }) {
    Object.assign(this, { scene, model, ambience, player, renderer });
    const { hinge, width } = shapes.door;
    this.door = new SwingDoor({
      scene, player, leaves: [model.getObjectByName('door')], hinge: [hinge[0], -hinge[1]], closed: new THREE.Vector3(1, 0, 0), turn: 1, width,
      sounds: { move: (at, open) => ambience.door(at, open), shut: (at) => ambience.latch(at) },
    });
    this.fillToilet(shapes.toilet, fixtures);
    this.fillUrinal(shapes.urinal, fixtures);
    this.faucet = new Faucet(shapes.sink, model, fixtures, ambience, renderer);
    this.soap = new Soap(shapes.sink, model, this.faucet, ambience);
    this.buttons = ['big', 'small'].map((name) => {
      const node = model.getObjectByName(`wcflush${name}`);
      node.traverse((part) => (part.matrixAutoUpdate = true));
      return { node, since: Infinity };
    });
    const plate = -(shapes.toilet.wall - 0.02);
    const solid = { act: null };
    this.targets = [
      { box: this.door.box, act: () => this.door.toggle(), reach: 2.0, swings: true },
      { box: pickBox([2.75, 2.5, 0.1], [0.375, 1.25, -7.455]), ...solid },
      { box: pickBox([3.1, 2.5, 0.1], [4.05, 1.25, -7.455]), ...solid },
      { box: pickBox([0.155, 0.19, 0.05], [shapes.toilet.x - 0.046, 1.012, plate]), act: () => this.flushToilet(0), reach: 2.0 },
      { box: pickBox([0.110, 0.19, 0.05], [shapes.toilet.x + 0.0865, 1.012, plate]), act: () => this.flushToilet(1), reach: 2.0 },
      { box: this.soap.box, act: () => this.soap.push(), reach: 1.8 },
      { box: pickBox([0.38, 0.40, 0.54], [shapes.toilet.x, 0.22, -(shapes.toilet.wall - 0.27)]), act: () => this.flushToilet(0), reach: 2.0, vessel: true },
      { box: pickBox([0.34, 0.92, 0.36], [shapes.urinal.x + 0.01, 1.0, -shapes.urinal.y]), act: () => this.urinalFlush.start(), reach: 1.8, vessel: true },
      { box: pickBox([0.36, 0.30, 0.46], [2.82, 0.88, -shapes.sink.y]), act: () => this.faucet.toggle(), reach: 1.8, vessel: true },
    ];
    this.caster = new THREE.Raycaster();
    this.nextDrip = 2;
  }

  flushToilet(button) {
    this.buttons[button].since = 0;
    this.ambience.button(this.buttons[button].node.getWorldPosition(new THREE.Vector3()).set(2.42, 1.0, -9.41));
    this.toiletFlush.start(button ? 0.6 : 1);
  }

  fillToilet(shape, fixtures) {
    const position = new THREE.Vector3(shape.x, shape.level, -(shape.wall - 0.283));
    const light = lightNear(fixtures, position, 0.17);
    const sections = shape.sections.map(([halfWidth, halfLength, centre]) => new THREE.Vector3(halfWidth, halfLength, -(shape.wall - centre) - position.z));
    this.toilet = new Water({
      renderer: this.renderer, position, light, extent: new THREE.Vector2(0.215, 0.29), surroundings: probes.washroomSharp, room: washroomConstants, absorb: ABSORB,
      sections, span: new THREE.Vector2(shape.low - shape.level, shape.high - shape.level), throat: new THREE.Vector2(0.075, 0.42),
    });
    this.toilet.uniforms.centre.value = sections[1].z;
    const sheet = new THREE.Mesh(sheetGeometry(shape), new THREE.ShaderMaterial({
      ...sheetShader, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { time: this.toilet.uniforms.time, flow: { value: 0 }, light: { value: light }, surroundings: probes.washroomSharp },
    }));
    sheet.visible = false;
    this.model.add(this.toilet.mesh, sheet);
    this.toiletFlush = new Flush(this.toilet, sheet, 0.085, position, this.ambience);
    this.toiletFlush.originLift = shape.level;
  }

  fillUrinal(shape, fixtures) {
    const position = new THREE.Vector3(shape.x, shape.level, -shape.y);
    const profile = [0.010, 0.022, 0.036, 0.050, 0.062, 0.074, 0.086, 0.098];
    this.urinal = new Water({
      renderer: this.renderer, position, light: lightNear(fixtures, position, 0.14), extent: new THREE.Vector2(0.20, 0.20), surroundings: probes.washroomSharp, room: washroomConstants, absorb: new THREE.Vector3(1.0, 2.0, 7.0),
      sections: profile.map((r) => new THREE.Vector3(r, r, 0)), span: new THREE.Vector2(-0.020, 0.010), throat: new THREE.Vector2(0.006, 0.8),
    });
    this.model.add(this.urinal.mesh);
    this.urinalFlush = new Flush(this.urinal, null, 0.012, position, this.ambience);
  }

  /** The standing waters: where they are, how high they stand and how hard they are being flushed. */
  get pools() {
    const pool = (water, half, middle = water.mesh.position) => ({
      middle: new THREE.Vector2(middle.x, middle.z), half,
      level: () => (water.mesh.visible ? water.mesh.position.y : -Infinity),
      whirl: () => water.uniforms.swirl.value,
      poke: (point) => water.poke(point, 0.0045, 0.07),
    });
    return [
      { ...pool(this.toilet, new THREE.Vector2(0.075, 0.105)), swallows: true },
      pool(this.urinal, new THREE.Vector2(0.06, 0.06)),
      { ...pool(this.faucet.pool, new THREE.Vector2(0.095, 0.14)), whirl: () => 0 },
    ];
  }

  get inside() {
    return this.player.position.y < PAST_DOORWAY;
  }

  get sealed() {
    return this.inside && this.door.shut;
  }

  under(ray) {
    this.caster.ray.copy(ray);
    let nearest = null;
    for (const target of this.targets) {
      const hit = this.caster.intersectObject(target.box)[0];
      if (hit && (!nearest || hit.distance < nearest.distance)) nearest = { distance: hit.distance, target };
    }
    if (!nearest) return null;
    const { act, reach, swings, vessel } = nearest.target;
    return { distance: nearest.distance, act: nearest.distance < reach ? act : null, swings, vessel };
  }

  pressButtons(dt) {
    for (const button of this.buttons) {
      button.since += dt;
      button.node.position.z = -BUTTON_TRAVEL * pulse(button.since, 0, 0.07, 0.20, 0.42);
    }
  }

  update(dt, time) {
    this.door.update(dt);
    this.pressButtons(dt);
    this.soap.update(dt);
    const visible = this.inside || !this.door.shut;
    this.model.visible = visible;
    this.toiletFlush.update(dt);
    this.urinalFlush.update(dt);
    this.faucet.update(dt, time);
    if (!visible) return;
    if (time > this.nextDrip) {
      this.nextDrip = time + 1.2 + Math.random() * 2.2;
      this.toilet.poke(new THREE.Vector3(this.toilet.mesh.position.x + 0.02, 0, this.toilet.mesh.position.z - 0.06), 0.0032, 0.085);
      if (Math.random() < 0.5) this.urinal.pokeAnywhere(0.0008, 0.08);
    }
    if (Math.random() < dt * 3) this.toilet.pokeAnywhere(0.0005, 0.09);
    this.toilet.update(dt, time);
    this.urinal.update(dt, time);
  }
}
