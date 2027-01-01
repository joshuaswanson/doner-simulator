import * as THREE from 'three';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { TexturePass } from 'three/addons/postprocessing/TexturePass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { Backroom } from './backroom.js';
import { Bin } from './bin.js';
import { Clock } from './clock.js';
import { Controls } from './controls.js';
import { Drinks, highlightable } from './drinks.js';
import { Droplets } from './droplets.js';
import { Extinguisher } from './extinguisher.js';
import { Flakes } from './flakes.js';
import { FootballBroadcast } from './football.js';
import { Fridges } from './fridges.js';
import { glassMaterial, probes, useBakedLight } from './materials.js';
import { addGrime } from './grime.js';
import { Fryer } from './fryer.js';
import { MeatSurface } from './meat.js';
import { Kitchen } from './kitchen.js';
import { useLightVolume, volume } from './lightvolume.js';
import { lightNear } from './liquid.js';
import { seeThrough } from './inhand.js';
import { LooseTool } from './loosetool.js';
import { FloorMirror } from './mirror.js';
import { Pastimes } from './pastimes.js';
import { Physics } from './physics.js';
import { Player } from './player.js';
import { dustable } from './powder.js';
import { PROBE_BACKROOM, PROBE_CUSTOMER, PROBE_STAFF, PROBE_STREET, PROBE_WASHROOM, SPITS } from './room.js';
import { isLoose, liftable, Props } from './props.js';
import { Salad, saladShapes } from './salad.js';
import { Scraps } from './scraps.js';
import { Shadows } from './shadows.js';
import { KitchenSink, openWorktop } from './sink.js';
import { shareExponent, TexturePacker } from './packing.js';
import { Slicer } from './slicer.js';
import { Ambience } from './sound.js';
import { Solids } from './solids.js';
import { Splash } from './splash.js';
import { losesDeskLamp, losesNeon } from './switchable.js';
import { Thrower } from './thrower.js';
import { Tongs } from './tongs.js';
import { Washroom } from './washroom.js';

const LETTERING_BRIGHTNESS = 0.32;
const NIGHT_SKY = new THREE.Color(0.012, 0.016, 0.032);
const NEVER_IN_FLOOR_MIRROR = /^(veg|yellow_onion|potted_plant|plastic_bottle|bread|crumb|meat|lemon|oil)/;

const HANDHELD = matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).has('lite');
const COMMON = `${import.meta.env.BASE_URL}assets`;
const FULL = import.meta.env.DEV && !new URLSearchParams(location.search).has('web') ? COMMON : `${COMMON}/web`;
const ASSETS = HANDHELD ? `${COMMON}/lite` : FULL;

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.3;
document.body.append(renderer.domElement);

const scene = new THREE.Scene();
scene.background = NIGHT_SKY;
const camera = new THREE.PerspectiveCamera(64, 1, 0.04, 120);

const splash = new Splash(document.querySelector('#splash'), HANDHELD ? 2 : Infinity);
const exr = new EXRLoader();
const draco = new DRACOLoader().setDecoderPath(`${import.meta.env.BASE_URL}draco/`).setWorkerLimit(HANDHELD ? 1 : 4);
const models = new GLTFLoader().setDRACOLoader(draco);
const packer = HANDHELD && TexturePacker.supported(renderer) ? new TexturePacker(renderer) : null;
packer?.serve(models);
const json = new THREE.FileLoader().setResponseType('json');
const binary = new THREE.FileLoader().setResponseType('arraybuffer');
const bitmaps = new THREE.ImageBitmapLoader().setOptions({ colorSpaceConversion: 'none', ...(HANDHELD && { resizeWidth: 2048, resizeQuality: 'high' }) });
const blobs = new THREE.FileLoader().setResponseType('blob');
const load = (loader, url) => splash.load(loader, url, ASSET_SIZES[url.slice(COMMON.length + 1)]);

async function loadLight(name) {
  const texture = await load(exr, `${ASSETS}/light_${name}.exr`);
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  if (name.startsWith('spit')) return texture;
  const shared = shareExponent(texture);
  if (HANDHELD) renderer.initTexture(shared);
  return shared;
}

