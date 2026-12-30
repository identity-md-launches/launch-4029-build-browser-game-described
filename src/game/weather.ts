// The weather over the blackout: rain that streaks past as he falls, spray off the
// roofs, mist lying in the streets, and a storm that comes nearer as the night goes
// on. The rain and the mist are each worked out on the graphics card.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { City } from './city';
import type { Particles } from './particles';

const RAIN_VERTEX = `
attribute vec4 aSeed;
uniform float uTime;
uniform vec3 uEye;
uniform vec3 uFall;
uniform vec3 uWay;
uniform float uStretch;
varying float vShow;
varying vec2 vAt;
const vec3 BOX = vec3(34.0, 26.0, 34.0);
void main() {
  vec3 spot = aSeed.xyz * BOX + uFall * uTime * (0.85 + aSeed.w * 0.3);
  vec3 at = mod(spot - uEye, BOX) - BOX * 0.5 + uEye;
  vec3 toEye = at - uEye;
  vec3 side = normalize(cross(uWay, toEye) + vec3(0.0001));
  float far = length(toEye);
  float wide = 0.006 + far * 0.0009;
  at += uWay * (position.y - 0.5) * (0.45 + aSeed.w * 0.4) * uStretch + side * position.x * wide;
  vShow = smoothstep(17.0, 6.0, far) * smoothstep(0.8, 2.6, far);
  vAt = position.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
}`;
const RAIN_FRAGMENT = `
uniform vec3 uTint;
uniform float uLevel;
varying float vShow;
varying vec2 vAt;
void main() {
  float a = (1.0 - abs(vAt.x)) * smoothstep(0.0, 0.5, vAt.y) * vShow * uLevel;
  gl_FragColor = vec4(uTint * a, 1.0);
  #include <colorspace_fragment>
}`;

