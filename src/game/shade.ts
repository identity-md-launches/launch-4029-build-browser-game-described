// The dark patch under everything that stands on a roof: soft corners where walls
// meet tar, and a blot under each person and drone. It is there at every quality,
// so nothing floats when the moon's shadows are off, and it shows a glider where
// the ground is.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { City, PropKind } from './city';

const MOST = 48;
/** Half the width and depth of each kind of rooftop thing. */
const REACH: Record<PropKind, [number, number]> = { stairs: [1.9, 2.3], ac: [1.8, 1.3], tank: [2, 2], chimney: [1.2, 1.2], vent: [0.6, 0.6], skylight: [2.1, 2.1], mast: [0.6, 0.6], sign: [5.4, 0.5] };

function softTexture(kit: Kit, round: boolean): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 64);
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  const image = ctx.createImageData(64, 64);
  for (let y = 0; y < 64; y += 1) {
    for (let x = 0; x < 64; x += 1) {
      const dx = Math.abs(x - 31.5) / 32;
      const dy = Math.abs(y - 31.5) / 32;
      const far = round ? Math.hypot(dx, dy) : Math.max(dx, dy, Math.hypot(Math.max(0, dx - 0.6), Math.max(0, dy - 0.6)) + 0.6);
      const level = round ? Math.max(0, 1 - far) : Math.min(1, Math.max(0, (1 - far) / 0.36));
      image.data[(y * 64 + x) * 4 + 3] = Math.round(255 * level * level * (3 - 2 * level));
    }
  }
  ctx.putImageData(image, 0, 0);
  return new THREE.CanvasTexture(canvas);
}

export class Shade {
  private blots: THREE.InstancedMesh;
  private matrix = new THREE.Matrix4();
  private count = 0;

  constructor(kit: Kit, scene: THREE.Scene, private city: City) {
    const flat: THREE.BufferGeometry[] = [];
    const patch = (x: number, y: number, z: number, hx: number, hz: number) => { flat.push(new THREE.PlaneGeometry(hx * 2, hz * 2).rotateX(-Math.PI / 2).translate(x, y, z)); };
    for (const b of city.buildings) {
      for (const p of b.props) { const [hx, hz] = REACH[p.kind]; patch(p.x, p.y + 0.03, p.z, hx * 1.45, hz * 1.45 + 0.3); }
      if (b.role === 'generator') patch(b.x, b.roof + 0.03, b.z, 4.6, 2.6);
      if (b.role === 'signal') patch(b.x, b.roof + 0.03, b.z, 2.9, 2.9);
      // Where a tier rises out of the roof below it, and inside each parapet.
      b.tiers.forEach((t, n) => {
        if (n > 0) patch((t.x0 + t.x1) / 2, t.y0 + 0.025, (t.z0 + t.z1) / 2, (t.x1 - t.x0) * 0.62, (t.z1 - t.z0) * 0.62);
        for (const z of [t.z0 + 0.6, t.z1 - 0.6]) patch((t.x0 + t.x1) / 2, t.y1 + 0.02, z, (t.x1 - t.x0) / 2, 1);
        for (const x of [t.x0 + 0.6, t.x1 - 0.6]) patch(x, t.y1 + 0.022, (t.z0 + t.z1) / 2, 1, (t.z1 - t.z0) / 2);
      });
    }
    const still = new THREE.Mesh(mergeGeometries(flat), new THREE.MeshBasicMaterial({ color: 0x000000, map: softTexture(kit, false), transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    still.renderOrder = 1;
    scene.add(still);
    this.blots = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, map: softTexture(kit, true), transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), MOST);
    this.blots.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.blots.frustumCulled = false;
    this.blots.renderOrder = 2;
    this.blots.count = 0;
    scene.add(this.blots);
  }

  begin(): void { this.count = 0; }

  /** A blot on whatever is below this point: tight under a foot, wide and thin from high up. */
  under(x: number, y: number, z: number, size: number): void {
    if (this.count >= MOST) return;
    const ground = this.city.ground(x, z, y + 0.1);
    const drop = y - ground;
    if (drop > 34) return;
    const wide = size * (1 + drop * 0.05);
    this.matrix.makeScale(wide, 1, wide).setPosition(x, ground + 0.05, z);
    this.blots.setMatrixAt(this.count, this.matrix);
    this.count += 1;
  }

  end(): void { this.blots.count = this.count; this.blots.instanceMatrix.needsUpdate = true; }
}
