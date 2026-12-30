import * as THREE from 'three';
import { probes } from './materials.js';

export class FloorMirror {
  constructor() {
    this.camera = new THREE.PerspectiveCamera();
    this.target = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      samples: 0,
    });
    probes.mirror.value = this.target.texture;
    this.eye = new THREE.Vector3();
    this.aim = new THREE.Vector3();
  }

  resize(width, height) {
    this.target.setSize(Math.ceil(width / 3), Math.ceil(height / 3));
  }

  render(renderer, scene, viewer, hidden) {
    const { camera, eye, aim } = this;
    viewer.updateMatrixWorld();
    eye.setFromMatrixPosition(viewer.matrixWorld);
    aim.set(0, 0, -1).transformDirection(viewer.matrixWorld);
    camera.position.set(eye.x, -eye.y, eye.z);
    camera.up.set(0, 1, 0).transformDirection(viewer.matrixWorld);
    camera.up.y *= -1;
    camera.up.negate();
    camera.lookAt(eye.x + aim.x, -eye.y - aim.y, eye.z + aim.z);
    camera.projectionMatrix.copy(viewer.projectionMatrix);
    camera.projectionMatrixInverse.copy(viewer.projectionMatrixInverse);
    camera.updateMatrixWorld();

    probes.mirrorMatrix.value
      .set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
      .multiply(camera.projectionMatrix)
      .multiply(camera.matrixWorldInverse);

    const seen = hidden.filter((object) => object.visible);
    seen.forEach((object) => (object.visible = false));
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    seen.forEach((object) => (object.visible = true));
  }
}