const MIST_VERTEX = `
varying vec3 vWorld;
void main() {
  vec4 at = modelMatrix * vec4(position, 1.0);
  vWorld = at.xyz;
  gl_Position = projectionMatrix * viewMatrix * at;
}`;
const MIST_FRAGMENT = `
uniform float uTime;
uniform vec3 uCold;
uniform vec3 uEye;
uniform float uLevel;
varying vec3 vWorld;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 q = vWorld.xz * 0.021 + vec2(uTime * 0.014, uTime * 0.008) + vWorld.y * 0.37;
  float n = noise(q) * 0.55 + noise(q * 2.3 + 4.0) * 0.3 + noise(q * 5.1 - uTime * 0.02) * 0.15;
  float far = length(vWorld - uEye);
  float a = smoothstep(0.36, 0.78, n) * uLevel;
  a *= smoothstep(1.0, 9.0, abs(uEye.y - vWorld.y)) * smoothstep(330.0, 120.0, far);
  gl_FragColor = vec4(uCold * (0.7 + n * 0.7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const COUNT: Record<Kit['quality'], number> = { low: 500, medium: 1400, high: 2400 };
const LAYERS = [10, 18.5, 27];
const SHEETS: Record<Kit['quality'], number> = { low: 1, medium: 2, high: 3 };

export class Weather {
  /** 0 to 1: a flash of lightning at this moment. */
  flash = 0;
  /** The way the last bolt stood, as a compass angle. */
  bolt = 0;
  private rain: THREE.Mesh;
  private rainGeometry = new THREE.InstancedBufferGeometry();
  private look = { uTime: { value: 0 }, uEye: { value: new THREE.Vector3() }, uFall: { value: new THREE.Vector3(3.2, -21, 1.6) }, uWay: { value: new THREE.Vector3(0, -1, 0) }, uStretch: { value: 1 }, uTint: { value: new THREE.Color(0.3, 0.38, 0.5) }, uLevel: { value: 0.4 } };
  private mist = { uTime: { value: 0 }, uCold: { value: new THREE.Color(0x24344c) }, uEye: { value: new THREE.Vector3() }, uLevel: { value: 0.6 } };
  private sheets: THREE.Mesh[] = [];
  private was = new THREE.Vector3();
  private drift = new THREE.Vector3();
  private cold = new THREE.Color(0x24344c);
  private warm = new THREE.Color(0x6a4a34);
  private level = 0.5;
  private strikeIn = 7;
  private thunderIn = -1;
  private strength = 1;
  private age = 9;

  constructor(private kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const quad = new THREE.PlaneGeometry(2, 1).translate(0, 0.5, 0);
    this.rainGeometry.index = quad.index;
    this.rainGeometry.setAttribute('position', quad.getAttribute('position'));
    const seeds = new Float32Array(COUNT.high * 4);
    for (let n = 0; n < seeds.length; n += 1) seeds[n] = Math.random();
    this.rainGeometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4));
    this.rain = new THREE.Mesh(this.rainGeometry, new THREE.ShaderMaterial({ uniforms: this.look, vertexShader: RAIN_VERTEX, fragmentShader: RAIN_FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.rain.frustumCulled = false;
    this.rain.renderOrder = 12;
    scene.add(this.rain);
    const material = new THREE.ShaderMaterial({ uniforms: this.mist, vertexShader: MIST_VERTEX, fragmentShader: MIST_FRAGMENT, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    for (const y of LAYERS) {
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(680, 680).rotateX(-Math.PI / 2), material);
      sheet.position.y = y;
      sheet.renderOrder = 3;
      scene.add(sheet);
      this.sheets.push(sheet);
    }
  }

  /** `storm` 0 to 1 is how hard it blows, `glow` how much of the city is lit. Calls `thunder` when a strike is heard. */
  update(dt: number, time: number, eye: THREE.Vector3, storm: number, glow: number, thunder: (level: number) => void): void {
    const quality = this.kit.quality;
    this.level += (0.35 + storm * 0.65 - this.level) * Math.min(1, dt * 0.5);
    this.rainGeometry.instanceCount = COUNT[quality];
    this.look.uTime.value = time;
    this.look.uEye.value.copy(eye);
    this.look.uLevel.value = this.level * 0.8 + this.flash * 0.8;
    // The streaks lean by how fast the eye moves through them. A cut in the view is not a movement.
    this.drift.copy(eye).sub(this.was).multiplyScalar(1 / Math.max(0.008, dt));
    this.was.copy(eye);
    if (this.drift.lengthSq() > 3600) this.drift.set(0, 0, 0);
    const way = this.look.uWay.value;
    this.drift.multiplyScalar(-0.75).add(this.look.uFall.value);
    way.lerp(this.drift, Math.min(1, dt * 9 + (way.lengthSq() < 2 ? 1 : 0)));
    this.look.uStretch.value = Math.min(2, Math.max(0.7, way.length() / 21));
    this.drift.copy(way).normalize();
    way.copy(this.drift);

    this.mist.uTime.value = time;
    this.mist.uEye.value.copy(eye);
    this.mist.uLevel.value = 0.4 + storm * 0.12;
    this.mist.uCold.value.copy(this.cold).lerp(this.warm, glow).multiplyScalar(1 + this.flash * 1.5);
    this.sheets.forEach((sheet, n) => { sheet.visible = n < SHEETS[quality]; });

    // Drops breaking on the roof round him.
    const due = dt * this.level * (quality === 'low' ? 20 : 70);
    for (let n = 0; n < Math.floor(due) + (Math.random() < due % 1 ? 1 : 0); n += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.5 + Math.random() * 11;
      const x = eye.x + Math.cos(a) * r;
      const z = eye.z + Math.sin(a) * r;
      const y = this.city.ground(x, z, eye.y);
      if (eye.y - y > 12) continue;
      this.particles.emit({ x, y: y + 0.05, z, vx: (Math.random() - 0.5) * 0.9, vy: 1.1 + Math.random(), vz: (Math.random() - 0.5) * 0.9, life: 0.22, size: 0.06, r: 0.3, g: 0.38, b: 0.5, lift: -9 });
    }

    // Lightning, then the sound of it.
    this.strikeIn -= dt;
    this.age += dt;
    if (this.strikeIn <= 0) {
      this.strikeIn = 13 + Math.random() * 16 - storm * 7;
      this.strength = 0.5 + Math.random() * 0.5;
      this.bolt = Math.random() * Math.PI * 2;
      this.age = 0;
      this.thunderIn = 0.5 + (1 - this.strength) * 3;
    }
    const pulse = Math.max(0, 1 - this.age * 7) + Math.max(0, 1 - Math.abs(this.age - 0.24) * 8) * 0.7;
    this.flash = this.kit.reducedMotion ? 0 : pulse * this.strength;
    if (this.thunderIn > 0) { this.thunderIn -= dt; if (this.thunderIn <= 0) thunder(this.strength); }
  }
}
