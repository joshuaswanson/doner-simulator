const noise = /* glsl */ `
  float speck( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
  float cloud( vec2 p ) {
    vec2 cell = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( speck( cell ), speck( cell + vec2( 1, 0 ) ), f.x ), mix( speck( cell + vec2( 0, 1 ) ), speck( cell + vec2( 1, 1 ) ), f.x ), f.y );
  }
  float blotch( vec2 p ) { return cloud( p ) * 0.52 + cloud( p * 2.3 + 7.1 ) * 0.30 + cloud( p * 5.9 + 3.7 ) * 0.18; }
  float beside( vec2 p, vec2 low, vec2 high ) { return length( max( max( low - p, p - high ), 0.0 ) ); }
  float drops( vec2 p, float rarity ) {
    vec2 cell = floor( p );
    vec2 centre = cell + 0.3 + 0.4 * vec2( speck( cell + 1.7 ), speck( cell + 9.2 ) );
    float size = 0.06 + 0.16 * speck( cell + 4.4 );
    float ragged = 0.16 * ( cloud( p * 5.0 ) - 0.3 ) + 0.05 * cloud( p * 17.0 );
    return step( rarity, speck( cell ) ) * ( 1.0 - smoothstep( size * 0.55, size, length( p - centre ) + ragged ) );
  }
  vec3 dirtTint = vec3( 0.42, 0.33, 0.22 );
  float dirt = 0.0;`;

const FLOOR = /* glsl */ `
  vec2 at = vec2( vWorld.x, - vWorld.z );
  float toEdge = min( min( beside( at, vec2( 1.43, 0.78 ), vec2( 2.23, 5.12 ) ), at.x > 1.5 ? 4.6 - at.x : at.x - 0.70 ), 7.4 - at.y );
  float corner = exp( - max( toEdge, 0.0 ) * 11.0 ) * ( 0.45 + 0.75 * blotch( at * 5.0 ) );
  float tread = smoothstep( 0.46, 0.78, blotch( at * 1.7 ) ) * 0.34;
  float spill = drops( at * 2.6, 0.86 ) * 0.32 + drops( at * 9.0 + 3.0, 0.93 ) * 0.5;
  float behindCounter = ( 1.0 - smoothstep( 1.40, 1.60, at.x ) ) * smoothstep( 0.35, 0.70, blotch( at * 3.1 ) ) * 0.28;
  dirt = corner * 0.62 + tread + spill + behindCounter;
  dirtTint = vec3( 0.36, 0.29, 0.21 );`;

const WALL = /* glsl */ `
  vec2 at = vec2( vWorld.x + vWorld.z, vWorld.y );
  float low = exp( - max( vWorld.y, 0.0 ) * 6.5 ) * ( 0.35 + 0.8 * blotch( at * 4.0 ) );`;

const WASHROOM_FLOOR = /* glsl */ `
  vec2 at = vec2( vWorld.x, - vWorld.z );
  float toEdge = min( min( at.x - 1.20, 3.00 - at.x ), min( at.y - 7.50, 9.42 - at.y ) );
  float foot = exp( - max( length( ( at - vec2( 2.42, 9.12 ) ) * vec2( 1.0, 0.7 ) ) - 0.10, 0.0 ) * 7.0 );
  float splash = exp( - length( at - vec2( 1.50, 8.90 ) ) * 6.0 );
  dirt = exp( - max( toEdge, 0.0 ) * 9.0 ) * ( 0.35 + 0.8 * blotch( at * 5.0 ) ) * 0.75 + smoothstep( 0.45, 0.78, blotch( at * 2.2 ) ) * 0.32
       + foot * 0.25 * blotch( at * 9.0 ) + splash * 0.45 * ( 0.4 + blotch( at * 8.0 ) ) + drops( at * 7.0, 0.90 ) * 0.35;
  dirtTint = vec3( 0.42, 0.33, 0.20 );`;

