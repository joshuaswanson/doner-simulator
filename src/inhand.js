import * as THREE from 'three';

const NEAREST_SHARE = 0.05;

const viewer = { value: new THREE.Vector3() };

export const inHandHead = 'uniform vec3 viewer;';
export const inHandUniforms = { viewer };

/** Squeezes depth towards the eye, for the player's own view only, so that carried things are never swallowed by what stands close by. */
export const inHandDepth = (amount) => /* glsl */ `
  if ( distance( cameraPosition, viewer ) < 0.001 ) gl_Position.z = mix( gl_Position.z, - gl_Position.w + ( gl_Position.z + gl_Position.w ) * ${NEAREST_SHARE}, ${amount} );`;

/** Winds up what is held, in the player's own view, before it is thrown. */
export function drawBack(position, pull = 0) {
  position.y += pull * 0.055;
  position.z += pull * 0.13;
}

export function seeThrough(camera) {
  viewer.value.setFromMatrixPosition(camera.matrixWorld);
}

/** Returns a uniform: 1 draws the materials in front of the surroundings, 0 leaves them among them. */
export function carriedInFront(materials) {
  const carried = { value: 0 };
  for (const material of materials) {
    const dress = material.onBeforeCompile;
    const key = material.customProgramCacheKey;
    material.onBeforeCompile = (shader, renderer) => {
      dress.call(material, shader, renderer);
      Object.assign(shader.uniforms, inHandUniforms, { carried });
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${inHandHead}\nuniform float carried;`)
        .replace('#include <project_vertex>', `#include <project_vertex>${inHandDepth('carried')}`);
    };
    material.customProgramCacheKey = () => `${key.call(material)}-carried`;
  }
  return carried;
}