async function loadRoom(name) {
  const model = await load(models, `${ASSETS}/${name}.glb`);
  if (HANDHELD) moveToCard(model.scene);
  return model;
}

/** Uploads a model's pictures at once, so that main memory never holds those of every room together, and halves its corner lists where they fit in 16 bits. */
function moveToCard(model) {
  model.traverse(({ geometry, material }) => {
    if (!geometry) return;
    sharpen(material);
    for (const value of Object.values(material)) if (value?.isTexture) renderer.initTexture(value);
    if (geometry.index && geometry.attributes.position.count < 0xffff) geometry.setIndex(new THREE.BufferAttribute(Uint16Array.from(geometry.index.array), 1));
  });
}

async function loadCutMeat(kind, colorSpace) {
  const url = `${COMMON}/meat_cut_${kind}.webp`;
  const texture = packer ? await packer.pack(await load(blobs, url), { gamma: colorSpace === THREE.SRGBColorSpace }) : new THREE.CanvasTexture(await load(bitmaps, url));
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.flipY = false;
  texture.colorSpace = colorSpace;
  texture.anisotropy = HANDHELD ? 4 : 16;
  if (HANDHELD) renderer.initTexture(texture);
  return texture;
}

function asGltfLightmap(texture) {
  texture.channel = 1;
  texture.repeat.y = -1;
  texture.offset.y = 1;
  return texture;
}

async function loadShop() {
  const [gltf, shellLight, fixtureLight, streetLight, kalbLight, haehnchenLight, street, slicer, colliders, washroomLight, washroom, shapes, bread, backroomLight, backroom, extinguisher, bareShell, bareFixtures, bareWashroom, bareBackroom, shopProps, washroomProps, backroomProps, , cutFace, cutRelief] = await Promise.all([
    loadRoom('shop'),
    loadLight('shell'),
    loadLight('fix'),
    loadLight('street'),
    loadLight('spit_kalb'),
    loadLight('spit_haehnchen'),
    loadRoom('street'),
    loadRoom('slicer'),
    load(json, `${COMMON}/colliders.json`),
    loadLight('wc'),
    loadRoom('wc'),
    load(json, `${COMMON}/liquids.json`),
    load(models, `${ASSETS}/bread.glb`),
    loadLight('backroom'),
    loadRoom('backroom'),
    load(models, `${COMMON}/extinguisher.glb`),
    ...['shell', 'fix', 'wc', 'backroom'].map((name) => loadLight(`${name}_bare`)),
    ...['shop', 'wc', 'backroom'].map((name) => load(json, `${COMMON}/props_${name}.json`)),
    load(binary, `${COMMON}/light_volume.bin`).then(useLightVolume),
    loadCutMeat('diff', THREE.SRGBColorSpace),
    loadCutMeat('nor', THREE.NoColorSpace),
  ]);
  packer?.finish();
  draco.dispose();
  const lightmaps = { shell: asGltfLightmap(shellLight), fix: asGltfLightmap(fixtureLight), street: asGltfLightmap(streetLight), wc: asGltfLightmap(washroomLight), back: asGltfLightmap(backroomLight) };
  const bare = { shell: bareShell, fix: bareFixtures, wc: bareWashroom, back: bareBackroom };
  const loose = { shop: shopProps, washroom: washroomProps, backroom: backroomProps };
  const spitLights = { spit_kalb: kalbLight, spit_haehnchen: haehnchenLight };
  const cutMeat = { face: cutFace, relief: cutRelief };
  return { cutMeat, shop: gltf.scene, street: street.scene, slicer: slicer.scene, washroom: washroom.scene, bread: bread.scene, backroom: backroom.scene, extinguisher: extinguisher.scene, shapes, lightmaps, bare, loose, spitLights, colliders };
}

const GROUPS = /^(shell|fix|vtx|emit|glass|ovendoor|ovenglass|spit_\w+|street|streetvtx|streetemit|wc|wcvtx|wcemit|wcmirror|wcpump|wcflush(big|small)|door|back|backvtx|backemit|backdoor|backscreen|fridge(door|glass)(left|right)|(clock|back)(hour|minute|second))$/;
const MOVING = /door|hour$|minute$|second$|pump$|flush/;

