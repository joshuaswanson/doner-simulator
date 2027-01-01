import * as THREE from 'three';

const AROUND = 256;
const UP = 256;
const CORE_RADIUS = 0.052;
const SLICE = 0.0026;
const DEEPEST_GROOVE = 0.012;
const THINNEST = 0.0007;
const SHOULDER = { reach: 1.7, step: 0.003, rise: 0.32 };
const PASS_GAP_SECONDS = 1.2;
const UNCUT = 1;
const LEAST = 0.0002;
const ROUGHEST = 0.008;
const SLIVER = 4;
const CRISP_SECONDS = 100;
const toHalf = THREE.DataUtils.toHalfFloat;

export const BLADE_RADIUS = 0.05;

/** The spit as a grid of radii: `raw` is the modelled crust, `limit` the furthest radius the blade has left standing. */
export class MeatSurface {
  constructor(mesh, height, lightTexture, { face, relief }) {
    this.mesh = mesh;
    this.height = height;
    this.axis = new THREE.Vector3().setFromMatrixPosition(mesh.matrixWorld);
    this.raw = this.measure(mesh.geometry);
    this.limit = new Float32Array(AROUND * UP).fill(UNCUT);
    this.cutAt = new Float32Array(AROUND * UP).fill(-1e6);
    this.passStart = Float32Array.from(this.raw);
    this.lastTouched = new Float32Array(AROUND * UP).fill(-1e6);
    this.crispStart = new Float32Array(AROUND * UP).fill(1);
    this.crisp = 1;
    this.texels = new Uint16Array(AROUND * UP * 2);
    this.cuts = new THREE.DataTexture(this.texels, AROUND, UP, THREE.RGFormat, THREE.HalfFloatType);
    this.cuts.wrapS = THREE.RepeatWrapping;
    this.cuts.minFilter = this.cuts.magFilter = THREE.LinearFilter;
    this.uniforms = {
      spitLight: { value: lightTexture },
      spitAxis: { value: this.axis },
      spitHeight: { value: height },
      cuts: { value: this.cuts },
      cutTime: { value: 0 },
      cutFace: { value: face },
      cutRelief: { value: relief },
    };
    for (let i = 0; i < AROUND * UP; i++) this.write(i);
    this.cuts.needsUpdate = true;
    this.plane = null;
  }

