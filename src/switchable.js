/** 1 while a lamp whose light is part of the baked lighting is switched off. */
export const switchedOff = { neon: { value: 0 }, deskLamp: { value: 0 } };

const BAKED = /vec3 baked = [^;]+;/;

function dims(material, name, uniform, code) {
  const dress = material.onBeforeCompile;
  const key = material.customProgramCacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    dress.call(material, shader, renderer);
    shader.uniforms[name] = uniform;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float ${name};`)
      .replace(BAKED, (baked) => `${baked}\n${code}`);
  };
  material.customProgramCacheKey = () => `${key.call(material)}-${name}`;
}

/** Takes the red of the neon sign off the wall round it. */
export const losesNeon = (material) => dims(material, 'neonOff', switchedOff.neon, /* glsl */ `
  float besideNeon = length( max( abs( vWorld - vec3( 4.56, 1.86, - 2.12 ) ) - vec3( 0.05, 0.12, 0.88 ), 0.0 ) );
  baked.r = mix( baked.r, min( baked.r, baked.g * 1.32 ), neonOff * ( 1.0 - smoothstep( 0.25, 0.75, besideNeon ) ) );`);

/** Takes away the pool of light that the desk lamp throws; what lies in shadow keeps some of its light. */
export const losesDeskLamp = (material) => dims(material, 'deskLampOff', switchedOff.deskLamp, /* glsl */ `
  vec3 fromLamp = vWorld - vec3( - 1.73, 1.13, - 4.21 );
  vec3 lampRay = normalize( fromLamp );
  float inCone = smoothstep( 0.61, 0.80, dot( lampRay, normalize( vec3( - 0.25, - 1.0, - 0.10 ) ) ) );
  float facingLamp = max( dot( - lampRay, normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) ) ), 0.0 );
  vec3 thrown = vec3( 0.177, 0.127, 0.074 ) * inCone * facingLamp / max( dot( fromLamp, fromLamp ), 0.02 );
  baked -= min( thrown, baked * 0.8 ) * deskLampOff;`);
