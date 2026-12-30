// Professor Folly's laughing-gas balloons. Most are tied to ropes strung between roofs
// or moored high over them. As the districts light up he cuts some loose, and
// those drift after the Nightjar. A popped balloon leaves a cloud, which works on
// goons as well as on him.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { PITCH, type City } from './city';
import type { Particles } from './particles';
import { balloonTexture, grainMaps, makeRng } from './textures';

export interface Balloon {
  home: THREE.Vector3;
  at: THREE.Vector3;
  size: number;
  phase: number;
  alive: boolean;
  loose: boolean;
}

interface Cloud { x: number; y: number; z: number; age: number; hot: boolean }

export const CLOUD_RADIUS = 4.2;
const CLOUD_SECONDS = 4;

export class Balloons {
  readonly list: Balloon[] = [];
  readonly clouds: Cloud[] = [];
  private mesh: THREE.InstancedMesh;
  private knots: THREE.InstancedMesh;
  private tethers: THREE.BufferAttribute;
  private matrix = new THREE.Matrix4();
  private spin = new THREE.Quaternion();
  private lean = new THREE.Euler();
  private size = new THREE.Vector3();
  private looseIn = 6;

  constructor(kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const rand = makeRng(1940);
    const ropes: number[] = [];
    const add = (x: number, y: number, z: number) => {
      this.list.push({ home: new THREE.Vector3(x, y, z), at: new THREE.Vector3(x, y, z), size: 1.05 + rand() * 0.45, phase: rand() * 20, alive: true, loose: false });
    };
    for (const b of city.buildings) {
      for (const [di, dj] of [[1, 0], [0, 1]]) {
        const c = city.buildings.find((o) => o.i === b.i + di && o.j === b.j + dj);
        if (!c || b.role === 'start' || c.role === 'start' || b.role === 'signal' || c.role === 'signal') continue;
        const from = b.tiers[0];
        const to = c.tiers[0];
        if (Math.abs(from.y1 - to.y1) > 16 || rand() > 0.52) continue;
        const slip = (rand() - 0.5) * 12;
        const ax = di ? from.x1 : b.x + slip;
        const az = di ? b.z + slip : from.z1;
        const bx = di ? to.x0 : b.x + slip;
        const bz = di ? b.z + slip : to.z0;
        const ay = from.y1 + 0.5;
        const by = to.y1 + 0.5;
        let px = ax;
        let py = ay;
        let pz = az;
        for (let k = 1; k <= 8; k += 1) {
          const t = k / 8;
          const x = ax + (bx - ax) * t;
          const y = ay + (by - ay) * t - Math.sin(t * Math.PI) * 0.7;
          const z = az + (bz - az) * t;
          ropes.push(px, py, pz, x, y, z);
          px = x; py = y; pz = z;
        }
        const count = 2 + Math.floor(rand() * 2);
        for (let k = 0; k < count; k += 1) {
          const t = (k + 0.7) / (count + 0.4);
          add(ax + (bx - ax) * t + (rand() - 0.5), ay + (by - ay) * t + 3 + rand() * 3.4, az + (bz - az) * t + (rand() - 0.5));
        }
      }
      // A cluster moored high above, in the way of a glide.
      if (b.role !== 'start' && b.role !== 'signal' && b.role !== 'spire' && rand() < 0.3) {
        const x = b.x + (rand() - 0.5) * 8;
        const z = b.z + (rand() - 0.5) * 8;
        const y = b.roof + 11 + rand() * 10;
        for (let k = 0; k < 3; k += 1) add(x + Math.cos(k * 2.1) * 1.9, y + k * 0.8, z + Math.sin(k * 2.1) * 1.9);
        ropes.push(x, b.roof, z, x, y - 3.2, z);
      }
    }
    const twine = grainMaps(kit, 'cloth', 331);
    const cord = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true).translate(0, 0.5, 0);
    const rope = new THREE.InstancedMesh(cord, new THREE.MeshStandardMaterial({ color: 0xb8a888, map: twine.map, bumpMap: twine.bump, bumpScale: 1, roughness: 0.9 }), ropes.length / 6);
    const low = new THREE.Vector3();
    const high = new THREE.Vector3();
    for (let n = 0; n < ropes.length / 6; n += 1) {
      low.fromArray(ropes, n * 6);
      high.fromArray(ropes, n * 6 + 3).sub(low);
      const long = high.length();
      rope.setMatrixAt(n, this.matrix.compose(low, this.spin.setFromUnitVectors(new THREE.Vector3(0, 1, 0), high.multiplyScalar(1 / long)), this.size.set(0.035, long, 0.035)));
    }
    rope.computeBoundingSphere();
    scene.add(rope);
    const ropeMaterial = new THREE.LineBasicMaterial({ color: 0xa89a80 });
    const strings = new THREE.BufferGeometry();
    this.tethers = new THREE.BufferAttribute(new Float32Array(this.list.length * 6), 3).setUsage(THREE.DynamicDrawUsage);
    strings.setAttribute('position', this.tethers);
    const stringMesh = new THREE.LineSegments(strings, ropeMaterial);
    stringMesh.frustumCulled = false;
    scene.add(stringMesh);

