import * as THREE from 'three';

const LOW = new THREE.Vector3(0.06, 0.06, 0.06);
const HIGH = new THREE.Vector3(4.54, 7.34, 2.76);
const COUNT = new THREE.Vector3(31, 49, 19);

/** Average light in the two side rooms, which the grid does not reach. */
export const volume = { lightVolume: { value: null }, washroomLight: { value: new THREE.Color(0.8, 0.78, 0.72) }, backroomLight: { value: new THREE.Color(0.5, 0.5, 0.42) } };
let samples = null;

export async function loadLightVolume(url) {
  const data = new Uint16Array(await (await fetch(url)).arrayBuffer());
  samples = data;
  const texture = new THREE.Data3DTexture(data, COUNT.x, COUNT.y, COUNT.z * 6);
  texture.format = THREE.RGBAFormat;
  texture.type = THREE.HalfFloatType;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  volume.lightVolume.value = texture;
}

const vec = ({ x, y, z }) => `vec3( ${[x, y, z].map((v) => v.toFixed(3)).join(', ')} )`;

const inBackroom = ({ x }) => x < -0.06;
const inWashroom = ({ z }) => z < -7.45;

/** Average light at a point, for things drawn without a surface of their own. */
export function lightAt(point) {
  if (inBackroom(point)) return volume.backroomLight.value;
  if (inWashroom(point)) return volume.washroomLight.value;
  const cell = [point.x, -point.z, point.y].map((v, i) => {
    const [low, high, count] = [LOW, HIGH, COUNT].map((bound) => bound.getComponent(i));
    return THREE.MathUtils.clamp(Math.round(((v - low) / (high - low)) * (count - 1)), 0, count - 1);
  });
  const total = [0, 0, 0];
  for (let side = 0; side < 6; side++) {
    const at = (((side * COUNT.z + cell[2]) * COUNT.y + cell[1]) * COUNT.x + cell[0]) * 4;
    for (let c = 0; c < 3; c++) total[c] += THREE.DataUtils.fromHalfFloat(samples[at + c]) / 6;
  }
  return new THREE.Color(...total);
}

/** Light reaching a point from the side its normal faces; the grid is stored z-up, one slab per direction. */
export const volumeLight = /* glsl */ `
  uniform highp sampler3D lightVolume;
  uniform vec3 washroomLight;
  uniform vec3 backroomLight;
  vec3 lightFrom( vec3 cell, float side ) {
    return textureLod( lightVolume, vec3( cell.xy, ( side * ${COUNT.z}.0 + cell.z ) / ${COUNT.z * 6}.0 ), 0.0 ).rgb;
  }
  vec3 volumeLight( vec3 position, vec3 facing ) {
    if ( position.x < - 0.06 ) return backroomLight * ( 0.85 + 0.45 * facing.y );
    if ( position.z < - 7.45 ) return washroomLight * ( 0.85 + 0.45 * facing.y );
    vec3 at = clamp( ( vec3( position.x, - position.z, position.y ) - ${vec(LOW)} ) / ${vec(HIGH.clone().sub(LOW))}, 0.0, 1.0 );
    vec3 cell = at * ( ${vec(COUNT)} - 1.0 ) + 0.5;
    cell.xy /= ${vec(COUNT)}.xy;
    vec3 n = vec3( facing.x, - facing.z, facing.y );
    vec3 share = n * n;
    return share.x * lightFrom( cell, n.x > 0.0 ? 0.0 : 1.0 ) + share.y * lightFrom( cell, n.y > 0.0 ? 2.0 : 3.0 ) + share.z * lightFrom( cell, n.z > 0.0 ? 4.0 : 5.0 );
  }`;