function groupName(mesh) {
  for (let node = mesh; node; node = node.parent) if (GROUPS.test(node.name)) return node.name;
}

function sharpen(material) {
  for (const map of [material.map, material.normalMap, material.roughnessMap, material.emissiveMap]) {
    if (map) map.anisotropy = HANDHELD ? 4 : 16;
  }
}

function dressShop({ shop, lightmaps, bare, spitLights, cutMeat }) {
  const dressed = { spits: [], burners: [], elements: [], unmirrored: [], glass: [], small: [], broadcast: null };
  const glass = glassMaterial();
  const meshes = [];
  shop.traverse((node) => node.isMesh && meshes.push(node));

  for (const mesh of meshes) {
    const group = groupName(mesh);
    const material = (mesh.material = mesh.material.clone());
    material.vertexColors = false;
    material.side = material.name.startsWith('plastic_crate') ? THREE.DoubleSide : THREE.FrontSide;
    sharpen(material);
    if (material.name === 'steel') {
      material.normalScale.setScalar(0.3);
      material.roughness = 0.78;
    }
    if (material.name === 'walltile') material.normalScale.setScalar(0.45);
    if (material.name === 'oil') mesh.visible = false;
    if (NEVER_IN_FLOOR_MIRROR.test(material.name)) dressed.unmirrored.push(mesh);
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();

    if (group === 'shell' || group === 'fix') {
      material.lightMap = lightmaps[group];
      const isFloor = material.name === 'floor';
      useBakedLight(material, 'shell', { mirrored: isFloor, bare: bare[group] });
      addGrime(material);
      dustable(material);
      if (!isFloor) losesNeon(material);
      if (material.name === 'steel') openWorktop(material);
      if (isFloor) dressed.unmirrored.push(mesh);
    } else if (group === 'vtx' || MOVING.test(group)) {
      litByVertices(mesh);
      dressed.small.push(mesh);
      if (material.name.includes('leaves')) {
        material.side = THREE.DoubleSide;
        material.transparent = false;
        material.alphaTest = 0.5;
      }
      if (material.emissive.getHex() === 0) {
        useBakedLight(material, 'vertex');
        addGrime(material, { moving: group !== 'vtx' });
        dustable(material);
        if (group === 'vtx') highlightable(material);
        if (isLoose(mesh)) liftable(material, 'shop');
      }
    } else if (/glass/.test(group)) {
      dressed.glass.push(mesh);
      mesh.renderOrder = 1;
      mesh.material = material.map
        ? new THREE.MeshBasicMaterial({ map: material.map, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color().setScalar(LETTERING_BRIGHTNESS) })
        : glass;
    } else if (group === 'emit') {
      if (material.name === 'burner') dressed.burners.push(material);
      if (material.name === 'oven_element') dressed.elements.push(material);
      if (material.name === 'tv_screen') {
        dressed.broadcast = new FootballBroadcast(material.emissiveMap);
        material.emissiveMap = dressed.broadcast.texture;
      }
    } else if (group in SPITS) {
      const { height, speed } = SPITS[group];
      const surface = new MeatSurface(mesh, height, spitLights[group], cutMeat);
      surface.speed = speed;
      useBakedLight(material, 'spit', { spit: surface.uniforms });
      dustable(material, mesh.position.clone());
      mesh.matrixAutoUpdate = true;
      mesh.frustumCulled = false;
      dressed.spits.push({ mesh, speed, surface });
    }
  }
  return dressed;
}

function litByVertices(mesh) {
  mesh.geometry.setAttribute('baked', mesh.geometry.getAttribute('color'));
  mesh.geometry.deleteAttribute('color');
}

