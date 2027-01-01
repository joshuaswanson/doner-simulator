import * as THREE from 'three';
import { LOAF } from './bread.js';

const EDGE = 0.016;
const SETTLES = { moved: 0.010, turned: 0.08 };
const GOLDEN_IN_OIL_SECONDS = 14;
const MOST_TOAST = 2.4;
const UP = new THREE.Vector3(0, 1, 0);

/** Loaves let go anywhere in the shop: from there on they fall, roll and float like everything else. */
export class Tumble {
  constructor({ physics, discard, knocked }) {
    Object.assign(this, { physics, knocked });
    this.loaves = [];
    this.kind = {
      cylinder: { radius: LOAF.radius, height: LOAF.spacing - 0.0005, rounded: EDGE }, mass: 0.16, sound: 'pat', friction: 0.7, bounce: 0.12, shade: 1, settles: SETTLES,
      bounds: new THREE.Box3(new THREE.Vector3(-LOAF.radius, 0, -LOAF.radius), new THREE.Vector3(LOAF.radius, LOAF.height, LOAF.radius)),
      radius: LOAF.radius, across: LOAF.radius, height: LOAF.height,
      moved: (loaf) => this.adrift(loaf),
      soak: (loaf, pool, dt) => { if (pool.hot) loaf.toast = Math.min(MOST_TOAST, loaf.toast + dt / GOLDEN_IN_OIL_SECONDS); },
      lost: (loaf) => {
        this.take(loaf);
        discard(loaf);
      },
      binned: (loaf) => {
        this.take(loaf);
        loaf.goal.position.copy(loaf.position);
        loaf.goal.quaternion.copy(loaf.quaternion);
        loaf.stiffness = 11;
        return { thing: loaf, gone: () => discard(loaf) };
      },
    };
  }

  /** The loaves that can be picked up from where they came to lie. */
  get lying() {
    return this.loaves.filter((loaf) => this.physics.of.has(loaf));
  }

  adrift(loaf) {
    if (!loaf.adrift) {
      Object.assign(loaf, { adrift: true, support: null, route: null, above: 0, below: 0 });
      this.knocked(loaf);
    }
    if (!this.loaves.includes(loaf)) this.loaves.push(loaf);
  }

  /** Lets a loaf that lies in its proper place be knocked away from it. */
  place(loaf) {
    if (!this.physics.of.has(loaf)) this.physics.add(loaf, this.kind);
  }

  /** Sets a loaf that has lost its hold sliding. */
  drag(loaf, { x, y }, speed) {
    this.place(loaf);
    this.adrift(loaf);
    this.physics.nudge(this.physics.of.get(loaf), x * speed, y * speed);
  }

  /** Carries the loaf to a point and lets go of it there. */
  drop(loaf, point, spin) {
    loaf.goal.position.copy(point);
    loaf.goal.quaternion.setFromAxisAngle(UP, Math.random() * Math.PI * 2);
    Object.assign(loaf, { support: null, route: null, stiffness: 15, above: 0, below: 0, gapeGoal: loaf.slit >= 1 ? 0.12 : 0 });
    this.physics.receive(loaf, this.kind, { spin });
  }

  take(loaf, quietly) {
    this.physics.remove(loaf, quietly);
    loaf.adrift = false;
    this.loaves = this.loaves.filter((each) => each !== loaf);
  }

  /** The underside of a loaf at rest is dark. */
  update() {
    for (const loaf of this.loaves) {
      const body = this.physics.of.get(loaf);
      loaf.below = body && !body.pool && !this.physics.awake.has(body) && UP.clone().applyQuaternion(loaf.quaternion).y > 0.97 ? 1 : 0;
    }
  }
}
