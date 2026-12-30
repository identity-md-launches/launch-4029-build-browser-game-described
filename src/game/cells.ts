// Power cells: charged canisters standing on roofs, different ones each night.
// A generator takes two. He can take one on the wing by flying through its
// light. The ones he carries circle him, and their glow gives him away.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { GRID, type Building, type City } from './city';
import { glowTexture, grainMaps } from './textures';

export interface Cell { at: THREE.Vector3; building: Building | null; taken: boolean }

const COUNT = 9;
const REACH = 2.9;
const BLUE = 0x3f8cff;

export class Cells {
  readonly list: Cell[] = [];
  private stands: THREE.Group[] = [];
  private cores: THREE.Mesh[] = [];
  private beams: THREE.Mesh[] = [];
  private beamMaterials: THREE.MeshBasicMaterial[] = [];
  private halos: THREE.Sprite[] = [];
  private carried: THREE.InstancedMesh;
  private matrix = new THREE.Matrix4();
  private turn = new THREE.Quaternion();
  private lean = new THREE.Euler();
  private size = new THREE.Vector3(1, 1, 1);
  private spot = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, private city: City) {
    const plate = grainMaps(kit, 'metal', 511);
    const steel = new THREE.MeshStandardMaterial({ color: 0x5b6673, map: plate.map, bumpMap: plate.bump, bumpScale: 0.6, roughness: 0.42, metalness: 0.75 });
    const plasma = new THREE.MeshStandardMaterial({ color: 0x0b1a33, map: plate.map, emissive: BLUE, emissiveIntensity: 2.6, roughness: 0.2, metalness: 0.1 });
    const stand = mergeGeometries([
      new THREE.CylinderGeometry(0.62, 0.78, 0.22, 6).translate(0, 0.11, 0),
      new THREE.CylinderGeometry(0.4, 0.5, 0.18, 6).translate(0, 0.32, 0),
      ...[0, 1, 2].map((k) => new THREE.BoxGeometry(0.08, 1.5, 0.14).translate(0.5, 0.9, 0).rotateY((k * Math.PI * 2) / 3)),
      new THREE.TorusGeometry(0.5, 0.05, 6, 24).rotateX(Math.PI / 2).translate(0, 1.62, 0),
    ].map((g) => g.toNonIndexed()));
    const canister = mergeGeometries([new THREE.CylinderGeometry(0.26, 0.26, 0.8, 16), new THREE.CylinderGeometry(0.33, 0.33, 0.1, 16).translate(0, 0.45, 0), new THREE.CylinderGeometry(0.33, 0.33, 0.1, 16).translate(0, -0.45, 0), new THREE.TorusGeometry(0.29, 0.035, 6, 20).rotateX(Math.PI / 2)]);
    const fadeCanvas = kit.canvas2d(8, 128);
    const ctx = fadeCanvas.getContext('2d') as CanvasRenderingContext2D;
    const fade = ctx.createLinearGradient(0, 0, 0, 128);
    fade.addColorStop(0, 'rgba(255, 255, 255, 0)');
    fade.addColorStop(1, 'rgba(255, 255, 255, 1)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 8, 128);
    const fadeMap = new THREE.CanvasTexture(fadeCanvas);
    const glow = glowTexture(kit);
    const column = new THREE.CylinderGeometry(1.1, 0.5, 34, 16, 1, true).translate(0, 18, 0);
    for (let n = 0; n < COUNT; n += 1) {
      const group = new THREE.Group();
      group.name = `cell-${n}`;
      const frame = new THREE.Mesh(stand, steel);
      frame.castShadow = true;
      frame.receiveShadow = true;
      const core = new THREE.Mesh(canister, plasma);
      core.position.y = 1.35;
      const beamMaterial = new THREE.MeshBasicMaterial({ map: fadeMap, color: BLUE, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
      const beam = new THREE.Mesh(column, beamMaterial);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: BLUE, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
      halo.position.y = 1.4;
      halo.scale.setScalar(4.4);
      group.add(frame, core, beam, halo);
      group.visible = false;
      scene.add(group);
      this.stands.push(group);
      this.cores.push(core);
      this.beams.push(beam);
      this.beamMaterials.push(beamMaterial);
      this.halos.push(halo);
      this.list.push({ at: new THREE.Vector3(0, -500, 0), building: null, taken: true });
    }
    this.carried = new THREE.InstancedMesh(canister, plasma, COUNT);
    this.carried.frustumCulled = false;
    this.carried.count = 0;
    scene.add(this.carried);
  }

  /** Sets the night's cells out: the first where he can see it from the start, the rest spread over the three districts. */
  reset(): Building[] {
    const picked: Building[] = [this.city.buildings[6 * GRID + 4]];
    const apart = (b: Building, least: number) => picked.every((o) => Math.abs(o.i - b.i) + Math.abs(o.j - b.j) >= least);
    for (const [district, want] of [[0, 2], [1, 2], [2, 4]]) {
      const from = this.city.buildings.filter((b) => (b.role === 'plain' || b.role === 'spire') && b.district === district && Math.abs(b.i - 4) <= 3 && b.j >= 1 && b.j <= 7);
      for (let n = from.length - 1; n > 0; n -= 1) {
        const k = Math.floor(Math.random() * (n + 1));
        const hold = from[n];
        from[n] = from[k];
        from[k] = hold;
      }
      let got = 0;
      // Well spread, and never next door to a generator while there is anywhere else: the night is in the crossing.
      for (const least of [4, 3, 2, 1]) for (const b of from) if (got < want && apart(b, least) && (least < 2 || this.city.generators.every((g) => Math.abs(g.i - b.i) + Math.abs(g.j - b.j) >= 2))) { picked.push(b); got += 1; }
    }
    this.list.forEach((cell, n) => {
      const b = n < picked.length ? picked[n] : null;
      cell.building = b;
      cell.taken = b === null;
      if (b) cell.at.set(b.x, b.roof + 1.4, b.z + (b.role === 'spire' ? 3.4 : 0));
      const group = this.stands[n];
      group.visible = b !== null;
      if (b) group.position.set(cell.at.x, b.roof, cell.at.z);
    });
    return picked;
  }

  /** The cells still standing, nearest first. */
  nearest(from: THREE.Vector3, most: number): Cell[] {
    return this.list.filter((c) => !c.taken).sort((a, b) => a.at.distanceTo(from) - b.at.distanceTo(from)).slice(0, most);
  }

  /** Returns the cell he touched this frame, if any. `chest` is where he is; `eye` is the camera. */
  update(dt: number, time: number, chest: THREE.Vector3, eye: THREE.Vector3, carrying: number): Cell | null {
    let touched: Cell | null = null;
    this.list.forEach((cell, n) => {
      const live = !cell.taken;
      this.cores[n].visible = live;
      this.beams[n].visible = live;
      this.halos[n].visible = live;
      if (!live) return;
      this.cores[n].rotation.y += dt * 1.8;
      this.cores[n].position.y = 1.4 + Math.sin(time * 2 + n) * 0.08;
      this.beamMaterials[n].opacity = 0.34 * Math.max(0.15, Math.min(1, (cell.at.distanceTo(eye) - 8) / 36));
      this.spot.copy(cell.at).sub(chest);
      this.spot.y *= 0.7;
      if (this.spot.length() < REACH) touched = cell;
    });
    this.carried.count = Math.min(COUNT, carrying);
    for (let n = 0; n < this.carried.count; n += 1) {
      const a = time * 2.1 + (n / this.carried.count) * Math.PI * 2;
      this.spot.set(chest.x + Math.cos(a) * 0.95, chest.y - 0.1 + Math.sin(time * 3 + n) * 0.12, chest.z + Math.sin(a) * 0.95);
      this.turn.setFromEuler(this.lean.set(0.4, a, 0.3));
      this.carried.setMatrixAt(n, this.matrix.compose(this.spot, this.turn, this.size.setScalar(0.42)));
    }
    this.carried.instanceMatrix.needsUpdate = true;
    return touched;
  }
}
