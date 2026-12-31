import * as THREE from 'three';
import { SPITS } from './room.js';

const CELL = 0.05;
const LOW = { x: -4.4, z: -10.7 };
const COLUMNS = 181;
const ROWS = 218;
const PER_FRAME_MS = 3;
const LOOSE = /door|glass(left|right)|hour|minute|second|spit_|pump|flush/;
const LEVEL = 0.004;
const SEARCH = [0, 0.03, 0.06, 0.09, 0.12];

/** Things that are no part of the merged models, or that nothing should be stood on. */
const KEPT_FREE = [
  { x: 1.80, z: -2.206, wide: 0.10, deep: 0.30, low: 1.3, high: 1.7 },
  { x: 1.95, z: -1.020, wide: 0.10, deep: 0.10, low: 0.9, high: 1.4 },
  { x: 0.40, z: -3.70, wide: 0.20, deep: 0.20, low: 0.9, high: 1.2 },
  { x: 0.36, z: -3.975, wide: 0.20, deep: 0.03, low: 0.9, high: 0.95 },
  { x: 0.45, z: -1.305, wide: 0.17, deep: 0.05, low: 0.9, high: 0.97 },
  { x: 0.36, z: -2.06, wide: 0.07, deep: 0.07, low: 0.9, high: 1.4 },
  { x: 0.36, z: -3.05, wide: 0.32, deep: 0.30, low: 0.9, high: 1.3 },
  { x: 0.365, z: -4.30, wide: 0.22, deep: 0.23, low: 0.9, high: 1.2 },
  { x: 2.795, z: -7.18, wide: 0.15, deep: 0.19, low: 0.6, high: 1.2 },
];

function* trianglesNear(solids, x0, z0, x1, z1) {
  const [c0, r0, c1, r1] = [solids.column(x0), solids.row(z0), solids.column(x1), solids.row(z1)];
  for (let row = r0; row <= r1; row++) for (let column = c0; column <= c1; column++) yield* solids.inCell(row * COLUMNS + column);
}

/** Every fixed surface of the shop sorted into a floor grid, to find where the eye rests and where something can be set down. */
export class Solids {
  constructor(models, spits) {
    this.meshes = [];
    for (const model of models) {
      model.traverse((node) => {
        if (!node.geometry?.index) return;
        let loose = false;
        for (let up = node; up; up = up.parent) loose ||= LOOSE.test(up.name);
        if (!loose) this.meshes.push(node);
      });
    }
    this.free = [...KEPT_FREE, ...spits.map(({ mesh }) => ({ x: mesh.position.x, z: mesh.position.z, wide: 0.13, deep: 0.13, low: 0.9, high: 0.9 + SPITS[Object.keys(SPITS)[0]].height + 0.2 }))];
    this.ignored = new Map();
    this.ready = false;
    this.gathering = this.sort();
    this.triangle = new THREE.Triangle();
    this.normal = new THREE.Vector3();
  }

  column(x) {
    return THREE.MathUtils.clamp(Math.floor((x - LOW.x) / CELL), 0, COLUMNS - 1);
  }

  row(z) {
    return THREE.MathUtils.clamp(Math.floor((z - LOW.z) / CELL), 0, ROWS - 1);
  }

  /** Works through the models a little every frame, so that nothing stutters. */
  gather() {
    if (this.ready) return;
    const until = performance.now() + PER_FRAME_MS;
    while (performance.now() < until) if (this.gathering.next().done) return void (this.ready = true);
  }

