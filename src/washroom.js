import * as THREE from 'three';
import { Faucet } from './faucet.js';
import { Liquid, lightNear } from './liquid.js';
import { probes, washroomConstants } from './materials.js';

const OPEN_ANGLE = 1.6;
const FLUSH_SECONDS = 8.5;
const CLEAR_WATER = { bend: 1.333, absorb: new THREE.Vector3(0.55, 0.36, 0.42), body: new THREE.Vector3(0.66, 0.67, 0.64), cloudy: 0.35 };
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

  start() {
    if (this.elapsed < FLUSH_SECONDS - 2) return;
    this.elapsed = 0;
    this.ambience.flush(this.position);
  }

  update(dt) {
    if (this.elapsed > FLUSH_SECONDS) return;
    this.elapsed += dt;
    const t = this.elapsed;
    const { uniforms, mesh } = this.liquid;
    const flow = pulse(t, 0.05, 0.35, 2.9, 4.3) + 0.35 * pulse(t, 3.6, 4.4, 6.0, 7.6);
    const height = this.drop * (0.30 * pulse(t, 0.1, 0.9, 1.1, 1.8) - pulse(t, 1.1, 2.7, 3.7, 6.9));
    mesh.position.y = this.level + height;
    uniforms.origin.value.y = this.originLift === undefined ? mesh.position.y : this.originLift;
    uniforms.swirl.value = pulse(t, 0.4, 1.5, 3.0, 4.6);
    uniforms.foam.value = 0.85 * pulse(t, 0.15, 0.6, 2.7, 4.8);
    if (this.sheet) {
      this.sheet.material.uniforms.flow.value = Math.min(flow, 1);
      this.sheet.visible = flow > 0.002;
    }
    if (flow > 0.05) for (let i = 0; i < 2; i++) this.liquid.pokeAnywhere(0.00022 * flow, 0.06);
  }
}

/** The WC behind the shop: a door on a hinge, two flushing fixtures and their water. */
export class Washroom {
  constructor({ scene, model, shapes, ambience, player, fixtures }) {
    Object.assign(this, { scene, model, ambience, player });
    this.angle = 0;
    this.speed = 0;
    this.open = false;
    this.hangDoor(shapes.door);
    this.fillToilet(shapes.toilet, fixtures);
    this.fillUrinal(shapes.urinal, fixtures);
    this.faucet = new Faucet(shapes.sink, model, fixtures, ambience);
    const solid = { act: null };
    this.targets = [
      { box: this.doorBox, act: () => this.toggleDoor(), reach: 2.0 },
      { box: pickBox([2.75, 2.5, 0.1], [0.375, 1.25, -7.455]), ...solid },
      { box: pickBox([3.1, 2.5, 0.1], [4.05, 1.25, -7.455]), ...solid },
      { box: pickBox([0.27, 0.19, 0.05], [shapes.toilet.x, 1.012, -(shapes.toilet.wall - 0.02)]), act: () => this.toiletFlush.start(), reach: 2.0 },
      { box: pickBox([0.38, 0.40, 0.54], [shapes.toilet.x, 0.22, -(shapes.toilet.wall - 0.27)]), act: () => this.toiletFlush.start(), reach: 2.0 },
      { box: pickBox([0.34, 0.92, 0.36], [shapes.urinal.x + 0.01, 1.0, -shapes.urinal.y]), act: () => this.urinalFlush.start(), reach: 1.8 },
      { box: pickBox([0.36, 0.30, 0.46], [2.82, 0.88, -shapes.sink.y]), act: () => this.faucet.toggle(), reach: 1.8 },
    ];
    this.caster = new THREE.Raycaster();
    this.nextDrip = 2;
  }

  hangDoor({ hinge, width }) {
    this.hinge = new THREE.Group();
    this.hinge.position.set(hinge[0], 0, -hinge[1]);
    const leaf = this.model.getObjectByName('door');
    leaf.position.set(-hinge[0], 0, hinge[1]);
    leaf.traverse((node) => {
      node.matrixAutoUpdate = true;
    });
    this.hinge.add(leaf);
    this.scene.add(this.hinge);
    this.doorBox = new THREE.Mesh(new THREE.BoxGeometry(width, 2, 0.06));
    this.doorBox.position.set(width / 2, 1, 0.022);
    this.doorBox.visible = false;
    this.hinge.add(this.doorBox);
    this.width = width;
    this.player.barriers.push(this.barrier = { x: hinge[0], z: -hinge[1] + 0.022, dx: 1, dz: 0, length: width, thickness: 0.03 });
  }

