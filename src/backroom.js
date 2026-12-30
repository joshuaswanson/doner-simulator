import * as THREE from 'three';
import { SwingDoor } from './door.js';
import { probes } from './materials.js';

const DOORWAY = -0.06;
const FEED = { width: 400, height: 300, every: 1 / 7 };
const CAMERA_AT = new THREE.Vector3(0.245, 2.545, -6.965);
const CAMERA_AIM = new THREE.Vector3(2.5, 0.75, -3.6);

const tube = {
  vertexShader: 'varying vec2 vUv; varying vec3 vWorld; varying vec3 vFacing; void main() { vUv = uv; vec4 world = modelMatrix * vec4( position, 1.0 ); vWorld = world.xyz; vFacing = normal; gl_Position = projectionMatrix * viewMatrix * world; }',
  fragmentShader: /* glsl */ `
    uniform sampler2D feed;
    uniform sampler2D caption;
    uniform samplerCube surroundings;
    uniform float time;
    uniform float power;
    varying vec2 vUv;
    varying vec3 vWorld;
    varying vec3 vFacing;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    void main() {
      vec2 off = vec2( vUv.x - 0.5, 0.5 - vUv.y );
      vec2 at = 0.5 + off * ( 0.97 + 0.10 * dot( off, off ) );
      at.x += 0.0022 * ( hash( vec2( floor( at.y * 240.0 ), floor( time * 24.0 ) ) ) - 0.5 );
      at.y = 0.5 + ( at.y - 0.5 ) / mix( 0.006, 1.0, power );
      float seen = 0.0;
      for ( int i = - 1; i <= 1; i ++ ) seen += dot( texture2D( feed, at + vec2( float( i ) * 0.0022, 0.0 ) ).rgb, vec3( 0.25, 0.60, 0.15 ) ) / 3.0;
      seen = pow( 1.0 - exp( - seen * 2.6 ), 0.85 );
      seen = mix( seen, 1.0, texture2D( caption, at ).r );
      seen += ( hash( gl_FragCoord.xy + fract( time ) * 71.0 ) - 0.5 ) * 0.07 + 0.05 * smoothstep( 0.93, 1.0, sin( at.y * 5.0 - time * 1.1 ) );
      float fine = clamp( 1.4 - fwidth( at.y * 240.0 ) * 2.2, 0.0, 1.0 );
      seen *= 0.80 + 0.20 * fine * sin( at.y * 240.0 * 6.2832 );
      float inside = step( max( abs( at.x - 0.5 ), abs( at.y - 0.5 ) ), 0.5 ) * smoothstep( 0.0, 0.03, power );
      float corner = 1.0 - smoothstep( 0.86, 1.0, pow( pow( abs( off.x * 2.0 ), 8.0 ) + pow( abs( off.y * 2.0 ), 8.0 ), 0.125 ) );
      vec3 glow = vec3( 0.80, 0.98, 1.0 ) * max( seen, 0.0 ) * inside * mix( 3.0, 0.95, power );
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 facing = normalize( vFacing );
      float fresnel = 0.05 + 0.6 * pow( 1.0 - abs( dot( view, facing ) ), 4.0 );
      gl_FragColor = vec4( ( vec3( 0.010, 0.013, 0.012 ) + glow ) * corner + textureCube( surroundings, reflect( view, facing ) ).rgb * fresnel, 1.0 );
    }`,
};

function pickBox(low, high) {
  const box = new THREE.Mesh(new THREE.BoxGeometry(high[0] - low[0], high[1] - low[1], high[2] - low[2]));
  box.position.set((low[0] + high[0]) / 2, (low[1] + high[1]) / 2, (low[2] + high[2]) / 2);
  box.updateMatrixWorld();
  return box;
}