  *sort() {
    this.parts = [];
    let first = 0;
    for (const mesh of this.meshes) {
      const source = mesh.geometry.getAttribute('position');
      const points = new Float32Array(source.count * 3);
      const point = new THREE.Vector3();
      for (let i = 0; i < source.count; i++) {
        point.fromBufferAttribute(source, i).applyMatrix4(mesh.matrixWorld).toArray(points, i * 3);
        if (i % 4096 === 0) yield;
      }
      const index = mesh.geometry.index.array.slice();
      this.parts.push({ first, points, index, ignored: this.ignored.get(mesh) });
      first += index.length / 3;
    }
    this.starts = new Uint32Array(COLUMNS * ROWS + 1);
    for (const fill of [false, true]) {
      if (fill) {
        for (let i = 0; i < COLUMNS * ROWS; i++) this.starts[i + 1] += this.starts[i];
        this.members = new Uint32Array(this.starts[COLUMNS * ROWS]);
        this.next = this.starts.slice();
      }
      for (const { first: base, points, index, ignored } of this.parts) {
        for (let t = 0; t < index.length / 3; t++) {
          if (t % 2048 === 0) yield;
          if (ignored?.[t]) continue;
          const [a, b, c] = [index[t * 3] * 3, index[t * 3 + 1] * 3, index[t * 3 + 2] * 3];
          const c0 = this.column(Math.min(points[a], points[b], points[c]));
          const c1 = this.column(Math.max(points[a], points[b], points[c]));
          const r0 = this.row(Math.min(points[a + 2], points[b + 2], points[c + 2]));
          const r1 = this.row(Math.max(points[a + 2], points[b + 2], points[c + 2]));
          for (let row = r0; row <= r1; row++) {
            for (let column = c0; column <= c1; column++) {
              const cell = row * COLUMNS + column;
              if (fill) this.members[this.next[cell]++] = base + t;
              else this.starts[cell + 1]++;
            }
          }
        }
      }
    }
  }

  /** Every fixed triangle that reaches over this patch of floor, once each. */
  *near(x0, z0, x1, z1) {
    const [c0, r0, c1, r1] = [this.column(x0), this.row(z0), this.column(x1), this.row(z1)];
    const seen = new Set();
    for (let row = r0; row <= r1; row++) {
      for (let column = c0; column <= c1; column++) {
        const cell = row * COLUMNS + column;
        for (let i = this.starts[cell]; i < this.starts[cell + 1]; i++) {
          if (seen.has(this.members[i])) continue;
          seen.add(this.members[i]);
          yield this.corners(this.members[i]);
        }
      }
    }
  }

  *inCell(cell) {
    for (let i = this.starts[cell]; i < this.starts[cell + 1]; i++) yield this.corners(this.members[i]);
  }

  corners(id) {
    let low = 0;
    let high = this.parts.length - 1;
    while (low < high) {
      const middle = (low + high + 1) >> 1;
      if (this.parts[middle].first <= id) low = middle;
      else high = middle - 1;
    }
    const { first, points, index } = this.parts[low];
    const { a, b, c } = this.triangle;
    const at = (id - first) * 3;
    a.fromArray(points, index[at] * 3);
    b.fromArray(points, index[at + 1] * 3);
    c.fromArray(points, index[at + 2] * 3);
    return this.triangle;
  }

  /** The first fixed surface along the ray, or null. */
  hit(ray, far) {
    const { origin, direction } = ray;
    let [column, row] = [this.column(origin.x), this.row(origin.z)];
    const [stepX, stepZ] = [Math.sign(direction.x), Math.sign(direction.z)];
    const cross = (start, along, low, cell, step) => (step ? (low + (cell + (step > 0 ? 1 : 0)) * CELL - start) / along : Infinity);
    const point = new THREE.Vector3();
    let best = null;
    for (;;) {
      const nextX = cross(origin.x, direction.x, LOW.x, column, stepX);
      const nextZ = cross(origin.z, direction.z, LOW.z, row, stepZ);
      const leaving = Math.min(nextX, nextZ);
      for (const { a, b, c } of this.inCell(row * COLUMNS + column)) {
        if (!ray.intersectTriangle(a, b, c, false, point)) continue;
        const distance = point.distanceTo(origin);
        if (distance < far && (!best || distance < best.distance)) best = { distance, point: point.clone(), normal: THREE.Triangle.getNormal(a, b, c, new THREE.Vector3()) };
      }
      if ((best && best.distance <= leaving) || leaving > far) return best;
      if (nextX < nextZ) column += stepX;
      else row += stepZ;
      if (column < 0 || column >= COLUMNS || row < 0 || row >= ROWS) return best;
    }
  }

