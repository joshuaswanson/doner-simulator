import * as THREE from 'three';
import { liftedShader, liftedUniforms } from './lifted.js';
import { volume, volumeLight } from './lightvolume.js';
import { meatShader } from './meat.js';
import { powderShader, powderUniforms } from './powder.js';
import { BACKROOM_MAX, BACKROOM_MIN, PROBE_BACKROOM, PROBE_CUSTOMER, PROBE_STAFF, PROBE_STREET, PROBE_WASHROOM, ROOM_MAX, ROOM_MIN, STREET_MAX, STREET_MIN, WASHROOM_MAX, WASHROOM_MIN } from './room.js';

const VERTEX_LIGHT_RANGE = 16;

export const probes = {
  staffMap: { value: null },
  streetMap: { value: null },
  customerSharp: { value: null },
  staffSharp: { value: null },
  washroomMap: { value: null },
  washroomSharp: { value: null },
  backroomMap: { value: null },
  backroomSharp: { value: null },
  mirror: { value: null },
  mirrorMatrix: { value: new THREE.Matrix4() },
};

export const shopConstants = {
  roomMin: { value: ROOM_MIN },
  roomMax: { value: ROOM_MAX },
  probeCustomer: { value: PROBE_CUSTOMER },
  probeStaff: { value: PROBE_STAFF },
};

const streetConstants = {
  roomMin: { value: STREET_MIN },
  roomMax: { value: STREET_MAX },
  probeCustomer: { value: PROBE_STREET },
  probeStaff: { value: PROBE_STREET },
};

export const washroomConstants = {
  roomMin: { value: WASHROOM_MIN },
  roomMax: { value: WASHROOM_MAX },
  probeCustomer: { value: PROBE_WASHROOM },
  probeStaff: { value: PROBE_WASHROOM },
};

const backroomConstants = {
  roomMin: { value: BACKROOM_MIN },
  roomMax: { value: BACKROOM_MAX },
  probeCustomer: { value: PROBE_BACKROOM },
  probeStaff: { value: PROBE_BACKROOM },
};

const settings = {
  shop: { constants: shopConstants, probe: probes.staffMap },
  street: { constants: streetConstants, probe: probes.streetMap },
  washroom: { constants: washroomConstants, probe: probes.washroomMap },
  backroom: { constants: backroomConstants, probe: probes.backroomMap },
};

export const boxProjection = /* glsl */ `
  uniform vec3 roomMin;
  uniform vec3 roomMax;
  uniform vec3 probeCustomer;
  uniform vec3 probeStaff;
  vec3 boxProject( vec3 direction, vec3 position, vec3 probe ) {
    vec3 safe = mix( direction, vec3( 1e-5 ), vec3( lessThan( abs( direction ), vec3( 1e-5 ) ) ) );
    vec3 far = max( ( roomMax - position ) / safe, ( roomMin - position ) / safe );
    float reach = max( min( min( far.x, far.y ), far.z ), 0.0 );
    return position + safe * reach - probe;
  }
  float staffSide( vec3 position ) {
    return 1.0 - smoothstep( 1.45, 1.95, position.x );
  }
`;