/** The room behind the door marked private, and the old television wired to the camera in the shop. */
export class Backroom {
  constructor({ scene, model, player, ambience }) {
    Object.assign(this, { scene, model, player, ambience });
    this.door = new SwingDoor({
      scene, player, leaves: [model.getObjectByName('backdoor')], hinge: [-0.03, -6.55], closed: new THREE.Vector3(0, 0, 1), turn: -1, width: 0.72, angle: 1.57,
      sounds: { move: (at, open) => ambience.door(at, open), shut: (at) => ambience.latch(at) },
    });
    this.caster = new THREE.Raycaster();
    this.targets = [
      { box: this.door.box, act: () => this.door.toggle(), reach: 2.0, swings: true },
      { box: pickBox([-0.11, 0, -5.80], [-0.02, 2.9, 0]) },
      { box: pickBox([-0.11, 0, -7.40], [-0.02, 2.9, -6.58]) },
      { box: pickBox([-0.11, 2.04, -6.60], [-0.02, 2.9, -5.78]) },
      { box: pickBox([-2.90, 0.75, -4.55], [-2.32, 1.20, -4.05]), act: () => this.switchScreen(), reach: 1.9 },
    ];
    this.feed = new THREE.WebGLRenderTarget(FEED.width, FEED.height, { type: THREE.HalfFloatType });
    this.eye = new THREE.PerspectiveCamera(74, FEED.width / FEED.height, 0.16, 40);
    this.eye.position.copy(CAMERA_AT);
    this.eye.lookAt(CAMERA_AIM);
    this.eye.updateMatrixWorld();
    this.canvas = Object.assign(document.createElement('canvas'), { width: FEED.width, height: FEED.height });
    this.caption = new THREE.CanvasTexture(this.canvas);
    this.screen = new THREE.ShaderMaterial({
      ...tube, uniforms: { feed: { value: this.feed.texture }, caption: { value: this.caption }, surroundings: probes.backroomSharp, time: { value: 0 }, power: { value: 1 } },
    });
    this.glass = model.getObjectByName('backscreen');
    this.glass.traverse((node) => node.isMesh && (node.material = this.screen));
    this.on = true;
    this.waited = Infinity;
  }

  get inside() {
    return this.player.position.x < DOORWAY;
  }

  get sealed() {
    return this.inside && this.door.shut;
  }

  switchScreen() {
    this.on = !this.on;
    this.ambience.clack();
  }

  under(ray) {
    this.caster.ray.copy(ray);
    let nearest = null;
    for (const target of this.targets) {
      const hit = this.caster.intersectObject(target.box)[0];
      if (hit && (!nearest || hit.distance < nearest.distance)) nearest = { distance: hit.distance, act: hit.distance < target.reach ? target.act : null, swings: target.swings };
    }
    return nearest;
  }

  stamp() {
    const now = new Date();
    if (now.getSeconds() === this.stamped) return;
    this.stamped = now.getSeconds();
    const pen = this.canvas.getContext('2d');
    pen.fillStyle = '#000';
    pen.fillRect(0, 0, FEED.width, FEED.height);
    pen.fillStyle = '#fff';
    pen.font = '17px monospace';
    pen.fillText('KAM 1', 26, 40);
    pen.fillText(now.toLocaleString('de-DE'), 26, FEED.height - 26);
    this.caption.needsUpdate = true;
  }

  /** Films the shop a few times a second while its screen can be seen. */
  film(renderer, dt, draw) {
    this.waited += dt;
    if (!this.model.visible || !this.on || this.waited < FEED.every) return;
    this.waited = 0;
    this.stamp();
    this.glass.visible = false;
    draw(this.eye, this.feed);
    this.glass.visible = true;
  }

  update(dt, time) {
    this.door.update(dt);
    this.model.visible = this.inside || !this.door.shut;
    const { power } = this.screen.uniforms;
    power.value = THREE.MathUtils.lerp(power.value, this.on ? 1 : 0, 1 - Math.exp(-(this.on ? 7 : 16) * dt));
    this.screen.uniforms.time.value = time % 600;
  }
}
