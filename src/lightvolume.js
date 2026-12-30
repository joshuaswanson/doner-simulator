import * as THREE from 'three';

const LOW = new THREE.Vector3(0.06, 0.06, 0.06);
const HIGH = new THREE.Vector3(4.54, 7.34, 2.76);
const COUNT = new THREE.Vector3(31, 49, 19);

export const volume = { lightVolume: { value: null } };

export async function loadLightVolume(url) {
  const data = new Uint16Array(await (await fetch(url)).arrayBuffer());
  const texture = new THREE.Data3DTexture(data, COUNT.x, COUNT.y, COUNT.z * 6);
  texture.format = THREE.RGBAFormat;
  texture.type = THREE.HalfFloatType;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  volume.lightVolume.value = texture;
}

const vec = ({ x, y, z }) => `vec3( ${[x, y, z].map((v) => v.toFixed(3)).join(', ')} )`;

/** Light reaching a point from the side its normal faces; the grid is stored z-up, one slab per direction. */
export const volumeLight = /* glsl */ `
  uniform highp sampler3D lightVolume;
  vec3 lightFrom( vec3 cell, float side ) {
    return textureLod( lightVolume, vec3( cell.xy, ( side * ${COUNT.z}.0 + cell.z ) / ${COUNT.z * 6}.0 ), 0.0 ).rgb;
  }
  vec3 volumeLight( vec3 position, vec3 facing ) {
    vec3 at = clamp( ( vec3( position.x, - position.z, position.y ) - ${vec(LOW)} ) / ${vec(HIGH.clone().sub(LOW))}, 0.0, 1.0 );
    vec3 cell = at * ( ${vec(COUNT)} - 1.0 ) + 0.5;
    cell.xy /= ${vec(COUNT)}.xy;
    vec3 n = vec3( facing.x, - facing.z, facing.y );
    vec3 share = n * n;
    return share.x * lightFrom( cell, n.x > 0.0 ? 0.0 : 1.0 ) + share.y * lightFrom( cell, n.y > 0.0 ? 2.0 : 3.0 ) + share.z * lightFrom( cell, n.z > 0.0 ? 4.0 : 5.0 );
  }`;