  fillToilet(shape, fixtures) {
    const position = new THREE.Vector3(shape.x, shape.level, -(shape.wall - 0.283));
    const light = lightNear(fixtures, position, 0.17);
    const sections = shape.sections.map(([halfWidth, halfLength, centre]) => new THREE.Vector3(halfWidth, halfLength, -(shape.wall - centre) - position.z));
    this.toilet = new Liquid({
      ...CLEAR_WATER, shape: 'bowl', position, light, round: true, extent: new THREE.Vector2(0.215, 0.29), surroundings: probes.washroomSharp, room: washroomConstants,
      shapeUniforms: { sections: { value: sections }, span: { value: new THREE.Vector2(shape.low - shape.level, shape.high - shape.level) }, throat: { value: new THREE.Vector2(0.075, 0.24) } },
    });
    this.toilet.uniforms.frying.value.w = -0.03;
    this.toilet.uniforms.simmer.value = 0.35;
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
    this.urinal = new Liquid({
      ...CLEAR_WATER, absorb: new THREE.Vector3(1.0, 2.0, 9), shape: 'bowl', position, light: lightNear(fixtures, position, 0.14), round: true, extent: new THREE.Vector2(0.20, 0.20),
      surroundings: probes.washroomSharp, room: washroomConstants,
      shapeUniforms: { sections: { value: profile.map((r) => new THREE.Vector3(r, r, 0)) }, span: { value: new THREE.Vector2(-0.020, 0.010) }, throat: { value: new THREE.Vector2(0.006, 0.62) } },
    });
    this.model.add(this.urinal.mesh);
    this.urinalFlush = new Flush(this.urinal, null, 0.012, position, this.ambience);
  }

  get inside() {
    return this.player.position.y < PAST_DOORWAY;
  }

  get shut() {
    return !this.open && this.angle < 0.002;
  }

  toggleDoor() {
    this.open = !this.open;
    this.ambience.door(this.hinge.position, this.open);
  }

  under(ray) {
    this.caster.ray.copy(ray);
    let nearest = null;
    for (const target of this.targets) {
      const hit = this.caster.intersectObject(target.box)[0];
      if (hit && (!nearest || hit.distance < nearest.distance)) nearest = { distance: hit.distance, target };
    }
    if (!nearest) return null;
    const { act, reach } = nearest.target;
    return { distance: nearest.distance, act: nearest.distance < reach ? act : null };
  }

  swing(dt) {
    const goal = this.open ? OPEN_ANGLE : 0;
    const before = this.angle;
    this.speed += ((goal - this.angle) * 22 - this.speed * 8.6) * dt;
    this.angle = THREE.MathUtils.clamp(this.angle + this.speed * dt, 0, OPEN_ANGLE + 0.04);
    if (!this.open && this.angle < 0.012 && before > 0) {
      if (before >= 0.012) this.ambience.latch(this.hinge.position);
      this.angle = this.speed = 0;
    }
    this.hinge.rotation.y = this.angle;
    this.barrier.dx = Math.cos(this.angle);
    this.barrier.dz = -Math.sin(this.angle);
  }

  update(dt, time) {
    this.swing(dt);
    const visible = this.inside || !this.shut;
    this.model.visible = visible;
    this.toiletFlush.update(dt);
    this.urinalFlush.update(dt);
    this.faucet.update(dt, time);
    if (!visible) return;
    if (time > this.nextDrip) {
      this.nextDrip = time + 1.2 + Math.random() * 2.2;
      this.toilet.poke(new THREE.Vector3(this.toilet.mesh.position.x + 0.02, 0, this.toilet.mesh.position.z - 0.06), 0.00055, 0.035);
      if (Math.random() < 0.5) this.urinal.pokeAnywhere(0.00010, 0.04);
    }
    this.toilet.update(dt, time);
    this.urinal.update(dt, time);
  }
}
