import * as THREE from 'three';

/** Most a strip may curl, bend into an S and twist: beyond this its length no longer comes out right. */
const MOST = new THREE.Vector3(0.8, 0.7, 1.2);

export function limitFlex(flex) {
  flex.x = THREE.MathUtils.clamp(flex.x, -MOST.x, MOST.x);
  flex.y = THREE.MathUtils.clamp(flex.y, -MOST.y, MOST.y);
  flex.z = THREE.MathUtils.clamp(flex.z, -MOST.z, MOST.z);
}

/** Bends a point of a flat strip in place; `flex` holds curl, S-bend and twist. Must agree with `bendGlsl`. */
export function bend(point, length, { x: curl, y: ess, z: twist }) {
  const t = point.x / length;
  const start = -0.15 * ess;
  const slope = start + 2 * curl * t + 3 * ess * t * t;
  const drawnIn = 0.5 * t * (start * start + t * (2 * start * curl + t * ((4 * curl * curl + 6 * start * ess) / 3 + t * (3 * curl * ess + t * 1.8 * ess * ess))));
  const lift = curl * (t * t - 1 / 12) + ess * (t * t * t - 0.15 * t);
  const [cos, sin] = [Math.cos(twist * t), Math.sin(twist * t)];
  const y = point.y * cos + point.z * sin;
  const tilt = 1 / Math.sqrt(1 + slope * slope);
  return point.set(point.x - drawnIn * length - y * slope * tilt, lift * length + y * tilt, point.z * cos - point.y * sin);
}

export const bendGlsl = /* glsl */ `
  void bend( inout vec3 point, inout vec3 facing, float len, vec3 flex ) {
    float t = point.x / len;
    float start = -0.15 * flex.y;
    float slope = start + 2.0 * flex.x * t + 3.0 * flex.y * t * t;
    float drawnIn = 0.5 * t * ( start * start + t * ( 2.0 * start * flex.x + t * ( ( 4.0 * flex.x * flex.x + 6.0 * start * flex.y ) / 3.0 + t * ( 3.0 * flex.x * flex.y + t * 1.8 * flex.y * flex.y ) ) ) );
    float lift = flex.x * ( t * t - 1.0 / 12.0 ) + flex.y * ( t * t * t - 0.15 * t );
    float c = cos( flex.z * t ), s = sin( flex.z * t );
    float tilt = inversesqrt( 1.0 + slope * slope );
    float y = point.y * c + point.z * s;
    point = vec3( point.x - drawnIn * len - y * slope * tilt, lift * len + y * tilt, point.z * c - point.y * s );
    float n = facing.y * c + facing.z * s;
    facing = vec3( ( facing.x - n * slope ) * tilt, ( n + facing.x * slope ) * tilt, facing.z * c - facing.y * s );
  }`;
