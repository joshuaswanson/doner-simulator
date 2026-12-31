import * as THREE from 'three';

const LOW = { x: -3.40, z: -9.70 };
const CELL = 0.04;
const WIDE = 206;
const DEEP = 252;
const LEVELS = [0.55, 1.15, 1.70];
const BELOW = 0.35;
const FADE = { from: 0.03, to: 0.17 };

const amounts = new Uint8Array(WIDE * DEEP * 4);
const texture = new THREE.DataTexture(amounts, WIDE, DEEP, THREE.RGBAFormat);
texture.minFilter = texture.magFilter = THREE.LinearFilter;
texture.needsUpdate = true;

export const liftedUniforms = { lifted: { value: texture }, anyLifted: { value: 0 } };

/** Where something was taken away, 1, so that the light it kept out can be let in. */
export const liftedShader = /* glsl */ `
  uniform sampler2D lifted;
  uniform float anyLifted;
  float liftedAt( vec3 p ) {
    if ( anyLifted < 0.5 ) return 0.0;
    vec4 taken = textureLod( lifted, ( p.xz - vec2( ${LOW.x.toFixed(2)}, ${LOW.z.toFixed(2)} ) ) / vec2( ${(WIDE * CELL).toFixed(2)}, ${(DEEP * CELL).toFixed(2)} ), 0.0 );
    vec3 above = smoothstep( vec3( ${LEVELS.map((level) => (level - 0.05).toFixed(2)).join(', ')} ), vec3( ${LEVELS.map((level) => (level + 0.05).toFixed(2)).join(', ')} ), vec3( p.y ) );
    return mix( mix( mix( taken.r, taken.g, above.x ), taken.b, above.y ), taken.a, above.z );
  }`;

/** Marks the places that these boxes have left. */
export function markLifted(boxes) {
  amounts.fill(0);
  for (const { min, max } of boxes) {
    const layers = [0, 1, 2, 3].filter((layer) => (LEVELS[layer] ?? Infinity) > min.y - BELOW && (LEVELS[layer - 1] ?? -Infinity) < max.y);
    const span = (low, high, start, count) => [Math.max(0, Math.floor((low - FADE.to - start) / CELL)), Math.min(count - 1, Math.ceil((high + FADE.to - start) / CELL))];
    const [c0, c1] = span(min.x, max.x, LOW.x, WIDE);
    const [r0, r1] = span(min.z, max.z, LOW.z, DEEP);
    for (let row = r0; row <= r1; row++) {
      for (let column = c0; column <= c1; column++) {
        const x = LOW.x + (column + 0.5) * CELL;
        const z = LOW.z + (row + 0.5) * CELL;
        const away = Math.hypot(Math.max(min.x - x, x - max.x, 0), Math.max(min.z - z, z - max.z, 0));
        const share = Math.round(255 * (1 - THREE.MathUtils.smoothstep(away, FADE.from, FADE.to)));
        for (const layer of layers) amounts[(row * WIDE + column) * 4 + layer] = Math.max(amounts[(row * WIDE + column) * 4 + layer], share);
      }
    }
  }
  liftedUniforms.anyLifted.value = boxes.length ? 1 : 0;
  texture.needsUpdate = true;
}