const BACKROOM_FLOOR = /* glsl */ `
  vec2 at = vec2( vWorld.x, - vWorld.z );
  float toEdge = min( min( at.x + 3.30, - 0.12 - at.x ), min( at.y - 3.95, 6.72 - at.y ) );
  float worn = exp( - pow( length( ( at - vec2( - 1.4, 5.5 ) ) * vec2( 0.7, 1.4 ) ), 2.0 ) * 1.6 );
  dirt = exp( - max( toEdge, 0.0 ) * 6.0 ) * ( 0.35 + 0.8 * blotch( at * 5.0 ) ) * 0.80 + smoothstep( 0.42, 0.76, blotch( at * 1.9 ) ) * 0.36
       + worn * 0.18 * blotch( at * 7.0 ) + drops( at * 3.1, 0.80 ) * 0.42 + drops( at * 10.0 + 3.0, 0.90 ) * 0.5;
  dirtTint = vec3( 0.40, 0.31, 0.20 );`;

const surfaces = {
  br_floor: BACKROOM_FLOOR,
  wc_floor: WASHROOM_FLOOR,
  wc_tile: /* glsl */ `${WALL}
    float runs = smoothstep( 0.68, 0.92, cloud( vec2( at.x * 20.0, at.y * 1.2 ) ) ) * ( 1.0 - smoothstep( 0.7, 1.5, vWorld.y ) );
    float beneath = ( 1.0 - smoothstep( 1.20, 1.24, vWorld.x ) ) * exp( - pow( ( vWorld.z + 8.90 ) * 5.0, 2.0 ) ) * ( 1.0 - smoothstep( 0.45, 0.75, vWorld.y ) );
    dirt = low * 0.80 + runs * 0.32 + smoothstep( 0.48, 0.80, blotch( at * 2.4 ) ) * 0.24 + drops( at * 15.0, 0.95 ) * 0.30 + beneath * 0.45 * ( 0.3 + blotch( at * 9.0 ) );
    dirtTint = vec3( 0.55, 0.43, 0.22 );`,
  wc_ceramic: /* glsl */ `
    vec2 inBowl = ( vec2( vWorld.x - 2.42, vWorld.z + 9.135 ) ) / vec2( 0.13, 0.18 );
    float bowl = 1.0 - smoothstep( 0.95, 1.05, length( inBowl ) );
    float turn = atan( inBowl.y, inBowl.x );
    float ring = exp( - pow( ( vWorld.y - 0.243 ) * 75.0, 2.0 ) ) * ( 0.35 + 0.65 * cloud( vec2( turn * 5.0, 1.0 ) ) );
    float streak = smoothstep( 0.62, 0.90, cloud( vec2( turn * 13.0, vWorld.y * 3.0 ) ) ) * smoothstep( 0.22, 0.27, vWorld.y ) * ( 1.0 - smoothstep( 0.30, 0.36, vWorld.y ) );
    float urinal = ( 1.0 - smoothstep( 0.10, 0.13, length( vec2( vWorld.x - 1.365, vWorld.z + 8.90 ) ) ) ) * ( 1.0 - smoothstep( 0.64, 0.75, vWorld.y ) ) * step( 0.6, vWorld.y ) * ( 1.0 - step( 1.8, vWorld.x ) );
    dirt = bowl * ( ring * 0.42 + streak * 0.24 ) + urinal * 0.34 * ( 0.4 + blotch( vWorld.xz * 40.0 ) );
    dirtTint = vec3( 0.66, 0.50, 0.24 );`,
  floor: FLOOR,
  walltile: /* glsl */ `${WALL}
    float cooking = ( 1.0 - smoothstep( 0.05, 0.30, vWorld.x ) ) * ( 1.0 - smoothstep( 3.6, 4.9, - vWorld.z ) );
    float height = smoothstep( 0.80, 0.95, vWorld.y ) * ( 1.0 - smoothstep( 1.15, 2.05, vWorld.y ) );
    float runs = smoothstep( 0.60, 0.88, cloud( vec2( at.x * 26.0, at.y * 1.6 ) ) );
    float film = smoothstep( 0.30, 0.75, blotch( at * 3.4 ) );
    dirt = low * 0.45 + cooking * height * ( film * 0.42 + runs * 0.26 + drops( at * 17.0, 0.86 ) * 0.40 ) + smoothstep( 0.60, 0.85, blotch( at * 2.1 ) ) * 0.12;
    dirtTint = vec3( 0.58, 0.40, 0.17 );`,
  plaster: /* glsl */ `${WALL}
    float scuff = smoothstep( 0.72, 0.88, cloud( vec2( at.x * 3.2, at.y * 34.0 ) ) ) * smoothstep( 0.62, 0.80, cloud( at * 2.3 + 5.0 ) ) * ( 1.0 - smoothstep( 1.25, 1.55, vWorld.y ) );
    float smoke = smoothstep( 2.25, 2.95, vWorld.y ) * ( 0.10 + 0.22 * blotch( at * 1.8 ) );
    dirt = scuff * 0.45 + smoke + smoothstep( 0.55, 0.85, blotch( at * 1.5 ) ) * 0.16;
    dirtTint = vec3( 0.50, 0.39, 0.24 );`,
  ceiling: /* glsl */ `
    vec2 at = vec2( vWorld.x, - vWorld.z );
    float reach = length( at - vec2( 3.35, 5.05 ) ) + 0.10 * blotch( at * 6.0 );
    float leak = ( 1.0 - smoothstep( 0.25, 0.30, reach ) ) * ( 0.16 + 0.34 * smoothstep( 0.19, 0.28, reach ) );
    dirt = leak + ( 1.0 - smoothstep( 0.8, 2.4, at.x ) ) * 0.22 * ( 0.4 + blotch( at * 2.0 ) );
    dirtTint = vec3( 0.56, 0.42, 0.22 );`,
  steel: /* glsl */ `
    vec2 at = abs( nonPerturbed.y ) > 0.5 ? vWorld.xz : vec2( vWorld.x + vWorld.z, vWorld.y );
    float runs = abs( nonPerturbed.y ) > 0.5 ? 0.0 : smoothstep( 0.66, 0.90, cloud( vec2( at.x * 30.0, at.y * 2.2 ) ) ) * 0.16;
    dirt = smoothstep( 0.46, 0.76, blotch( at * 7.0 ) ) * 0.19 + runs + drops( at * 14.0, 0.92 ) * 0.38;
    dirtTint = vec3( 0.50, 0.37, 0.22 );`,
  oak: /* glsl */ `${WALL}
    float kicks = smoothstep( 0.70, 0.86, cloud( vec2( at.x * 5.0, at.y * 40.0 ) ) ) * ( 1.0 - smoothstep( 0.22, 0.40, vWorld.y ) );
    float runs = smoothstep( 0.80, 0.93, cloud( vec2( at.x * 22.0, at.y * 1.3 ) ) ) * 0.26;
    dirt = vWorld.y < 0.74 ? low * 0.75 + kicks * 0.42 + runs : smoothstep( 0.55, 0.80, blotch( vWorld.xz * 8.0 ) ) * 0.16;`,
  door_paint: /* glsl */ `${WALL}
    float hands = smoothstep( 0.42, 0.72, blotch( at * 9.0 ) ) * exp( - pow( ( vWorld.y - 1.12 ) * 4.2, 2.0 ) );
    float kicks = smoothstep( 0.72, 0.88, cloud( vec2( at.x * 6.0, at.y * 36.0 ) ) ) * ( 1.0 - smoothstep( 0.20, 0.42, vWorld.y ) );
    dirt = low * 0.55 + hands * 0.26 + kicks * 0.40;`,
};
surfaces.walnut = surfaces.oak;
surfaces.wc_plaster = surfaces.br_upper = surfaces.plaster;
surfaces.br_lower = surfaces.br_enamel = surfaces.br_metal = surfaces.door_paint;

/** Splices a dirt layer into a baked-light material: darker, browner and duller where hands, feet and fat reach. */
export function addGrime(material, { moving = false } = {}) {
  const surface = surfaces[material.name];
  if (!surface) return;
  const dress = material.onBeforeCompile;
  const key = material.customProgramCacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    dress.call(material, shader, renderer);
    if (moving) {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vStill;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvStill = position;');
    }
    const pattern = moving ? surface.replaceAll('vWorld', 'vStill') : surface;
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', `${moving ? 'varying vec3 vStill;' : ''}${noise}\nvoid main() {`)
      .replace('#include <roughnessmap_fragment>', /* glsl */ `#include <roughnessmap_fragment>
        {
          vec3 nonPerturbed = normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) );
          ${pattern}
          dirt = clamp( dirt, 0.0, 0.72 );
          diffuseColor.rgb *= mix( vec3( 1.0 ), dirtTint, dirt );
          roughnessFactor = mix( roughnessFactor, 0.80, dirt * 0.75 );
        }`);
  };
  material.customProgramCacheKey = () => `${key.call(material)}-grime-${material.name}-${moving}`;
}
