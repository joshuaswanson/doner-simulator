import * as THREE from 'three';

const caster = new THREE.Raycaster();

/** Whether the ray meets the object's own shape, as opposed to the roomier box that accepts a tap. */
export function directlyOver(node, ray) {
  caster.ray.copy(ray);
  node.updateMatrixWorld();
  return caster.intersectObject(node, true).length > 0;
}
