import * as THREE from 'three';

const MOST = 260;
const FARTHEST = 0.6;
const SPREAD = 1.25;
const UP = new THREE.Vector3(0, 1, 0);
const RIM = [0.35, 0.65, 1];

const shader = {
  vertexShader: `attribute float strength; attribute vec4 limits; varying float vStrength; varying vec2 vAt; varying vec4 vLimits;
    void main() { vStrength = strength; vAt = position.xz; vLimits = limits; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4( position, 1.0 ); }`,
  fragmentShader: `varying float vStrength; varying vec2 vAt; varying vec4 vLimits;
    void main() {
      if ( vAt.x < - vLimits.x || vAt.x > vLimits.y || vAt.y < - vLimits.z || vAt.y > vLimits.w ) discard;
      gl_FragColor = vec4( 0.0, 0.0, 0.0, vStrength * ( 1.0 - smoothstep( 0.45, 1.0, length( vAt ) ) ) );
    }`,
};

/** Soft shadows under everything that has left its place, cut off where a table or counter ends. */
export class Shadows {
  constructor(scene, physics) {
    this.physics = physics;
    const plane = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.strength = new THREE.InstancedBufferAttribute(new Float32Array(MOST), 1);
    this.limits = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 4), 4);
    plane.setAttribute('strength', this.strength);
    plane.setAttribute('limits', this.limits);
    this.mesh = new THREE.InstancedMesh(plane, new THREE.ShaderMaterial({ ...shader, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), MOST);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    scene.add(this.mesh);
    this.known = new Map();
    this.matrix = new THREE.Matrix4();
  }

  /** The way a thing lies seen from above, and how far it reaches along and across. */
  footprint({ thing, kind }) {
    const [half, middle] = [kind.bounds.getSize(new THREE.Vector3()).multiplyScalar(0.5), kind.bounds.getCenter(new THREE.Vector3())];
    const sides = ['x', 'y', 'z'].map((axis) => new THREE.Vector3().setComponent('xyz'.indexOf(axis), half[axis]).applyQuaternion(thing.quaternion));
    const longest = sides.reduce((a, b) => (Math.hypot(a.x, a.z) > Math.hypot(b.x, b.z) ? a : b));
    const yaw = Math.atan2(-longest.z, longest.x);
    const along = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const across = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const reach = (way) => sides.reduce((sum, side) => sum + Math.abs(side.dot(way)), 0);
    return { middle: middle.applyQuaternion(thing.quaternion).add(thing.position), yaw, along, across, half: new THREE.Vector3(reach(along), reach(UP), reach(across)) };
  }

  measure(body) {
    const { physics } = this;
    const { thing, kind } = body;
    const { middle, yaw, along, across, half } = this.footprint(body);
    const foot = middle.y - half.y;
    const ground = physics.ground(middle, FARTHEST + half.y, thing);
    if (!ground?.level || body.pool) return null;
    const drop = Math.max(0, foot - ground.y);
    half.multiplyScalar(SPREAD).addScalar(0.008);
    const lies = (x, z) => {
      const point = middle.clone().addScaledVector(along, x * half.x).addScaledVector(across, z * half.z).setY(ground.y + 0.02);
      return Math.abs((physics.ground(point, 0.05, thing)?.y ?? -9) - ground.y) < 0.006;
    };
    const limit = (x, z) => RIM.reduce((reached, share) => (reached.stopped || !lies(x * share, z * share) ? { ...reached, stopped: true } : { share }), { share: 0.05 });
    const limits = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([x, z]) => limit(x, z)).map(({ share, stopped }) => (stopped ? share : 1));
    return { at: middle.setY(ground.y + 0.0012), turn: new THREE.Quaternion().setFromAxisAngle(UP, yaw), half: half.addScalar(drop * 0.3), strength: 0.72 * (kind.shade ?? 1) * Math.exp(-drop * 9), limits };
  }

  update() {
    const { physics, known } = this;
    if (!physics.ready) return;
    let changed = false;
    for (const body of known.keys()) if (physics.of.get(body.thing) !== body) changed = known.delete(body);
    for (const body of physics.of.values()) {
      if (!body.shifted || (known.has(body) && !physics.awake.has(body) && known.get(body).settled)) continue;
      known.set(body, { shadow: this.measure(body), settled: !physics.awake.has(body) });
      changed = true;
    }
    if (!changed) return;
    let i = 0;
    for (const { shadow } of known.values()) {
      if (!shadow || i >= MOST) continue;
      this.mesh.setMatrixAt(i, this.matrix.compose(shadow.at, shadow.turn, shadow.half.setY(1)));
      this.strength.setX(i, shadow.strength);
      this.limits.setXYZW(i, ...shadow.limits);
      i++;
    }
    this.mesh.count = i;
    this.mesh.instanceMatrix.needsUpdate = this.strength.needsUpdate = this.limits.needsUpdate = true;
  }
}
