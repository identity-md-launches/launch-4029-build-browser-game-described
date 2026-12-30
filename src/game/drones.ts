// The drones. A twin-rotor hunter with one lamp for an eye. It keeps up with
// him in the air, where no goon can follow, and calls out his place to every
// torch below. Then it stops, glares and lunges in a straight line: step aside
// and it spends itself, or hits a wall and is gone.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { HALF, type City } from './city';
import type { Prey } from './foes';
import type { Particles } from './particles';
import { glowTexture, grainMaps } from './textures';

/** Anything besides a goon or a balloon that can be struck or thrown at. */
export interface Quarry { id: number; kind: 'drone' | 'jammer'; at: THREE.Vector3; alive: boolean }

type State = 'roam' | 'chase' | 'glare' | 'lunge' | 'dazed' | 'falling';

export interface Drone extends Quarry {
  used: boolean;
  state: State;
  timer: number;
  velocity: THREE.Vector3;
  way: THREE.Vector3;
}

export interface DroneEvents {
  hurt(amount: number, fromX: number, fromZ: number, cause: 'drone'): void;
  found(drone: Drone): void;
  glare(drone: Drone): void;
  lunge(drone: Drone): void;
  /** It flew into a wall by itself. */
  crashed(drone: Drone): void;
}

interface Model { group: THREE.Group; rotors: THREE.Mesh[]; eye: THREE.MeshStandardMaterial; halo: THREE.Sprite; line: THREE.Mesh }

const MOST = 7;
const SIGHT = 42;
const LOST = 95;

export class Drones {
  /** After a lost run: nobody looks for him. */
  private atEase = false;
  readonly list: Drone[] = [];
  /** How many should be in the air. */
  wanted = 0;
  pace = 1;
  private models: Model[] = [];
  private due = 3;
  private to = new THREE.Vector3();
  private step = new THREE.Vector3();
  private forward = new THREE.Vector3(0, 0, 1);