function dressStreet({ street, lightmaps }) {
  const dressed = { surfaces: [], small: [], lampGlow: null };
  const meshes = [];
  street.traverse((node) => node.isMesh && meshes.push(node));
  for (const mesh of meshes) {
    const material = (mesh.material = mesh.material.clone());
    material.vertexColors = false;
    sharpen(material);
    mesh.matrixAutoUpdate = false;
    const group = groupName(mesh);
    if (group === 'streetemit') {
      if (material.name === 'lamp_glow') dressed.lampGlow = material;
      continue;
    }
    dressed.surfaces.push(material);
    if (group === 'street') {
      material.lightMap = lightmaps.street;
      useBakedLight(material, 'shell', { setting: 'street' });
    } else {
      litByVertices(mesh);
      useBakedLight(material, 'vertex', { setting: 'street' });
      dressed.small.push(mesh);
    }
  }
  return dressed;
}

const SHOP_TWINS = { wc_tile: 'walltile', wc_floor: 'floor', wc_plaster: 'plaster' };

/** Lights a side room, borrowing textures the shop has already loaded. */
function dressSideRoom({ room, lightmap, bare, setting, shop }) {
  const dressed = { surfaces: [], fixtures: [], mirror: null };
  const shared = new Map();
  shop.traverse((node) => node.isMesh && shared.set(node.material.name, node.material));
  const meshes = [];
  room.traverse((node) => node.isMesh && meshes.push(node));
  for (const mesh of meshes) {
    const group = groupName(mesh);
    const material = (mesh.material = mesh.material.clone());
    material.vertexColors = false;
    const twin = shared.get(SHOP_TWINS[material.name] ?? material.name);
    if (twin) for (const map of ['map', 'normalMap', 'roughnessMap', 'metalnessMap']) if (material[map] && twin[map]) material[map] = twin[map];
    sharpen(material);
    if (material.name === 'wc_tile') material.normalScale.setScalar(0.45);
    if (group === 'wcmirror') {
      dressed.mirror = mesh;
    } else if (group === 'wc' || group === 'back') {
      material.lightMap = lightmap;
      useBakedLight(material, 'shell', { setting, bare });
      addGrime(material);
      dustable(material);
      if (group === 'back') losesDeskLamp(material);
      dressed.surfaces.push(material);
    } else if (!/emit|screen/.test(group)) {
      litByVertices(mesh);
      const facesShop = /door$/.test(group);
      const moving = MOVING.test(group);
      useBakedLight(material, 'vertex', { setting: facesShop ? 'shop' : setting });
      addGrime(material, { moving });
      dustable(material);
      if (group === 'backvtx') losesDeskLamp(material);
      if (isLoose(mesh)) liftable(material, setting);
      if (material.name === 'paper') material.side = THREE.DoubleSide;
      if (!facesShop) dressed.surfaces.push(material);
      if (!moving) dressed.fixtures.push(mesh);
    }
  }
  return dressed;
}

