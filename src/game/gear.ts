// The things the night turns on: batarangs, the grapple line, the three rooftop
// generators and the Bat-Signal.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { Balloon } from './balloons';
import { DISTRICTS, type Building, type City } from './city';
import type { Quarry } from './drones';
import type { Foe } from './foes';
import type { Particles } from './particles';
import { glowTexture, grainMaps, signalTexture } from './textures';

// ---- batarangs -----------------------------------------------------------------
interface Flight { on: boolean; at: THREE.Vector3; way: THREE.Vector3; left: number; foe: Foe | null; balloon: Balloon | null; quarry: Quarry | null; spin: number }
export interface BatarangEvents { foe(foe: Foe): void; balloon(balloon: Balloon): void; quarry(quarry: Quarry): void; wall(x: number, y: number, z: number): void }
export const THROW_RANGE = 46;
const THROW_SPEED = 52;

export class Batarangs {
  private flights: Flight[] = [];
  private meshes: THREE.Mesh[] = [];
  private to = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const shape = new THREE.Shape();
    const half: Array<[number, number]> = [[0, 0.1], [0.05, 0.16], [0.09, 0.09], [0.26, 0.12], [0.42, -0.04], [0.26, -0.01], [0.17, -0.09], [0.08, -0.04], [0, -0.14]];
    half.forEach(([x, y], i) => { if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y); });
    for (let i = half.length - 2; i > 0; i -= 1) shape.lineTo(-half[i][0], half[i][1]);
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 });
    geometry.rotateX(-Math.PI / 2);
    geometry.scale(1.5, 1.5, 1.5);
    const steel = grainMaps(kit, 'metal', 401);
    const material = new THREE.MeshStandardMaterial({ color: 0x9aa6ba, map: steel.map, roughness: 0.25, metalness: 0.85, emissive: 0x2a4570, emissiveIntensity: 0.8 });
    for (let n = 0; n < 4; n += 1) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.visible = false;
      scene.add(mesh);
      this.meshes.push(mesh);
      this.flights.push({ on: false, at: new THREE.Vector3(), way: new THREE.Vector3(), left: 0, foe: null, balloon: null, quarry: null, spin: 0 });
    }
  }

  clear(): void {
    for (const f of this.flights) f.on = false;
    for (const m of this.meshes) m.visible = false;
  }

  throwFrom(from: THREE.Vector3, way: THREE.Vector3, foe: Foe | null, balloon: Balloon | null, quarry: Quarry | null): void {
    const f = this.flights.find((x) => !x.on);
    if (!f) return;
    f.on = true;
    f.at.copy(from);
    f.way.copy(way).normalize();
    f.left = THROW_RANGE + 6;
    f.foe = foe;
    f.balloon = balloon;
    f.quarry = quarry;
  }

  update(dt: number, events: BatarangEvents): void {
    this.flights.forEach((f, n) => {
      const mesh = this.meshes[n];
      mesh.visible = f.on;
      if (!f.on) return;
      const go = THROW_SPEED * dt;
      if (f.foe && (!f.foe.used || f.foe.state === 'down')) f.foe = null;
      if (f.balloon && !f.balloon.alive) f.balloon = null;
      if (f.quarry && !f.quarry.alive) f.quarry = null;
      if (f.foe || f.balloon || f.quarry) {
        if (f.foe) this.to.copy(f.foe.at).setY(f.foe.at.y + 1.35); else if (f.balloon) this.to.copy(f.balloon.at); else if (f.quarry) this.to.copy(f.quarry.at);
        this.to.sub(f.at);
        const far = this.to.length();
        if (far <= go + 0.7) {
          f.on = false;
          mesh.visible = false;
          if (f.foe) events.foe(f.foe); else if (f.balloon) events.balloon(f.balloon); else if (f.quarry) events.quarry(f.quarry);
          return;
        }
        f.way.copy(this.to).multiplyScalar(1 / far);
      } else if (this.city.ray(f.at, f.way, go) < go) {
        f.on = false;
        mesh.visible = false;
        events.wall(f.at.x, f.at.y, f.at.z);
        return;
      }
      f.at.addScaledVector(f.way, go);
      f.left -= go;
      if (f.left <= 0) { f.on = false; mesh.visible = false; return; }
      f.spin += dt * 34;
      mesh.position.copy(f.at);
      mesh.rotation.set(0.25, f.spin, 0.2);
      this.particles.emit({ x: f.at.x, y: f.at.y, z: f.at.z, vx: 0, vy: 0, vz: 0, life: 0.22, size: 0.35, r: 0.25, g: 0.4, b: 0.75 });
    });
  }
}

