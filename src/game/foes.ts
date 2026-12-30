// Professor Folly's goons, in papier-mache moon masks. Thugs walk the roofs with a
// torch and a fairground mallet, and run at what they find. Gunners hold their ground, take aim along a red line and fire
// three rounds down it. Both see only what their torch lights, until told.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { buildBeam, type Beam } from './beams';
import type { Box, Building, City } from './city';
import { glowTexture, grainMaps } from './textures';
import type { Particles } from './particles';

export type FoeKind = 'thug' | 'gunner';
type State = 'patrol' | 'hunt' | 'windup' | 'aim' | 'fire' | 'rest' | 'stunned' | 'laughing' | 'down';

export interface Foe {
  id: number;
  kind: FoeKind;
  used: boolean;
  at: THREE.Vector3;
  facing: number;
  state: State;
  timer: number;
  hp: number;
  /** 0 to 1: how sure he is that he has seen something. */
  alert: number;
  region: Box;
  home: number;
}

export interface FoeEvents {
  hurt(amount: number, fromX: number, fromZ: number, cause: 'thug' | 'gunner'): void;
  spotted(foe: Foe): void;
  swing(): void;
  shot(foe: Foe): void;
}

export interface Prey {
  at: THREE.Vector3;
  chest: THREE.Vector3;
  velocity: THREE.Vector3;
  grounded: boolean;
}

interface Model { detour: number;  group: THREE.Group; body: THREE.Mesh; legL: THREE.Mesh; legR: THREE.Mesh; arm: THREE.Group; gun: THREE.Mesh; mallet: THREE.Mesh; cone: Beam; pool: THREE.Mesh; swing: number; walk: number }
interface Round { x: number; y: number; z: number; dx: number; dy: number; dz: number; left: number; fromX: number; fromZ: number }

const MOST = 30;
const ROUNDS = 40;
export const SIGHT = 19;
const CONE = 0.5;

function tint(geometry: THREE.BufferGeometry, hex: number): THREE.BufferGeometry {
  const c = new THREE.Color(hex);
  const count = geometry.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) { colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b; }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry.index ? geometry.toNonIndexed() : geometry;
}

/** Stripes running down a turned shape: every other wedge takes the second colour. */
function striped(geometry: THREE.BufferGeometry, one: number, two: number, wedges: number): THREE.BufferGeometry {
  const flat = tint(geometry, one);
  const at = flat.getAttribute('position');
  const colors = flat.getAttribute('color');
  const c = new THREE.Color(two);
  for (let i = 0; i < at.count; i += 3) {
    const x = (at.getX(i) + at.getX(i + 1) + at.getX(i + 2)) / 3;
    const z = (at.getZ(i) + at.getZ(i + 1) + at.getZ(i + 2)) / 3;
    if (Math.floor(((Math.atan2(x, z) + Math.PI) / (Math.PI * 2)) * wedges) % 2 === 0) continue;
    for (let k = 0; k < 3; k += 1) colors.setXYZ(i + k, c.r, c.g, c.b);
  }
  return flat;
}

export class Foes {
  /** After a lost run: nobody looks for him. */
  private atEase = false;
  readonly list: Foe[] = [];
  /** Scales how hard and how fast they hit: set by the difficulty and by how many districts are lit. */
  pace = 1;
  damage = 0.14;
  /** Above 1 when he gives off light: torches find him sooner and from further off. */
  glare = 1;
  private models: Model[] = [];
  private rounds: Round[] = [];
  private tracers: THREE.InstancedMesh;
  private sights: THREE.InstancedMesh;
  private matrix = new THREE.Matrix4();
  private quaternion = new THREE.Quaternion();
  private a = new THREE.Vector3();
  private b = new THREE.Vector3();
  private stretch = new THREE.Vector3();
  private forward = new THREE.Vector3(0, 0, 1);
  private warmth = new THREE.Color();
  private aims = new Map<number, THREE.Vector3>();

