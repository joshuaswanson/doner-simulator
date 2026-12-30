import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);

/** A leaf on a vertical hinge that swings open and shut and pushes the player aside. */
export class SwingDoor {
  constructor({ scene, leaves, hinge, closed, turn, width, height = 2, base = 0, angle = 1.6, player, sounds }) {
    Object.assign(this, { closed, turn, limit: angle, sounds });
    this.hinge = new THREE.Group();
    this.hinge.position.set(hinge[0], 0, hinge[1]);
    for (const leaf of leaves) {
      leaf.removeFromParent();
      leaf.position.set(-hinge[0], 0, -hinge[1]);
      leaf.traverse((node) => (node.matrixAutoUpdate = true));
      this.hinge.add(leaf);
    }
    scene.add(this.hinge);
    this.leaf = leaves[0];
    this.box = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(closed.x) * width + 0.05, height, Math.abs(closed.z) * width + 0.05));
    this.box.position.copy(closed).multiplyScalar(width / 2).setY(base + height / 2);
    this.box.visible = false;
    this.hinge.add(this.box);
    this.barrier = { x: hinge[0], z: hinge[1], dx: closed.x, dz: closed.z, length: width, thickness: 0.03 };
    player.barriers.push(this.barrier);
    Object.assign(this, { angle: 0, speed: 0, open: false });
    this.along = new THREE.Vector3();
  }

  get shut() {
    return !this.open && this.angle < 0.002;
  }

  toggle() {
    this.open = !this.open;
    this.sounds.move(this.hinge.position, this.open);
  }

  update(dt) {
    const goal = this.open ? this.limit : 0;
    const before = this.angle;
    this.speed += ((goal - this.angle) * 22 - this.speed * 8.6) * dt;
    this.angle = THREE.MathUtils.clamp(this.angle + this.speed * dt, 0, this.limit + 0.04);
    if (!this.open && this.angle < 0.012 && before > 0) {
      if (before >= 0.012) this.sounds.shut(this.hinge.position);
      this.angle = this.speed = 0;
    }
    this.hinge.rotation.y = this.turn * this.angle;
    this.along.copy(this.closed).applyAxisAngle(UP, this.hinge.rotation.y);
    this.barrier.dx = this.along.x;
    this.barrier.dz = this.along.z;
  }
}
