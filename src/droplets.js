import * as THREE from 'three';
import { lightAt } from './lightvolume.js';

const COUNT = 140;
const GRAVITY = 9.81;

/** Small drops of liquid that fly, fall and are gone where they land. */
export class Droplets {
  constructor(scene) {
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial(), COUNT);
    this.mesh.frustumCulled = false;
    this.drops = Array.from({ length: COUNT }, () => ({ alive: false, position: new THREE.Vector3(), velocity: new THREE.Vector3() }));
    this.colour = new THREE.Color();
    this.light = new THREE.Color();
    this.matrix = new THREE.Matrix4().makeScale(0, 0, 0);
    this.drops.forEach((_, i) => {
      this.mesh.setMatrixAt(i, this.matrix);
      this.mesh.setColorAt(i, this.colour);
    });
    this.next = 0;
    scene.add(this.mesh);
  }

  throw(position, velocity, { colour, size, floor, landed }) {
    const i = this.next;
    this.next = (i + 1) % COUNT;
    const drop = this.drops[i];
    drop.position.copy(position);
    drop.velocity.copy(velocity);
    Object.assign(drop, { alive: true, size, floor, landed });
    this.mesh.setColorAt(i, this.colour.set(colour).multiply(this.light.fromArray(lightAt(position).toArray())));
    this.mesh.instanceColor.needsUpdate = true;
  }

  update(dt) {
    this.drops.forEach((drop, i) => {
      if (!drop.alive) return;
      drop.velocity.y -= GRAVITY * dt;
      drop.position.addScaledVector(drop.velocity, dt);
      drop.alive = drop.position.y > drop.floor;
      if (!drop.alive) drop.landed?.(drop.position);
      const size = drop.alive ? drop.size : 0;
      this.mesh.setMatrixAt(i, this.matrix.makeScale(size, size * 1.25, size).setPosition(drop.position));
      this.mesh.instanceMatrix.needsUpdate = true;
    });
  }
}