// ---- the grapple line ------------------------------------------------------------
export class Line {
  private mesh: THREE.Mesh;
  private claw: THREE.Mesh;
  private a = new THREE.Vector3();
  private b = new THREE.Vector3();
  private axis = new THREE.Vector3(0, 1, 0);

  constructor(scene: THREE.Scene) {
    const material = new THREE.MeshStandardMaterial({ color: 0xaeb8c8, roughness: 0.4, metalness: 0.6, emissive: 0x7c90b0, emissiveIntensity: 0.7 });
    this.mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 5).translate(0, 0.5, 0), material);
    this.claw = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 4), material);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh, this.claw);
    this.hide();
  }
  hide(): void { this.mesh.visible = false; this.claw.visible = false; }
  draw(from: THREE.Vector3, x: number, y: number, z: number, out: number): void {
    this.a.set(x - from.x, y - from.y, z - from.z);
    const length = this.a.length() * out;
    this.a.normalize();
    this.b.copy(from).addScaledVector(this.a, length);
    this.mesh.position.copy(from);
    this.mesh.quaternion.setFromUnitVectors(this.axis, this.a);
    this.mesh.scale.set(1, Math.max(0.01, length), 1);
    this.claw.position.copy(this.b);
    this.claw.quaternion.copy(this.mesh.quaternion);
    this.mesh.visible = true;
    this.claw.visible = true;
  }
}

// ---- generators --------------------------------------------------------------------
export interface Generator { building: Building; district: number; x: number; y: number; z: number; on: boolean; update(dt: number, time: number, work: number, reduced: boolean, away: number): void; group: THREE.Group }

