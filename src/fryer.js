import * as THREE from 'three';
import { Liquid, lightNear } from './liquid.js';
import { probes, shopConstants } from './materials.js';

const TANKS = [{ z: -2.905, frying: 1 }, { z: -3.195, frying: 0 }];
const MIDDLE = 0.395;
const SURFACE = 0.9355;
const SIZE = new THREE.Vector2(0.452, 0.222);
const DEPTH = 0.10;

/** Hot oil in both fryer wells: still and shimmering in one, bubbling round a batch of fries in the other. */
export class Fryer {
  constructor(scene, smallProps) {
    this.wells = TANKS.map(({ z, frying }) => {
      const position = new THREE.Vector3(MIDDLE, SURFACE, z);
      const liquid = new Liquid({
        shape: 'tank', position, extent: SIZE, surroundings: probes.staffSharp, room: { ...shopConstants, probeCustomer: shopConstants.probeStaff },
        light: lightNear(smallProps, new THREE.Vector3(0.35, 1.07, -3.195), 0.16).multiplyScalar(1.15),
        bend: 1.47, absorb: new THREE.Vector3(0.7, 3.3, 17), body: new THREE.Vector3(0.42, 0.20, 0.035), cloudy: 1.7, speed: 0.2, damping: 3.2,
        shapeUniforms: { tank: { value: new THREE.Vector3(SIZE.x / 2, DEPTH, SIZE.y / 2) } },
      });
      liquid.uniforms.simmer.value = frying ? 1 : 0.45;
      liquid.uniforms.frying.value.set(frying, 0, 0.35 - MIDDLE, 0);
      scene.add(liquid.mesh);
      return { liquid, frying };
    });
  }

  get pools() {
    return this.wells.map(({ liquid }) => {
      const { x, z } = liquid.mesh.position;
      return {
        hot: true, middle: new THREE.Vector2(x, z), half: new THREE.Vector2(SIZE.x / 2, SIZE.y / 2), square: true,
        level: () => SURFACE, whirl: () => 0, poke: (point) => liquid.poke(point, 0.0010, 0.05),
      };
    });
  }

  update(dt, time, camera) {
    for (const { liquid, frying } of this.wells) {
      const near = camera.position.distanceToSquared(liquid.mesh.position) < 9;
      if (frying && near && Math.random() < dt * 30) liquid.pokeAnywhere(0.00006 + Math.random() * 0.00008, 0.03);
      liquid.update(near ? dt : 0, time);
    }
  }
}
