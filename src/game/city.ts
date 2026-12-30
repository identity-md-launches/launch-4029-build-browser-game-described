// The plan of Gotham as numbers: which building stands where, how high, what is
// on its roof, and the questions the game asks of it (what is under these feet,
// is anything in the way, which ledge is the player looking at). Nothing here
// is drawn; skyline.ts builds what is seen from the same plan.
import * as THREE from 'three';
import { makeRng, type Style } from './textures';

export const GRID = 9;
export const PITCH = 38;
export const HALF = (GRID * PITCH) / 2;
/** Below this the player has reached the street. */
export const STREET = 2.2;
export const PARAPET = 0.45;

export interface Box {
  x0: number; x1: number; y0: number; y1: number; z0: number; z1: number;
  /** A tier of a building: it has a parapet, and a grapple holds on its edge. */
  roof: boolean;
  building: number;
}

export type PropKind = 'stairs' | 'ac' | 'tank' | 'chimney' | 'vent' | 'skylight' | 'mast' | 'sign';
export interface Prop { kind: PropKind; x: number; y: number; z: number; turn: number; size: number }

export interface Building {
  id: number;
  i: number;
  j: number;
  x: number;
  z: number;
  style: Style;
  district: number;
  /** Tiers from the street up. The last is the main roof. */
  tiers: Box[];
  /** Height of the main roof. */
  roof: number;
  props: Prop[];
  role: 'plain' | 'start' | 'generator' | 'signal' | 'spire';
  /** Where the roof door opens: goons called to this roof come out here. */
  door: { x: number; z: number };
}

export interface DistrictPlan { name: string; colour: number; generator: number; style: Style }

export const DISTRICTS: DistrictPlan[] = [
  { name: 'The Narrows', colour: 0xffa04d, generator: 0, style: 'brick' },
  { name: 'Diamond District', colour: 0x7fd4ff, generator: 0, style: 'glass' },
  { name: 'Old Gotham', colour: 0xffd98a, generator: 0, style: 'deco' },
];

const GENERATOR_CELLS: Array<[number, number, number]> = [[1, 5, 44], [7, 5, 60], [4, 1, 56]];
const START_CELL: [number, number] = [4, 7];

export class City {
  readonly buildings: Building[] = [];
  readonly start: Building;
  readonly signal: Building;
  readonly generators: Building[] = [];
  /** Every solid box, by grid cell. No box leaves its cell. */
  private cells: Box[][] = [];
  private tiers: Box[] = [];

  constructor() {
    const rand = makeRng(1939);
    for (let j = 0; j < GRID; j += 1) {
      for (let i = 0; i < GRID; i += 1) {
        const id = j * GRID + i;
        const x = (i - (GRID - 1) / 2) * PITCH;
        const z = (j - (GRID - 1) / 2) * PITCH;
        const angle = Math.atan2(x, -z);
        const district = Math.abs(angle) < Math.PI / 3 ? 2 : angle > 0 ? 1 : 0;
        const generator = GENERATOR_CELLS.findIndex(([gi, gj]) => gi === i && gj === j);
        let role: Building['role'] = 'plain';
        if (generator >= 0) role = 'generator';
        else if (i === START_CELL[0] && j === START_CELL[1]) role = 'start';
        else if (i === 4 && j === 4) role = 'signal';
        const near = GENERATOR_CELLS.some(([gi, gj]) => Math.abs(gi - i) + Math.abs(gj - j) <= 1) || Math.abs(i - 4) + Math.abs(j - 4) <= 1 || Math.abs(i - START_CELL[0]) + Math.abs(j - START_CELL[1]) <= 1;
        if (role === 'plain' && !near && rand() < 0.17) role = 'spire';

        const range: Array<[number, number]> = [[25, 41], [36, 62], [34, 56]];
        let height = range[district][0] + rand() * (range[district][1] - range[district][0]);
        if (role === 'generator') height = GENERATOR_CELLS[generator][2];
        else if (role === 'start') height = 46;
        else if (role === 'signal') height = 72;
        else if (i === 4 && j === 6) height = 34; // low, so the night opens on a view of the city
        else if (role === 'spire') height = 84 + rand() * 26;
        const own = DISTRICTS[district].style;
        const style: Style = role === 'signal' ? 'deco' : rand() < 0.72 ? own : rand() < 0.5 ? 'brick' : 'deco';
        const w = role === 'plain' ? 21 + rand() * 6 : 27;
        const d = role === 'plain' ? 21 + rand() * 6 : 27;
        const tiers: Box[] = [];
        const tier = (inset: number, y0: number, y1: number) => {
          const box: Box = { x0: x - w / 2 + inset, x1: x + w / 2 - inset, y0, y1, z0: z - d / 2 + inset, z1: z + d / 2 - inset, roof: true, building: id };
          tiers.push(box);
        };
        if (role === 'spire') {
          tier(0, 0, height * 0.42);
          tier(3.6, height * 0.42, height * 0.72);
          tier(7, height * 0.72, height);
        } else if (role === 'signal') {
          tier(0, 0, 50);
          tier(3.2, 50, height);
        } else if (role === 'plain' && rand() < 0.4) {
          tier(0, 0, height * (0.68 + rand() * 0.12));
          tier(3.4, tiers[0].y1, height);
        } else {
          tier(0, 0, height);
        }
        const building: Building = { id, i, j, x, z, style, district, tiers, roof: height, props: [], role, door: { x, z } };
        this.buildings.push(building);
        this.tiers.push(...tiers);
        const solids: Box[] = [...tiers];
        this.furnish(building, solids, rand);
        this.cells.push(solids);
        if (generator >= 0) { this.generators[generator] = building; DISTRICTS[district].generator = id; }
      }
    }
    this.start = this.buildings[START_CELL[1] * GRID + START_CELL[0]];
    this.signal = this.buildings[4 * GRID + 4];
  }

