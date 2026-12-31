import * as THREE from 'three';

const EYE_HEIGHT = 1.66;
const RADIUS = 0.2;
const WALK_SPEED = 1.55;
const RUN_SPEED = 2.7;
const STRIDE = 0.72;
const LOOK_SPEED = 0.0021;

const KEYS = {
  KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1],
  KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0],
};

export class Player {
  constructor(camera, colliders, onStep) {
    this.camera = camera;
    this.colliders = colliders.map(([x0, y0, x1, y1]) => ({ x0, x1, z0: -y1, z1: -y0 }));
    this.onStep = onStep;
    this.position = new THREE.Vector2(3.72, -0.95);
    this.velocity = new THREE.Vector2();
    this.yaw = 0.42;
    this.pitch = -0.06;
    this.travelled = 0;
    this.pressed = new Set();
    this.stick = new THREE.Vector2();
    this.barriers = [];
    this.obstacles = [];
    this.wanting = false;
    camera.rotation.order = 'YXZ';

    addEventListener('keydown', (event) => {
      if (event.metaKey || event.ctrlKey) return;
      this.pressed.add(event.code);
      if (event.code in KEYS) event.preventDefault();
    });
    addEventListener('keyup', (event) => this.pressed.delete(event.code));
    addEventListener('blur', () => this.pressed.clear());
  }

  look(dx, dy) {
    this.yaw -= dx * LOOK_SPEED;
    this.pitch = THREE.MathUtils.clamp(this.pitch - dy * LOOK_SPEED, -1.45, 1.45);
  }

  update(dt) {
    let right = this.stick.x;
    let forward = this.stick.y;
    for (const code of this.pressed) {
      const direction = KEYS[code];
      if (direction) {
        right += direction[0];
        forward += direction[1];
      }
    }
    this.wanting = Math.hypot(right, forward) > 0.1;
    const running = this.pressed.has('ShiftLeft') || this.pressed.has('ShiftRight');
    const length = Math.max(1, Math.hypot(right, forward));
    const speed = (running ? RUN_SPEED : WALK_SPEED) / length;
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    const ease = 1 - Math.exp(-11 * dt);
    this.velocity.x += ((right * cos - forward * sin) * speed - this.velocity.x) * ease;
    this.velocity.y += ((-right * sin - forward * cos) * speed - this.velocity.y) * ease;

    const before = this.position.clone();
    const substeps = Math.ceil((this.velocity.length() * dt) / 0.05) || 1;
    for (let i = 0; i < substeps; i++) {
      this.position.addScaledVector(this.velocity, dt / substeps);
      this.stepBack();
      this.pushOut();
    }
    for (let i = 0; i < 3; i++) {
      this.avoidBarriers();
      this.pushOut();
    }

    const moved = this.position.distanceTo(before);
    const step = Math.floor(this.travelled / STRIDE);
    this.travelled += moved;
    if (Math.floor(this.travelled / STRIDE) !== step) this.onStep(running);

    const pace = Math.min(moved / Math.max(dt, 1e-4) / WALK_SPEED, 1);
    this.pace = THREE.MathUtils.lerp(this.pace ?? 0, pace, 1 - Math.exp(-8 * dt));
    const phase = (this.travelled / STRIDE) * Math.PI;
    const bob = Math.abs(Math.sin(phase)) * 0.018 * this.pace;
    const sway = Math.cos(phase) * 0.008 * this.pace;
    this.camera.position.set(this.position.x + cos * sway, EYE_HEIGHT + bob, this.position.y - sin * sway);
    this.camera.rotation.set(this.pitch, this.yaw, 0);
  }

  avoidBarriers() {
    const { position } = this;
    for (const { x, z, dx, dz, length, thickness } of this.barriers) {
      const along = THREE.MathUtils.clamp((position.x - x) * dx + (position.y - z) * dz, 0, length);
      const awayX = position.x - (x + dx * along);
      const awayZ = position.y - (z + dz * along);
      const distance = Math.hypot(awayX, awayZ);
      const wanted = RADIUS + thickness;
      if (distance >= wanted) continue;
      const push = (wanted - distance) / (distance || 1);
      position.x += distance ? awayX * push : -dz * wanted;
      position.y += distance ? awayZ * push : dx * wanted;
    }
  }

  /** Loose things that are too heavy to kick aside stand in the way, unless they have fallen on the very spot. */
  stepBack() {
    for (const obstacle of this.obstacles) if (!this.within(obstacle)) this.keepOff(obstacle);
  }

  within({ x0, x1, z0, z1 }) {
    const { x, y } = this.position;
    return x > x0 && x < x1 && y > z0 && y < z1;
  }

  keepOff({ x0, x1, z0, z1 }) {
    const { position } = this;
    const dx = position.x - THREE.MathUtils.clamp(position.x, x0, x1);
    const dz = position.y - THREE.MathUtils.clamp(position.y, z0, z1);
    const distance = Math.hypot(dx, dz);
    if (distance >= RADIUS || distance === 0) return;
    position.x += (dx / distance) * (RADIUS - distance);
    position.y += (dz / distance) * (RADIUS - distance);
  }

  pushOut() {
    const { position } = this;
    for (const collider of this.colliders) {
      const { x0, x1, z0, z1 } = collider;
      const inside = this.within(collider);
      if (inside) {
        const exits = [[x0 - RADIUS - position.x, 0], [x1 + RADIUS - position.x, 0], [0, z0 - RADIUS - position.y], [0, z1 + RADIUS - position.y]];
        const [dx, dz] = exits.reduce((a, b) => (Math.hypot(...a) < Math.hypot(...b) ? a : b));
        position.x += dx;
        position.y += dz;
        continue;
      }
      this.keepOff(collider);
    }
  }
}