const mirrorGlass = {
  name: 'MirrorGlass',
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
  vertexShader: `uniform mat4 textureMatrix; varying vec4 vMirror; varying vec2 vUv;
    void main() { vUv = uv; vMirror = textureMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,
  fragmentShader: `uniform vec3 color; uniform sampler2D tDiffuse; varying vec4 vMirror; varying vec2 vUv;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float cloud( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
    void main() {
      vec3 seen = texture2DProj( tDiffuse, vMirror ).rgb * color;
      float film = smoothstep( 0.45, 0.85, cloud( vUv * 6.0 ) * 0.6 + cloud( vUv * 17.0 ) * 0.4 ) * 0.10;
      vec2 cell = floor( vUv * vec2( 26.0, 34.0 ) );
      float drop = step( 0.90, hash( cell ) ) * ( 1.0 - smoothstep( 0.10, 0.16, length( fract( vUv * vec2( 26.0, 34.0 ) ) - 0.3 - 0.4 * hash( cell + 3.0 ) ) ) ) * ( 1.0 - vUv.y ) * 0.35;
      gl_FragColor = vec4( mix( seen, vec3( 0.42, 0.40, 0.36 ), film + drop ), 1.0 );
    }`,
};

function hangMirror(mesh) {
  const bounds = new THREE.Box3().setFromObject(mesh);
  const size = bounds.getSize(new THREE.Vector3());
  const side = HANDHELD ? 512 : 1024;
  const glass = new Reflector(new THREE.PlaneGeometry(size.z, size.y), { textureWidth: Math.round((side * size.z) / size.y), textureHeight: side, color: 0xf0f4f2, shader: mirrorGlass, multisample: 4 });
  bounds.getCenter(glass.position);
  glass.rotation.y = -Math.PI / 2;
  mesh.parent.add(glass);
  mesh.visible = false;
  return glass;
}

/** For models nothing measures or takes apart later: frees their shapes from main memory once the graphics card has them. */
function keepOnlyOnCard(model) {
  model.traverse(({ geometry }) => {
    if (!geometry) return;
    geometry.computeBoundingSphere();
    for (const attribute of [...Object.values(geometry.attributes), geometry.index]) {
      attribute?.onUpload(function () {
        this.array = new this.array.constructor(0);
      });
    }
  });
}

function captureProbes(hidden, streetSurfaces, washroomSurfaces, backroomSurfaces) {
  const prefilter = new THREE.PMREMGenerator(renderer);
  const sharpest = HANDHELD ? 512 : 1024;
  const cubes = [
    [PROBE_CUSTOMER, sharpest], [PROBE_STAFF, sharpest], [PROBE_STREET, sharpest / 2], [PROBE_WASHROOM, sharpest], [PROBE_BACKROOM, sharpest / 2],
  ].map(([position, size]) => {
    const target = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const cube = new THREE.CubeCamera(0.05, 100, target);
    cube.position.copy(position);
    scene.add(cube);
    return { cube, target, soft: null };
  });
  hidden.forEach((mesh) => (mesh.visible = false));
  const toneMapping = renderer.toneMapping;
  renderer.toneMapping = THREE.NoToneMapping;
  const bounces = 3;
  for (let bounce = 0; bounce < bounces; bounce++) {
    cubes.forEach(({ cube }) => cube.update(renderer, scene));
    const [customer, staff, outside, washroom, backroom] = cubes.map((probe) => (probe.soft = prefilter.fromCubemap(probe.target.texture, probe.soft)).texture);
    scene.environment = customer;
    probes.staffMap.value = staff;
    probes.streetMap.value = outside;
    probes.washroomMap.value = washroom;
    probes.backroomMap.value = backroom;
    streetSurfaces.forEach((material) => (material.envMap = outside));
    washroomSurfaces.forEach((material) => (material.envMap = washroom));
    backroomSurfaces.forEach((material) => (material.envMap = backroom));
  }
  renderer.toneMapping = toneMapping;
  hidden.forEach((mesh) => (mesh.visible = true));
  probes.customerSharp.value = cubes[0].target.texture;
  probes.staffSharp.value = cubes[1].target.texture;
  probes.washroomSharp.value = cubes[3].target.texture;
  probes.backroomSharp.value = cubes[4].target.texture;
  cubes.forEach(({ cube }) => scene.remove(cube));
  cubes[2].target.dispose();
  prefilter.dispose();
}

const gradeShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }',
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float time;
    varying vec2 vUv;
    void main() {
      vec2 centered = vUv - 0.5;
      float edge = dot( centered, centered );
      vec2 fringe = centered * edge * 0.0035;
      vec3 color = vec3( texture2D( tDiffuse, vUv + fringe ).r, texture2D( tDiffuse, vUv ).g, texture2D( tDiffuse, vUv - fringe ).b );
      float luma = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
      color = mix( vec3( luma ), color, 1.22 );
      color = mix( color, color * color * ( 3.0 - 2.0 * color ), 0.32 );
      color *= 1.0 - edge * 0.42;
      float grain = fract( sin( dot( gl_FragCoord.xy + fract( time ) * 91.7, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5;
      color += grain * 0.005 * ( 1.0 - luma * 0.6 );
      gl_FragColor = vec4( color, 1.0 );
    }`,
};

const view = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(1, 1) });
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType }));
const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.022, 0.6, 1.6);
const grade = new ShaderPass(gradeShader);
composer.addPass(new TexturePass(view.texture));
composer.addPass(bloom);
composer.addPass(new OutputPass());
composer.addPass(grade);

