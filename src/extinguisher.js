import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { lightAt } from './lightvolume.js';
import { carriedInFront, drawBack } from './inhand.js';
import { useBakedLight } from './materials.js';
import { directlyOver } from './pointing.js';
import { settle, uploadPowder } from './powder.js';

const REACH = 1.8;
const REST = new THREE.Vector3(4.49, 0.885, -5.72);
const REST_TURN = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0));
const CARRIED = new THREE.Vector3(0.27, -0.27, -0.50);
const NOZZLE_CARRIED = new THREE.Vector3(0.085, -0.155, -0.50);
const NOZZLE_CLIPPED = new THREE.Vector3(0.096, -0.20, 0.01);
const HANGING = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, -1, 0));
const PORT = new THREE.Vector3(0, -0.004, -0.036);
const LEVER_HINGE = new THREE.Vector3(0, 0.024, 0.008);
const MUZZLE = 0.13;
const HOSE_RADIUS = 0.0075;
const SPREAD = 0.17;
const GRID = 20;
const RANGE = 5.5;
const OWN_REACH = 0.85;
const PUFFS = 560;
const PUFFS_PER_SECOND = 230;
const WINDOW_PLANE = 0.115;

const probe = {
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }',
  fragmentShader: /* glsl */ `
    uniform sampler2D depth;
    uniform mat4 toWorld;
    uniform vec2 aim;
    uniform vec2 spread;
    uniform float turn;
    varying vec2 vUv;
    void main() {
      vec2 off = ( vUv - 0.5 ) * 2.0;
      off = mat2( cos( turn ), sin( turn ), - sin( turn ), cos( turn ) ) * off;
      vec2 at = aim + off * spread;
      vec4 world = toWorld * vec4( at, texture2D( depth, at * 0.5 + 0.5 ).r * 2.0 - 1.0, 1.0 );
      gl_FragColor = vec4( world.xyz / world.w, max( 0.0, 1.0 - length( off ) ) * step( max( abs( at.x ), abs( at.y ) ), 1.0 ) );
    }`,
};

const cloud = {
  vertexShader: /* glsl */ `
    attribute vec4 puff;
    varying vec2 vAt;
    varying vec2 vLife;
    varying float vSeed;
    void main() {
      vAt = position.xy;
      vLife = puff.xw;
      vSeed = puff.y;
      vec4 centre = viewMatrix * vec4( instanceMatrix[ 3 ].xyz, 1.0 );
      centre.xy += position.xy * puff.z;
      gl_Position = projectionMatrix * centre;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 light;
    varying vec2 vAt;
    varying vec2 vLife;
    varying float vSeed;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float grain( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
    float billow( vec2 p ) { return grain( p ) * 0.5 + grain( p * 2.1 + 3.0 ) * 0.3 + grain( p * 4.7 + 8.0 ) * 0.2; }
    void main() {
      float turn = vSeed * 6.283 + vLife.x * ( vSeed - 0.5 ) * 2.0;
      vec2 p = mat2( cos( turn ), sin( turn ), - sin( turn ), cos( turn ) ) * vAt * 1.6 + vSeed * 50.0;
      float body = billow( p );
      float inside = 1.0 - smoothstep( 0.15, 1.0, length( vAt ) + ( 0.5 - body ) * 0.7 );
      float shade = 0.78 + 0.34 * ( billow( p + vec2( 0.0, 0.35 ) ) - body ) * 3.0 + 0.10 * vAt.y;
      float alpha = inside * vLife.y * ( 1.0 - smoothstep( 0.30, 1.0, vLife.x ) );
      gl_FragColor = vec4( vec3( 0.92, 0.905, 0.87 ) * light * shade, alpha );
    }`,
};

