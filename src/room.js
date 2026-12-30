import * as THREE from 'three';

export const ROOM = { width: 4.6, depth: 7.4, height: 2.9 };
export const ROOM_MIN = new THREE.Vector3(0, 0, -ROOM.depth);
export const ROOM_MAX = new THREE.Vector3(ROOM.width, ROOM.height, 0.12);
export const PROBE_CUSTOMER = new THREE.Vector3(3.05, 1.5, -3.3);
export const PROBE_STAFF = new THREE.Vector3(1.08, 1.5, -2.9);

export const STREET_MIN = new THREE.Vector3(-25, -0.12, 0.2);
export const STREET_MAX = new THREE.Vector3(29, 17, 12.4);
export const PROBE_STREET = new THREE.Vector3(2.2, 1.7, 5.6);

export const WASHROOM_MIN = new THREE.Vector3(1.2, 0, -9.6);
export const WASHROOM_MAX = new THREE.Vector3(3.0, 2.5, -7.5);
export const PROBE_WASHROOM = new THREE.Vector3(2.02, 1.35, -8.45);

export const BACKROOM_MIN = new THREE.Vector3(-3.3, 0, -6.72);
export const BACKROOM_MAX = new THREE.Vector3(-0.12, 2.6, -3.95);
export const PROBE_BACKROOM = new THREE.Vector3(-1.5, 1.35, -5.35);

export const SPITS = {
  spit_kalb: { height: 0.72, speed: 0.42 },
  spit_haehnchen: { height: 0.66, speed: -0.36 },
};