const mirror = new FloorMirror();

const SHARPEST = Math.min(devicePixelRatio, 1.5);
const COARSEST = Math.min(devicePixelRatio, 0.9);
let ratio = SHARPEST;

function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 1 ? 78 : 64;
  camera.updateProjectionMatrix();
  for (const target of [renderer, composer]) {
    target.setPixelRatio(ratio);
    target.setSize(innerWidth, innerHeight);
  }
  view.setSize(Math.round(innerWidth * ratio), Math.round(innerHeight * ratio));
  bloom.setSize((innerWidth * ratio) / 2, (innerHeight * ratio) / 2);
  mirror.resize(innerWidth * ratio, innerHeight * ratio);
}

const pacing = { frames: 0, since: 0, calm: 0, ceiling: SHARPEST };

function adaptResolution(now) {
  pacing.frames++;
  const elapsed = now - pacing.since;
  if (elapsed < 1500) return;
  const fps = (pacing.frames * 1000) / elapsed;
  pacing.frames = 0;
  pacing.since = now;
  if (elapsed > 3000 || now < 6000) return;
  const struggling = fps < 48;
  pacing.calm = struggling ? 0 : pacing.calm + 1;
  if (struggling) pacing.ceiling = Math.max(COARSEST, ratio - 0.1);
  const wanted = struggling || (pacing.calm >= 3 && ratio < pacing.ceiling) ? THREE.MathUtils.clamp(ratio + (struggling ? -0.15 : 0.1), COARSEST, pacing.ceiling) : ratio;
  if (wanted !== ratio) {
    ratio = wanted;
    pacing.calm = 0;
    resize();
  }
}
addEventListener('resize', resize);
resize();

const assets = await loadShop();
scene.add(assets.shop);
assets.shop.updateMatrixWorld(true);
const dressed = dressShop(assets);
scene.add(assets.street);
assets.street.updateMatrixWorld(true);
const street = dressStreet(assets);
dressed.unmirrored.push(...street.small);
scene.add(assets.washroom);
assets.washroom.updateMatrixWorld(true);
scene.add(assets.backroom);
assets.backroom.updateMatrixWorld(true);
const washroomParts = dressSideRoom({ room: assets.washroom, lightmap: assets.lightmaps.wc, bare: assets.bare.wc, setting: 'washroom', shop: assets.shop });
const backroomParts = dressSideRoom({ room: assets.backroom, lightmap: assets.lightmaps.back, bare: assets.bare.back, setting: 'backroom', shop: assets.shop });
if (HANDHELD) keepOnlyOnCard(assets.street);
captureProbes([...dressed.glass, ...dressed.spits.map(({ mesh }) => mesh)], street.surfaces, washroomParts.surfaces, backroomParts.surfaces);
volume.washroomLight.value.setFromVector3(lightNear(washroomParts.fixtures, PROBE_WASHROOM, 1.5));
volume.backroomLight.value.setFromVector3(lightNear(backroomParts.fixtures, PROBE_BACKROOM, 1.5));
dressed.unmirrored.push(hangMirror(washroomParts.mirror));

const ambience = new Ambience();
for (const gesture of ['pointerdown', 'keydown']) addEventListener(gesture, () => ambience.start(), { once: true });
const player = new Player(camera, assets.colliders, (running) => ambience.step(running));