  constructor(kit: Kit, scene: THREE.Scene, private city: City, private particles: Particles) {
    const cloth = grainMaps(kit, 'cloth', 311);
    const wear = new THREE.MeshStandardMaterial({ vertexColors: true, map: cloth.map, bumpMap: cloth.bump, bumpScale: 1, roughness: 0.82, envMapIntensity: 1.4 });
    const plate = grainMaps(kit, 'metal', 313);
    const grain = grainMaps(kit, 'wood', 317);
    const steel = new THREE.MeshStandardMaterial({ color: 0xb08a50, map: plate.map, bumpMap: plate.bump, bumpScale: 0.5, roughness: 0.38, metalness: 0.75 });
    const wood = new THREE.MeshStandardMaterial({ color: 0xb47a44, map: grain.map, bumpMap: grain.bump, bumpScale: 0.8, roughness: 0.7 });
    const lens = new THREE.MeshStandardMaterial({ color: 0x222222, map: cloth.map, emissive: 0xffe6b0, emissiveIntensity: 4 });
    const poolTexture = glowTexture(kit);
    // Narrow at the torch, opening towards +z.
    const cone = new THREE.CylinderGeometry(Math.tan(CONE * 0.62) * 11, 0.04, 11, 24, 1, true).translate(0, 5.5, 0).rotateX(Math.PI / 2);

    const figure = (kind: FoeKind): { body: THREE.BufferGeometry; leg: THREE.BufferGeometry; arm: THREE.BufferGeometry } => {
      const heavy = kind === 'thug';
      const coat = heavy ? 0xb83258 : 0xc98c2a;
      const pale = heavy ? 0xf0dcbc : 0x2c3f66;
      const trousers = heavy ? 0x25304c : 0x3c2b3a;
      const mask = heavy ? 0xf6dfa4 : 0xcfe0ee;
      const parts = [
        striped(new THREE.CylinderGeometry(heavy ? 0.29 : 0.25, 0.2, 0.6, 16).scale(1.12, 1, 0.74).translate(0, 1.2, 0), coat, pale, 16),
        striped(new THREE.CylinderGeometry(0.21, 0.31, 0.36, 16).scale(1.05, 1, 0.82).translate(0, 0.82, 0), coat, pale, 16),
        tint(new THREE.SphereGeometry(heavy ? 0.31 : 0.27, 14, 8).scale(1.1, 0.42, 0.74).translate(0, 1.48, 0), coat),
        // A ruff, the mask with its heavy lids and one cheek, and the hat.
        tint(new THREE.TorusGeometry(0.13, 0.05, 6, 18).rotateX(Math.PI / 2).translate(0, 1.55, 0), 0xf2e6d0),
        tint(new THREE.SphereGeometry(0.13, 12, 8).translate(0, 1.69, -0.03), 0x2a2028),
        tint(new THREE.SphereGeometry(0.165, 18, 12).scale(1, 1.14, 0.6).translate(0, 1.7, 0.06), mask),
        tint(new THREE.ConeGeometry(0.03, 0.12, 6).rotateX(Math.PI / 2).translate(0, 1.69, 0.19), mask),
        ...[-1, 1].map((x) => tint(new THREE.SphereGeometry(0.035, 10, 6).scale(1.3, 0.5, 0.5).rotateZ(x * -0.25).translate(x * 0.066, 1.74, 0.146), 0x171020)),
        ...[-1, 1].map((x) => tint(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 12).rotateX(Math.PI / 2).translate(x * 0.095, 1.655, 0.128), 0xd8506e)),
        tint(new THREE.BoxGeometry(0.075, 0.014, 0.02).rotateZ(0.16).translate(0.01, 1.612, 0.142), 0x171020),
        tint(new THREE.CapsuleGeometry(0.072, 0.4, 4, 8).rotateZ(-0.16).translate(-0.34, 1.2, 0), coat),
        tint(new THREE.SphereGeometry(0.066, 8, 6).translate(-0.38, 0.96, 0.05), 0xf2e6d0),
        ...[1.1, 1.24, 1.38].map((y) => tint(new THREE.SphereGeometry(0.026, 8, 6).translate(0, y, 0.2), 0xe8b84a)),
      ];
      if (heavy) parts.push(striped(new THREE.ConeGeometry(0.12, 0.42, 14).rotateX(-0.16).translate(0, 2.02, -0.05), 0x25304c, 0xe8b84a, 6), tint(new THREE.SphereGeometry(0.045, 8, 6).translate(0, 2.23, -0.085), 0xf2e6d0));
      else parts.push(tint(new THREE.CylinderGeometry(0.23, 0.23, 0.025, 20).translate(0, 1.84, -0.01), 0xe6d3a4), tint(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 18).translate(0, 1.9, -0.01), 0xe6d3a4), tint(new THREE.CylinderGeometry(0.144, 0.144, 0.045, 18).translate(0, 1.87, -0.01), 0xb83258));
      const leg = mergeGeometries([
        tint(new THREE.CapsuleGeometry(0.1, 0.52, 4, 10).translate(0, -0.34, 0), trousers),
        tint(new THREE.SphereGeometry(0.1, 10, 7).scale(0.85, 0.62, 1.7).translate(0, -0.75, 0.06), heavy ? 0xe8b84a : 0x1c1a22),
      ]);
      const arm = mergeGeometries([
        striped(new THREE.CapsuleGeometry(0.072, 0.42, 4, 8).rotateX(-Math.PI / 2).translate(0, 0, 0.26), coat, coat, 2),
        tint(new THREE.CylinderGeometry(0.085, 0.075, 0.08, 10).rotateX(Math.PI / 2).translate(0, 0, 0.46), 0xf2e6d0),
        tint(new THREE.SphereGeometry(0.068, 8, 6).translate(0, 0, 0.54), 0xf2e6d0),
      ]);
      return { body: mergeGeometries(parts), leg, arm };
    };
    const looks: Record<FoeKind, ReturnType<typeof figure>> = { thug: figure('thug'), gunner: figure('gunner') };
    const club = mergeGeometries([
      new THREE.CylinderGeometry(0.026, 0.026, 0.95, 8),
      new THREE.CylinderGeometry(0.13, 0.13, 0.34, 14).rotateX(Math.PI / 2).translate(0, 0.5, 0),
      ...[-0.13, 0.13].map((z) => new THREE.CylinderGeometry(0.142, 0.142, 0.05, 14).rotateX(Math.PI / 2).translate(0, 0.5, z)),
    ]).rotateX(-0.5).translate(0, 0.36, 0.72);
    const rifle = mergeGeometries([new THREE.BoxGeometry(0.07, 0.11, 0.62).translate(0, 0, 0.72), new THREE.CylinderGeometry(0.1, 0.1, 0.06, 12).rotateZ(Math.PI / 2).translate(0, -0.1, 0.74), new THREE.CylinderGeometry(0.03, 0.03, 0.34, 8).rotateX(Math.PI / 2).translate(0, 0.02, 1.18), new THREE.CylinderGeometry(0.085, 0.032, 0.14, 12, 1, true).rotateX(Math.PI / 2).translate(0, 0.02, 1.38)]);
    const torch = new THREE.CylinderGeometry(0.05, 0.035, 0.2, 10).rotateX(Math.PI / 2);

    for (let n = 0; n < MOST; n += 1) {
      const kind: FoeKind = n % 5 < 3 ? 'thug' : 'gunner';
      const look = looks[kind];
      const group = new THREE.Group();
      group.name = `foe-${n}`;
      const part = (geometry: THREE.BufferGeometry, material: THREE.Material, into: THREE.Object3D, x: number, y: number, z: number): THREE.Mesh => {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        into.add(mesh);
        return mesh;
      };
      const body = part(look.body, wear, group, 0, 0, 0);
      const legL = part(look.leg, wear, group, -0.12, 0.8, 0);
      const legR = part(look.leg, wear, group, 0.12, 0.8, 0);
      const arm = new THREE.Group();
      arm.position.set(0.31, 1.4, 0.02);
      body.add(arm);
      part(look.arm, wear, arm, 0, 0, 0);
      const gun = part(rifle, steel, arm, 0, 0, 0);
      const mallet = part(club, wood, arm, 0, 0, 0);
      gun.visible = kind === 'gunner';
      mallet.visible = kind === 'thug';
      part(torch, steel, body, -0.36, 1.02, 0.18);
      const glass = part(new THREE.CircleGeometry(0.045, 10), lens, body, -0.36, 1.02, 0.285);
      glass.castShadow = false;
      const ray = buildBeam(cone, 0);
      const beam = ray.mesh;
      beam.position.set(-0.36, 1.02, 0.3);
      beam.rotation.x = 0.09;
      body.add(beam);
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 11).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: poolTexture, color: 0xffd890, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      pool.position.set(-0.3, 0.07, 7.4);
      group.add(pool);
      group.visible = false;
      scene.add(group);
      this.models.push({ detour: 0, group, body, legL, legR, arm, gun, mallet, cone: ray, pool, swing: 0, walk: 0 });
      this.list.push({ id: n, kind, used: false, at: new THREE.Vector3(), facing: 0, state: 'patrol', timer: 0, hp: 1, alert: 0, region: city.start.tiers[0], home: 0 });
    }
    this.tracers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.06, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 3.4, 1.4) }), ROUNDS);
    this.tracers.frustumCulled = false;
    this.tracers.count = 0;
    this.sights = new THREE.InstancedMesh(new THREE.BoxGeometry(0.025, 0.025, 1).translate(0, 0, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.2, 0.15), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }), MOST);
    this.sights.frustumCulled = false;
    this.sights.count = 0;
    scene.add(this.tracers, this.sights);
  }

  clear(): void {
    this.atEase = false;
    for (const f of this.list) f.used = false;
    for (const m of this.models) m.group.visible = false;
    this.rounds.length = 0;
    this.aims.clear();
    this.tracers.count = 0;
    this.sights.count = 0;
  }

  /** Awake and after him. */
  get hunting(): number {
    let n = 0;
    for (const f of this.list) if (f.used && f.state !== 'patrol' && f.state !== 'down') n += 1;
    return n;
  }

  /** How many are mid blow or taking aim. Two at most, so a crowd can be read and answered. */
  private get attacking(): number {
    let n = 0;
    for (const f of this.list) if (f.used && (f.state === 'windup' || f.state === 'aim')) n += 1;
    return n;
  }

  private spawn(kind: FoeKind, region: Box, x: number, z: number, home: number): Foe | null {
    for (const f of this.list) {
      if (f.used || f.kind !== kind) continue;
      f.used = true;
      f.region = region;
      f.at.set(Math.max(region.x0 + 1, Math.min(region.x1 - 1, x)), region.y1, Math.max(region.z0 + 1, Math.min(region.z1 - 1, z)));
      f.facing = Math.random() * Math.PI * 2;
      f.state = 'patrol';
      f.timer = Math.random() * 2;
      f.hp = kind === 'thug' ? 2 : 1;
      f.alert = 0;
      f.home = home;
      const m = this.models[f.id];
      m.group.visible = true;
      m.body.rotation.set(0, 0, 0);
      m.group.rotation.set(0, 0, 0);
      m.swing = 0;
      return f;
    }
    return null;
  }

  /** Word of where he is reaches everyone near: from a drone overhead, a little at a time, or all at once. */
  tell(at: THREE.Vector3, reach: number, amount: number): void {
    for (const f of this.list) if (f.used && f.state === 'patrol' && f.at.distanceTo(at) < reach) f.alert = Math.min(1, f.alert + amount);
  }

  /** Frees a man who is out of sight and out of the way, so there is always someone to answer a call. */
  private relieve(kind: FoeKind, prey: Prey): void {
    if (this.list.some((f) => f.kind === kind && !f.used)) return;
    let pick: Foe | null = null;
    let most = 85;
    for (const f of this.list) {
      const far = f.at.distanceTo(prey.at);
      if (f.kind === kind && f.state === 'patrol' && far > most) { most = far; pick = f; }
    }
    if (pick) { pick.used = false; this.models[pick.id].group.visible = false; }
  }

  /** Sets men walking a roof. */
  garrison(b: Building, thugs: number, gunners: number): void {
    const region = b.tiers[b.tiers.length - 1];
    for (let n = 0; n < thugs + gunners; n += 1) {
      const a = (n / (thugs + gunners)) * Math.PI * 2 + b.id;
      this.spawn(n < thugs ? 'thug' : 'gunner', region, b.x + Math.cos(a) * 7, b.z + Math.sin(a) * 7, n);
    }
  }

  /** Sends men after him onto whatever roof he is standing on. Returns how many came. */
  call(b: Building, prey: Prey, thugs: number, gunners: number): number {
    let region = b.tiers[b.tiers.length - 1];
    for (const t of b.tiers) if (Math.abs(prey.at.y - t.y1) < 1.6) region = t;
    const main = region === b.tiers[b.tiers.length - 1];
    // Up on a stairwell or a tank he is out of a mallet's reach: they send guns instead.
    const swap = prey.at.y - region.y1 > 1.6 ? thugs : 0;
    let came = 0;
    for (let n = 0; n < thugs + gunners; n += 1) {
      const x = main ? b.door.x + (n % 2) * 1.2 : prey.at.x > b.x ? region.x0 + 1.5 : region.x1 - 1.5;
      const z = main ? b.door.z + Math.floor(n / 2) * 1.2 : prey.at.z > b.z ? region.z0 + 1.5 : region.z1 - 1.5;
      const kind: FoeKind = n < thugs - swap ? 'thug' : 'gunner';
      this.relieve(kind, prey);
      const f = this.spawn(kind, region, x, z, n);
      if (!f) continue;
      f.state = 'hunt';
      f.alert = 1;
      f.timer = 0;
      f.facing = Math.atan2(prey.at.x - f.at.x, prey.at.z - f.at.z);
      this.particles.burst(f.at.x, f.at.y + 1, f.at.z, 10, 2, 0.7, 0.5, 0.25, 0.4, 0.2);
      came += 1;
    }
    return came;
  }

  /** The one a strike would go for: near, and more or less ahead. */
  near(at: THREE.Vector3, yaw: number, reach: number): Foe | null {
    let best: Foe | null = null;
    let least = Infinity;
    for (const f of this.list) {
      if (!f.used || f.state === 'down') continue;
      const dx = f.at.x - at.x;
      const dy = f.at.y - at.y;
      const dz = f.at.z - at.z;
      const far = Math.hypot(dx, dy, dz);
      if (far > reach || dy > 3) continue;
      const ahead = (-Math.sin(yaw) * dx - Math.cos(yaw) * dz) / Math.max(0.01, Math.hypot(dx, dz));
      if (ahead < 0.1 && far > 3) continue;
      const score = far - ahead * 3;
      if (score < least) { least = score; best = f; }
    }
    return best;
  }

  /** One blow. Says what came of it. */
  hit(f: Foe, fromX: number, fromZ: number): 'silent' | 'down' | 'hurt' {
    const unaware = f.state === 'patrol' && f.alert < 1;
    const helpless = f.state === 'stunned' || f.state === 'laughing';
    f.hp -= unaware || helpless ? 2 : 1;
    f.facing = Math.atan2(fromX - f.at.x, fromZ - f.at.z);
    const d = Math.hypot(f.at.x - fromX, f.at.z - fromZ) || 1;
    f.at.x += ((f.at.x - fromX) / d) * 0.6;
    f.at.z += ((f.at.z - fromZ) / d) * 0.6;
    if (f.hp <= 0) { f.state = 'down'; f.timer = 5; return unaware ? 'silent' : 'down'; }
    f.state = 'stunned';
    f.timer = 0.6;
    f.alert = 1;
    return 'hurt';
  }

  stun(f: Foe, seconds: number): void {
    if (f.state === 'down') return;
    f.state = 'stunned';
    f.timer = Math.max(f.timer, seconds);
    f.alert = 1;
  }

  /** Laughing gas works on anyone. */
  gas(x: number, y: number, z: number, radius: number): number {
    let n = 0;
    for (const f of this.list) {
      if (!f.used || f.state === 'down' || f.state === 'laughing') continue;
      if (Math.hypot(f.at.x - x, f.at.y + 1 - y, f.at.z - z) > radius) continue;
      f.state = 'laughing';
      f.timer = 5;
      f.alert = 1;
      n += 1;
    }
    return n;
  }

  private walk(f: Foe, x: number, z: number, speed: number, dt: number): number {
    const dx = x - f.at.x;
    const dz = z - f.at.z;
    const far = Math.hypot(dx, dz);
    this.face(f, Math.atan2(dx, dz), dt * 7);
    if (far < 0.05) return far;
    const go = Math.min(far, speed * dt);
    // Blocked by a wall or a tank: he goes round it, some to the left and some to the right.
    const m = this.models[f.id];
    m.detour = Math.max(0, m.detour - dt);
    const bend = m.detour > 0 ? (f.id % 2 ? 1.25 : -1.25) : 0;
    const wx = (dx * Math.cos(bend) - dz * Math.sin(bend)) / far;
    const wz = (dx * Math.sin(bend) + dz * Math.cos(bend)) / far;
    const wasX = f.at.x;
    const wasZ = f.at.z;
    f.at.x += wx * go;
    f.at.z += wz * go;
    this.city.resolve(f.at, 0.4, 1.8);
    if (far > 1.5 && Math.hypot(f.at.x - wasX, f.at.z - wasZ) < go * 0.75) m.detour = 0.9;
    const r = f.region;
    f.at.x = Math.max(r.x0 + 0.9, Math.min(r.x1 - 0.9, f.at.x));
    f.at.z = Math.max(r.z0 + 0.9, Math.min(r.z1 - 0.9, f.at.z));
    f.at.y = r.y1;
    this.models[f.id].walk += go * 2.6;
    return far;
  }

  private face(f: Foe, angle: number, rate: number): void {
    let d = angle - f.facing;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    f.facing += d * Math.min(1, rate);
  }

  /** The run is lost and he is no longer anyone's concern: back to their rounds, until `clear`. */
  standDown(): void {
    this.atEase = true;
    for (const f of this.list) if (f.used) {
      f.alert = 0;
      if (f.state === 'patrol' || f.state === 'down') continue;
      if (f.state !== 'stunned' && f.state !== 'laughing') f.state = 'patrol';
      this.models[f.id].swing = 0;
    }
  }

  update(dt: number, time: number, prey: Prey, events: FoeEvents): void {
    let aiming = 0;
    for (const f of this.list) {
      if (!f.used) continue;
      const m = this.models[f.id];
      f.timer -= dt;
      const dx = prey.at.x - f.at.x;
      const dz = prey.at.z - f.at.z;
      const dy = prey.at.y - f.at.y;
      const flat = Math.hypot(dx, dz);
      const far = Math.hypot(flat, dy);
      const toward = Math.atan2(dx, dz);
      const inRegion = Math.abs(dy) < 2 && prey.at.x > f.region.x0 - 1 && prey.at.x < f.region.x1 + 1 && prey.at.z > f.region.z0 - 1 && prey.at.z < f.region.z1 + 1;
      let sees = false;
      if (far < 60 && f.state !== 'down' && !this.atEase) sees = this.city.clear(f.at.x, f.at.y + 1.6, f.at.z, prey.chest.x, prey.chest.y, prey.chest.z);

      const busy = this.attacking;
      if (f.state === 'patrol') {
        const w = (f.region.x1 - f.region.x0) / 2 - 3;
        const d = (f.region.z1 - f.region.z0) / 2 - 3;
        const leg = Math.floor(time / 9 + f.home * 1.4 + f.id) % 4;
        const mx = (f.region.x0 + f.region.x1) / 2 + (leg === 0 || leg === 3 ? -w : w) * 0.72;
        const mz = (f.region.z0 + f.region.z1) / 2 + (leg < 2 ? -d : d) * 0.72;
        if (this.walk(f, mx, mz, 1.7, dt) < 0.6) f.facing += Math.sin(time * 1.1 + f.id) * dt * 1.2;
        // The torch finds him, or his boots give him away.
        let off = toward - f.facing;
        while (off > Math.PI) off -= Math.PI * 2;
        while (off < -Math.PI) off += Math.PI * 2;
        const lit = sees && far < SIGHT * (0.6 + this.glare * 0.4) && Math.abs(off) < CONE && dy > -6 && dy < 7;
        const heard = sees && prey.grounded && far < 3.6 && Math.hypot(prey.velocity.x, prey.velocity.z) > 5;
        f.alert = Math.max(0, Math.min(1, f.alert + (lit ? dt * (far < 8 ? 3.4 : 1.9) * this.pace * this.glare : heard ? dt * 1.6 : -dt * 0.4)));
        if (f.alert >= 1) {
          f.state = 'hunt';
          f.timer = 0.35;
          events.spotted(f);
          for (const other of this.list) if (other.used && other !== f && other.state === 'patrol' && other.region === f.region) other.alert = Math.max(other.alert, 0.7);
        }
      } else if (f.state === 'hunt') {
        if (!sees && !inRegion) { f.alert -= dt * 0.16; if (f.alert <= 0) { f.state = 'patrol'; f.alert = 0; } }
        else f.alert = 1;
        if (f.kind === 'thug') {
          if (inRegion) {
            this.walk(f, prey.at.x, prey.at.z, 5.4 * (0.85 + this.pace * 0.15), dt);
            if (flat < 1.9 && Math.abs(dy) < 1.7 && f.timer <= 0 && busy < 2) { f.state = 'windup'; f.timer = 0.55 / this.pace; }
          } else if (sees) this.walk(f, prey.at.x, prey.at.z, 3.4, dt);
        } else {
          this.face(f, toward, dt * 6);
          if (inRegion && flat < 5) this.walk(f, f.at.x - dx, f.at.z - dz, 2.2, dt);
          this.face(f, toward, dt * 8);
          if (sees && far < 46 && f.timer <= 0 && busy < 2) {
            f.state = 'aim';
            f.timer = 1.05 / this.pace;
            this.aims.set(f.id, new THREE.Vector3().copy(prey.chest));
          }
        }
      } else if (f.state === 'windup') {
        this.face(f, toward, dt * 5);
        m.swing = Math.min(1, m.swing + dt * 4);
        if (f.timer <= 0) {
          events.swing();
          m.swing = -1;
          if (flat < 2.4 && Math.abs(dy) < 1.7) events.hurt(this.damage, f.at.x, f.at.z, 'thug');
          f.state = 'hunt';
          f.timer = 1.0 / this.pace;
        }
      } else if (f.state === 'aim') {
        this.face(f, toward, dt * 8);
        const aim = this.aims.get(f.id);
        // The line follows him, then holds still just before the shots: that is the moment to move.
        if (aim && f.timer > 0.3) aim.lerp(prey.chest, Math.min(1, dt * 9));
        if (!sees && f.timer > 0.3) { f.state = 'hunt'; f.timer = 0.6; }
        else if (f.timer <= 0) { f.state = 'fire'; f.timer = 0.34; m.swing = 3; }
      } else if (f.state === 'fire') {
        const due = Math.ceil(Math.max(0, f.timer) / 0.12);
        const aim = this.aims.get(f.id);
        if (aim && m.swing > due && this.rounds.length < ROUNDS) {
          m.swing = due;
          this.a.set(f.at.x + Math.sin(f.facing) * 1.2, f.at.y + 1.42, f.at.z + Math.cos(f.facing) * 1.2);
          this.b.subVectors(aim, this.a).normalize();
          this.b.x += (Math.random() - 0.5) * 0.025;
          this.b.y += (Math.random() - 0.5) * 0.02;
          const reach = Math.min(70, this.city.ray(this.a, this.b, 70));
          this.rounds.push({ x: this.a.x, y: this.a.y, z: this.a.z, dx: this.b.x, dy: this.b.y, dz: this.b.z, left: reach, fromX: f.at.x, fromZ: f.at.z });
          this.particles.burst(this.a.x, this.a.y, this.a.z, 4, 3, 0.12, 0.5, 3, 2, 0.8);
          events.shot(f);
        }
        if (f.timer <= 0) { f.state = 'hunt'; f.timer = (1.7 + Math.random() * 0.8) / this.pace; m.swing = 0; }
      } else if (f.state === 'stunned' || f.state === 'laughing') {
        if (f.timer <= 0) { f.state = this.atEase ? 'patrol' : 'hunt'; f.timer = 0.3; }
      } else if (f.state === 'down') {
        if (f.timer <= 0) { f.used = false; m.group.visible = false; continue; }
      }

      // ---- how it looks ------------------------------------------------------
      m.group.visible = far < 170;
      if (!m.group.visible) continue;
      const down = f.state === 'down';
      const laughing = f.state === 'laughing';
      m.group.position.copy(f.at);
      m.group.rotation.y = f.facing;
      const fall = down ? Math.min(1, (5 - f.timer) * 4.5) : 0;
      m.body.rotation.x += ((down ? 0 : f.state === 'stunned' ? 0.4 : laughing ? 0.45 + Math.sin(time * 17) * 0.13 : f.state === 'hunt' ? 0.12 : 0) - m.body.rotation.x) * Math.min(1, dt * 10);
      m.group.rotation.x = -fall * 1.5;
      m.group.position.y = f.at.y + fall * 0.22;
      m.body.position.y = laughing ? Math.abs(Math.sin(time * 17)) * 0.06 : 0;
      const step = Math.sin(m.walk) * (down ? 0.1 : 0.62);
      m.legL.rotation.x = step;
      m.legR.rotation.x = -step;
      if (f.kind === 'thug') {
        if (m.swing < 0) m.swing = Math.min(0, m.swing + dt * 3);
        m.arm.rotation.x = f.state === 'windup' ? -m.swing * 1.7 : m.swing < 0 ? 0.9 * -m.swing : 0.35;
        m.arm.rotation.y = m.swing < 0 ? m.swing * 1.1 : 0;
      } else {
        const aim = this.aims.get(f.id);
        const up = aim && (f.state === 'aim' || f.state === 'fire') ? Math.atan2(aim.y - f.at.y - 1.4, Math.hypot(aim.x - f.at.x, aim.z - f.at.z)) : -0.45;
        m.arm.rotation.x += (-up - m.arm.rotation.x) * Math.min(1, dt * 12);
      }
      const shining = !down && !laughing;
      m.pool.visible = shining && f.state !== 'stunned';
      const heat = f.state === 'patrol' ? f.alert : 1;
      this.warmth.setRGB(1, 0.85 - heat * 0.5, 0.56 - heat * 0.42);
      m.cone.set(this.warmth, shining ? 0.62 : 0);
      if (m.pool.material instanceof THREE.MeshBasicMaterial) m.pool.material.color.copy(this.warmth);
      // A red line from the barrel while he takes aim.
      if (f.state === 'aim' && aiming < MOST) {
        const aim = this.aims.get(f.id);
        if (aim) {
          this.a.set(f.at.x + Math.sin(f.facing) * 1.1, f.at.y + 1.42, f.at.z + Math.cos(f.facing) * 1.1);
          this.b.subVectors(aim, this.a);
          const length = this.b.length();
          this.quaternion.setFromUnitVectors(this.forward, this.b.normalize());
          const wide = f.timer < 0.3 ? 2.6 : 1;
          this.sights.setMatrixAt(aiming, this.matrix.compose(this.a, this.quaternion, this.stretch.set(wide, wide, length)));
          aiming += 1;
        }
      }
    }
    this.sights.count = aiming;
    this.sights.instanceMatrix.needsUpdate = true;

    // ---- rounds in the air ----------------------------------------------------
    for (let n = this.rounds.length - 1; n >= 0; n -= 1) {
      const r = this.rounds[n];
      const go = 58 * dt;
      // Closest approach to his chest along this step.
      const cx = prey.chest.x - r.x;
      const cy = prey.chest.y - 0.25 - r.y;
      const cz = prey.chest.z - r.z;
      const t = Math.max(0, Math.min(go, cx * r.dx + cy * r.dy + cz * r.dz));
      const miss = Math.hypot(cx - r.dx * t, (cy - r.dy * t) * 0.6, cz - r.dz * t);
      r.x += r.dx * go; r.y += r.dy * go; r.z += r.dz * go;
      r.left -= go;
      if (miss < 0.55) {
        events.hurt(this.damage * 0.6, r.fromX, r.fromZ, 'gunner');
        this.rounds.splice(n, 1);
      } else if (r.left <= 0) {
        this.particles.burst(r.x, r.y, r.z, 5, 4, 0.25, 0.14, 2, 1.4, 0.7, -9);
        this.rounds.splice(n, 1);
      }
    }
    this.rounds.forEach((r, n) => {
      this.quaternion.setFromUnitVectors(this.forward, this.a.set(r.dx, r.dy, r.dz).normalize());
      this.tracers.setMatrixAt(n, this.matrix.compose(this.b.set(r.x, r.y, r.z), this.quaternion, this.stretch.set(1, 1, 1)));
    });
    this.tracers.count = this.rounds.length;
    this.tracers.instanceMatrix.needsUpdate = true;
  }
}
