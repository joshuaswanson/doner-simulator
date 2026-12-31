import * as THREE from 'three';
import { SwingDoor } from './door.js';

const REACH = 1.7;
const FRONT = -6.702;
export const CABINETS = [{ name: 'left', x: 2.98, angle: 1.72 }, { name: 'right', x: 3.76, angle: 1.50 }];

/** The two glass-fronted drinks fridges. */
export class Fridges {
  constructor({ scene, shop, player, ambience }) {
    this.caster = new THREE.Raycaster();
    const sounds = {
      move: (at, open) => (open ? ambience.unseal(at) : ambience.pat(at, 0.5)),
      shut: (at) => ambience.thud(at),
    };
    this.doors = CABINETS.map(({ name, x, angle }) => new SwingDoor({
      scene, player, sounds, angle, leaves: [shop.getObjectByName(`fridgedoor${name}`), shop.getObjectByName(`fridgeglass${name}`)],
      hinge: [x + 0.696, FRONT], closed: new THREE.Vector3(-1, 0, 0), turn: 1, width: 0.692, height: 1.58, base: 0.14,
    }));
    this.panes = CABINETS.map(({ x }, i) => ({
      plane: -6.697, low: new THREE.Vector3(x, 0.17, -7.36), high: new THREE.Vector3(x + 0.70, 1.70, -6.697), shut: () => this.doors[i].shut,
    }));
  }

  under(ray) {
    this.caster.ray.copy(ray);
    const found = this.doors.flatMap((door) => {
      const hit = this.caster.intersectObject(door.box)[0];
      return hit ? { distance: hit.distance, swings: true, act: hit.distance < REACH ? () => door.toggle() : null } : [];
    });
    return found.sort((a, b) => a.distance - b.distance)[0] ?? null;
  }

  update(dt) {
    this.doors.forEach((door) => door.update(dt));
  }
}