  measure(geometry) {
    const position = geometry.getAttribute('position');
    const sums = new Float32Array(AROUND * UP);
    const counts = new Uint16Array(AROUND * UP);
    for (let i = 0; i < position.count; i++) {
      const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)];
      const radius = Math.hypot(x, z);
      if (radius < 0.02) continue;
      const cell = this.cell(Math.atan2(-z, x), y);
      sums[cell] += radius;
      counts[cell]++;
    }
    const raw = new Float32Array(AROUND * UP);
    for (let row = 0; row < UP; row++) {
      for (let column = 0; column < AROUND; column++) {
        const cell = row * AROUND + column;
        for (let reach = 0; reach < 8 && !raw[cell]; reach++) {
          let sum = 0;
          let count = 0;
          for (let dr = -reach; dr <= reach; dr++) {
            for (let dc = -reach; dc <= reach; dc++) {
              const r = row + dr;
              if (r < 0 || r >= UP) continue;
              const other = r * AROUND + ((column + dc + AROUND) % AROUND);
              sum += sums[other];
              count += counts[other];
            }
          }
          if (count) raw[cell] = sum / count;
        }
      }
    }
    return raw;
  }

  cell(angle, y) {
    const column = ((Math.floor((angle / (Math.PI * 2)) * AROUND) % AROUND) + AROUND) % AROUND;
    const row = THREE.MathUtils.clamp(Math.floor((y / this.height) * UP), 0, UP - 1);
    return row * AROUND + column;
  }

  write(cell) {
    this.texels[cell * 2] = toHalf(this.limit[cell] === UNCUT ? this.raw[cell] + ROUGHEST : this.limit[cell]);
    this.texels[cell * 2 + 1] = toHalf(Math.max(this.cutAt[cell], -400));
  }

  radiusAt(worldAngle, y) {
    const cell = this.cell(worldAngle - this.mesh.rotation.y, y);
    return Math.min(this.raw[cell], this.limit[cell]);
  }

  intersect(ray, reach) {
    const direction = ray.direction;
    const origin = ray.origin;
    for (let distance = 0.05; distance < reach; distance += 0.004) {
      const x = origin.x + direction.x * distance - this.axis.x;
      const y = origin.y + direction.y * distance - this.axis.y;
      const z = origin.z + direction.z * distance - this.axis.z;
      if (y < 0 || y > this.height || x * x + z * z > 0.0576) continue;
      const angle = Math.atan2(-z, x);
      if (Math.hypot(x, z) <= this.radiusAt(angle, y)) return { angle, y, distance };
    }
    return null;
  }

  /** Surface the blade met when it last arrived at this cell, so one rotation only takes one slice. */
  uncutThisPass(cell, time) {
    return time - this.lastTouched[cell] < PASS_GAP_SECONDS ? this.passStart[cell] : Math.min(this.raw[cell], this.limit[cell]);
  }

  /** How far the heat has turned a cut back into crust: 0 when fresh, 1 when crisp. */
  browned(cell, time) {
    return Math.min(1, (time - this.cutAt[cell]) / CRISP_SECONDS);
  }

  /** Mean surface radius, slope and depth already removed under the blade, used to lay it flat against the meat. */
  contact(angle, y, time) {
    const local = angle - this.mesh.rotation.y;
    let sum = 0;
    let depth = 0;
    let upper = 0;
    let lower = 0;
    let count = 0;
    for (let v = -0.9; v <= 0.91; v += 0.3) {
      const height = THREE.MathUtils.clamp(y + v * BLADE_RADIUS, 0.005, this.height - 0.005);
      for (let a = -0.6; a <= 0.61; a += 0.3) {
        const cell = this.cell(local + (a * BLADE_RADIUS) / 0.16, height);
        const radius = this.uncutThisPass(cell, time);
        sum += radius;
        depth += this.raw[cell] - radius;
        if (v > 0.2) upper += radius;
        if (v < -0.2) lower += radius;
        count++;
      }
    }
    return { radius: sum / count, depth: depth / count, slope: (upper - lower) / (count * 0.43) / (1.2 * BLADE_RADIUS) };
  }

  depthBeside(angle, y) {
    const local = angle - this.mesh.rotation.y;
    let depth = 0;
    let count = 0;
    for (const side of [-1.35, 1.35]) {
      const height = y + side * BLADE_RADIUS;
      if (height < 0.01 || height > this.height - 0.01) continue;
      for (const turn of [-0.2, 0, 0.2]) {
        const cell = this.cell(local + turn, height);
        depth += this.raw[cell] - Math.min(this.raw[cell], this.limit[cell]);
        count++;
      }
    }
    return count ? depth / count : 0;
  }

  /** Cuts whatever the blade passes over, following it into hollows, and lets the edges of a deep groove fall in; returns the removed volume in cubic centimetres. */
  shave(angle, y, time) {
    const { radius, depth, slope } = this.contact(angle, y, time);
    const room = this.depthBeside(angle, y) + DEEPEST_GROOVE - depth;
    const wanted = Math.max(radius - THREE.MathUtils.clamp(room, THINNEST, SLICE), CORE_RADIUS);
    this.plane = this.plane === null || Math.abs(this.plane - wanted) > 0.03 ? radius : THREE.MathUtils.lerp(this.plane, wanted, 0.25);
    const local = angle - this.mesh.rotation.y;
    const spread = Math.asin(Math.min(0.95, BLADE_RADIUS / Math.max(this.plane, BLADE_RADIUS + 0.005)));
    const columns = Math.ceil((spread / (Math.PI * 2)) * AROUND);
    const rows = Math.ceil(((BLADE_RADIUS * SHOULDER.reach) / this.height) * UP);
    const cellHeight = this.height / UP;
    let removed = 0;
    let crisp = 0;
    let trimmed = false;
    for (let dr = -rows; dr <= rows; dr++) {
      const v = y + dr * cellHeight;
      if (v < 0.004 || v > this.height - 0.004) continue;
      const up = dr * cellHeight;
      for (let dc = -columns; dc <= columns; dc++) {
        const offset = (dc / AROUND) * Math.PI * 2;
        const across = Math.tan(offset) * this.plane;
        const beyond = Math.hypot(across, up) - BLADE_RADIUS;
        if (beyond > 0 && (Math.abs(across) > BLADE_RADIUS * 0.5 || Math.abs(up) < BLADE_RADIUS * 0.8)) continue;
        const cell = this.cell(local + offset, v);
        if (time - this.lastTouched[cell] >= PASS_GAP_SECONDS) this.crispStart[cell] = this.browned(cell, time);
        this.passStart[cell] = this.uncutThisPass(cell, time);
        this.lastTouched[cell] = time;
        const before = Math.min(this.raw[cell], this.limit[cell]);
        const flat = (this.plane + slope * up) / Math.cos(offset);
        const pressed = beyond < -BLADE_RADIUS * 0.12 ? this.passStart[cell] - THINNEST : Infinity;
        const after = Math.max(CORE_RADIUS, beyond > 0 ? flat + SHOULDER.step + beyond * SHOULDER.rise : Math.min(flat, pressed));
        if (after >= before - LEAST) {
          if (after < this.limit[cell] - LEAST) {
            this.limit[cell] = after;
            this.cutAt[cell] = time;
            this.write(cell);
            trimmed = true;
          }
          continue;
        }
        const taken = (before - after) * cellHeight * before * ((Math.PI * 2) / AROUND) * 1e6;
        removed += taken;
        crisp += taken * this.crispStart[cell];
        this.limit[cell] = after;
        this.cutAt[cell] = time;
        this.write(cell);
      }
    }
    trimmed = this.tearSlivers(local, y, columns, rows, time) || trimmed;
    if (removed || trimmed) this.cuts.needsUpdate = true;
    if (removed) {
      this.crisp = crisp / removed;
    }
    return removed;
  }

  /** Narrow ridges left between two cuts come away with the slice. */
  tearSlivers(local, y, columns, rows, time) {
    const middle = this.cell(local, y);
    const [row, column] = [Math.floor(middle / AROUND), middle % AROUND];
    const cellAt = (r, c) => THREE.MathUtils.clamp(r, 0, UP - 1) * AROUND + ((c + AROUND) % AROUND);
    const stands = (cell) => this.limit[cell] > this.raw[cell];
    const cutBeside = (r, c, dr, dc) => {
      for (let step = 1; step <= SLIVER; step++) {
        const cell = cellAt(r + dr * step, c + dc * step);
        if (!stands(cell)) return this.limit[cell];
      }
      return null;
    };
    let torn = false;
    for (let r = Math.max(1, row - rows); r <= Math.min(UP - 2, row + rows); r++) {
      for (let c = column - columns; c <= column + columns; c++) {
        const cell = cellAt(r, c);
        if (!stands(cell)) continue;
        for (const [dr, dc] of [[0, 1], [1, 0]]) {
          const [before, after] = [cutBeside(r, c, -dr, -dc), cutBeside(r, c, dr, dc)];
          if (before === null || after === null) continue;
          this.limit[cell] = Math.min(this.raw[cell], (before + after) / 2);
          this.cutAt[cell] = time;
          this.write(cell);
          torn = true;
          break;
        }
      }
    }
    return torn;
  }

  release() {
    this.plane = null;
  }

  lightAt(worldAngle, up) {
    const { data, width, height } = this.uniforms.spitLight.value.image;
    const column = Math.floor(((((worldAngle / (Math.PI * 2)) % 1) + 1) % 1) * width);
    const row = Math.floor(THREE.MathUtils.clamp(up, 0.05, 0.95) * height);
    const index = (row * width + column) * 4;
    return [0, 1, 2].map((c) => THREE.DataUtils.fromHalfFloat(data[index + c]));
  }
}

