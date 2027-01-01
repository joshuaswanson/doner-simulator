import * as THREE from 'three';
import { unpackLight } from './sharedexponent.js';

const PATIENCE_SECONDS = 8;

function dressed(texture) {
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.colorSpace = THREE.LinearSRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/** An even light to go by until the real map takes its place. */
export function evenLight({ r, g, b }) {
  const half = [r, g, b, 1].map((value) => THREE.DataUtils.toHalfFloat(value));
  return dressed(new THREE.DataTexture(new Uint16Array(half), 1, 1, THREE.RGBAFormat, THREE.HalfFloatType));
}

/** Gives a texture that materials already use another picture, sharing it where it is on the graphics card already. */
export function become(texture, real) {
  const { channel, onUpdate } = texture;
  const [repeat, offset] = [texture.repeat.clone(), texture.offset.clone()];
  const { version, data } = real.source;
  texture.dispose();
  texture.copy(real);
  if (!data.data) real.source.version = version;
  Object.assign(texture, { channel, onUpdate: real.onUpdate ?? onUpdate });
  texture.repeat.copy(repeat);
  texture.offset.copy(offset);
}

/** Unpacks baked light beside the page, so that nothing stutters, or in the page itself where no worker turns up. */
export class LightReader {
  constructor() {
    this.waiting = new Map();
    this.count = 0;
    this.worker = new Worker(new URL('./lightworker.js', import.meta.url), { type: 'module' });
    this.worker.onmessage = ({ data: { ready, id, error, ...unpacked } }) => {
      if (ready) return clearTimeout(this.patience);
      const { resolve, reject } = this.waiting.get(id);
      this.waiting.delete(id);
      if (error) reject(new Error(error));
      else resolve(unpacked);
    };
    this.worker.onerror = () => this.takeOver();
    this.patience = setTimeout(() => this.takeOver(), PATIENCE_SECONDS * 1000);
  }

  takeOver() {
    this.finish();
    this.alone = true;
    for (const { file, resolve, reject } of this.waiting.values()) Promise.resolve(file).then(unpackLight).then(resolve, reject);
    this.waiting.clear();
  }

  unpack(file) {
    if (this.alone) return unpackLight(file);
    return new Promise((resolve, reject) => {
      const id = this.count++;
      this.waiting.set(id, { file, resolve, reject });
      this.worker.postMessage({ id, file });
    });
  }

  async read(file) {
    const { light, width, height } = await this.unpack(file);
    const texture = dressed(new THREE.DataTexture(light, width, height, THREE.RGBFormat, THREE.UnsignedInt5999Type));
    texture.onUpdate = () => (texture.image.data = null);
    return texture;
  }

  finish() {
    clearTimeout(this.patience);
    this.worker.terminate();
  }
}
