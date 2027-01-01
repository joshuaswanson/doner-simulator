import * as THREE from 'three';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';

const HALF_EXPONENT = Float32Array.from({ length: 32 }, (_, e) => 2 ** (23 - e));
const HALF_VALUE = Float32Array.from({ length: 0x8000 }, (_, half) => (half >= 0x7c00 ? 65504 : THREE.DataUtils.fromHalfFloat(half)));

/** Light with one exponent shared by its three colours: half the size of three half floats and padding. */
function shareExponent(data) {
  const shared = new Uint32Array(data.length / 4);
  const positive = (half) => (half & 0x8000 ? 0 : half);
  for (let i = 0; i < shared.length; i++) {
    const [r, g, b] = [positive(data[i * 4]), positive(data[i * 4 + 1]), positive(data[i * 4 + 2])];
    const exponent = Math.min(30, Math.max(r, g, b) >> 10);
    const scale = HALF_EXPONENT[exponent];
    const mantissa = (half) => Math.min(511, Math.round(HALF_VALUE[half] * scale));
    shared[i] = (((exponent + 1) << 27) | (mantissa(b) << 18) | (mantissa(g) << 9) | mantissa(r)) >>> 0;
  }
  return shared;
}

/** Reads a light map out of an EXR file. */
export function unpackLight(file) {
  const { data, width, height } = new EXRLoader().parse(file);
  return { light: shareExponent(data), width, height };
}
