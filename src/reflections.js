import * as THREE from 'three';
import { probes } from './materials.js';
import { PROBE_BACKROOM, PROBE_CUSTOMER, PROBE_STAFF, PROBE_STREET, PROBE_WASHROOM } from './room.js';

const BOUNCES = 3;

/** What shiny things mirror: each part of the shop photographed all round from one spot. */
export class Reflections {
  constructor(renderer, scene, sharpest) {
    Object.assign(this, { renderer, scene });
    this.spots = [
      { at: PROBE_CUSTOMER, size: sharpest, sharp: probes.customerSharp },
      { at: PROBE_STAFF, size: sharpest, sharp: probes.staffSharp, soft: probes.staffMap },
      { at: PROBE_STREET, size: sharpest / 2, soft: probes.streetMap },
      { at: PROBE_WASHROOM, size: sharpest, sharp: probes.washroomSharp, soft: probes.washroomMap },
      { at: PROBE_BACKROOM, size: sharpest / 2, sharp: probes.backroomSharp, soft: probes.backroomMap },
    ].map((spot) => ({ ...spot, materials: [], blurred: null, target: null }));
  }

  /** Lets these materials mirror what is seen from one spot. */
  serve(at, materials) {
    const spot = this.spots.find((each) => each.at === at);
    spot.materials.push(...materials);
    if (spot.blurred) this.show(spot);
  }

  show({ blurred, soft, materials }) {
    if (soft) soft.value = blurred.texture;
    else this.scene.environment = blurred.texture;
    for (const material of materials) material.envMap = blurred.texture;
  }

  cubeAt({ at, size }) {
    const target = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const cube = new THREE.CubeCamera(0.05, 100, target);
    cube.position.copy(at);
    return cube;
  }

  /** Photographs everything at once, before the first frame. */
  capture(hidden) {
    const { renderer, scene, spots } = this;
    const prefilter = new THREE.PMREMGenerator(renderer);
    const cubes = spots.map((spot) => this.cubeAt(spot));
    scene.add(...cubes);
    this.posed(hidden, () => {
      for (let bounce = 0; bounce < BOUNCES; bounce++) {
        cubes.forEach((cube) => cube.update(renderer, scene));
        spots.forEach((spot, i) => this.develop(spot, cubes[i].renderTarget, prefilter));
      }
    });
    scene.remove(...cubes);
    spots.forEach((spot, i) => this.hang(spot, cubes[i].renderTarget));
    prefilter.dispose();
  }

  /** Photographs everything anew, one side of one cube at a time. */
  *again(hidden, shown) {
    const { renderer, scene, spots } = this;
    const prefilter = new THREE.PMREMGenerator(renderer);
    for (const spot of spots) {
      const cube = this.cubeAt(spot);
      cube.coordinateSystem = renderer.coordinateSystem;
      cube.updateCoordinateSystem();
      cube.updateMatrixWorld(true);
      const { renderTarget } = cube;
      for (let side = 0; side < 6; side++) {
        renderTarget.texture.generateMipmaps = side === 5;
        this.posed(hidden, () => {
          renderer.setRenderTarget(renderTarget, side);
          renderer.render(scene, cube.children[side]);
          renderer.setRenderTarget(null);
        }, shown);
        yield;
      }
      this.develop(spot, renderTarget, prefilter);
      this.hang(spot, renderTarget);
      yield;
    }
    prefilter.dispose();
  }

  posed(hidden, photograph, shown = []) {
    const { renderer } = this;
    const before = new Map([...hidden, ...shown].map((node) => [node, node.visible]));
    const { toneMapping } = renderer;
    const floor = probes.mirror.value;
    shown.forEach((node) => (node.visible = true));
    hidden.forEach((node) => (node.visible = false));
    renderer.toneMapping = THREE.NoToneMapping;
    probes.mirror.value = null;
    photograph();
    probes.mirror.value = floor;
    renderer.toneMapping = toneMapping;
    before.forEach((visible, node) => (node.visible = visible));
  }

  develop(spot, { texture }, prefilter) {
    spot.blurred = prefilter.fromCubemap(texture, spot.blurred);
    this.show(spot);
  }

  hang(spot, target) {
    if (!spot.sharp) return target.dispose();
    spot.sharp.value = target.texture;
    spot.target?.dispose();
    spot.target = target;
  }
}