  /** The first fixed surface straight below a point, its normal turned upwards. */
  under(x, y, z, reach) {
    const found = this.hit(this.down.set(this.above.set(x, y, z), DOWN), reach);
    if (found?.normal.y < 0) found.normal.negate();
    return found;
  }

  /** Height of the highest surface under a point, no deeper than `reach`, if it is level. */
  below(x, y, z, reach) {
    const found = this.under(x, y, z, reach);
    return found && Math.abs(found.normal.y) > 0.95 ? found.point.y : null;
  }

  down = new THREE.Ray();

  above = new THREE.Vector3();

  /** Whether an upright cylinder touches nothing fixed. */
  clear(x, z, radius, low, high) {
    for (const { a, b, c } of trianglesNear(this, x - radius, z - radius, x + radius, z + radius)) {
      if (Math.max(a.y, b.y, c.y) < low || Math.min(a.y, b.y, c.y) > high) continue;
      let shape = [a.clone(), b.clone(), c.clone()];
      for (const [level, side] of [[low, 1], [high, -1]]) {
        shape = shape.flatMap((from, i) => {
          const to = shape[(i + 1) % shape.length];
          const [p, q] = [(from.y - level) * side, (to.y - level) * side];
          const kept = p >= 0 ? [from] : [];
          return p * q < 0 ? [...kept, from.clone().lerp(to, p / (p - q))] : kept;
        });
      }
      if (shape.length && distanceInPlan(shape, x, z) < radius) return false;
    }
    return true;
  }

  stands(x, y, z, radius, height, others) {
    const crowded = ({ x: ox, z: oz, wide, deep, low, high }) => low < y + height && high > y && Math.hypot(Math.max(Math.abs(x - ox) - wide, 0), Math.max(Math.abs(z - oz) - deep, 0)) < radius + 0.002;
    if (others.some(crowded) || this.free.some(crowded)) return null;
    const base = this.below(x, y + 0.03, z, 0.06);
    if (base === null) return null;
    for (let i = 0; i < 4; i++) {
      const rim = this.below(x + Math.cos(i * 1.571) * radius * 0.85, y + 0.03, z + Math.sin(i * 1.571) * radius * 0.85, 0.06);
      if (rim === null || Math.abs(rim - base) > LEVEL) return null;
    }
    return this.clear(x, z, radius, base + LEVEL + 0.002, base + height) ? new THREE.Vector3(x, base, z) : null;
  }

  /** The nearest free spot to where something points, big enough for an upright cylinder. */
  spotNear({ point, normal }, ray, radius, height, others) {
    const from = point.clone();
    if (Math.abs(normal.y) < 0.7) {
      const outward = Math.sign(-normal.dot(ray.direction)) || 1;
      from.addScaledVector(normal, outward * (radius + 0.01));
      const base = this.below(from.x, from.y + 0.01, from.z, 0.35);
      if (base === null) return null;
      from.y = base;
    }
    for (const away of SEARCH) {
      for (let i = 0; i < (away ? 10 : 1); i++) {
        const angle = i * 0.628 + away * 9;
        const spot = this.stands(from.x + Math.cos(angle) * away, from.y, from.z + Math.sin(angle) * away, radius, height, others);
        if (spot) return spot;
      }
    }
    return null;
  }
}

const DOWN = new THREE.Vector3(0, -1, 0);

function distanceInPlan(shape, x, z) {
  let nearest = Infinity;
  let inside = false;
  shape.forEach((from, i) => {
    const to = shape[(i + 1) % shape.length];
    const [dx, dz] = [to.x - from.x, to.z - from.z];
    const share = THREE.MathUtils.clamp(((x - from.x) * dx + (z - from.z) * dz) / (dx * dx + dz * dz || 1), 0, 1);
    nearest = Math.min(nearest, Math.hypot(from.x + dx * share - x, from.z + dz * share - z));
    if (from.z > z !== to.z > z && x < from.x + ((z - from.z) / dz) * dx) inside = !inside;
  });
  return inside ? 0 : nearest;
}