  /** Puts things on the main roof, one to a corner, and leaves the middle clear to land on. */
  private furnish(b: Building, solids: Box[], rand: () => number): void {
    const top = b.tiers[b.tiers.length - 1];
    const w = top.x1 - top.x0;
    const d = top.z1 - top.z0;
    const y = top.y1;
    const add = (kind: PropKind, x: number, z: number, hx: number, hz: number, height: number, size = 1, turn = 0) => {
      b.props.push({ kind, x, y, z, turn, size });
      if (height > 0) solids.push({ x0: x - hx, x1: x + hx, y0: y, y1: y + height, z0: z - hz, z1: z + hz, roof: false, building: b.id });
    };
    if (b.role === 'spire') {
      add('mast', b.x, b.z, 0.5, 0.5, 6, 1.5);
      b.door = { x: b.x, z: top.z1 - 1.5 };
      return;
    }
    const corners: Array<[number, number]> = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const first = b.role === 'start' ? 0 : Math.floor(rand() * 4);
    const spot = (n: number, mx: number, mz: number): [number, number] => {
      const [sx, sz] = corners[(first + n) % 4];
      return [b.x + sx * (w / 2 - mx), b.z + sz * (d / 2 - mz)];
    };
    const [sx, sz] = spot(0, 3.4, 3.6);
    add('stairs', sx, sz, 1.6, 2, 2.9);
    b.door = { x: sx + (sx < b.x ? 2.6 : -2.6), z: sz };
    // What the night is about stands in the middle of its roof.
    if (b.role === 'generator') solids.push({ x0: b.x - 3.1, x1: b.x + 3.1, y0: y, y1: y + 2.6, z0: b.z - 1.3, z1: b.z + 1.3, roof: false, building: b.id });
    if (b.role === 'signal') solids.push({ x0: b.x - 1.6, x1: b.x + 1.6, y0: y, y1: y + 3, z0: b.z - 1.1, z1: b.z + 1.1, roof: false, building: b.id });
    if (b.role === 'signal') { const [mx, mz] = spot(2, 3, 3); add('mast', mx, mz, 0.4, 0.4, 5, 1.2); return; }
    const [tx, tz] = spot(2, 3.8, 3.8);
    if (b.role !== 'generator' && (b.style === 'brick' ? rand() < 0.75 : rand() < 0.25)) add('tank', tx, tz, 1.9, 1.9, 6.4);
    else if (rand() < 0.5) add('mast', tx, tz, 0.4, 0.4, 5);
    else add('chimney', tx, tz, 0.9, 0.9, 3.2);
    const [ax, az] = spot(1, 3.2, 3);
    add('ac', ax, az, 1.5, 1, 1.5);
    if (rand() < 0.6) add('ac', ax, az + (az < b.z ? 3 : -3), 1.5, 1, 1.5);
    if (b.role === 'generator') return;
    const [vx, vz] = spot(3, 3.4, 3.4);
    if (rand() < 0.5) add('skylight', vx, vz, 1.8, 1.8, 1.1);
    else { add('vent', vx, vz, 0.5, 0.5, 1.4); add('vent', vx + (vx < b.x ? 1.8 : -1.8), vz, 0.5, 0.5, 1.4); }
    if (b.role === 'plain' && rand() < 0.34) add('sign', b.x, b.z > 0 ? top.z0 + 0.6 : top.z1 - 0.6, 5, 0.25, 0, 1, b.z > 0 ? Math.PI : 0);
  }