/** How far under the crust the meat has hardly been cooked, in metres. */
export const PALE_DEPTH = 0.030;

/** Cut meat from just under the crust (0) to where the heat has not reached (1). */
export const doneness = /* glsl */ `
  vec3 cookedThrough( vec3 cut, float deep ) {
    float grey = dot( cut, vec3( 0.35, 0.45, 0.20 ) );
    vec3 roasted = cut * vec3( 0.66, 0.49, 0.37 );
    vec3 pale = mix( vec3( grey ), cut, 0.55 ) * vec3( 1.40, 1.32, 1.24 );
    vec3 raw = mix( vec3( grey ), cut, 0.40 ) * vec3( 1.62, 1.42, 1.38 );
    return deep < 0.5 ? mix( roasted, pale, deep * 2.0 ) : mix( pale, raw, deep * 2.0 - 1.0 );
  }`;
const CUT_TILE = { around: 2, up: 0.359 };

export const meatShader = {
  vertexHead: /* glsl */ `
    uniform sampler2D cuts;
    uniform float spitHeight;
    varying vec4 vMeat;
    vec2 meatCell( vec3 p ) { return vec2( atan( - p.z, p.x ) / 6.28318531, p.y / spitHeight ); }`,
  normal: /* glsl */ `
    vec2 meatAt = meatCell( position );
    float crust = length( position.xz );
    float stand = texture2D( cuts, meatAt ).r;
    float shaved = smoothstep( 0.0, 0.0015, crust - stand );
    vMeat = vec4( position, crust );
    if ( shaved > 0.0 && crust > 0.02 ) {
      vec2 texel = vec2( 2.0 / ${AROUND}.0, 2.0 / ${UP}.0 );
      float dAround = min( texture2D( cuts, meatAt + vec2( texel.x, 0.0 ) ).r, crust ) - min( texture2D( cuts, meatAt - vec2( texel.x, 0.0 ) ).r, crust );
      float dUp = min( texture2D( cuts, meatAt + vec2( 0.0, texel.y ) ).r, crust ) - min( texture2D( cuts, meatAt - vec2( 0.0, texel.y ) ).r, crust );
      vec3 outward = vec3( position.x, 0.0, position.z ) / crust;
      vec3 sideways = vec3( outward.z, 0.0, - outward.x );
      vec3 facet = normalize( outward - sideways * clamp( dAround / ( 2.0 * texel.x * 6.28318531 * stand ), - 0.7, 0.7 ) - vec3( 0.0, 1.0, 0.0 ) * clamp( dUp / ( 2.0 * texel.y * spitHeight ), - 0.8, 0.8 ) );
      objectNormal = normalize( mix( objectNormal, facet, shaved ) );
    }`,
  position: /* glsl */ `
    if ( crust > 0.02 ) transformed.xz *= min( crust, stand ) / crust;`,
  fragmentHead: /* glsl */ `
    ${doneness}
    const vec2 NEW_CRUST = vec2( 0.37, 0.23 );
    uniform sampler2D cuts;
    uniform sampler2D cutFace;
    uniform sampler2D cutRelief;
    uniform float cutTime;
    varying vec4 vMeat;
    float rawness = 0.0;
    float open = 0.0;
    float juice = 0.0;
    float hollow = 1.0;
    vec3 cutBumps = vec3( 0.0, 0.0, 1.0 );
    float mtHash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float mtGrain( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( mtHash( c ), mtHash( c + vec2( 1, 0 ) ), f.x ), mix( mtHash( c + vec2( 0, 1 ) ), mtHash( c + vec2( 1, 1 ) ), f.x ), f.y ); }`,
  color: /* glsl */ `
    vec2 meatAt = vec2( atan( - vMeat.z, vMeat.x ) / 6.28318531, vMeat.y / spitHeight );
    vec2 cutHere = textureLod( cuts, meatAt, 0.0 ).rg;
    vec2 cutUv = vec2( meatAt.x * ${CUT_TILE.around}.0, vMeat.y / ${CUT_TILE.up} );
    vec2 cutDx = vec2( dFdx( vMapUv.x ), dFdx( cutUv.y ) ), cutDy = vec2( dFdy( vMapUv.x ), dFdy( cutUv.y ) );
    vec3 section = textureGrad( cutRelief, cutUv, cutDx, cutDy ).rgb;
    float ragged = ( texture2D( roughnessMap, vMapUv ).r - 0.72 ) * 0.0030;
    float shaved = smoothstep( 0.0002, 0.0010, vMeat.w - cutHere.r + ragged ) * smoothstep( - 390.0, - 250.0, cutHere.g );
    if ( shaved > 0.001 ) {
      float heated = clamp( ( cutTime - cutHere.g ) / ${CRISP_SECONDS}.0, 0.0, 1.0 );
      vec2 place = vec2( atan( - vMeat.z, vMeat.x ) * 0.16, vMeat.y );
      float eager = 0.55 * section.b + 0.45 * mix( mtGrain( place * 42.0 ), mtGrain( place * 130.0 ), 0.4 ) - 0.5;
      float golden = smoothstep( 0.06, 0.55, heated + eager * 0.35 );
      float crusted = smoothstep( 0.50, 0.92, heated + eager * 0.55 );
      crusted = max( crusted, smoothstep( 0.92, 1.0, heated ) );
      vec3 juicy = textureGrad( cutFace, cutUv, cutDx, cutDy ).rgb;
      float deep = clamp( ( vMeat.w - cutHere.r ) / ${PALE_DEPTH.toFixed(3)}, 0.0, 1.0 );
      juicy = cookedThrough( juicy, deep );
      vec3 skinned = texture2D( map, vMapUv + NEW_CRUST ).rgb;
      vec3 toasted = mix( juicy * vec3( 0.68, 0.47, 0.31 ), skinned, 0.25 );
      diffuseColor.rgb = mix( diffuseColor.rgb, mix( mix( juicy, toasted, golden ), skinned, crusted ), shaved );
      cutBumps = vec3( section.xy * 2.0 - 1.0, section.b );
      rawness = shaved * ( 1.0 - golden );
      open = shaved * ( 1.0 - crusted );
    }
    vec2 skin = vec2( atan( - vMeat.z, vMeat.x ) * 0.16, vMeat.y );
    float pooled = smoothstep( 0.40, 0.74, mtGrain( skin * vec2( 34.0, 26.0 ) ) * 0.6 + mtGrain( skin * vec2( 90.0, 60.0 ) ) * 0.4 );
    float running = smoothstep( 0.60, 0.86, mtGrain( vec2( skin.x * 120.0, skin.y * 7.0 + cutTime * 0.045 ) ) );
    juice = clamp( pooled * 0.75 + running * 0.45 + rawness * 0.35, 0.0, 1.0 );
    diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.86, 0.79, 0.72 ), juice );
    vec3 morsel = texture2D( map, vMapUv * vec2( 2.5, 4.0 ) + 0.21 ).rgb;
    diffuseColor.rgb *= 0.80 + 0.46 * dot( morsel, vec3( 0.4, 0.4, 0.2 ) ) * ( 1.0 - 0.6 * open ) + 0.12 * open;`,
  roughness: /* glsl */ `
    hollow = mix( texture2D( roughnessMap, vRoughnessMapUv + NEW_CRUST * step( 0.5, shaved ) ).r, cutBumps.z, open );
    roughnessFactor = mix( roughnessFactor, 0.34, rawness * 0.8 );
    roughnessFactor = mix( roughnessFactor, 0.15, juice * 0.88 );`,
  relief: /* glsl */ `
    vec2 grit = texture2D( normalMap, vNormalMapUv * vec2( 2.5, 4.0 ) + 0.21 ).xy * 2.0 - 1.0;
    vec3 skinned = texture2D( normalMap, vNormalMapUv + NEW_CRUST ).xyz * 2.0 - 1.0;
    vec3 bumps = mix( mix( mapN, vec3( skinned.xy * normalScale, skinned.z ), shaved ), vec3( cutBumps.xy * 1.5, 1.0 ), open );
    normal = normalize( tbn * vec3( bumps.xy + grit * 0.45 * ( 1.0 - 0.7 * juice ), bumps.z ) );`,
};