  constructor(kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const plate = grainMaps(kit, 'metal', 521);
    const hull = new THREE.MeshStandardMaterial({ color: 0x2b6a6c, map: plate.map, bumpMap: plate.bump, bumpScale: 0.6, roughness: 0.4, metalness: 0.6 });
    const trim = new THREE.MeshStandardMaterial({ color: 0xe07a2c, map: plate.map, bumpMap: plate.bump, bumpScale: 0.5, roughness: 0.5, metalness: 0.35 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x20262c, map: plate.map, bumpMap: plate.bump, bumpScale: 0.5, roughness: 0.55, metalness: 0.6 });
    const body = mergeGeometries([
      new THREE.SphereGeometry(0.52, 18, 12).scale(0.8, 0.62, 1.25),
      new THREE.ConeGeometry(0.2, 0.9, 10).rotateX(-Math.PI / 2).translate(0, 0.06, -0.95),
      new THREE.BoxGeometry(2.1, 0.09, 0.24).translate(0, 0.1, 0),
    ]);
    const hoops: THREE.BufferGeometry[] = [-1.15, 1.15].map((x) => new THREE.TorusGeometry(0.62, 0.075, 8, 26).rotateX(Math.PI / 2).translate(x, 0.12, 0));
    hoops.push(new THREE.BoxGeometry(0.06, 0.5, 0.36).translate(0, 0.3, -1.2));
    const rings = mergeGeometries(hoops);
    const legs = mergeGeometries([-0.3, 0.3].map((x) => new THREE.CapsuleGeometry(0.035, 0.42, 3, 6).rotateZ(x * 1.4).translate(x * 1.2, -0.5, 0.1)));
    const blade = mergeGeometries([0, 1, 2].map((k) => new THREE.BoxGeometry(0.56, 0.02, 0.1).translate(0.28, 0, 0).rotateY((k * Math.PI * 2) / 3)));
    const glow = glowTexture(kit);
    const ray = new THREE.BoxGeometry(0.07, 0.07, 1).translate(0, 0, 0.5);
    const rayMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.1, 0.2), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
    for (let n = 0; n < MOST; n += 1) {
      const group = new THREE.Group();
      group.name = `drone-${n}`;
      const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh => {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        group.add(mesh);
        return mesh;
      };
      add(body, hull);
      add(rings, trim);
      add(legs, dark);
      const rotors = [add(blade, dark, -1.15, 0.12, 0), add(blade, dark, 1.15, 0.12, 0)];
      const eye = new THREE.MeshStandardMaterial({ color: 0x180c02, map: plate.map, emissive: 0xffa030, emissiveIntensity: 3, roughness: 0.2 });
      add(new THREE.SphereGeometry(0.22, 14, 10), eye, 0, -0.04, 0.56);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffa030, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.position.set(0, -0.04, 0.8);
      group.add(halo);
      group.visible = false;
      const line = new THREE.Mesh(ray, rayMaterial);
      line.frustumCulled = false;
      line.visible = false;
      scene.add(group, line);
      this.models.push({ group, rotors, eye, halo, line });
      this.list.push({ id: 100 + n, kind: 'drone', at: new THREE.Vector3(0, -500, 0), alive: false, used: false, state: 'roam', timer: 0, velocity: new THREE.Vector3(), way: new THREE.Vector3() });
    }
  }

  clear(): void {
    for (const d of this.list) { d.used = false; d.alive = false; }
    for (const m of this.models) { m.group.visible = false; m.line.visible = false; }
    this.due = 3;
    this.wanted = 0;
    this.atEase = false;
  }

  /** The run is lost: they go back to circling, until `clear`. */
  standDown(): void {
    this.atEase = true;
    for (const d of this.list) if (d.alive && d.state !== 'dazed') { d.state = 'roam'; d.timer = 0; }
  }

  get hunting(): number {
    let n = 0;
    for (const d of this.list) if (d.alive && d.state !== 'roam') n += 1;
    return n;
  }

  /** Sends every drone in the air after him. */
  rouse(): void { for (const d of this.list) if (d.alive && d.state === 'roam') { d.state = 'chase'; d.timer = 1.2; } }

  down(d: Drone): void {
    if (!d.alive) return;
    d.alive = false;
    d.state = 'falling';
    d.timer = 1.8;
    d.velocity.multiplyScalar(0.4);
    d.velocity.y = 3;
    this.due = Math.max(this.due, 13);
    this.particles.burst(d.at.x, d.at.y, d.at.z, 30, 9, 0.7, 0.24, 3, 1.5, 0.4, -9);
    this.particles.burst(d.at.x, d.at.y, d.at.z, 8, 3, 0.9, 1.3, 0.12, 0.1, 0.09, 1);
  }

  private launch(prey: Prey): void {
    const d = this.list.find((x) => !x.used);
    if (!d) return;
    const a = Math.random() * Math.PI * 2;
    d.used = true;
    d.alive = true;
    d.state = 'roam';
    d.timer = 0;
    const edge = HALF - 8;
    d.at.set(Math.max(-edge, Math.min(edge, prey.at.x + Math.cos(a) * 75)), Math.max(70, prey.at.y + 26), Math.max(-edge, Math.min(edge, prey.at.z + Math.sin(a) * 75)));
    d.velocity.set(0, 0, 0);
    d.way.copy(d.at);
  }

  /** `eye` is the camera: drones keep to the far side of him from it, where they can be seen coming. */
  update(dt: number, time: number, prey: Prey, eye: THREE.Vector3, events: DroneEvents): void {
    const ahead = Math.atan2(prey.chest.z - eye.z, prey.chest.x - eye.x);
    let flying = 0;
    let lunging = 0;
    for (const d of this.list) { if (d.alive) flying += 1; if (d.alive && (d.state === 'glare' || d.state === 'lunge')) lunging += 1; }
    this.due -= dt;
    if (!this.atEase && flying < this.wanted && this.due <= 0) { this.launch(prey); this.due = 5; }

    this.list.forEach((d, n) => {
      const m = this.models[n];
      m.group.visible = d.used;
      m.line.visible = false;
      if (!d.used) return;
      d.timer -= dt;
      this.to.copy(prey.chest).sub(d.at);
      const far = this.to.length();
      const sees = !this.atEase && far < LOST && this.city.clear(d.at.x, d.at.y, d.at.z, prey.chest.x, prey.chest.y, prey.chest.z);
      let heat = 0;

      if (d.state === 'falling') {
        d.velocity.y -= 22 * dt;
        d.at.addScaledVector(d.velocity, dt);
        m.group.rotation.x += dt * 5;
        m.group.rotation.z += dt * 7;
        if (Math.random() < dt * 40) this.particles.emit({ x: d.at.x, y: d.at.y, z: d.at.z, vx: 0, vy: 1, vz: 0, life: 0.9, size: 0.9, r: 0.5, g: 0.22, b: 0.06, lift: 1 });
        if (d.timer <= 0 || d.at.y < this.city.ground(d.at.x, d.at.z, d.at.y + 1) + 0.2) {
          this.particles.burst(d.at.x, d.at.y + 0.3, d.at.z, 16, 6, 0.5, 0.3, 2.4, 1.2, 0.4, -6);
          d.used = false;
          m.group.visible = false;
        }
      } else {
        if (d.state === 'roam') {
          // A slow round of the roofs near him, high up, until its lamp finds him.
          if (d.at.distanceTo(d.way) < 5 || d.timer <= 0) {
            const a = Math.random() * Math.PI * 2;
            const r = 18 + Math.random() * 26;
            d.way.set(prey.at.x + Math.cos(a) * r, prey.at.y + 9 + Math.random() * 10, prey.at.z + Math.sin(a) * r);
            d.timer = 6;
          }
          this.fly(d, d.way, 9, 1.4, dt);
          if (sees && far < SIGHT) { d.state = 'chase'; d.timer = 1.6 / this.pace; events.found(d); }
        } else if (d.state === 'chase') {
          const a = ahead + Math.sin(time * 0.5 + n * 2.4) * 1.15;
          this.step.set(prey.chest.x + Math.cos(a) * 9, prey.chest.y + 4 + Math.sin(time * 1.3 + n) * 1.2, prey.chest.z + Math.sin(a) * 9);
          this.fly(d, this.step, 16 + this.pace, 2.6, dt);
          if (far > LOST) { d.state = 'roam'; d.timer = 0; }
          heat = 0.35;
          if (sees && far < 17 && d.timer <= 0 && lunging < 1) { d.state = 'glare'; d.timer = 0.85 / this.pace; lunging += 1; events.glare(d); }
        } else if (d.state === 'glare') {
          d.velocity.multiplyScalar(Math.max(0, 1 - dt * 5));
          d.at.addScaledVector(d.velocity, dt);
          heat = 1;
          // The aim follows him, then holds: that is the moment to move.
          if (d.timer > 0.24) d.way.copy(prey.chest).addScaledVector(prey.velocity, 0.22).sub(d.at).normalize();
          m.line.visible = true;
          m.line.position.copy(d.at);
          m.line.quaternion.setFromUnitVectors(this.forward, d.way);
          m.line.scale.set(d.timer < 0.24 ? 2.4 : 1, d.timer < 0.24 ? 2.4 : 1, 24);
          if (d.timer <= 0) { d.state = 'lunge'; d.timer = 0.8; events.lunge(d); }
        } else if (d.state === 'lunge') {
          heat = 1;
          const go = 33 * dt;
          if (this.city.ray(d.at, d.way, go + 0.7) < go + 0.7) { events.crashed(d); this.down(d); return; }
          d.at.addScaledVector(d.way, go);
          d.velocity.copy(d.way).multiplyScalar(33);
          this.particles.emit({ x: d.at.x, y: d.at.y, z: d.at.z, vx: 0, vy: 0, vz: 0, life: 0.3, size: 0.7, r: 0.9, g: 0.4, b: 0.08 });
          if (this.to.copy(prey.chest).sub(d.at).length() < 1.55) { events.hurt(0.12, d.at.x, d.at.z, 'drone'); d.timer = 0; }
          if (d.timer <= 0) { d.state = 'dazed'; d.timer = 1.7; }
        } else {
          // Spent: it hangs there with its lamp out. The moment to hit it.
          d.velocity.multiplyScalar(Math.max(0, 1 - dt * 4));
          d.at.addScaledVector(d.velocity, dt);
          if (d.timer <= 0) { d.state = this.atEase ? 'roam' : 'chase'; d.timer = 2.1 / this.pace; }
        }
        this.city.resolve(d.at, 1, 0.8);
        d.at.y = Math.max(d.at.y, this.city.ground(d.at.x, d.at.z, d.at.y + 1) + 1.3);
        const facing = d.state === 'roam' ? Math.atan2(d.velocity.x, d.velocity.z) : Math.atan2(prey.chest.x - d.at.x, prey.chest.z - d.at.z);
        let turn = facing - m.group.rotation.y;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        m.group.rotation.y += turn * Math.min(1, dt * 7);
        m.group.rotation.x += (Math.min(0.6, d.velocity.length() * 0.02) + (d.state === 'dazed' ? 0.5 : 0) - m.group.rotation.x) * Math.min(1, dt * 6);
        m.group.rotation.z = d.state === 'dazed' ? Math.sin(time * 14) * 0.22 : Math.sin(time * 2 + n) * 0.05;
      }
      m.group.position.copy(d.at);
      if (d.at.distanceTo(eye) < 3.2) m.group.visible = false;
      for (const r of m.rotors) r.rotation.y += dt * (d.state === 'dazed' ? 12 : 44);
      const lamp = d.state === 'dazed' || d.state === 'falling' ? 0.15 : 0.6 + heat;
      m.eye.emissive.setRGB(1, 0.6 - heat * 0.42, 0.16 - heat * 0.1);
      m.eye.emissiveIntensity = lamp * 3;
      m.halo.material.color.copy(m.eye.emissive);
      m.halo.scale.setScalar(1 + lamp * 1.6);
    });
  }

  private fly(d: Drone, goal: THREE.Vector3, speed: number, ease: number, dt: number): void {
    this.to.copy(goal).sub(d.at);
    const far = this.to.length();
    this.to.multiplyScalar(Math.min(speed, far * 2.4) / Math.max(0.01, far));
    d.velocity.lerp(this.to, 1 - Math.exp(-dt * ease));
    d.at.addScaledVector(d.velocity, dt);
  }
}
