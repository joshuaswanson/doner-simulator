import * as THREE from 'three';

const PUFFS = 90;

const shader = {
  vertexShader: /* glsl */ `
    attribute vec4 puff;
    varying vec2 vAt;
    varying float vAge;
    varying float vSmoke;
    varying float vSeed;
    void main() {
      vAt = position.xy;
      vAge = puff.x; vSmoke = puff.y; vSeed = puff.z;
      vec4 centre = viewMatrix * vec4( instanceMatrix[ 3 ].xyz, 1.0 );
      centre.xy += position.xy * puff.w;
      gl_Position = projectionMatrix * centre;
    }`,
  fragmentShader: /* glsl */ `
    varying vec2 vAt;
    varying float vAge;
    varying float vSmoke;
    varying float vSeed;
    float hash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
    float cloud( vec2 p ) { vec2 c = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
      return mix( mix( hash( c ), hash( c + vec2( 1, 0 ) ), f.x ), mix( hash( c + vec2( 0, 1 ) ), hash( c + vec2( 1, 1 ) ), f.x ), f.y ); }
    void main() {
      vec2 p = vAt * 1.7 + vSeed * 40.0;
      float wisp = cloud( p + vec2( 0.0, - vAge * 1.6 ) ) * 0.55 + cloud( p * 2.3 + vAge ) * 0.30 + cloud( p * 4.9 ) * 0.15;
      float body = 1.0 - smoothstep( 0.25, 1.0, length( vAt ) );
      float fade = smoothstep( 0.0, 0.16, vAge ) * ( 1.0 - smoothstep( 0.35, 1.0, vAge ) );
      float alpha = body * fade * smoothstep( 0.30, 0.75, wisp ) * mix( 0.17, 0.42, vSmoke );
      gl_FragColor = vec4( mix( vec3( 0.50, 0.46, 0.42 ), vec3( 0.13, 0.12, 0.115 ), vSmoke ), alpha );
    }`,
};

/** Wisps of steam, darkening to smoke, that rise and curl away from wherever they are released. */
export class Steam {
  constructor(scene) {
    const plane = new THREE.PlaneGeometry(2, 2);
    this.puff = new THREE.InstancedBufferAttribute(new Float32Array(PUFFS * 4), 4).setUsage(THREE.DynamicDrawUsage);
    plane.setAttribute('puff', this.puff);
    this.mesh = new THREE.InstancedMesh(plane, new THREE.ShaderMaterial({ ...shader, transparent: true, depthWrite: false }), PUFFS);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    scene.add(this.mesh);
    this.puffs = Array.from({ length: PUFFS }, () => ({ age: 1, life: 1, position: new THREE.Vector3(), velocity: new THREE.Vector3(), smoke: 0, size: 0, seed: 0 }));
    this.next = 0;
    this.matrix = new THREE.Matrix4();
  }

  release(position, smoke = 0, size = 0.03) {
    const puff = this.puffs[this.next];
    this.next = (this.next + 1) % PUFFS;
    puff.position.copy(position);
    puff.velocity.set((Math.random() - 0.35) * 0.05, 0.10 + Math.random() * 0.08, (Math.random() - 0.5) * 0.05);
    Object.assign(puff, { age: 0, life: 1.5 + Math.random() * 1.3 + smoke, smoke, size, seed: Math.random() });
  }

  update(dt, time) {
    this.puffs.forEach((puff, i) => {
      puff.age = Math.min(1, puff.age + dt / puff.life);
      const alive = puff.age < 1;
      if (alive) {
        puff.velocity.x += Math.sin(time * 1.7 + puff.seed * 9 + puff.position.y * 7) * 0.05 * dt;
        puff.position.addScaledVector(puff.velocity, dt);
      }
      this.puff.setXYZW(i, puff.age, puff.smoke, puff.seed, alive ? puff.size * (1 + puff.age * 2.6) : 0);
      this.mesh.setMatrixAt(i, this.matrix.makeTranslation(puff.position));
    });
    this.puff.needsUpdate = this.mesh.instanceMatrix.needsUpdate = true;
  }
}