export function buildGenerators(kit: Kit, scene: THREE.Scene, city: City): Generator[] {
  const plate = grainMaps(kit, 'metal', 421);
  const paint = new THREE.MeshStandardMaterial({ color: 0xc08a2a, map: plate.map, bumpMap: plate.bump, bumpScale: 0.8, roughness: 0.5, metalness: 0.45 });
  const frame = new THREE.MeshStandardMaterial({ color: 0x3c424c, map: plate.map, bumpMap: plate.bump, bumpScale: 0.8, roughness: 0.5, metalness: 0.7 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xb4683a, map: plate.map, roughness: 0.35, metalness: 0.85 });
  const shell = new THREE.CylinderGeometry(1.05, 1.05, 3.3, 24).rotateZ(Math.PI / 2).translate(0, 1.5, 0);
  const hull = mergeGeometries([shell, new THREE.BoxGeometry(1.5, 1.5, 1.7).translate(2.15, 1.25, 0)].map((g) => g.toNonIndexed()));
  const parts: THREE.BufferGeometry[] = [new THREE.BoxGeometry(6.4, 0.4, 2.8).translate(0, 0.2, 0)];
  for (const x of [-1.4, -0.7, 0, 0.7, 1.4]) parts.push(new THREE.TorusGeometry(1.1, 0.055, 6, 28).rotateY(Math.PI / 2).translate(x, 1.5, 0));
  parts.push(new THREE.CylinderGeometry(0.16, 0.16, 2.2, 10).translate(0.9, 3.2, 0.3), new THREE.CylinderGeometry(0.16, 0.16, 2.6, 10).translate(1.4, 3.4, -0.3), new THREE.BoxGeometry(0.9, 1.5, 0.35).translate(-1, 1.1, 1.35), new THREE.CylinderGeometry(1.02, 1.02, 0.12, 24, 1, true).rotateZ(Math.PI / 2).translate(-1.95, 1.5, 0));
  const steel = mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)));
  const coils = mergeGeometries([-2.5, -2.9].map((x) => new THREE.TorusGeometry(0.62, 0.12, 8, 20).rotateY(Math.PI / 2).translate(x, 1.4, 0)));
  const blade = mergeGeometries([0, 1, 2, 3, 4, 5].map((k) => new THREE.BoxGeometry(0.05, 0.86, 0.3).rotateY(0.5).translate(0, 0.45, 0).rotateX((k * Math.PI) / 3)));
  const glow = glowTexture(kit);
  const beamCanvas = kit.canvas2d(16, 256);
  const ctx = beamCanvas.getContext('2d') as CanvasRenderingContext2D;
  const fade = ctx.createLinearGradient(0, 0, 0, 256);
  fade.addColorStop(0, 'rgba(255, 255, 255, 0)');
  fade.addColorStop(1, 'rgba(255, 255, 255, 1)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 16, 256);
  const beamMap = new THREE.CanvasTexture(beamCanvas);

  // One lamp serves whichever generator is nearest: every light costs every surface in the city.
  const light = new THREE.PointLight(0xff4020, 40, 26, 1.8);
  scene.add(light);
  let nearest = Infinity;

  return city.generators.map((building, district) => {
    const group = new THREE.Group();
    group.name = `generator-${district}`;
    group.position.set(building.x, building.roof, building.z);
    const add = (geometry: THREE.BufferGeometry, material: THREE.Material): THREE.Mesh => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    };
    add(hull, paint);
    add(steel, frame);
    add(coils, copper);
    const fan = add(blade, frame);
    fan.position.set(-1.96, 1.5, 0);
    const lampMaterial = new THREE.MeshStandardMaterial({ color: 0x330000, emissive: 0xff2010, emissiveIntensity: 3 });
    const lamp = add(new THREE.SphereGeometry(0.2, 12, 8), lampMaterial);
    lamp.position.set(-1, 2.0, 1.4);
    const dials = new THREE.MeshStandardMaterial({ color: 0x101010, emissive: 0xff3a20, emissiveIntensity: 1.4 });
    for (const x of [-1.25, -0.95]) { const dial = add(new THREE.CircleGeometry(0.11, 14), dials); dial.position.set(x, 1.45, 1.54); }
    const haloMaterial = new THREE.SpriteMaterial({ map: glow, color: 0xff3018, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false });
    const halo = new THREE.Sprite(haloMaterial);
    halo.position.set(-1, 2.0, 1.6);
    halo.scale.setScalar(2.4);
    group.add(halo);
    // A marker flare, to be seen across the city.
    const beamMaterial = new THREE.MeshBasicMaterial({ map: beamMap, color: 0xff3a20, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 0.35, 70, 20, 1, true).translate(0, 38, 0), beamMaterial);
    group.add(beam);
    scene.add(group);
    const own = new THREE.Color(DISTRICTS[district].colour);
    const red = new THREE.Color(0xff3018);
    let power = 0;
    let turn = 0;
    const generator: Generator = {
      building, district, x: building.x, y: building.roof, z: building.z, on: false, group,
      update(dt, time, work, reduced, away) {
        power += ((generator.on ? 1 : work * 0.5) - power) * Math.min(1, dt * 2);
        turn += dt * power * 26;
        fan.rotation.x = turn;
        const blink = reduced ? 0.7 : 0.35 + 0.65 * Math.max(0, Math.sin(time * 4 + district));
        const level = generator.on ? 1 : blink;
        lampMaterial.emissive.copy(generator.on ? own : red);
        lampMaterial.emissiveIntensity = 1 + level * 3;
        dials.emissive.copy(generator.on ? own : red);
        haloMaterial.color.copy(generator.on ? own : red);
        haloMaterial.opacity = 0.2 + level * 0.45;
        beamMaterial.color.copy(generator.on ? own : red);
        // For finding it from afar: it thins to nothing as he gets there.
        beamMaterial.opacity = (generator.on ? 0.1 : 0.16 + blink * 0.12) * Math.max(0, Math.min(1, (away - 16) / 40));
        if (district === 0) nearest = Infinity;
        if (away < nearest) {
          nearest = away;
          light.position.set(building.x, building.roof + 4.2, building.z + 2.6);
          light.color.copy(generator.on ? own : red);
          light.intensity = generator.on ? 130 : 24 + blink * 40 + work * 60;
        }
        group.position.x = building.x + (power > 0.1 && !reduced ? Math.sin(time * 61) * 0.008 * power : 0);
      },
    };
    return generator;
  });
}

