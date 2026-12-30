import * as THREE from 'three';
import { useBakedLight } from './materials.js';

const BLOBS = 8;
const PUSH_SECONDS = 0.42;
const BASIN = { x: 0.205, back: 0.100, front: 0.130, half: 0.166 };
const PROFILE = [[0, 0.7515], [0.10, 0.7525], [0.30, 0.7565], [0.55, 0.7655], [0.75, 0.7780], [0.90, 0.7970], [1.0, 0.8200], [1.12, 0.8480]];

function basinHeight(r) {
  const i = Math.max(1, PROFILE.findIndex(([at]) => at >= r));
  const [[r0, y0], [r1, y1]] = [PROFILE[i - 1], PROFILE[i]];
  return THREE.MathUtils.lerp(y0, y1, THREE.MathUtils.clamp((r - r0) / (r1 - r0), 0, 1));
}

/** The dispenser over the basin: a push squirts a blob that drops in and slides to the drain. */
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
    const material = new THREE.MeshStandardMaterial({ color: 0xd96a86, roughness: 0.10 });
    useBakedLight(material, 'volume');
    const round = new THREE.SphereGeometry(1, 20, 14);
    this.blobs = Array.from({ length: BLOBS }, () => {
      const mesh = new THREE.Mesh(round, material);
      mesh.visible = false;
      model.add(mesh);
      return { mesh, stage: 'gone', speed: 0, r: 0, size: 0, angle: 0, flat: 0 };
    });
    this.next = 0;
    this.pushed = Infinity;
  }

  push() {
    if (this.pushed < PUSH_SECONDS * 0.7) return;
    this.pushed = 0;
    const blob = this.blobs[this.next];
    this.next = (this.next + 1) % BLOBS;
    Object.assign(blob, { stage: 'growing', size: 0, speed: 0, flat: 0, full: 0.0085 + Math.random() * 0.0015 });
    blob.mesh.visible = true;
    this.ambience.squirt(this.spout);
  }

  update(dt) {
    this.pushed += dt;
    const t = Math.min(1, this.pushed / PUSH_SECONDS);
    this.pump.position.x = 0.011 * Math.sin(Math.PI * Math.min(1, t * 1.05)) ** 0.7 || 0;
    for (const blob of this.blobs) this.advance(blob, dt);
  }

  advance(blob, dt) {
    const { mesh } = blob;
    if (blob.stage === 'gone') return;
    if (blob.stage === 'growing') {
      blob.size = Math.min(blob.full, blob.size + dt * 0.045);
      mesh.position.copy(this.spout).y -= blob.size * 0.8;
      mesh.scale.set(blob.size * 0.8, blob.size * 1.25, blob.size * 0.8);
      if (blob.size === blob.full) blob.stage = 'falling';
      return;
    }
    const across = mesh.position.x - this.drain.x;
    const along = mesh.position.z - this.drain.z;
    if (blob.stage === 'falling') {
      blob.speed += 9.81 * dt;
      mesh.position.y -= blob.speed * dt;
      blob.r = Math.hypot(across / (across > 0 ? BASIN.back : BASIN.front), along / BASIN.half);
      blob.angle = Math.atan2(along / BASIN.half, across / (across > 0 ? BASIN.back : BASIN.front));
      if (mesh.position.y > basinHeight(blob.r) + blob.size * 0.4) return;
      blob.stage = 'sliding';
      this.ambience.pat(mesh.position, 0.35);
    }
    const washing = this.faucet.running;
    blob.flat = Math.min(1, blob.flat + dt * 9);
    blob.r = Math.max(0, blob.r - dt * (washing ? 0.55 : 0.045 + 0.10 * blob.r));
    if (washing) {
      this.faucet.suds = 1;
      blob.size -= dt * 0.0035;
    }
    if (blob.r < 0.06) blob.size -= dt * 0.004;
    const x = blob.r * Math.cos(blob.angle);
    mesh.position.set(this.drain.x + x * (x > 0 ? BASIN.back : BASIN.front), basinHeight(blob.r) + blob.size * 0.18, this.drain.z + blob.r * Math.sin(blob.angle) * BASIN.half);
    const wide = blob.size * (1 + 0.55 * blob.flat);
    mesh.scale.set(wide, blob.size * (1.1 - 0.65 * blob.flat), wide * 1.1);
    if (blob.size <= 0.0008) {
      blob.stage = 'gone';
      mesh.visible = false;
    }
  }
}
