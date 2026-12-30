import * as THREE from 'three';

const LOW = new THREE.Vector3(-3.40, -0.05, -9.70);
const VOXEL = 0.05;
const COUNT = new THREE.Vector3(164, 60, 200);
const SIZE = COUNT.clone().multiplyScalar(VOXEL);
const REACH = 2;
const UPLOAD_EVERY = 0.07;

const vec = ({ x, y, z }) => `vec3( ${[x, y, z].map((v) => v.toFixed(3)).join(', ')} )`;

const amounts = new Uint8Array(COUNT.x * COUNT.y * COUNT.z);
const texture = new THREE.Data3DTexture(amounts, COUNT.x, COUNT.y, COUNT.z);
texture.format = THREE.RedFormat;
texture.minFilter = texture.magFilter = THREE.LinearFilter;
texture.unpackAlignment = 1;
texture.needsUpdate = true;

export const powderUniforms = { powder: { value: texture }, powdered: { value: 0 } };

export const powderShader = /* glsl */ `
  uniform highp sampler3D powder;
  uniform float powdered;
  float pwHash( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
  float pwGrain( vec3 p ) {
    vec3 c = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( mix( pwHash( c ), pwHash( c + vec3( 1, 0, 0 ) ), f.x ), mix( pwHash( c + vec3( 0, 1, 0 ) ), pwHash( c + vec3( 1, 1, 0 ) ), f.x ), f.y ),
                mix( mix( pwHash( c + vec3( 0, 0, 1 ) ), pwHash( c + vec3( 1, 0, 1 ) ), f.x ), mix( pwHash( c + vec3( 0, 1, 1 ) ), pwHash( c + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z );
  }
  float powderAt( vec3 p ) {
    if ( powdered < 0.5 ) return 0.0;
    vec3 at = ( p - ${vec(LOW)} ) / ${vec(SIZE)};
    if ( any( lessThan( at, vec3( 0.0 ) ) ) || any( greaterThan( at, vec3( 1.0 ) ) ) ) return 0.0;
    float thick = textureLod( powder, at, 0.0 ).r;
    if ( thick < 0.004 ) return 0.0;
    float breakup = pwGrain( p * 34.0 ) * 0.45 + pwGrain( p * 110.0 ) * 0.35 + pwGrain( p * 420.0 ) * 0.20;
    return smoothstep( breakup * 0.75, breakup * 0.75 + 0.38, thick ) * 0.95;
  }`;

/** Lets extinguisher powder settle on a material. Geometry is authored in place, so dust is looked up by resting position and travels with doors and spits. */
export function dustable(material, offset = new THREE.Vector3()) {
  const dress = material.onBeforeCompile;
  const key = material.customProgramCacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    dress.call(material, shader, renderer);
    Object.assign(shader.uniforms, powderUniforms, { dustOffset: { value: offset } });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform vec3 dustOffset;\nvarying vec3 vDust;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvDust = position + dustOffset;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vDust;\n${powderShader}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        float dusted = powderAt( vDust );
        diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.90, 0.885, 0.84 ), dusted );
        roughnessFactor = mix( roughnessFactor, 1.0, dusted );
        metalnessFactor *= 1.0 - dusted;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= 1.0 - 0.9 * dusted;');
  };
  material.customProgramCacheKey = () => `${key.call(material)}-dust`;
}

let dirty = false;
let sinceUpload = 0;

export function settle(point, amount) {
  const [cx, cy, cz] = [(point.x - LOW.x) / VOXEL - 0.5, (point.y - LOW.y) / VOXEL - 0.5, (point.z - LOW.z) / VOXEL - 0.5];
  const [x0, y0, z0] = [Math.round(cx), Math.round(cy), Math.round(cz)];
  for (let z = Math.max(0, z0 - REACH); z <= Math.min(COUNT.z - 1, z0 + REACH); z++) {
    for (let y = Math.max(0, y0 - REACH); y <= Math.min(COUNT.y - 1, y0 + REACH); y++) {
      for (let x = Math.max(0, x0 - REACH); x <= Math.min(COUNT.x - 1, x0 + REACH); x++) {
        const near = Math.exp(-((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) / 1.5);
        const cell = (z * COUNT.y + y) * COUNT.x + x;
        const more = amount * near;
        amounts[cell] = Math.min(255, amounts[cell] + Math.floor(more) + (Math.random() < more % 1 ? 1 : 0));
      }
    }
  }
  dirty = true;
}

export function uploadPowder(dt) {
  sinceUpload += dt;
  if (!dirty || sinceUpload < UPLOAD_EVERY) return;
  powderUniforms.powdered.value = 1;
  texture.needsUpdate = true;
  dirty = false;
  sinceUpload = 0;
}