    const skin = balloonTexture(kit);
    const material = new THREE.MeshPhysicalMaterial({ map: skin, emissive: 0xffffff, emissiveMap: skin, emissiveIntensity: 0.3, roughness: 0.2, clearcoat: 0.8, envMapIntensity: 2 });
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 11).scale(1, 1.14, 1), material, this.list.length);
    this.knots = new THREE.InstancedMesh(new THREE.ConeGeometry(0.16, 0.26, 6).translate(0, -1.24, 0), new THREE.MeshStandardMaterial({ color: 0xd8506e, map: skin, roughness: 0.5 }), this.list.length);
    const tones = [0xffffff, 0xffffff, 0xffd9a0, 0xc8d8ff];
    this.list.forEach((_, n) => this.mesh.setColorAt(n, new THREE.Color(tones[Math.floor(rand() * tones.length)])));
    for (const m of [this.mesh, this.knots]) {
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.frustumCulled = false;
      scene.add(m);
    }
    this.mesh.castShadow = true;
  }

  reset(): void {
    for (const b of this.list) { b.alive = true; b.loose = false; b.at.copy(b.home); }
    this.clouds.length = 0;
    this.looseIn = 6;
  }

  get loose(): number {
    let n = 0;
    for (const b of this.list) if (b.alive && b.loose) n += 1;
    return n;
  }

  /** Bursts one. A hot cloud is one the player set off: it works on goons. */
  pop(b: Balloon): void {
    b.alive = false;
    this.clouds.push({ x: b.at.x, y: b.at.y, z: b.at.z, age: 0, hot: true });
    this.particles.burst(b.at.x, b.at.y, b.at.z, 26, 7, 0.8, 0.55, 1.5, 0.45, 1.1);
    this.particles.burst(b.at.x, b.at.y, b.at.z, 10, 9, 0.6, 0.2, 2, 1.5, 0.8, -8);
  }

  /** The balloon a throw would go for: near the crosshair, with no building between it and his hand. */
  nearest(eye: THREE.Vector3, look: THREE.Vector3, reach: number, spread: number, hand: THREE.Vector3): { balloon: Balloon; angle: number } | null {
    let best: { balloon: Balloon; angle: number } | null = null;
    for (const b of this.list) {
      if (!b.alive) continue;
      const dx = b.at.x - eye.x;
      const dy = b.at.y - eye.y;
      const dz = b.at.z - eye.z;
      const far = Math.hypot(dx, dy, dz);
      if (far > reach) continue;
      const angle = Math.acos(Math.min(1, (dx * look.x + dy * look.y + dz * look.z) / Math.max(0.01, far)));
      if (angle < spread && (!best || angle < best.angle) && this.city.clear(hand.x, hand.y, hand.z, b.at.x, b.at.y, b.at.z)) best = { balloon: b, angle };
    }
    return best;
  }

  /** `pressure` is how many may be adrift at once. Returns the balloon that touched him this frame, if any. */
  update(dt: number, time: number, player: THREE.Vector3, pressure: number, speed: number): Balloon | null {
    let touched: Balloon | null = null;
    this.looseIn -= dt;
    if (this.looseIn <= 0 && pressure > 0) {
      this.looseIn = 9;
      if (this.loose < pressure) {
        let pick: Balloon | null = null;
        let least = 60;
        for (const b of this.list) {
          const far = b.at.distanceTo(player);
          if (b.alive && !b.loose && far > 20 && far < least) { least = far; pick = b; }
        }
        if (pick) pick.loose = true;
      }
    }
    this.list.forEach((b, n) => {
      if (b.alive) {
        if (b.loose) {
          const dx = player.x - b.at.x;
          const dy = player.y - b.at.y;
          const dz = player.z - b.at.z;
          const far = Math.hypot(dx, dy, dz) || 1;
          if (far > PITCH * 3) b.loose = false;
          const go = (speed * dt) / far;
          b.at.x += dx * go;
          b.at.y += dy * go * 0.9 + Math.sin(time * 1.7 + b.phase) * dt * 0.6;
          b.at.z += dz * go;
        } else {
          b.at.set(b.home.x + Math.sin(time * 0.6 + b.phase) * 0.7, b.home.y + Math.sin(time * 0.9 + b.phase * 2) * 0.45, b.home.z + Math.cos(time * 0.5 + b.phase) * 0.7);
        }
        const reach = b.size + 0.75;
        const px = player.x - b.at.x;
        const py = (player.y - b.at.y) * 0.8;
        const pz = player.z - b.at.z;
        if (px * px + py * py + pz * pz < reach * reach) touched = b;
      }
      const o = n * 2;
      if (b.alive) {
        // Every painted moon turns to follow him.
        this.lean.set(Math.sin(time * 0.8 + b.phase) * 0.12, Math.atan2(player.x - b.at.x, player.z - b.at.z), Math.sin(time * 0.7 + b.phase) * 0.14);
        this.spin.setFromEuler(this.lean);
        this.size.setScalar(b.size);
        this.matrix.compose(b.at, this.spin, this.size);
        this.tethers.setXYZ(o, b.at.x, b.at.y - b.size * 1.3, b.at.z);
        const drop = b.loose ? 1.6 : 3.4;
        this.tethers.setXYZ(o + 1, b.loose ? b.at.x + Math.sin(time * 2 + b.phase) * 0.3 : b.home.x, b.at.y - b.size - drop, b.loose ? b.at.z : b.home.z);
      } else {
        this.matrix.makeScale(0, 0, 0);
        this.tethers.setXYZ(o, 0, -50, 0);
        this.tethers.setXYZ(o + 1, 0, -50, 0);
      }
      this.mesh.setMatrixAt(n, this.matrix);
      this.knots.setMatrixAt(n, this.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.knots.instanceMatrix.needsUpdate = true;
    this.tethers.needsUpdate = true;
    for (let n = this.clouds.length - 1; n >= 0; n -= 1) {
      const c = this.clouds[n];
      c.age += dt;
      if (c.age > CLOUD_SECONDS) { this.clouds.splice(n, 1); continue; }
      if (Math.random() < dt * 34) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * CLOUD_RADIUS * 0.8;
        this.particles.emit({ x: c.x + Math.cos(a) * r, y: c.y + (Math.random() - 0.6) * 2.4, z: c.z + Math.sin(a) * r, vx: 0, vy: -0.4, vz: 0, life: 1.4, size: 2.4, r: 0.26, g: 0.07, b: 0.2, drag: 0.5 });
      }
    }
    return touched;
  }
}