const lightSources = {
  shell: 'vec3 baked = texture2D( lightMap, vLightMapUv ).rgb;',
  uncovered: 'vec3 baked = mix( texture2D( lightMap, vLightMapUv ).rgb, texture2D( bareLight, vLightMapUv ).rgb, liftedAt( vWorld ) );',
  vertex: `vec3 baked = vBaked * vBaked * ${VERTEX_LIGHT_RANGE}.0;`,
  neighbour: /* glsl */ `
    float cleared = liftedAt( vWorld );
    vec3 reachingIt = vec3( 0.0 );
    if ( cleared > 0.0 ) {
      vec3 facingWorld = transformDirectionByInverseViewMatrix( normal, viewMatrix );
      reachingIt = cleared * volumeLight( vWorld + facingWorld * 0.02, facingWorld );
    }
    vec3 baked = max( vBaked * vBaked * ${VERTEX_LIGHT_RANGE}.0, reachingIt );`,
  volume: `vec3 facingWorld = transformDirectionByInverseViewMatrix( normal, viewMatrix );
    vec3 baked = volumeLight( vWorld + facingWorld * 0.02, facingWorld );`,
  spit: /* glsl */ `
    vec2 around = vWorld.xz - spitAxis.xz;
    float turn = fract( atan( - around.y, around.x ) / PI2 );
    vec3 baked = textureLod( spitLight, vec2( turn, clamp( ( vWorld.y - spitAxis.y ) / spitHeight, 0.02, 0.98 ) ), 0.0 ).rgb;
    baked = mix( baked, vec3( dot( baked, vec3( 0.3, 0.55, 0.15 ) ) ) * vec3( 1.12, 1.0, 0.86 ), 0.62 ) * 1.15 * mix( vec3( 0.52, 0.31, 0.22 ), vec3( 1.0 ), hollow );
    float ahead = dot( textureLod( spitLight, vec2( turn + 0.07, 0.5 ), 0.0 ).rgb, vec3( 0.34 ) ), behind = dot( textureLod( spitLight, vec2( turn - 0.07, 0.5 ), 0.0 ).rgb, vec3( 0.34 ) );
    vec3 onward = ( viewMatrix * vec4( normalize( vec3( around.y, 0.0, - around.x ) ), 0.0 ) ).xyz;
    baked *= clamp( 1.0 + 2.6 * dot( normal - nonPerturbedNormal, onward ) * ( ahead - behind ) / ( ahead + behind + 1e-4 ), 0.45, 1.8 );`,
};

export function useBakedLight(material, kind, { spit, bare, mirrored = false, setting = 'shop', shade = '' } = {}) {
  const besideLoose = kind === 'vertex' && setting !== 'street';
  const source = bare ? 'uncovered' : besideLoose ? 'neighbour' : kind;
  material.envMapIntensity = 1;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, settings[setting].constants, probes, { staffMap: settings[setting].probe });
    if (kind === 'volume' || besideLoose) Object.assign(shader.uniforms, volume);
    if (bare || besideLoose) Object.assign(shader.uniforms, liftedUniforms, { bareLight: { value: bare ?? null } });
    if (spit) Object.assign(shader.uniforms, spit);

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWorld;
        ${kind === 'vertex' ? 'attribute vec3 baked; varying vec3 vBaked;' : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 placed = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          placed = instanceMatrix * placed;
        #endif
        vWorld = ( modelMatrix * placed ).xyz;
        ${kind === 'vertex' ? 'vBaked = baked;' : ''}`);

    if (kind === 'spit') {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>${meatShader.vertexHead}`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>${meatShader.normal}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>${meatShader.position}`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>${meatShader.fragmentHead}`)
        .replace('#include <map_fragment>', `#include <map_fragment>${meatShader.color}`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>${meatShader.roughness}`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>${meatShader.relief}`);
    }

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWorld;
        ${kind === 'vertex' ? 'varying vec3 vBaked;' : ''}
        ${kind === 'spit' ? 'uniform sampler2D spitLight; uniform vec3 spitAxis; uniform float spitHeight;' : ''}
        ${mirrored ? 'uniform sampler2D mirror; uniform mat4 mirrorMatrix;' : ''}
        uniform samplerCube staffMap;
        ${kind === 'volume' || besideLoose ? volumeLight : ''}
        ${bare || besideLoose ? liftedShader : ''}
        ${bare ? 'uniform sampler2D bareLight;' : ''}
        ${boxProjection}`)
      .replace('#include <lights_fragment_maps>', /* glsl */ `
        ${lightSources[source]}
        ${shade}
        vec3 upView = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
        float relief = clamp( dot( normal - nonPerturbedNormal, upView ) * 1.1, - 0.55, 0.7 );
        irradiance += baked * PI * ( 1.0 + relief );

        #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
          vec3 bounce = reflect( - geometryViewDir, normal );
          bounce = normalize( mix( bounce, normal, pow4( material.roughness ) ) );
          bounce = transformDirectionByInverseViewMatrix( bounce, viewMatrix );
          float lod = roughnessToMip( material.roughness );
          vec3 fromCustomer = textureLod( envMap, envMapRotation * boxProject( bounce, vWorld, probeCustomer ), lod ).rgb;
          vec3 fromStaff = textureLod( staffMap, envMapRotation * boxProject( bounce, vWorld, probeStaff ), lod ).rgb;
          vec3 reflected = mix( fromCustomer, fromStaff, staffSide( vWorld ) );
          float reaching = dot( baked, vec3( 0.3, 0.55, 0.15 ) );
          float openness = mix( 0.12, 1.0, smoothstep( 0.0, 0.42, reaching ) );
          ${mirrored ? /* glsl */ `
          vec4 mirrorPoint = mirrorMatrix * vec4( vWorld, 1.0 );
          vec2 mirrorUv = mirrorPoint.xy / mirrorPoint.w;
          vec3 tilt = transformDirectionByInverseViewMatrix( normal, viewMatrix );
          mirrorUv += tilt.xz * vec2( 0.05, 0.10 );
          float blur = material.roughness * 0.030;
          vec3 polished = vec3( 0.0 );
          float swirl = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * PI2;
          for ( int i = 0; i < 12; i ++ ) {
            float fi = float( i );
            float radius = sqrt( ( fi + 0.5 ) / 12.0 );
            float angle = fi * 2.39996 + swirl;
            polished += min( textureLod( mirror, mirrorUv + vec2( cos( angle ), 1.8 * sin( angle ) ) * radius * blur, material.roughness * 6.0 ).rgb, vec3( 6.0 ) );
          }
          reflected = polished / 12.0;
          openness = 1.0;` : ''}
          float scatter = 0.5 * smoothstep( 0.12, 0.55, material.roughness ) * metalnessFactor;
          radiance += mix( reflected * openness, baked * 1.25, scatter )${kind === 'spit' ? ' * ( 1.0 + 1.7 * juice ) * hollow' : ''};
        #endif`);
  };
  material.customProgramCacheKey = () => `${source}-${mirrored}`;
  return material;
}