// ---- the Bat-Signal ------------------------------------------------------------------
export interface Signal { readonly at: THREE.Vector3; set(on: boolean): void; update(dt: number, time: number): void }

export function buildSignal(kit: Kit, scene: THREE.Scene, city: City): Signal {
  const b = city.signal;
  const at = new THREE.Vector3(b.x, b.roof, b.z);
  const plate = grainMaps(kit, 'metal', 431);
  const frame = new THREE.MeshStandardMaterial({ color: 0x4a5260, map: plate.map, bumpMap: plate.bump, bumpScale: 0.7, roughness: 0.45, metalness: 0.7 });
  const group = new THREE.Group();
  group.name = 'signal';
  group.position.copy(at);
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, into: THREE.Object3D): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    into.add(mesh);
    return mesh;
  };
  add(new THREE.CylinderGeometry(1.7, 1.9, 0.35, 28).translate(0, 0.17, 0), frame, group);
  add(new THREE.BoxGeometry(0.25, 2.3, 0.6).translate(-1.55, 1.3, 0), frame, group);
  add(new THREE.BoxGeometry(0.25, 2.3, 0.6).translate(1.55, 1.3, 0), frame, group);
  const head = new THREE.Group();
  head.position.y = 2.1;
  // The cloud it falls on stands to the north, in sight of the roof the night starts from.
  const cloudAt = new THREE.Vector3(at.x + 34, 168, at.z - 150);
  head.lookAt(cloudAt.x - at.x, cloudAt.y - at.y - 2.1, cloudAt.z - at.z);
  group.add(head);
  add(new THREE.CylinderGeometry(1.35, 1.1, 1.1, 30, 1, true).rotateX(Math.PI / 2), frame, head);
  add(new THREE.TorusGeometry(1.36, 0.09, 8, 34).translate(0, 0, 0.55), frame, head);
  add(new THREE.SphereGeometry(1.1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2).translate(0, 0, -0.5), frame, head);
  const face = signalTexture(kit);
  const lens = new THREE.MeshStandardMaterial({ color: 0x20242c, emissive: 0xffeec0, emissiveMap: face, emissiveIntensity: 0, roughness: 0.15, metalness: 0.2 });
  const glass = add(new THREE.CircleGeometry(1.28, 34).translate(0, 0, 0.5), lens, head);
  glass.castShadow = false;

  const length = cloudAt.distanceTo(at) - 6;
  const beamCanvas = kit.canvas2d(16, 256);
  const ctx = beamCanvas.getContext('2d') as CanvasRenderingContext2D;
  const fade = ctx.createLinearGradient(0, 0, 0, 256);
  fade.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
  fade.addColorStop(0.8, 'rgba(255, 255, 255, 0.4)');
  fade.addColorStop(0.97, 'rgba(255, 255, 255, 0.75)');
  fade.addColorStop(1, 'rgba(255, 255, 255, 0.2)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 16, 256);
  const beamMaterial = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(beamCanvas), color: 0xffedb8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(20, 1.2, length, 36, 1, true).translate(0, length / 2, 0).rotateX(Math.PI / 2), beamMaterial);
  head.add(beam);
  const cloudMaterial = new THREE.MeshBasicMaterial({ map: face, color: 0xffefc4, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const cloud = new THREE.Mesh(new THREE.PlaneGeometry(74, 74), cloudMaterial);
  cloud.position.copy(cloudAt);
  cloud.lookAt(at.x, at.y, at.z);
  cloud.renderOrder = 11;
  scene.add(cloud);
  const light = new THREE.PointLight(0xffe6ac, 0, 34, 1.7);
  light.position.set(0, 4.5, 3);
  group.add(light);
  scene.add(group);
  let on = false;
  let power = 0;
  return {
    at,
    set(value) { on = value; if (!value) power = 0; },
    update(dt, time) {
      power += ((on ? 1 : 0) - power) * Math.min(1, dt * 1.4);
      const hum = 0.94 + Math.sin(time * 2.1) * 0.04 + Math.sin(time * 5.3) * 0.02;
      lens.emissiveIntensity = power * 1.3;
      beamMaterial.opacity = power * 0.26 * hum;
      cloudMaterial.opacity = power * 0.85 * hum;
      light.intensity = power * 80;
      beam.visible = power > 0.01;
      cloud.visible = power > 0.01;
    },
  };
}