const surfaces = dressed.spits.map(({ surface }) => surface);
const spitMeat = dressed.spits[0].mesh.material;
const { material: vegetables } = dressed.small.find(({ material }) => material.name === 'veg');
const slicer = new Slicer({
  scene,
  camera,
  surfaces,
  ambience,
  model: assets.slicer,
  flakes: new Flakes(scene, { ...assets.cutMeat, crust: spitMeat.map, crustRelief: spitMeat.normalMap }, saladShapes(vegetables.map)),
  environment: probes.staffMap.value,
});
const solids = new Solids([assets.shop, assets.washroom, assets.backroom], dressed.spits);
const physics = new Physics({ solids, player, ambience });
const washroom = new Washroom({ scene, model: assets.washroom, shapes: assets.shapes, ambience, player, fixtures: washroomParts.fixtures, renderer });
const backroom = new Backroom({ scene, model: assets.backroom, player, ambience });
const fridges = new Fridges({ scene, shop: assets.shop, player, ambience });
const clocks = [new Clock(assets.shop, 'clock', ambience), new Clock(assets.backroom, 'back', ambience)];
const rightHandBusy = () => slicer.held || kitchen.knife.held || extinguisher.held || tongs.held;
const kitchen = new Kitchen({ scene, camera, model: assets.bread, ovenParts: { door: assets.shop.getObjectByName('ovendoor'), glass: assets.shop.getObjectByName('ovenglass'), elements: dressed.elements }, solids, physics, ambience, rightHandBusy, handTaken: () => drinks.hand || props.hand });
const sink = new KitchenSink({ scene, shop: assets.shop, ambience });
const droplets = new Droplets(scene);
const drinks = new Drinks({ scene, camera, shop: assets.shop, fridges, solids, physics, ambience, droplets, steam: kitchen.steam, rightHandBusy, handTaken: () => kitchen.hand || props.hand });
const props = new Props({
  scene, camera, solids, physics, rightHandBusy, handTaken: () => kitchen.hand || drinks.hand || tongs.clump.length,
  emptyRightHand: () => putBack(...tools),
  rooms: [['shop', assets.shop], ['washroom', assets.washroom], ['backroom', assets.backroom]].map(([name, model]) => ({ name, model, manifest: assets.loose[name] })),
});

const swinging = [washroom.door, backroom.door, ...fridges.doors].map(({ leaf }) => ({ node: leaf, bounds: new THREE.Box3().setFromObject(leaf), offset: new THREE.Vector3() }));
const turning = dressed.spits.map(({ mesh }) => ({ node: mesh, bounds: new THREE.Box3().setFromBufferAttribute(mesh.geometry.getAttribute('position')).expandByScalar(0.01), offset: mesh.position.clone() }));
const extinguisher = new Extinguisher({ scene, camera, renderer, view, model: assets.extinguisher, ambience, movers: [...swinging, ...turning], kitchen, panes: fridges.panes });

const fryer = new Fryer({ shop: assets.shop, smallProps: dressed.small, camera, ambience, steam: kitchen.steam, droplets });
const pastimes = new Pastimes({ scene, shop: assets.shop, backroom: assets.backroom, solids, ambience });
const salad = new Salad({ scene, shop: assets.shop, flakes: slicer.flakes });
const scraps = new Scraps({ flakes: slicer.flakes, salad, surfaces, solids, physics, kitchen, sink, ambience, pools: [...washroom.pools, ...fryer.pools] });
const tongs = new Tongs({ scene, camera, slicer, scraps, salad, solids, physics, ambience });
const smallProp = { get hand() { return props.small; }, handOver: () => props.handOver() };
const bin = new Bin({ scene, ambience, physics, hands: [tongs, kitchen, drinks, smallProp] });
tongs.bin = bin;
const putBack = (...tools) => tools.forEach((tool) => tool.held && tool.toggle());
const tools = [slicer, kitchen.knife, extinguisher, tongs];
for (const tool of tools) tool.onTake = () => putBack(...tools.filter((other) => other !== tool));
const looseTools = [
  { tool: slicer, node: slicer.tool, mass: 0.9, sound: 'clink' },
  { tool: kitchen.knife, node: kitchen.knife.mesh, mass: 0.2, sound: 'clink' },
  { tool: extinguisher, node: extinguisher.body, mass: 5, sound: 'thud', stands: true },
  { tool: tongs, node: tongs.body, mass: 0.2, sound: 'clink' },
].map((each) => new LooseTool({ ...each, physics, solids, clear: () => !tongs.clump.length && !(props.hand?.kind.radius > 0.17) }));
const thrower = new Thrower({ camera, solids, physics, kitchen, drinks, props, tongs, tools, ambience });
const shadows = new Shadows(scene, physics);
dressed.unmirrored.push(shadows.mesh, kitchen.batch.mesh, kitchen.batch.shadows, kitchen.steam.mesh, kitchen.knife.crumbs, extinguisher.cloud, sink.basin, droplets.mesh, slicer.flakes.shadows, ...salad.meshes);
const controls = new Controls({
  places: [washroom, backroom, fridges, sink, drinks, bin, fryer, pastimes, props, thrower, ...looseTools],
  thrower,
  kitchen,
  drinks,
  tools,
  extinguisher,
  tongs,
  element: renderer.domElement,
  player,
  slicer,
  pad: document.querySelector('#pad'),
  reticle: document.querySelector('#reticle'),
  keys: { act: document.querySelector('#act'), throw: document.querySelector('#fling') },
  buttons: document.querySelector('#hands'),
});