/** The red powder extinguisher: lifts off its hook, and whitens whatever its cloud reaches. */
export class Extinguisher {
  constructor({ scene, camera, renderer, view, model, ambience, movers, kitchen, panes }) {
    Object.assign(this, { camera, renderer, view, ambience, movers, kitchen, panes });
    this.body = model.getObjectByName('extinguisher');
    this.lever = model.getObjectByName('squeeze');
    this.nozzle = model.getObjectByName('nozzle');
    this.materials = [];
    model.traverse((node) => {
      if (!node.isMesh) return;
      node.frustumCulled = false;
      node.material = node.material.clone();
      useBakedLight(node.material, 'volume');
      this.materials.push(node.material);
    });
    this.body.position.copy(REST);
    this.body.quaternion.copy(REST_TURN);
    this.lever.position.copy(LEVER_HINGE);
    this.body.add(this.lever);
    const rubber = new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.62 });
    useBakedLight(rubber, 'volume');
    this.hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(PORT, REST), 30, HOSE_RADIUS, 10), rubber);
    this.hose.frustumCulled = false;
    this.carried = carriedInFront([...this.materials, rubber]);
    scene.add(this.body, this.nozzle, this.hose);

    this.box = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.60, 0.24));
    this.box.position.copy(REST).y -= 0.18;
    this.box.updateMatrixWorld();
    this.caster = new THREE.Raycaster();
    Object.assign(this, { held: false, spraying: false, squeeze: 0, glow: 0, owed: 0, asking: false, sinceAsked: 0, still: 0, limit: 3 });
    this.aim = new THREE.Vector2();
    this.goal = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
    this.tip = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
    this.placeAtRest();
    this.nozzle.position.copy(this.tip.position);
    this.nozzle.quaternion.copy(this.tip.quaternion);

    this.found = new THREE.WebGLRenderTarget(GRID, GRID, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    this.points = new Float32Array(GRID * GRID * 4);
    this.probe = new FullScreenQuad(new THREE.ShaderMaterial({ ...probe, depthTest: false, depthWrite: false, uniforms: { depth: { value: view.depthTexture }, toWorld: { value: new THREE.Matrix4() }, aim: { value: new THREE.Vector2() }, spread: { value: new THREE.Vector2() }, turn: { value: 0 } } }));
    this.buildCloud(scene);
  }

  buildCloud(scene) {
    const plane = new THREE.PlaneGeometry(2, 2);
    this.puff = new THREE.InstancedBufferAttribute(new Float32Array(PUFFS * 4), 4).setUsage(THREE.DynamicDrawUsage);
    plane.setAttribute('puff', this.puff);
    this.cloud = new THREE.InstancedMesh(plane, new THREE.ShaderMaterial({ ...cloud, transparent: true, depthWrite: false, uniforms: { light: { value: new THREE.Color() } } }), PUFFS);
    this.cloud.frustumCulled = false;
    this.cloud.renderOrder = 4;
    this.cloud.visible = false;
    scene.add(this.cloud);
    this.puffs = Array.from({ length: PUFFS }, () => ({ age: 1, life: 1, seed: 0, size: 0, dense: 0, room: 0, position: new THREE.Vector3(), velocity: new THREE.Vector3() }));
    this.next = 0;
  }

  placeAtRest() {
    this.goal.position.copy(REST);
    this.goal.quaternion.copy(REST_TURN);
    this.tip.position.copy(NOZZLE_CLIPPED).applyQuaternion(this.body.quaternion).add(this.body.position);
    this.tip.quaternion.copy(HANGING).premultiply(this.body.quaternion);
  }

  /** Its hook on the wall, or, once carried, anything at all to spray at. */
  under(ray) {
    this.caster.ray.copy(ray);
    const hook = this.caster.intersectObject(this.box)[0];
    if (hook && !this.loose?.lying && hook.distance < REACH) return { distance: hook.distance, hook: true, puts: this.held, over: !this.held && directlyOver(this.body, ray), act: () => this.toggle() };
    return this.held ? { distance: Infinity, spray: true, press: (pointer) => this.press(pointer) } : null;
  }

  toggle() {
    this.held = !this.held;
    this.spraying = false;
    if (this.held) this.onTake?.();
    this.ambience.clack();
  }

  press(pointer) {
    this.aim.copy(pointer);
    this.spraying = this.held;
  }

  release() {
    this.spraying = false;
  }

  carry(time) {
    const { camera, goal, tip } = this;
    const narrow = Math.min(1, camera.aspect * 0.85);
    const shake = this.squeeze * 0.0025;
    const place = (offset, into) => {
      into.copy(offset);
      drawBack(into, this.pull);
      into.x = into.x * narrow + Math.sin(time * 97) * shake;
      into.y += Math.sin(time * 1.4) * 0.002 + Math.sin(time * 113) * shake;
      into.applyMatrix4(camera.matrixWorld);
    };
    place(CARRIED, goal.position);
    goal.quaternion.setFromEuler(new THREE.Euler(0.10, Math.PI + 0.35, -0.06)).premultiply(camera.quaternion);
    place(NOZZLE_CARRIED, tip.position);
    this.caster.setFromCamera(this.aim, camera);
    const target = this.caster.ray.at(2.2, new THREE.Vector3());
    tip.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(target, tip.position, new THREE.Vector3(0, 1, 0)));
  }

  bendHose() {
    const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(this.nozzle.quaternion);
    const port = PORT.clone().applyQuaternion(this.body.quaternion).add(this.body.position);
    const out = new THREE.Vector3(0, 0, -1).applyQuaternion(this.body.quaternion);
    const end = this.nozzle.position.clone().addScaledVector(forward, -0.008);
    const slack = 0.05 + 0.10 * Math.min(1, port.distanceTo(end) / 0.3);
    const curve = new THREE.CubicBezierCurve3(port, port.clone().addScaledVector(out, slack * 1.1).add(new THREE.Vector3(0, -slack * 0.3, 0)), end.clone().addScaledVector(forward, -slack * 1.3), end);
    const bent = new THREE.TubeGeometry(curve, 30, HOSE_RADIUS, 10);
    for (const name of ['position', 'normal']) {
      const attribute = this.hose.geometry.getAttribute(name);
      attribute.copyArray(bent.getAttribute(name).array);
      attribute.needsUpdate = true;
    }
  }

  get muzzle() {
    return new THREE.Vector3(0, 0, MUZZLE).applyQuaternion(this.nozzle.quaternion).add(this.nozzle.position);
  }

  /** Reads back where the cone meets the scene, from the depth of the picture just drawn. */
  async askWhereItLands() {
    const { camera, probe, renderer } = this;
    const { uniforms } = probe.material;
    const reach = SPREAD / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    uniforms.toWorld.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
    uniforms.aim.value.copy(this.aim);
    uniforms.spread.value.set(reach / camera.aspect, reach);
    uniforms.turn.value = Math.random() * 6.28;
    const eye = camera.position.clone();
    renderer.setRenderTarget(this.found);
    probe.render(renderer);
    renderer.setRenderTarget(null);
    this.asking = true;
    const { spraying } = this;
    await renderer.readRenderTargetPixelsAsync(this.found, 0, 0, GRID, GRID, this.points);
    this.asking = false;
    this.land(eye, spraying);
  }

  land(eye, spraying) {
    const point = new THREE.Vector3();
    const own = this.body.position.clone().addScaledVector(new THREE.Vector3(0, -1, 0).applyQuaternion(this.body.quaternion), 0.2);
    const settling = this.movers.map((mover) => ({ ...mover, inverse: mover.node.matrixWorld.clone().invert() }));
    const local = new THREE.Vector3();
    const middle = { total: 0, count: 0 };
    for (let i = 0; i < GRID * GRID; i++) {
      const share = this.points[i * 4 + 3];
      if (share <= 0) continue;
      point.fromArray(this.points, i * 4);
      if (point.distanceTo(own) < 0.34 || point.distanceTo(eye) < OWN_REACH) continue;
      this.stopAtGlass(eye, point);
      const distance = eye.distanceTo(point);
      if (share > 0.6) {
        middle.total += Math.min(distance, RANGE);
        middle.count++;
      }
      if (distance > RANGE || !spraying) continue;
      const amount = 13 * share * (1 - (distance / RANGE) ** 2);
      const loaf = this.kitchen.batch.loaves.find(({ position }) => position.distanceToSquared(point) < 0.0121);
      if (loaf) loaf.powder = Math.min(1, loaf.powder + amount * 0.0010);
      const moved = settling.find(({ inverse, bounds }) => bounds.containsPoint(local.copy(point).applyMatrix4(inverse)));
      if (moved) settle(local.copy(point).applyMatrix4(moved.inverse).add(moved.offset), amount);
      else if (!loaf || loaf.support !== null) settle(point, amount);
    }
    if (middle.count) this.limit = middle.total / middle.count;
  }

  stopAtGlass(eye, point) {
    if (point.z > WINDOW_PLANE && eye.z < WINDOW_PLANE) point.lerpVectors(eye, point, (WINDOW_PLANE - eye.z) / (point.z - eye.z));
    for (const { plane, low, high, shut } of this.panes) {
      if (!shut() || eye.z < plane || point.x < low.x || point.x > high.x || point.y < low.y || point.y > high.y || point.z < low.z || point.z > plane) continue;
      point.lerpVectors(eye, point, (eye.z - plane) / (eye.z - point.z));
    }
  }

  blow(dt) {
    this.owed += dt * PUFFS_PER_SECOND;
    const from = this.muzzle;
    this.caster.setFromCamera(this.aim, this.camera);
    const towards = this.caster.ray.at(this.limit, new THREE.Vector3()).sub(from);
    const flight = towards.length();
    towards.normalize();
    for (; this.owed >= 1; this.owed--) {
      const puff = this.puffs[this.next];
      this.next = (this.next + 1) % PUFFS;
      puff.position.copy(from);
      puff.velocity.copy(towards).add(new THREE.Vector3().randomDirection().multiplyScalar(0.10 * Math.random())).multiplyScalar(6 + Math.random() * 3.5);
      puff.position.addScaledVector(puff.velocity, Math.random() * dt);
      Object.assign(puff, { age: 0, life: 0.7 + Math.random() ** 2 * 2.6, seed: Math.random(), size: 0.17 + Math.random() * 0.22, dense: 0.27 + Math.random() * 0.17, room: Math.max(0.12, flight - 0.2) });
    }
  }

  drift(dt, time) {
    if (this.still <= 0) return;
    const matrix = new THREE.Matrix4();
    this.puffs.forEach((puff, i) => {
      puff.age = Math.min(1, puff.age + dt / puff.life);
      const seconds = puff.age * puff.life;
      const step = puff.velocity.length() * dt;
      if (puff.room > 0 && (puff.room -= step) <= 0) {
        const speed = puff.velocity.length();
        puff.velocity.randomDirection().multiplyScalar(0.25 + speed * 0.16).y += 0.10;
      }
      puff.velocity.multiplyScalar(Math.exp(-2.4 * dt));
      puff.velocity.y -= 0.10 * dt;
      puff.velocity.x += Math.sin(time * 1.3 + puff.seed * 20) * 0.10 * dt;
      puff.position.addScaledVector(puff.velocity, dt);
      const size = puff.age < 1 ? 0.034 + puff.size * (1 - Math.exp(-5 * seconds)) : 0;
      this.puff.setXYZW(i, puff.age, puff.seed, size, puff.dense);
      this.cloud.setMatrixAt(i, matrix.makeTranslation(puff.position));
    });
    this.puff.needsUpdate = this.cloud.instanceMatrix.needsUpdate = true;
  }

  update(dt, time, hovered) {
    if (this.held) this.carry(time);
    else this.placeAtRest();
    const ease = 1 - Math.exp(-(this.held ? 14 : 9) * dt);
    this.body.position.lerp(this.goal.position, ease);
    this.body.quaternion.slerp(this.goal.quaternion, ease);
    this.loose?.place(dt);
    const quick = 1 - Math.exp(-(this.held ? 18 : 10) * dt);
    this.nozzle.position.lerp(this.tip.position, quick);
    this.nozzle.quaternion.slerp(this.tip.quaternion, quick);
    this.carried.value = !this.loose?.lying && (this.held || this.body.position.distanceTo(REST) > 0.25) ? 1 : 0;
    this.squeeze = THREE.MathUtils.lerp(this.squeeze, this.spraying ? 1 : 0, 1 - Math.exp(-24 * dt));
    this.lever.rotation.x = -this.squeeze * 0.19;
    if (this.held || this.body.position.distanceTo(REST) > 1e-4 || !this.settled) {
      this.bendHose();
      this.settled = !this.held && this.body.position.distanceTo(REST) < 1e-4;
    }

    if (this.spraying) {
      this.blow(dt);
      this.still = 3.6;
    }
    this.still -= dt;
    this.cloud.visible = this.still > 0;
    if (this.cloud.visible) this.cloud.material.uniforms.light.value.copy(lightAt(this.camera.position));
    this.drift(dt, time);
    this.ambience.spray(this.nozzle.position, this.squeeze);
    uploadPowder(dt);

    this.glow = THREE.MathUtils.lerp(this.glow, (hovered?.hook && hovered.over) || hovered?.tool === this ? 1 : 0, 1 - Math.exp(-10 * dt));
    for (const material of this.materials) {
      material.emissive.set(0xffc27a);
      material.emissiveIntensity = this.glow * 0.10;
    }
  }

  /** Called once the picture, and so its depth, is complete. */
  afterDrawing(dt) {
    this.sinceAsked += dt;
    if (!this.held || this.asking || this.sinceAsked < (this.spraying ? 0.06 : 0.15)) return;
    this.sinceAsked = 0;
    this.askWhereItLands();
  }
}
