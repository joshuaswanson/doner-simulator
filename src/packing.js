import * as THREE from 'three';

const BLOCK = 4;
const SMALLEST = 64;
const LARGEST = 4096;
const ANISOTROPY = 4;
const REPEAT = 10497;

const vertexShader = `#version 300 es
void main() { gl_Position = vec4( vec2( gl_VertexID & 1, gl_VertexID >> 1 ) * 4.0 - 1.0, 0.0, 1.0 ); }`;

/** Fits one line through the colours of each 4 × 4 block: two 8-bit end points and a 3-bit position along the line per texel (ASTC block mode 0x53, end point mode 8). */
const fragmentShader = `#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D picture;
uniform int level;
uniform bool gamma;
out highp uvec4 block;
vec3 stored( vec3 c ) { return gamma ? mix( 1.055 * pow( max( c, 1e-6 ), vec3( 1.0 / 2.4 ) ) - 0.055, c * 12.92, vec3( lessThan( c, vec3( 0.0031308 ) ) ) ) : c; }
void main() {
  ivec2 size = textureSize( picture, level );
  ivec2 corner = ivec2( gl_FragCoord.xy ) * 4;
  vec3 texels[ 16 ];
  vec3 mean = vec3( 0.0 );
  for ( int i = 0; i < 16; i ++ ) {
    texels[ i ] = stored( texelFetch( picture, min( corner + ivec2( i & 3, i >> 2 ), size - 1 ), level ).rgb );
    mean += texels[ i ] / 16.0;
  }
  vec3 square = vec3( 0.0 ), across = vec3( 0.0 );
  for ( int i = 0; i < 16; i ++ ) {
    vec3 d = texels[ i ] - mean;
    square += d * d;
    across += d.xyz * d.yzx;
  }
  mat3 spread = mat3( square.x, across.x, across.z, across.x, square.y, across.y, across.z, across.y, square.z );
  vec3 line = square.x > square.y ? ( square.x > square.z ? spread[ 0 ] : spread[ 2 ] ) : ( square.y > square.z ? spread[ 1 ] : spread[ 2 ] );
  for ( int i = 0; i < 6; i ++ ) line = normalize( spread * line + 1e-9 );
  float low = 1e3, high = - 1e3;
  for ( int i = 0; i < 16; i ++ ) {
    float at = dot( texels[ i ] - mean, line );
    low = min( low, at );
    high = max( high, at );
  }
  vec3 from = mean + line * low, to = mean + line * high;
  for ( int pass = 0; pass < 2; pass ++ ) {
    vec3 span = to - from;
    float reach = max( dot( span, span ), 1e-9 );
    float aa = 0.0, ab = 0.0, bb = 0.0;
    vec3 a = vec3( 0.0 ), b = vec3( 0.0 );
    for ( int i = 0; i < 16; i ++ ) {
      float t = round( clamp( dot( texels[ i ] - from, span ) / reach, 0.0, 1.0 ) * 7.0 ) / 7.0;
      aa += ( 1.0 - t ) * ( 1.0 - t );
      ab += t * ( 1.0 - t );
      bb += t * t;
      a += ( 1.0 - t ) * texels[ i ];
      b += t * texels[ i ];
    }
    float det = aa * bb - ab * ab;
    if ( det > 1e-4 ) {
      from = clamp( ( bb * a - ab * b ) / det, 0.0, 1.0 );
      to = clamp( ( aa * b - ab * a ) / det, 0.0, 1.0 );
    }
  }
  uvec3 first = uvec3( round( clamp( from, 0.0, 1.0 ) * 255.0 ) ), last = uvec3( round( clamp( to, 0.0, 1.0 ) * 255.0 ) );
  if ( last.r + last.g + last.b < first.r + first.g + first.b ) {
    uvec3 kept = first;
    first = last;
    last = kept;
  }
  vec3 start = vec3( first ) / 255.0, span = vec3( last ) / 255.0 - start;
  float reach = max( dot( span, span ), 1e-9 );
  uint upper = 0u, lower = 0u;
  for ( int i = 0; i < 16; i ++ ) {
    uint w = uint( round( clamp( dot( texels[ i ] - start, span ) / reach, 0.0, 1.0 ) * 7.0 ) );
    for ( int bit = 0; bit < 3; bit ++ ) {
      int place = i * 3 + bit;
      uint on = ( w >> bit ) & 1u;
      if ( place < 32 ) upper |= on << ( 31 - place );
      else lower |= on << ( 63 - place );
    }
  }
  block = uvec4(
    0x10053u | first.r << 17 | last.r << 25,
    last.r >> 7 | first.g << 1 | last.g << 9 | first.b << 17 | last.b << 25,
    lower | last.b >> 7,
    upper );
}`;

/** Packs pictures on the graphics card into blocks it can read directly, a quarter of their size. */
export class TexturePacker {
  static supported(renderer) {
    return renderer.extensions.has('WEBGL_compressed_texture_astc');
  }