export function glassMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { ...shopConstants, ...powderUniforms, customerSharp: probes.customerSharp, staffSharp: probes.staffSharp },
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      varying vec3 vFacing;
      varying vec3 vDust;
      void main() {
        vDust = position;
        vec4 world = modelMatrix * vec4( position, 1.0 );
        vWorld = world.xyz;
        vFacing = mat3( modelMatrix ) * normal;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vWorld;
      varying vec3 vFacing;
      varying vec3 vDust;
      ${powderShader}
      uniform samplerCube customerSharp;
      uniform samplerCube staffSharp;
      ${boxProjection}
      float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float smudge( vec2 p ) {
        float total = 0.0, weight = 0.5;
        for ( int i = 0; i < 4; i ++ ) {
          vec2 cell = floor( p ), f = fract( p );
          f = f * f * ( 3.0 - 2.0 * f );
          total += weight * mix( mix( hash( cell ), hash( cell + vec2( 1, 0 ) ), f.x ), mix( hash( cell + vec2( 0, 1 ) ), hash( cell + vec2( 1, 1 ) ), f.x ), f.y );
          p *= 2.3; weight *= 0.5;
        }
        return total;
      }
      void main() {
        vec3 view = normalize( vWorld - cameraPosition );
        vec3 facing = normalize( vFacing );
        facing = faceforward( facing, view, facing );
        float grazing = 1.0 - clamp( dot( - view, facing ), 0.0, 1.0 );
        float fresnel = 0.075 + 0.90 * pow( grazing, 5.0 );
        vec3 bounce = reflect( view, facing );
        vec3 mirrored = mix( textureCube( customerSharp, boxProject( bounce, vWorld, probeCustomer ) ).rgb,
                             textureCube( staffSharp, boxProject( bounce, vWorld, probeStaff ) ).rgb, staffSide( vWorld ) );
        float grease = smoothstep( 0.52, 0.80, smudge( vec2( vWorld.x + vWorld.z, vWorld.y ) * 9.0 ) ) * 0.044;
        float dusted = powderAt( vDust );
        gl_FragColor = mix( vec4( min( mirrored, vec3( 8.0 ) ) * fresnel + grease * vec3( 0.55, 0.5, 0.44 ), fresnel + grease ), vec4( vec3( 0.62, 0.59, 0.53 ), 1.0 ), dusted );
      }`,
  });
}
