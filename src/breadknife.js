import * as THREE from 'three';
import { LOAF } from './bread.js';
import { carriedInFront, drawBack } from './inhand.js';
import { useBakedLight } from './materials.js';

const REST = new THREE.Vector3(0.40, 0.9152, -3.965);
const CARRIED = new THREE.Vector3(0.19, -0.17, -0.40);
const EDGE = 0.0165;
const CUT_DEPTH = LOAF.radius - LOAF.hinge;
const CUTS_PER_SECOND = 0.55;
const CRUMBS = 110;

function basis(along, edge) {
  const x = along.clone().normalize();
  const z = edge.clone().addScaledVector(x, -edge.dot(x)).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, new THREE.Vector3().crossVectors(z, x), z));
}

const LAID = basis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, -1));
const SAWING = basis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(-1, 0, 0));
const IN_HAND = basis(new THREE.Vector3(-0.42, 0.42, -0.72), new THREE.Vector3(-0.5, -0.9, -0.2));

/** The serrated bread knife: rests beside the board, is carried in the right hand and saws a loaf open. */
export class BreadKnife {
  constructor(scene, camera, model, ambience) {
    Object.assign(this, { camera, ambience });
    this.mesh = model.getObjectByName('breadknife');
    this.materials = [];
    this.mesh.traverse((node) => {
      if (!node.isMesh) return;
      node.material = node.material.clone();
      node.frustumCulled = false;
      useBakedLight(node.material, 'volume');
      this.materials.push(node.material);
    });
    this.carried = carriedInFront(this.materials);
    this.mesh.position.copy(REST);
    this.mesh.quaternion.copy(LAID);
    const shade = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { strength: { value: 0.6 } },
      vertexShader: 'varying vec2 vAt; void main() { vAt = position.xz / vec2( 0.185, 0.026 ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
      fragmentShader: 'uniform float strength; varying vec2 vAt; void main() { vec2 d = max( abs( vAt ) - vec2( 0.86, 0.25 ), 0.0 ) / vec2( 0.14, 0.75 ); gl_FragColor = vec4( 0.0, 0.0, 0.0, strength * ( 1.0 - smoothstep( 0.0, 1.0, length( d ) ) ) ); }',
    });
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.37, 0.052).rotateX(-Math.PI / 2), shade);
    this.shadow.position.set(REST.x - 0.043, 0.9062, REST.z);
    scene.add(this.mesh, this.shadow);
    this.box = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.05, 0.075));
    this.box.position.set(REST.x - 0.04, REST.y + 0.01, REST.z - 0.01);
    this.box.updateMatrixWorld();

    this.held = false;
    this.inviting = false;
    this.glow = 0;
    this.phase = 0;
    this.goal = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
    this.scatterCrumbs(scene);
  }

  scatterCrumbs(scene) {
    const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
    useBakedLight(material, 'volume');
    this.crumbs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), material, CRUMBS);
    this.crumbs.frustumCulled = false;
    this.bits = Array.from({ length: CRUMBS }, () => ({ position: new THREE.Vector3(0, -5, 0), velocity: new THREE.Vector3(), floor: -5, size: new THREE.Vector3(), turn: new THREE.Quaternion() }));
    const tint = new THREE.Color();
    this.bits.forEach((_, i) => this.crumbs.setColorAt(i, Math.random() < 0.6 ? tint.setRGB(0.76, 0.60, 0.36) : tint.setRGB(0.42, 0.20, 0.07)));
    this.nextCrumb = 0;
    this.falling = true;
    scene.add(this.crumbs);
  }

  dropCrumb(at, floor) {
    const bit = this.bits[this.nextCrumb];
    this.nextCrumb = (this.nextCrumb + 1) % CRUMBS;
    const size = 0.0005 + Math.random() ** 3 * 0.0017;
    bit.position.copy(at).add(new THREE.Vector3(Math.random() * 0.006, 0, (Math.random() - 0.5) * 0.12));
    bit.velocity.set((Math.random() - 0.1) * 0.24, Math.random() * 0.15, (Math.random() - 0.5) * 0.22);
    bit.size.set(size * (0.7 + Math.random()), size, size * (0.7 + Math.random()));
    bit.turn.random();
    bit.floor = floor + size * 0.6;
    this.falling = true;
  }

  updateCrumbs(dt) {
    if (!this.falling) return;
    this.falling = false;
    const matrix = new THREE.Matrix4();
    this.bits.forEach((bit, i) => {
      if (bit.position.y > bit.floor) {
        bit.velocity.y -= 9.81 * dt;
        bit.position.addScaledVector(bit.velocity, dt);
        bit.position.y = Math.max(bit.position.y, bit.floor);
        this.falling = true;
      }
      this.crumbs.setMatrixAt(i, matrix.compose(bit.position, bit.turn, bit.size));
    });
    this.crumbs.instanceMatrix.needsUpdate = true;
  }

  toggle() {
    this.held = !this.held;
    if (this.held) this.onTake?.();
    this.ambience.clack();
  }

  saw(loaf, dt) {
    const { position, quaternion } = this.goal;
    const stroke = Math.sin(this.phase);
    const edge = LOAF.radius + 0.004 - loaf.slit * CUT_DEPTH;
    position.set(loaf.position.x + edge + EDGE, loaf.position.y + LOAF.equator, loaf.position.z - 0.1075 + stroke * 0.030);
    quaternion.copy(SAWING);
    const settled = this.mesh.position.distanceTo(position) < 0.03 && this.mesh.quaternion.angleTo(quaternion) < 0.12;
    if (!settled) return false;
    this.phase += dt * 13;
    const pace = Math.abs(Math.cos(this.phase));
    loaf.slit = Math.min(1, loaf.slit + dt * CUTS_PER_SECOND * (0.4 + pace));
    if (Math.random() < dt * 34 * pace) this.dropCrumb(new THREE.Vector3(loaf.position.x + Math.max(edge, 0.05), loaf.position.y + LOAF.equator, loaf.position.z), loaf.support);
    this.pace = pace;
    return true;
  }

  update(dt, time, loaf) {
    const { goal, mesh, camera } = this;
    this.pace = 0;
    const cutting = loaf && this.saw(loaf, dt);
    if (!loaf && this.held) {
      goal.position.copy(CARRIED);
      goal.position.x *= Math.min(1, camera.aspect * 0.85);
      drawBack(goal.position, this.pull);
      goal.position.y += Math.sin(time * 1.4) * 0.002;
      goal.position.applyMatrix4(camera.matrixWorld);
      goal.quaternion.copy(IN_HAND).premultiply(camera.quaternion);
    } else if (!this.held) {
      goal.position.copy(REST);
      goal.quaternion.copy(LAID);
    }
    const ease = 1 - Math.exp(-(cutting ? 40 : this.held ? 15 : 9) * dt);
    mesh.position.lerp(goal.position, ease);
    mesh.quaternion.slerp(goal.quaternion, ease);
    this.loose?.place(dt);
    this.carried.value = !cutting && !this.loose?.lying && (this.held || mesh.position.distanceTo(REST) > 0.15) ? 1 : 0;
    this.ambience.sawing(mesh.position, this.pace);
    this.shadow.material.uniforms.strength.value = 0.6 * Math.exp(-mesh.position.distanceTo(REST) * 40);
    this.glow = THREE.MathUtils.lerp(this.glow, this.inviting ? 1 : 0, 1 - Math.exp(-10 * dt));
    for (const material of this.materials) {
      material.emissive.set(0xffc27a);
      material.emissiveIntensity = this.glow * 0.12;
    }
    this.updateCrumbs(dt);
    return cutting;
  }
}
