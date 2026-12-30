// The Calliope: Professor Folly's carnival airship, which drains the city. It circles dark until enough of
// the city is lit, then hunts for him with a searchlight. When the last district
// comes back it moors over the signal and lets down three jammers. Break them
// and it limps off burning.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { City } from './city';
import type { Quarry } from './drones';
import type { Prey } from './foes';
import type { Particles } from './particles';
import { glowTexture, grainMaps, makeRng } from './textures';

export type ShipState = 'circle' | 'search' | 'moor' | 'jam' | 'flee' | 'gone';

export interface Jammer extends Quarry { hp: number; angle: number; flash: number; drop: number }

export interface ShipEvents {
  /** The searchlight has held him long enough. */
  caught(): void;
  /** It has moored and the jammers are down. */
  moored(): void;
}

const LAMP_WIDE = 6.5;
const HOLD_HIGH = 31;

// Bright through its middle and gone at its edges, like dust in a beam, and thin where the camera is inside it.
const BEAM_VERTEX = `
varying vec3 vNormalAt;
varying vec3 vView;
varying float vAlong;
void main() {
  vec4 at = modelViewMatrix * vec4(position, 1.0);
  vNormalAt = normalMatrix * normal;
  vView = at.xyz;
  vAlong = position.z;
  gl_Position = projectionMatrix * at;
}`;
const BEAM_FRAGMENT = `
uniform vec3 uColor;
uniform float uPower;
varying vec3 vNormalAt;
varying vec3 vView;
varying float vAlong;
void main() {
  float facing = abs(dot(normalize(vNormalAt), normalize(vView)));
  float soft = smoothstep(0.0, 0.75, facing);
  float near = smoothstep(3.0, 34.0, length(vView));
  gl_FragColor = vec4(uColor * uPower * soft * soft * near * mix(1.0, 0.3, vAlong), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function envelopeMap(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 512);
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  ctx.fillStyle = '#2a2238';
  ctx.fillRect(0, 0, 512, 512);
  // Big-top stripes at both ends, and a scalloped cream valance round the middle.
  for (let k = 0; k < 16; k += 1) { ctx.fillStyle = k % 2 ? '#e6d3b4' : '#a8264e'; ctx.fillRect(k * 32, 0, 32, 120); ctx.fillRect(k * 32, 372, 32, 140); }
  ctx.fillStyle = '#e6d3b4';
  ctx.fillRect(0, 236, 512, 26);
  for (let k = 0; k < 16; k += 1) { ctx.beginPath(); ctx.arc(k * 32 + 16, 262, 16, 0, Math.PI * 2); ctx.fill(); }
  const rand = makeRng(88);
  for (let n = 0; n < 900; n += 1) {
    ctx.fillStyle = `rgba(${rand() < 0.5 ? '0, 0, 0' : '160, 170, 190'}, ${(rand() * 0.09).toFixed(3)})`;
    ctx.fillRect(rand() * 512, rand() * 512, 2 + rand() * 40, 1 + rand() * 6);
  }
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.lineWidth = 3;
  for (let k = 0; k <= 16; k += 1) { ctx.beginPath(); ctx.moveTo(k * 32, 0); ctx.lineTo(k * 32, 512); ctx.stroke(); }
  for (let k = 0; k <= 12; k += 1) { ctx.beginPath(); ctx.moveTo(0, k * 43); ctx.lineTo(512, k * 43); ctx.stroke(); }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.anisotropy = 4;
  return map;
}

export class Airship {
  state: ShipState = 'circle';
  readonly at = new THREE.Vector3();
  readonly jammers: Jammer[] = [];
  /** 0 to 1: how nearly the searchlight has him. */
  exposure = 0;
  /** Seconds the lamp stays on him once it has caught him. */
  locked = 0;
  /** Seconds the lamp is out after a shock. */
  blind = 0;
  private group = new THREE.Group();
  private props: THREE.Mesh[] = [];
  private bulbs: THREE.MeshStandardMaterial[] = [];
  private lamp: THREE.MeshStandardMaterial;
  private beam: THREE.Mesh;
  private beamMaterial: THREE.ShaderMaterial;
  private beamLook = { uColor: { value: new THREE.Color(1, 0.92, 0.78) }, uPower: { value: 0 } };
  private pool: THREE.Mesh;
  private poolMaterial: THREE.MeshBasicMaterial;
  private spotLight: THREE.SpotLight;
  private models: Array<{ group: THREE.Group; core: THREE.MeshStandardMaterial; rings: THREE.Mesh; cable: THREE.Mesh; halo: THREE.Sprite }> = [];
  private spot = new THREE.Vector3();
  private goal = new THREE.Vector3();
  private from = new THREE.Vector3();
  private way = new THREE.Vector3();
  private forward = new THREE.Vector3(0, 0, 1);
  private heading = 0;
  private roll = 0;
  private bright = 0;
  private age = 0;
  private rest = 0;
  private burst = 0;

  constructor(private kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const plate = grainMaps(kit, 'metal', 531);
    const skin = new THREE.MeshStandardMaterial({ map: envelopeMap(kit), bumpMap: plate.bump, bumpScale: 1.4, roughness: 0.55, metalness: 0.2 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x39414c, map: plate.map, bumpMap: plate.bump, bumpScale: 0.8, roughness: 0.5, metalness: 0.65 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xc8893c, map: plate.map, bumpMap: plate.bump, bumpScale: 0.6, roughness: 0.36, metalness: 0.7 });
    const outline: THREE.Vector2[] = [];
    for (let k = 0; k <= 22; k += 1) { const t = k / 22; outline.push(new THREE.Vector2(Math.max(0.02, 6.4 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.78)), 0.62)), -25 + t * 50)); }
    const hull = new THREE.Mesh(new THREE.LatheGeometry(outline, 28).rotateX(Math.PI / 2), skin);
    hull.name = 'airship-hull';
    const fins = mergeGeometries([0, 1, 2, 3].map((k) => new THREE.BoxGeometry(0.35, 6.4, 7).translate(0, 5.4, -20.5).rotateZ((k * Math.PI) / 2 + Math.PI / 4)));
    const gondola = mergeGeometries([new THREE.CapsuleGeometry(1.5, 8, 6, 14).rotateX(Math.PI / 2).translate(0, -7, 3), new THREE.BoxGeometry(12.5, 0.4, 0.9).translate(0, -5.2, -3), new THREE.CylinderGeometry(1.1, 0.8, 1.2, 16).translate(0, -8.6, 5)]);
    const pods = mergeGeometries([-6.6, 6.6].map((x) => new THREE.CapsuleGeometry(0.85, 2.4, 6, 12).rotateX(Math.PI / 2).translate(x, -5.2, -3)));
    this.group.name = 'airship';
    this.group.add(hull, new THREE.Mesh(fins, brass), new THREE.Mesh(gondola, steel), new THREE.Mesh(pods, brass));
    const blade = mergeGeometries([0, 1, 2].map((k) => new THREE.BoxGeometry(0.28, 2.5, 0.08).translate(0, 1.25, 0).rotateZ((k * Math.PI * 2) / 3)));
    for (const x of [-6.6, 6.6]) { const p = new THREE.Mesh(blade, steel); p.position.set(x, -5.2, -5.4); this.group.add(p); this.props.push(p); }
    // A row of cabin windows, so it reads against a dark sky.
    const glass = new THREE.MeshStandardMaterial({ color: 0x20160a, map: plate.map, emissive: 0xffb050, emissiveIntensity: 1.8, roughness: 0.3 });
    this.group.add(new THREE.Mesh(mergeGeometries([-1, 1].flatMap((s) => [0, 1, 2, 3, 4].map((k) => new THREE.BoxGeometry(0.1, 0.7, 0.9).translate(s * 1.5, -6.8, k * 1.6 - 0.2)))), glass));
    this.lamp = new THREE.MeshStandardMaterial({ color: 0x1c1c20, map: plate.map, emissive: 0xfff2d8, emissiveIntensity: 0, roughness: 0.2 });
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.95, 18, 12), this.lamp);
    lens.position.set(0, -9.2, 5);
    this.group.add(lens);
    // Fairground bulbs along the flanks, chasing one another, and a rank of organ pipes at the bow.
    const bulbs = (odd: number): THREE.BufferGeometry => mergeGeometries([-1, 1].flatMap((s) => Array.from({ length: 13 }, (_, k) => k * 2 + odd).map((k) => {
      const t = 0.14 + (k / 26) * 0.72;
      const round = 6.4 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.78)), 0.62) + 0.1;
      return new THREE.SphereGeometry(0.2, 8, 6).translate(s * round * 0.94, -round * 0.34, -25 + t * 50);
    })));
    for (const odd of [0, 1]) {
      const material = new THREE.MeshStandardMaterial({ color: 0x3a2008, map: plate.map, emissive: odd ? 0xffc860 : 0xff7a9c, emissiveIntensity: 2, roughness: 0.3 });
      this.bulbs.push(material);
      this.group.add(new THREE.Mesh(bulbs(odd), material));
    }
    this.group.add(new THREE.Mesh(mergeGeometries([-3, -2, -1, 0, 1, 2, 3].map((k) => new THREE.CylinderGeometry(0.2, 0.2, 2.6 - Math.abs(k) * 0.45, 10).translate(k * 0.45, -5.9 - Math.abs(k) * 0.18, 8.6 - Math.abs(k) * 0.12))), brass));
    scene.add(this.group);

    this.beamMaterial = new THREE.ShaderMaterial({ uniforms: this.beamLook, vertexShader: BEAM_VERTEX, fragmentShader: BEAM_FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    // One metre long and wide at +z; stretched to reach the roofs.
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(LAMP_WIDE, 0.8, 1, 30, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2), this.beamMaterial);
    this.beam.frustumCulled = false;
    this.poolMaterial = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0xfff0cc, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.pool = new THREE.Mesh(new THREE.PlaneGeometry(LAMP_WIDE * 3, LAMP_WIDE * 3).rotateX(-Math.PI / 2), this.poolMaterial);
    // Always in the scene, dark or not: adding a light later would stop the game to rebuild every surface.
    this.spotLight = new THREE.SpotLight(0xfff0cc, 0, 170, 0.12, 0.5, 1);
    scene.add(this.beam, this.pool, this.spotLight, this.spotLight.target);

    const cage = mergeGeometries([new THREE.TorusGeometry(1.15, 0.09, 8, 30), new THREE.TorusGeometry(1.15, 0.09, 8, 30).rotateY(Math.PI / 2), new THREE.TorusGeometry(1.15, 0.09, 8, 30).rotateX(Math.PI / 2)]);
    const cap = mergeGeometries([new THREE.CylinderGeometry(0.3, 0.55, 0.6, 10).translate(0, 1.3, 0), new THREE.ConeGeometry(0.4, 0.9, 10).rotateX(Math.PI).translate(0, -1.5, 0)]);
    const rope = new THREE.CylinderGeometry(0.06, 0.06, 1, 6).translate(0, 0.5, 0);
    for (let n = 0; n < 3; n += 1) {
      const group = new THREE.Group();
      group.name = `jammer-${n}`;
      const core = new THREE.MeshStandardMaterial({ color: 0x2a1204, map: plate.map, emissive: 0xff7a20, emissiveIntensity: 2.4, roughness: 0.3 });
      const rings = new THREE.Mesh(cage, brass);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(kit), color: 0xff7a20, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.scale.setScalar(5);
      const cable = new THREE.Mesh(rope, steel);
      cable.frustumCulled = false;
      group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.74, 1), core), rings, new THREE.Mesh(cap, steel), halo);
      group.visible = false;
      cable.visible = false;
      scene.add(group, cable);
      this.models.push({ group, core, rings, cable, halo });
      this.jammers.push({ id: 200 + n, kind: 'jammer', at: new THREE.Vector3(0, -500, 0), alive: false, hp: 0, angle: (n / 3) * Math.PI * 2 + Math.PI / 6, flash: 0, drop: 0 });
    }
    this.reset();
  }

  reset(): void {
    this.state = 'circle';
    this.age = 0; this.exposure = 0; this.locked = 0; this.blind = 0; this.bright = 0; this.roll = 0; this.rest = 0; this.burst = 0;
    this.group.visible = true;
    for (const j of this.jammers) { j.alive = false; j.flash = 0; j.drop = 0; }
    this.circle(0);
    this.spot.set(0, 0, -60);
  }

  get left(): number { let n = 0; for (const j of this.jammers) if (j.alive) n += 1; return n; }

  search(): void { if (this.state === 'circle') this.state = 'search'; }

  /** The last district is lit: it makes for the signal. */
  moor(hp: number): void {
    this.state = 'moor';
    for (const j of this.jammers) j.hp = hp;
  }

  shock(): void { this.blind = 7; this.exposure = 0; this.locked = 0; }

  hit(jammer: Jammer): 'hurt' | 'broken' {
    jammer.hp -= 1;
    jammer.flash = 1;
    this.roll += jammer.angle > Math.PI ? 0.05 : -0.05;
    if (jammer.hp > 0) return 'hurt';
    jammer.alive = false;
    this.particles.burst(jammer.at.x, jammer.at.y, jammer.at.z, 60, 13, 1.1, 0.34, 3.4, 1.6, 0.4, -8);
    this.particles.burst(jammer.at.x, jammer.at.y, jammer.at.z, 14, 4, 1.4, 2, 0.16, 0.12, 0.1, 1);
    if (this.left === 0) { this.state = 'flee'; this.age = 0; }
    return 'broken';
  }

  private circle(dt: number): void {
    this.age += dt;
    const a = this.age * 0.055 - 0.9;
    this.at.set(Math.sin(a) * 74, 132, -Math.cos(a) * 74);
    this.heading = Math.atan2(Math.cos(a), Math.sin(a));
  }

  update(dt: number, time: number, prey: Prey, events: ShipEvents | null, glare: number): void {
    const s = this.city.signal;
    this.blind = Math.max(0, this.blind - dt);
    this.locked = Math.max(0, this.locked - dt);
    this.rest = Math.max(0, this.rest - dt);
    if (this.state === 'circle' || this.state === 'search') this.circle(dt);
    else if (this.state === 'moor') {
      this.goal.set(s.x, s.roof + HOLD_HIGH, s.z);
      this.way.copy(this.goal).sub(this.at);
      const far = this.way.length();
      this.at.addScaledVector(this.way, Math.min(1, (14 * dt) / Math.max(0.01, far)));
      this.turnTo(Math.atan2(this.way.x, this.way.z), dt * 0.7);
      if (far < 1.5) { this.state = 'jam'; for (const j of this.jammers) j.alive = true; if (events) events.moored(); }
    } else if (this.state === 'jam') {
      this.at.set(s.x + Math.sin(time * 0.4) * 1.2, s.roof + HOLD_HIGH + Math.sin(time * 0.7) * 0.6, s.z + Math.cos(time * 0.33) * 1.2);
    } else if (this.state === 'flee') {
      this.age += dt;
      this.turnTo(-2.3, dt * 0.35);
      this.way.set(Math.sin(this.heading), 0, Math.cos(this.heading));
      this.at.addScaledVector(this.way, dt * Math.min(24, 3 + this.age * 4));
      this.at.y += dt * (this.age < 5 ? 5 : -4);
      this.roll += (0.34 - this.roll) * dt * 0.4;
      this.burst -= dt;
      if (this.burst <= 0 && this.age < 16) {
        this.burst = 0.24;
        const back = (Math.random() - 0.7) * 26;
        this.particles.burst(this.at.x + this.way.x * back, this.at.y - 4, this.at.z + this.way.z * back, 16, 7, 1.3, 1.5, 1.7, 0.7, 0.16, 2);
      }
      if (this.age > 26) { this.state = 'gone'; this.group.visible = false; }
    }
    if (this.state !== 'flee') this.roll *= Math.max(0, 1 - dt * 0.8);
    this.group.position.copy(this.at);
    this.group.rotation.set(this.state === 'flee' ? Math.min(0.3, this.age * 0.03) : 0, this.heading, this.roll + Math.sin(time * 0.6) * 0.015, 'YXZ');
    for (const p of this.props) p.rotation.z += dt * 17;
    const failing = this.state === 'flee' ? Math.max(0, 1 - this.age * 0.12) : 1;
    this.bulbs.forEach((m, n) => { m.emissiveIntensity = failing * (this.kit.reducedMotion ? 1.8 : Math.sin(time * 5 + n * Math.PI) > 0 ? 2.8 : 0.7); });

    this.light(dt, time, prey, events, glare);

    this.jammers.forEach((j, n) => {
      const m = this.models[n];
      m.group.visible = j.alive;
      m.cable.visible = j.alive;
      if (!j.alive) return;
      j.drop = Math.min(1, j.drop + dt * 0.4);
      j.flash = Math.max(0, j.flash - dt * 3.5);
      const ease = 1 - Math.pow(1 - j.drop, 3);
      const swing = Math.sin(time * 1.1 + n * 2) * 0.8;
      j.at.set(s.x + Math.cos(j.angle) * 15.5 + swing, this.at.y - 9 - ease * 15.5 + n * 1.2, s.z + Math.sin(j.angle) * 15.5 + Math.cos(time * 0.9 + n) * 0.8);
      m.group.position.copy(j.at);
      m.rings.rotation.set(time * 1.3, time * 1.7 + n, 0);
      m.group.scale.setScalar(1 + j.flash * 0.25);
      m.core.emissiveIntensity = 1.8 + (this.kit.reducedMotion ? 0.6 : Math.sin(time * 6 + n) * 0.8) + j.flash * 7;
      m.halo.scale.setScalar(4.6 + j.flash * 5);
      this.from.set(this.at.x + Math.cos(j.angle) * 4, this.at.y - 5, this.at.z + Math.sin(j.angle) * 4);
      this.way.copy(j.at).setY(j.at.y + 1.5).sub(this.from);
      const long = this.way.length();
      m.cable.position.copy(this.from);
      m.cable.quaternion.setFromUnitVectors(this.goal.set(0, 1, 0), this.way.multiplyScalar(1 / long));
      m.cable.scale.set(1, long, 1);
    });
  }

  private turnTo(angle: number, most: number): void {
    let d = angle - this.heading;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    this.heading += Math.max(-most, Math.min(most, d));
  }

  /** The searchlight: it sweeps round where he is, and holds on when it has him. */
  private light(dt: number, time: number, prey: Prey, events: ShipEvents | null, glare: number): void {
    const on = this.blind <= 0 && (this.state === 'search' || this.state === 'jam');
    this.bright += ((on ? 1 : 0) - this.bright) * Math.min(1, dt * 3);
    this.lamp.emissiveIntensity = this.bright * 5;
    const wide = this.state === 'jam' ? 11 : 17;
    const loose = this.locked > 0 ? 0 : 1;
    this.goal.set(prey.at.x + Math.sin(time * 0.61) * wide * loose, 0, prey.at.z + Math.cos(time * 0.43 + 1) * wide * loose);
    const speed = this.locked > 0 ? 15 : 9;
    const dx = this.goal.x - this.spot.x;
    const dz = this.goal.z - this.spot.z;
    const far = Math.hypot(dx, dz);
    const go = Math.min(1, (speed * dt) / Math.max(0.01, far));
    this.spot.x += dx * go;
    this.spot.z += dz * go;
    this.spot.y = this.city.ground(this.spot.x, this.spot.z, 900);
    this.from.set(0, -9.2, 5).applyEuler(this.group.rotation).add(this.at);
    this.way.copy(this.spot).sub(this.from);
    const long = this.way.length();
    this.way.multiplyScalar(1 / long);

    // How far he stands from the middle of the beam, and whether anything shades him from it.
    let inside = false;
    if (on && this.bright > 0.6 && events) {
      this.goal.copy(prey.chest).sub(this.from);
      const along = this.goal.dot(this.way);
      const off = this.goal.addScaledVector(this.way, -along).length();
      inside = along > 0 && along < long + 6 && off < LAMP_WIDE * Math.min(1, along / long) + 0.5 && this.city.clear(this.from.x, this.from.y, this.from.z, prey.chest.x, prey.chest.y, prey.chest.z);
    }
    this.exposure = Math.max(0, Math.min(1, this.exposure + (inside ? (dt / 1.7) * glare : -dt * 0.45)));
    if (inside && this.exposure >= 1 && this.rest <= 0 && events) { this.locked = 5; this.rest = 11; events.caught(); }

    const shown = this.bright > 0.01;
    this.beam.visible = shown;
    this.pool.visible = shown;
    this.beam.position.copy(this.from);
    this.beam.quaternion.setFromUnitVectors(this.forward, this.way);
    this.beam.scale.set(1, 1, long);
    const red = this.locked > 0 ? 1 : this.exposure;
    this.beamLook.uPower.value = this.bright * 0.34;
    this.beamLook.uColor.value.setRGB(1, 0.92 - red * 0.5, 0.78 - red * 0.6);
    this.poolMaterial.color.copy(this.beamLook.uColor.value);
    this.poolMaterial.opacity = this.bright * 0.55;
    this.pool.position.set(this.spot.x, this.spot.y + 0.12, this.spot.z);
    this.spotLight.position.copy(this.from);
    this.spotLight.target.position.copy(this.spot);
    this.spotLight.color.copy(this.beamLook.uColor.value);
    this.spotLight.intensity = this.bright * 260;
  }
}