  private cell(x: number, z: number): Box[] | null {
    const i = Math.floor((x + HALF) / PITCH);
    const j = Math.floor((z + HALF) / PITCH);
    if (i < 0 || j < 0 || i >= GRID || j >= GRID) return null;
    return this.cells[j * GRID + i];
  }

  buildingAt(x: number, z: number): Building | null {
    const i = Math.floor((x + HALF) / PITCH);
    const j = Math.floor((z + HALF) / PITCH);
    if (i < 0 || j < 0 || i >= GRID || j >= GRID) return null;
    const b = this.buildings[j * GRID + i];
    const base = b.tiers[0];
    // A foot over the edge still counts: he can stand on the lip of a parapet.
    const lip = 0.6;
    return x > base.x0 - lip && x < base.x1 + lip && z > base.z0 - lip && z < base.z1 + lip ? b : null;
  }

  /** The height of the ground under a point: the highest surface not above `feet`. Parapets count as a step up. */
  ground(x: number, z: number, feet: number, radius = 0.35): number {
    const boxes = this.cell(x, z);
    let best = 0;
    if (!boxes) return best;
    for (const b of boxes) {
      if (x < b.x0 - radius || x > b.x1 + radius || z < b.z0 - radius || z > b.z1 + radius) continue;
      let height = b.y1;
      if (b.roof) {
        const edge = Math.min(x - b.x0, b.x1 - x, z - b.z0, b.z1 - z);
        if (edge < 0.62) height += PARAPET;
      }
      if (height <= feet + 0.55 && height > best) best = height;
    }
    return best;
  }

  /** Pushes a standing body out of any wall it is in. Returns the wall it touched, or null. */
  resolve(p: THREE.Vector3, radius: number, tall: number): Box | null {
    const boxes = this.cell(p.x, p.z);
    let hit: Box | null = null;
    if (!boxes) return hit;
    for (const b of boxes) {
      const lip = b.roof ? b.y1 + PARAPET : b.y1;
      if (p.y + 0.55 >= lip || p.y + tall <= b.y0) continue;
      const x0 = b.x0 - radius;
      const x1 = b.x1 + radius;
      const z0 = b.z0 - radius;
      const z1 = b.z1 + radius;
      if (p.x <= x0 || p.x >= x1 || p.z <= z0 || p.z >= z1) continue;
      const left = p.x - x0;
      const right = x1 - p.x;
      const back = p.z - z0;
      const front = z1 - p.z;
      const least = Math.min(left, right, back, front);
      if (least === left) p.x = x0; else if (least === right) p.x = x1; else if (least === back) p.z = z0; else p.z = z1;
      hit = b;
    }
    return hit;
  }

  private static enter(b: Box, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, far: number, grow: number): number {
    let near = 0;
    let end = far;
    const axis = (o: number, d: number, lo: number, hi: number): boolean => {
      if (Math.abs(d) < 1e-7) return o >= lo && o <= hi;
      let a = (lo - o) / d;
      let c = (hi - o) / d;
      if (a > c) { const s = a; a = c; c = s; }
      near = Math.max(near, a);
      end = Math.min(end, c);
      return near <= end;
    };
    if (!axis(ox, dx, b.x0 - grow, b.x1 + grow) || !axis(oy, dy, b.y0 - grow, b.y1 + grow) || !axis(oz, dz, b.z0 - grow, b.z1 + grow)) return Infinity;
    return near;
  }

