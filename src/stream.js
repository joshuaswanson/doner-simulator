import * as THREE from 'three';

const LETTING_GO = 7;

const streamShader = {
  vertexShader: /* glsl */ `
    uniform float time;
    uniform float head;
    uniform float tail;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    varying float vFall;
    void main() {
      vFall = uv.y;
      float slim = mix( 1.0, 0.66, sqrt( vFall ) );
      float wobble = 1.0 + 0.05 * vFall * sin( vFall * 30.0 - time * 34.0 ) + 0.06 * sin( uv.x * 12.566 + vFall * 14.0 - time * 9.0 );
      vec3 p = position;
      p.xz *= slim * wobble;
      p.x += 0.0012 * vFall * sin( time * 11.0 );
      vNormalWorld = normal;
      vec4 world = modelMatrix * vec4( p, 1.0 );
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: /* glsl */ `
    uniform float time;
    uniform float head;
    uniform float tail;
    uniform vec3 light;
    uniform samplerCube surroundings;
    varying vec3 vNormalWorld;
    varying vec3 vWorld;
    varying float vFall;
    void main() {
      if ( vFall > head || vFall < tail ) discard;
      vec3 view = normalize( vWorld - cameraPosition );
      vec3 normal = normalize( normalize( vNormalWorld ) + vec3( 0.0, 0.22 * vFall * sin( vFall * 30.0 - time * 34.0 ) + 0.08 * sin( vFall * 71.0 - time * 60.0 ), 0.0 ) );
      float facing = abs( dot( view, normal ) );
      float fresnel = 0.03 + 0.97 * pow( 1.0 - facing, 4.0 );
      vec3 through = textureCube( surroundings, refract( view, normal, 0.75 ) ).rgb;
      vec3 mirrored = min( textureCube( surroundings, reflect( view, normal ) ).rgb, vec3( 12.0 ) );
      vec3 colour = mix( mix( through, light * 0.75, 0.35 ), mirrored, fresnel );
      gl_FragColor = vec4( colour, mix( 0.50, 0.95, 1.0 - facing * facing ) );
    }`,
};

/** A jet of water from a spout: its front falls when the tap opens and its tail follows when it shuts. */
export class Stream {
  constructor({ nozzle, fall, radius, light, surroundings, time }) {
    const geometry = new THREE.CylinderGeometry(radius, radius, fall, 18, 48, true).translate(0, -fall / 2, 0);
    const uv = geometry.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
    this.head = { value: 0 };
    this.tail = { value: 1 };
    this.mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      ...streamShader, transparent: true, depthWrite: false,
      uniforms: { time, head: this.head, tail: this.tail, light: { value: light }, surroundings },
    }));
    this.mesh.position.copy(nozzle);
    this.mesh.visible = false;
    this.running = false;
  }

  toggle() {
    this.running = !this.running;
    if (this.running) this.head.value = this.tail.value = 0;
  }

  get landing() {
    return this.head.value >= 1 && this.tail.value < 1;
  }

  update(dt) {
    const { head, tail } = this;
    if (this.running) head.value = Math.min(1, head.value + dt * LETTING_GO);
    else tail.value = Math.min(1, tail.value + dt * LETTING_GO);
    this.mesh.visible = tail.value < 1 && head.value > 0;
  }
}