  constructor(renderer) {
    this.renderer = renderer;
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvas.height = 1;
    const gl = (this.gl = this.canvas.getContext('webgl2', { antialias: false, depth: false }));
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    this.level = gl.getUniformLocation(program, 'level');
    this.gamma = gl.getUniformLocation(program, 'gamma');
    this.turn = Promise.resolve();
    gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer());
    gl.bindTexture(gl.TEXTURE_2D, (this.blocks = gl.createTexture()));
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32UI, LARGEST / BLOCK, LARGEST / BLOCK);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.blocks, 0);
  }

  /** Decodes and packs one picture at a time, so that no two are ever unpacked in memory together. */
  pack(blob, options) {
    return (this.turn = this.turn.then(async () => {
      const picture = await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
      const small = Math.min(picture.width, picture.height) < SMALLEST || Math.max(picture.width, picture.height) > LARGEST;
      if (small || options.untouched) return Object.assign(new THREE.Texture(picture), { flipY: false, needsUpdate: true });
      if (options.seeThrough) return Object.assign(new THREE.Texture(picture), { flipY: false, needsUpdate: true, onUpdate: () => picture.close() });
      const texture = this.compress(picture, options);
      picture.close();
      return texture;
    }));
  }

  compress(picture, { gamma, wrap = [REPEAT, REPEAT] }) {
    const { gl } = this;
    const { width, height } = picture;
    const levels = Math.floor(Math.log2(Math.max(width, height))) + 1;
    const source = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, source);
    gl.texStorage2D(gl.TEXTURE_2D, levels, gamma ? gl.SRGB8_ALPHA8 : gl.RGBA8, width, height);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, picture);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(this.gamma, gamma);
    const packed = Array.from({ length: levels }, (_, level) => {
      const [w, h] = [Math.max(1, width >> level), Math.max(1, height >> level)];
      const [across, down] = [Math.ceil(w / BLOCK), Math.ceil(h / BLOCK)];
      gl.uniform1i(this.level, level);
      gl.viewport(0, 0, across, down);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const words = new Uint32Array(across * down * 4);
      gl.readPixels(0, 0, across, down, gl.RGBA_INTEGER, gl.UNSIGNED_INT, words);
      return { words, width: w, height: h };
    });
    gl.deleteTexture(source);
    return this.upload(packed, gamma, wrap);
  }

  /** Uses compressedTexImage2D because Safari leaves all but the largest level of an sRGB ASTC texture black when it is made with texStorage2D, as three.js does. */
  upload(packed, gamma, [wrapS, wrapT]) {
    const { state, extensions } = this.renderer;
    const gl = this.renderer.getContext();
    const astc = extensions.get('WEBGL_compressed_texture_astc');
    const sharper = extensions.get('EXT_texture_filter_anisotropic');
    const format = gamma ? astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : astc.COMPRESSED_RGBA_ASTC_4x4_KHR;
    const made = gl.createTexture();
    state.bindTexture(gl.TEXTURE_2D, made);
    packed.forEach(({ words, width, height }, level) => gl.compressedTexImage2D(gl.TEXTURE_2D, level, format, width, height, 0, new Uint8Array(words.buffer)));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (sharper) gl.texParameterf(gl.TEXTURE_2D, sharper.TEXTURE_MAX_ANISOTROPY_EXT, ANISOTROPY);
    state.unbindTexture();
    return new THREE.ExternalTexture(made);
  }

  finish() {
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }

  /** Makes a glTF loader pack the pictures of the models it reads. */
  serve(loader) {
    return loader.register((parser) => ({ name: 'EXT_texture_webp', loadTexture: (index) => this.loadTexture(parser, index) }));
  }

  async loadTexture(parser, index) {
    const { json } = parser;
    const { extensions, name, sampler, source } = json.textures[index];
    const image = json.images[extensions?.EXT_texture_webp?.source ?? source];
    const uses = json.materials.map((material) => ({
      material,
      colour: [material.pbrMetallicRoughness?.baseColorTexture, material.emissiveTexture].some((use) => use?.index === index),
    }));
    const colours = uses.filter(({ colour }) => colour);
    const blob = new Blob([await parser.getDependency('bufferView', image.bufferView)], { type: image.mimeType });
    const { wrapS = REPEAT, wrapT = REPEAT } = json.samplers?.[sampler] ?? {};
    const texture = await this.pack(blob, {
      wrap: [wrapS, wrapT],
      gamma: colours.length > 0,
      seeThrough: colours.some(({ material }) => (material.alphaMode ?? 'OPAQUE') !== 'OPAQUE'),
      untouched: colours.some(({ material }) => material.name === 'tv_screen'),
    });
    [texture.wrapS, texture.wrapT] = [wrapS, wrapT].map((wrap) => ({ 33071: THREE.ClampToEdgeWrapping, 33648: THREE.MirroredRepeatWrapping, [REPEAT]: THREE.RepeatWrapping })[wrap]);
    texture.name = name || image.name || '';
    parser.associations.set(texture, { textures: index });
    return texture;
  }
}

const HALF_EXPONENT = Float32Array.from({ length: 32 }, (_, e) => 2 ** (23 - e));
const HALF_VALUE = Float32Array.from({ length: 0x8000 }, (_, half) => (half >= 0x7c00 ? 65504 : THREE.DataUtils.fromHalfFloat(half)));

/** Light with one exponent shared by its three colours: half the size of three half floats and padding. */
export function shareExponent(texture) {
  const { data, width, height } = texture.image;
  const shared = new Uint32Array(width * height);
  const positive = (half) => (half & 0x8000 ? 0 : half);
  for (let i = 0; i < shared.length; i++) {
    const [r, g, b] = [positive(data[i * 4]), positive(data[i * 4 + 1]), positive(data[i * 4 + 2])];
    const exponent = Math.min(30, Math.max(r, g, b) >> 10);
    const scale = HALF_EXPONENT[exponent];
    const mantissa = (half) => Math.min(511, Math.round(HALF_VALUE[half] * scale));
    shared[i] = (((exponent + 1) << 27) | (mantissa(b) << 18) | (mantissa(g) << 9) | mantissa(r)) >>> 0;
  }
  const packed = new THREE.DataTexture(shared, width, height, THREE.RGBFormat, THREE.UnsignedInt5999Type);
  packed.magFilter = packed.minFilter = THREE.LinearFilter;
  packed.flipY = texture.flipY;
  packed.colorSpace = texture.colorSpace;
  packed.needsUpdate = true;
  packed.onUpdate = () => (packed.image.data = null);
  return packed;
}