function filmShop(eye, target) {
  assets.shop.visible = true;
  mirror.render(renderer, scene, eye, dressed.unmirrored);
  renderer.setRenderTarget(target);
  renderer.render(scene, eye);
  renderer.setRenderTarget(null);
}

const burnerGlow = dressed.burners.map((material) => material.emissiveIntensity);
const lampGlow = street.lampGlow?.emissiveIntensity;

function flicker(time) {
  const unsettled = Math.sin(time * 0.37) > 0.82;
  return unsettled && Math.sin(time * 41) * Math.sin(time * 17.3) > 0.1 ? 0.35 : 1;
}

function gatherSolids() {
  if (solids.ready) return;
  solids.gather();
  if (solids.ready) physics.build({ spits: surfaces, pools: scraps.pools, doors: [washroom.door, backroom.door, ...fridges.doors, { hinge: kitchen.oven.hinge, box: kitchen.oven.doorBox }] });
}

const timer = new THREE.Timer();

function frame(now) {
  adaptResolution(now);
  timer.update(now);
  const dt = THREE.MathUtils.clamp(timer.getDelta(), 0, 0.1);
  const time = timer.getElapsed();
  player.update(dt);
  ambience.follow(camera);
  for (const { mesh, speed } of dressed.spits) mesh.rotation.y += speed * dt;
  const hovered = controls.update();
  slicer.update(dt, time, hovered);
  kitchen.update(dt, time, hovered);
  extinguisher.update(dt, time, hovered);
  washroom.update(dt, time);
  backroom.update(dt, time);
  fridges.update(dt);
  sink.update(dt, time);
  drinks.update(dt, time, hovered);
  bin.update(dt, hovered);
  tongs.update(dt, time, hovered);
  scraps.update(dt, time);
  props.update(dt, time, hovered);
  thrower.update(dt);
  gatherSolids();
  physics.update(dt);
  shadows.update();
  clocks.forEach((clock) => clock.update(camera.position));
  fryer.update(dt, time);
  pastimes.update(dt);
  droplets.update(dt);
  backroom.film(renderer, dt, filmShop);
  const shopVisible = !washroom.sealed && !backroom.sealed;
  assets.shop.visible = assets.street.visible = shopVisible;
  dressed.burners.forEach((material, i) => (material.emissiveIntensity = burnerGlow[i] * (1 + 0.025 * Math.sin(time * 7.3) * Math.sin(time * 3.1))));
  if (street.lampGlow) street.lampGlow.emissiveIntensity = lampGlow * flicker(time);
  if (pastimes.tv.on) dressed.broadcast?.update(time);
  grade.uniforms.time.value = time;
  if (shopVisible) mirror.render(renderer, scene, camera, dressed.unmirrored);
  seeThrough(camera);
  renderer.setRenderTarget(view);
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  extinguisher.afterDrawing(dt);
  composer.render();
}

if (import.meta.env.DEV) window.shop = { renderer, scene, camera, player, bloom, frame, dressed, slicer, controls, washroom, backroom, fridges, extinguisher, clocks, fryer, kitchen, sink, drinks, bin, solids, tongs, salad, scraps, droplets, pastimes, physics, props, thrower, shadows, looseTools };

if (HANDHELD) renderer.domElement.addEventListener('webglcontextrestored', () => location.reload());
renderer.setAnimationLoop(frame);
renderer.domElement.classList.add('ready');
splash.leave();