  /** Distance along a ray to the first building tier it meets, or `far`. */
  ray(origin: THREE.Vector3, direction: THREE.Vector3, far: number, grow = 0): number {
    let best = far;
    for (const b of this.tiers) {
      const cx = (b.x0 + b.x1) / 2 - origin.x;
      const cz = (b.z0 + b.z1) / 2 - origin.z;
      if (cx * cx + cz * cz > (far + 22) * (far + 22)) continue;
      const t = City.enter(b, origin.x, origin.y, origin.z, direction.x, direction.y, direction.z, best, grow);
      if (t < best) best = t;
    }
    return best;
  }

  /** The same, with what stands on the roofs counted too. Slower: for the camera. */
  rayAll(origin: THREE.Vector3, direction: THREE.Vector3, far: number, grow: number): number {
    let best = this.ray(origin, direction, far, grow);
    const near = this.cell(origin.x, origin.z);
    if (near) {
      for (const b of near) {
        if (b.roof) continue;
        const t = City.enter(b, origin.x, origin.y, origin.z, direction.x, direction.y, direction.z, best, grow);
        if (t < best) best = t;
      }
    }
    return best;
  }

  private from = new THREE.Vector3();
  private toward = new THREE.Vector3();
  /** True when nothing solid stands between two points. */
  clear(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
    this.from.set(ax, ay, az);
    this.toward.set(bx - ax, by - ay, bz - az);
    const far = this.toward.length();
    if (far < 0.01) return true;
    this.toward.multiplyScalar(1 / far);
    return this.ray(this.from, this.toward, far) >= far - 0.05;
  }

  private spots: Array<{ x: number; y: number; z: number; nx: number; nz: number; score: number }> = [];
  /**
   * The ledge the player means: of every roof edge within reach that can be
   * seen from the chest, the one nearest the middle of the view.
   */
  ledge(eye: THREE.Vector3, look: THREE.Vector3, chest: THREE.Vector3, reach: number, spread: number, out: Ledge): boolean {
    this.spots.length = 0;
    const limit = Math.cos(spread);
    for (const b of this.tiers) {
      const mx = Math.max(b.x0, Math.min(b.x1, chest.x)) - chest.x;
      const mz = Math.max(b.z0, Math.min(b.z1, chest.z)) - chest.z;
      const my = b.y1 - chest.y;
      if (mx * mx + mz * mz + my * my > reach * reach) continue;
      for (let side = 0; side < 4; side += 1) {
        const nx = side === 0 ? -1 : side === 1 ? 1 : 0;
        const nz = side === 2 ? -1 : side === 3 ? 1 : 0;
        for (let k = 0; k <= 6; k += 1) {
          const t = 0.04 + (k / 6) * 0.92;
          const x = nx < 0 ? b.x0 : nx > 0 ? b.x1 : b.x0 + (b.x1 - b.x0) * t;
          const z = nz < 0 ? b.z0 : nz > 0 ? b.z1 : b.z0 + (b.z1 - b.z0) * t;
          const cx = x - chest.x;
          const cy = b.y1 - chest.y;
          const cz = z - chest.z;
          const away = Math.sqrt(cx * cx + cy * cy + cz * cz);
          if (away > reach || away < 6) continue;
          if (cx * nx + cz * nz > 0) continue; // the far side of the roof
          const ex = x - eye.x;
          const ey = b.y1 - eye.y;
          const ez = z - eye.z;
          const dot = (ex * look.x + ey * look.y + ez * look.z) / Math.max(0.001, Math.sqrt(ex * ex + ey * ey + ez * ez));
          if (dot < limit) continue;
          this.spots.push({ x, y: b.y1 + PARAPET, z, nx, nz, score: Math.acos(Math.min(1, dot)) + away * 0.003 - (cy > 0 ? 0.05 : 0) });
        }
      }
    }
    this.spots.sort((a, c) => a.score - c.score);
    for (let n = 0; n < Math.min(10, this.spots.length); n += 1) {
      const s = this.spots[n];
      if (!this.clear(chest.x, chest.y, chest.z, s.x + s.nx * 0.7, s.y + 0.6, s.z + s.nz * 0.7)) continue;
      out.x = s.x; out.y = s.y; out.z = s.z; out.nx = s.nx; out.nz = s.nz;
      return true;
    }
    return false;
  }
}

/** A point on a roof edge and the way that edge faces. */
export interface Ledge { x: number; y: number; z: number; nx: number; nz: number }
