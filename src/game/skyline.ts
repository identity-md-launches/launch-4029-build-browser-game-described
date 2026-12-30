// What is seen of Vesper City: walls, roofs, rooftop clutter, streets with traffic,
// the far skyline, the sky and the moon. It is built from the plan in city.ts.
// It also owns the lights of the three districts, which come back on block by
// block from the generator outwards.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { DISTRICTS, HALF, PARAPET, PITCH, type Building, type City } from './city';
import { FACADE, facadeMaps, glowTexture, grainMaps, makeRng, roofMaps, signTexture, streetMaps, type FacadeMaps, type Style } from './textures';

export interface Skyline {
  moon: THREE.DirectionalLight;
  /** 0 to 1 for each district: how much of it is lit. */
  readonly lit: number[];
  /** 0 to 1: how near the grid is to failing. The city browns out and stutters with it. */
  strain: number;
  /** 0 to 1: lightning at this moment, and the compass angle it stands at. */
  flash: number;
  bolt: number;
  /** Starts the lights of a district coming back, spreading from a point. */
  light(district: number): void;
  reset(): void;
  update(dt: number, time: number, focus: THREE.Vector3): void;
}

interface Lamp { material: THREE.MeshStandardMaterial; district: number; delay: number; full: number; seed: number }

let reflection: { renderer: THREE.WebGLRenderer; texture: THREE.Texture } | null = null;
/** A small night sky for every surface to reflect: moon, cloud and the last glow on the horizon. Made once. */
export function reflections(kit: Kit): THREE.Texture {
  if (reflection && reflection.renderer === kit.renderer) return reflection.texture;
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 12);
  const at = dome.getAttribute('position');
  const colors = new Float32Array(at.count * 3);
  for (let i = 0; i < at.count; i += 1) {
    const t = Math.min(1, Math.max(0, (at.getY(i) / 20) * 0.5 + 0.5));
    const rim = Math.max(0, 1 - Math.abs(t - 0.52) * 7);
    colors[i * 3] = 0.03 + t * 0.12 + rim * 0.16;
    colors[i * 3 + 1] = 0.04 + t * 0.17 + rim * 0.13;
    colors[i * 3 + 2] = 0.07 + t * 0.3 + rim * 0.16;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const blob = (x: number, y: number, z: number, radius: number, r: number, g: number, b: number) => {
    const material = new THREE.MeshBasicMaterial();
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  blob(-9, 11, -10, 2.6, 7, 9, 13);
  blob(8, 13, 6, 5, 0.7, 0.9, 1.4);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.04).texture;
  generator.dispose();
  reflection = { renderer: kit.renderer, texture };
  return texture;
}

/** The four walls of a box, with a facade repeating every FACADE metres. */
function walls(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, shift: number): THREE.BufferGeometry {
  const position: number[] = [];
  const normal: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const quad = (ax: number, az: number, bx: number, bz: number, nx: number, nz: number, offset: number) => {
    const at = position.length / 3;
    const length = Math.hypot(bx - ax, bz - az);
    // Whole windows only: the width is rounded to an eighth of the texture.
    const u = Math.max(0.125, Math.round((length / FACADE) * 8) / 8);
    position.push(ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y1, az);
    for (let i = 0; i < 4; i += 1) normal.push(nx, 0, nz);
    const v0 = y0 / FACADE;
    const v1 = y1 / FACADE;
    uv.push(offset, v0, offset + u, v0, offset + u, v1, offset, v1);
    index.push(at, at + 1, at + 2, at, at + 2, at + 3);
  };
  quad(x0, z1, x1, z1, 0, 1, shift);
  quad(x1, z0, x0, z0, 0, -1, shift + 0.25);
  quad(x1, z1, x1, z0, 1, 0, shift + 0.5);
  quad(x0, z0, x0, z1, -1, 0, shift + 0.75);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

/** A box with its texture coordinates in metres over `tile`. */
function block(x: number, y: number, z: number, w: number, h: number, d: number, tile = 2, turn = 0): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.getAttribute('uv');
  const size: Array<[number, number]> = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let i = 0; i < uv.count; i += 1) {
    const [a, b] = size[Math.floor(i / 4)];
    uv.setXY(i, (uv.getX(i) * a) / tile, (uv.getY(i) * b) / tile);
  }
  if (turn !== 0) g.rotateY(turn);
  g.translate(x, y + h / 2, z);
  return g;
}

function tube(x: number, y: number, z: number, r0: number, r1: number, h: number, sides = 12): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(r0, r1, h, sides);
  g.translate(x, y + h / 2, z);
  return g;
}

type Trim = 'stone' | 'metal' | 'wood' | 'dark';

/** Collects small geometry by material and by part of town, so a whole neighbourhood of clutter is one draw. */
class Clutter {
  private lists = new Map<string, THREE.BufferGeometry[]>();
  constructor(private materials: Map<Trim, THREE.Material>) {}
  add(b: Building, trim: Trim, geometry: THREE.BufferGeometry): void {
    const key = `${trim}:${Math.floor(b.i / 3)}:${Math.floor(b.j / 3)}`;
    const list = this.lists.get(key);
    if (list) list.push(geometry); else this.lists.set(key, [geometry]);
  }
  build(scene: THREE.Scene): void {
    for (const [key, list] of this.lists) {
      const trim: Trim = key.startsWith('stone') ? 'stone' : key.startsWith('metal') ? 'metal' : key.startsWith('wood') ? 'wood' : 'dark';
      const merged = mergeGeometries(list);
      const mesh = new THREE.Mesh(merged, this.materials.get(trim));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      for (const g of list) g.dispose();
    }
  }
}

function furnish(b: Building, clutter: Clutter): void {
  for (const t of b.tiers) {
    const w = t.x1 - t.x0;
    const d = t.z1 - t.z0;
    const trim: Trim = b.style === 'glass' ? 'metal' : 'stone';
    // Parapet, and a cornice that stands proud under it.
    for (const [z, face] of [[t.z0 + 0.25, -1], [t.z1 - 0.25, 1]]) {
      clutter.add(b, trim, block((t.x0 + t.x1) / 2, t.y1, z, w, PARAPET, 0.5));
      clutter.add(b, trim, block((t.x0 + t.x1) / 2, t.y1 - 0.9, z + face * 0.45, w + 1.3, 0.5, 0.6));
    }
    for (const [x, face] of [[t.x0 + 0.25, -1], [t.x1 - 0.25, 1]]) {
      clutter.add(b, trim, block(x, t.y1, (t.z0 + t.z1) / 2, 0.5, PARAPET, d));
      clutter.add(b, trim, block(x + face * 0.45, t.y1 - 0.9, (t.z0 + t.z1) / 2, 0.6, 0.5, d + 1.3));
    }
    if (b.style === 'deco') {
      // Corner piers and a gargoyle leaning out of each.
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const cx = sx < 0 ? t.x0 : t.x1;
        const cz = sz < 0 ? t.z0 : t.z1;
        clutter.add(b, 'stone', block(cx, Math.max(t.y0, t.y1 - 9), cz, 1.3, Math.min(9, t.y1 - t.y0) + 1.0, 1.3));
        const beast = new THREE.ConeGeometry(0.42, 2.4, 6);
        beast.rotateX(Math.PI / 2 + 0.25);
        beast.translate(0, 0, 1.4);
        beast.rotateY(Math.atan2(sx, sz));
        beast.translate(cx, t.y1 - 0.2, cz);
        clutter.add(b, 'stone', beast);
        const wing = new THREE.ConeGeometry(0.9, 0.35, 3);
        wing.rotateY(Math.atan2(sx, sz));
        wing.translate(cx + sx * 0.7, t.y1 + 0.35, cz + sz * 0.7);
        clutter.add(b, 'stone', wing);
      }
    }
  }
  if (b.style === 'brick') {
    // A fire escape down one side.
    const t = b.tiers[0];
    const x = t.x1 + 0.7;
    for (let y = t.y1 - 3.5; y > Math.max(4, t.y1 - 32); y -= 3.5) {
      clutter.add(b, 'dark', block(x, y, b.z, 1.4, 0.1, 5));
      clutter.add(b, 'dark', block(x + 0.65, y + 0.9, b.z, 0.06, 0.06, 5));
      const flight = new THREE.BoxGeometry(0.7, 0.08, 5);
      flight.rotateX((y / 3.5) % 2 < 1 ? 0.62 : -0.62);
      flight.translate(x, y + 1.75, b.z);
      clutter.add(b, 'dark', flight);
    }
  }
  for (const p of b.props) {
    const { x, y, z } = p;
    if (p.kind === 'stairs') {
      clutter.add(b, 'stone', block(x, y, z, 3.2, 2.7, 4));
      clutter.add(b, 'dark', block(x, y + 2.7, z, 3.6, 0.2, 4.4));
      clutter.add(b, 'metal', block(x + (b.door.x > x ? 1.62 : -1.62), y, z, 0.12, 2.1, 1.1));
    } else if (p.kind === 'ac') {
      clutter.add(b, 'metal', block(x, y + 0.2, z, 2.9, 1.2, 1.9));
      clutter.add(b, 'dark', tube(x - 0.7, y + 1.4, z, 0.55, 0.55, 0.12, 14));
      clutter.add(b, 'dark', tube(x + 0.7, y + 1.4, z, 0.55, 0.55, 0.12, 14));
      clutter.add(b, 'dark', block(x, y, z, 2.6, 0.2, 1.6));
      clutter.add(b, 'metal', block(x + 2.2, y + 0.25, z, 1.7, 0.4, 0.5));
    } else if (p.kind === 'tank') {
      for (const [lx, lz] of [[-1.3, -1.3], [1.3, -1.3], [1.3, 1.3], [-1.3, 1.3]]) clutter.add(b, 'dark', block(x + lx, y, z + lz, 0.22, 2.4, 0.22));
      clutter.add(b, 'dark', block(x, y + 1.1, z, 2.9, 0.12, 0.12));
      clutter.add(b, 'dark', block(x, y + 1.1, z, 0.12, 0.12, 2.9));
      clutter.add(b, 'wood', tube(x, y + 2.4, z, 1.75, 1.85, 3.1, 18));
      clutter.add(b, 'dark', tube(x, y + 3.1, z, 1.83, 1.85, 0.1, 18));
      clutter.add(b, 'dark', tube(x, y + 4.5, z, 1.8, 1.81, 0.1, 18));
      clutter.add(b, 'metal', tube(x, y + 5.5, z, 0.05, 2.0, 1.1, 18));
    } else if (p.kind === 'chimney') {
      clutter.add(b, 'stone', block(x, y, z, 1.7, 3, 1.7));
      clutter.add(b, 'stone', block(x, y + 3, z, 2, 0.25, 2));
      clutter.add(b, 'dark', tube(x - 0.35, y + 3.2, z, 0.2, 0.25, 0.7, 8));
      clutter.add(b, 'dark', tube(x + 0.35, y + 3.2, z, 0.2, 0.25, 0.7, 8));
    } else if (p.kind === 'vent') {
      clutter.add(b, 'metal', tube(x, y, z, 0.3, 0.3, 1.1, 10));
      clutter.add(b, 'metal', new THREE.SphereGeometry(0.48, 10, 6).translate(x, y + 1.2, z));
    } else if (p.kind === 'skylight') {
      clutter.add(b, 'stone', block(x, y, z, 3.6, 0.5, 3.6));
      const glass = new THREE.CylinderGeometry(0.3, 2.3, 0.7, 4);
      glass.rotateY(Math.PI / 4);
      glass.translate(x, y + 0.85, z);
      clutter.add(b, 'metal', glass);
    } else if (p.kind === 'mast') {
      const tall = 9 * p.size;
      clutter.add(b, 'dark', tube(x, y, z, 0.06, 0.2, tall, 6));
      for (let k = 1; k < 5; k += 1) clutter.add(b, 'dark', block(x, y + (tall * k) / 5.5, z, 1.8 - k * 0.3, 0.07, 0.07, 2, k * 0.8));
      clutter.add(b, 'stone', block(x, y, z, 0.9, 0.35, 0.9));
    } else {
      for (const s of [-4, 0, 4]) clutter.add(b, 'dark', block(x + s, y, z, 0.2, 3, 0.2));
      clutter.add(b, 'dark', block(x, y + 2.3, z, 10.6, 2.9, 0.2));
    }
  }
}

const SKY_VERTEX = `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;
const SKY_FRAGMENT = `
varying vec3 vDir;
uniform float uTime;
uniform float uGlow;
uniform vec3 uMoon;
uniform float uFlash;
uniform float uBolt;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 col = mix(vec3(0.030, 0.048, 0.082), vec3(0.008, 0.013, 0.030), smoothstep(0.0, 0.7, up));
  col += mix(vec3(0.010, 0.026, 0.024), vec3(0.17, 0.085, 0.035), uGlow) * exp(-up * 6.0);
  float m = max(dot(d, uMoon), 0.0);
  vec2 q = d.xz / (0.16 + up) * 1.15 + vec2(uTime * 0.006, uTime * 0.0025);
  float c = smoothstep(0.38, 0.82, fbm(q + noise(q * 2.4) * 0.5));
  float star = step(0.9972, hash(floor(d.xz / (0.35 + up) * 210.0))) * smoothstep(0.15, 0.5, up);
  col += star * vec3(0.5, 0.55, 0.65) * (1.0 - c);
  if (m > 0.9985) {
    float disc = smoothstep(0.99885, 0.99915, m);
    float pock = 0.72 + 0.28 * fbm(d.xy * 46.0);
    col += disc * vec3(1.9, 2.05, 2.3) * pock * (1.0 - c * 0.7);
  }
  col += vec3(0.16, 0.21, 0.30) * pow(m, 48.0) + vec3(0.05, 0.07, 0.10) * pow(m, 7.0);
  vec3 cloud = mix(vec3(0.030, 0.042, 0.066), vec3(0.115, 0.080, 0.062), uGlow * 0.8) + vec3(0.16, 0.20, 0.28) * pow(m, 9.0);
  col = mix(col, cloud, c * 0.82 * smoothstep(0.0, 0.14, d.y));
  if (uFlash > 0.01) {
    // The cloud lit from inside, and the bolt itself: a line that wanders as it falls, with one branch.
    float side = dot(normalize(d.xz + vec2(1e-4)), vec2(sin(uBolt), -cos(uBolt)));
    col += vec3(0.30, 0.36, 0.52) * uFlash * (0.25 + c) * smoothstep(-0.2, 1.0, side) * smoothstep(0.0, 0.25, d.y);
    float angle = atan(d.x * cos(uBolt) + d.z * sin(uBolt), max(0.001, d.x * sin(uBolt) - d.z * cos(uBolt)));
    float seed = uBolt * 37.0;
    float wander = (noise(vec2(d.y * 11.0, seed)) - 0.5) * 0.16 + (noise(vec2(d.y * 46.0, seed + 9.0)) - 0.5) * 0.045;
    float fork = wander + (0.42 - d.y) * 0.5 * step(d.y, 0.42);
    float bolt = 0.0016 / (abs(angle - wander) + 0.0012) + 0.0007 / (abs(angle - fork) + 0.0012) * step(d.y, 0.42);
    col += vec3(1.3, 1.5, 2.2) * min(bolt, 1.6) * uFlash * step(0.0, side) * smoothstep(0.02, 0.1, d.y) * smoothstep(0.75, 0.55, d.y);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function buildSkyline(kit: Kit, scene: THREE.Scene, city: City): Skyline {
  const low = kit.quality === 'low';
  scene.fog = new THREE.FogExp2(0x0b1420, 0.0052);

  // ---- light ---------------------------------------------------------------
  const moonAt = new THREE.Vector3(-0.74, 0.56, 0.3).normalize();
  const moon = new THREE.DirectionalLight(0xb4ccff, 2.7);
  moon.castShadow = !low;
  const shadow = kit.quality === 'high' ? 2048 : 1024;
  moon.shadow.mapSize.set(shadow, shadow);
  const span = 46;
  moon.shadow.camera.left = -span;
  moon.shadow.camera.right = span;
  moon.shadow.camera.top = span;
  moon.shadow.camera.bottom = -span;
  moon.shadow.camera.near = 10;
  moon.shadow.camera.far = 260;
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.06;
  scene.add(moon, moon.target);
  const fill = new THREE.HemisphereLight(0x7f9ad0, 0x2a3342, 1.25);
  scene.add(fill);

  // ---- materials -----------------------------------------------------------
  const maps: Record<Style, FacadeMaps> = { brick: facadeMaps(kit, 'brick', 11), deco: facadeMaps(kit, 'deco', 23), glass: facadeMaps(kit, 'glass', 37) };
  const lamps: Lamp[] = [];
  const facade = (style: Style, district: number, delay: number, seed: number): THREE.MeshStandardMaterial => {
    const set = maps[style];
    const material = new THREE.MeshStandardMaterial({
      map: set.map, bumpMap: set.bump, bumpScale: style === 'glass' ? 1.2 : 2.6, roughnessMap: set.rough, roughness: 1, metalness: style === 'glass' ? 0.25 : 0.02,
      emissive: 0xffffff, emissiveMap: set.glow, emissiveIntensity: 0,
    });
    material.color.setHSL(0.6, 0.06, 0.86 + (seed % 7) * 0.02);
    lamps.push({ material, district, delay, full: 1.25, seed });
    return material;
  };
  const roofSet = roofMaps(kit);
  const roofMaterial = new THREE.MeshStandardMaterial({ map: roofSet.map, bumpMap: roofSet.bump, bumpScale: 1.4, roughnessMap: roofSet.rough, roughness: 1, metalness: 0.02 });
  const stone = grainMaps(kit, 'stone', 101);
  const metal = grainMaps(kit, 'metal', 103);
  const wood = grainMaps(kit, 'wood', 107);
  const trims = new Map<Trim, THREE.Material>([
    ['stone', new THREE.MeshStandardMaterial({ color: 0x8b8983, map: stone.map, bumpMap: stone.bump, bumpScale: 2, roughness: 0.9 })],
    ['metal', new THREE.MeshStandardMaterial({ color: 0x76808c, map: metal.map, bumpMap: metal.bump, bumpScale: 0.6, roughness: 0.48, metalness: 0.7 })],
    ['wood', new THREE.MeshStandardMaterial({ color: 0x7a5a42, map: wood.map, bumpMap: wood.bump, bumpScale: 3, roughness: 0.85 })],
    ['dark', new THREE.MeshStandardMaterial({ color: 0x343a44, map: metal.map, bumpMap: metal.bump, bumpScale: 0.6, roughness: 0.6, metalness: 0.55 })],
  ]);

  // ---- the city ------------------------------------------------------------
  const clutter = new Clutter(trims);
  const roofs: THREE.BufferGeometry[] = [];
  const SIGNS = ['CANDLE AND SON', 'HOTEL ORLA', 'VESPER POST', 'TIDEWATER', 'PARLOUR', 'IRIS BAR', 'LANTERN CLUB', 'OX AND ANCHOR'];
  const neon = [0xff5a3c, 0x54d8ff, 0xffc14a, 0xc77dff];
  let signs = 0;
  const wave = (b: Building): number => {
    const g = city.generators[b.district];
    return Math.hypot(b.x - g.x, b.z - g.z) * 0.02;
  };
  for (const b of city.buildings) {
    const parts = b.tiers.map((t, n) => walls(t.x0, t.x1, t.y0, t.y1, t.z0, t.z1, ((b.id * 5 + n * 3) % 8) / 8));
    const mesh = new THREE.Mesh(parts.length > 1 ? mergeGeometries(parts) : parts[0], facade(b.style, b.district, wave(b), b.id));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    for (const t of b.tiers) {
      const top = new THREE.PlaneGeometry(t.x1 - t.x0, t.z1 - t.z0).rotateX(-Math.PI / 2);
      const uv = top.getAttribute('uv');
      for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * ((t.x1 - t.x0) / 12) + b.i * 0.37, uv.getY(i) * ((t.z1 - t.z0) / 12) + b.j * 0.21);
      top.translate((t.x0 + t.x1) / 2, t.y1, (t.z0 + t.z1) / 2);
      roofs.push(top);
    }
    furnish(b, clutter);
    const sign = b.props.find((p) => p.kind === 'sign');
    if (sign) {
      const map = signTexture(kit, SIGNS[signs % SIGNS.length]);
      const material = new THREE.MeshStandardMaterial({ color: 0x20242c, emissive: neon[signs % neon.length], emissiveMap: map, emissiveIntensity: 0, roughness: 0.4, metalness: 0.4 });
      lamps.push({ material, district: b.district, delay: wave(b) + 0.4, full: 2.6, seed: b.id });
      for (const side of [0, Math.PI]) {
        const board = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 2.6), material);
        board.rotation.y = sign.turn + side;
        const out = 0.13;
        board.position.set(sign.x + Math.sin(sign.turn + side) * out, sign.y + 3.75, sign.z + Math.cos(sign.turn + side) * out);
        scene.add(board);
      }
      signs += 1;
    }
  }
  const roof = new THREE.Mesh(mergeGeometries(roofs), roofMaterial);
  roof.receiveShadow = true;
  scene.add(roof);
  clutter.build(scene);

  // ---- streets: one block, repeated, with its own lamps for each district ----
  const street = streetMaps(kit, PITCH, 26);
  const REACH = 8;
  const tile = new THREE.PlaneGeometry(PITCH, PITCH).rotateX(-Math.PI / 2);
  const districtOf = (x: number, z: number): number => {
    const angle = Math.atan2(x, -z);
    return Math.abs(angle) < Math.PI / 3 ? 2 : angle > 0 ? 1 : 0;
  };
  const cells: Array<Array<[number, number]>> = [[], [], []];
  for (let j = -REACH; j <= REACH; j += 1) for (let i = -REACH; i <= REACH; i += 1) cells[districtOf(i * PITCH, j * PITCH)].push([i * PITCH, j * PITCH]);
  const matrix = new THREE.Matrix4();
  cells.forEach((list, district) => {
    const material = new THREE.MeshStandardMaterial({ map: street.map, emissive: 0xffffff, emissiveMap: street.glow, emissiveIntensity: 0, roughness: 0.62, metalness: 0.05 });
    lamps.push({ material, district, delay: 0.5, full: 1.6, seed: 200 + district });
    const ground = new THREE.InstancedMesh(tile, material, list.length);
    list.forEach(([x, z], n) => ground.setMatrixAt(n, matrix.makeTranslation(x, 0, z)));
    ground.frustumCulled = false;
    scene.add(ground);
  });

  // ---- the skyline beyond the districts --------------------------------------
  const rand = makeRng(77);
  const shapes: Array<{ style: Style; geometry: THREE.BufferGeometry; tops: THREE.BufferGeometry }> = [];
  const tower = (style: Style, w: number, h: number, stepped: boolean) => {
    const parts = stepped ? [walls(-w / 2, w / 2, 0, h * 0.6, -w / 2, w / 2, 0), walls(-w * 0.34, w * 0.34, h * 0.6, h, -w * 0.34, w * 0.34, 0.25)] : [walls(-w / 2, w / 2, 0, h, -w / 2, w / 2, 0.5)];
    const caps = stepped ? [block(0, h * 0.6 - 0.5, 0, w, 0.6, w), block(0, h - 0.5, 0, w * 0.68, 0.6, w * 0.68), tube(0, h, 0, 0.1, w * 0.2, h * 0.22, 6)] : [block(0, h - 0.5, 0, w + 1, 1.2, w + 1), block(w * 0.2, h, w * 0.1, w * 0.3, 4, w * 0.3)];
    shapes.push({ style, geometry: mergeGeometries(parts), tops: mergeGeometries(caps) });
  };
  tower('brick', 27, 52, false);
  tower('deco', 28, 86, true);
  tower('glass', 26, 118, true);
  tower('glass', 28, 74, false);
  const outer: Array<Array<{ x: number; z: number; turn: number; lift: number }>> = [];
  for (let n = 0; n < shapes.length * 3; n += 1) outer.push([]);
  for (let j = -REACH; j <= REACH; j += 1) {
    for (let i = -REACH; i <= REACH; i += 1) {
      const ring = Math.max(Math.abs(i), Math.abs(j));
      if (ring <= 4) continue;
      const pick = ring === 5 ? (rand() < 0.5 ? 1 : 3) : Math.floor(rand() * shapes.length);
      const x = i * PITCH;
      const z = j * PITCH;
      outer[districtOf(x, z) * shapes.length + pick].push({ x, z, turn: Math.floor(rand() * 4) * (Math.PI / 2), lift: -rand() * 14 });
    }
  }
  const spin = new THREE.Quaternion();
  const upward = new THREE.Vector3(0, 1, 0);
  const one = new THREE.Vector3(1, 1, 1);
  outer.forEach((list, n) => {
    if (list.length === 0) return;
    const shape = shapes[n % shapes.length];
    const district = Math.floor(n / shapes.length);
    const body = new THREE.InstancedMesh(shape.geometry, facade(shape.style, district, 2.6 + (n % shapes.length) * 0.5, 300 + n), list.length);
    const caps = new THREE.InstancedMesh(shape.tops, trims.get('stone'), list.length);
    list.forEach((t, k) => {
      spin.setFromAxisAngle(upward, t.turn);
      matrix.compose(new THREE.Vector3(t.x, t.lift, t.z), spin, one);
      body.setMatrixAt(k, matrix);
      caps.setMatrixAt(k, matrix);
    });
    body.computeBoundingSphere();
    caps.computeBoundingSphere();
    scene.add(body, caps);
  });

  // ---- traffic: the only lights left in a blackout -------------------------
  const carCount = low ? 50 : 120;
  const cars: Array<{ along: boolean; lane: number; at: number; speed: number }> = [];
  for (let n = 0; n < carCount; n += 1) {
    const forward = rand() < 0.5;
    cars.push({ along: rand() < 0.5, lane: (Math.floor(rand() * 10) - 4.5) * PITCH + (forward ? 2.6 : -2.6), at: rand() * HALF * 2 - HALF, speed: (forward ? 1 : -1) * (7 + rand() * 7) });
  }
  const carBody = new THREE.InstancedMesh(mergeGeometries([block(0, 0.4, 0, 1.9, 0.8, 4.4), block(0, 1.2, -0.2, 1.6, 0.65, 2.2)]), new THREE.MeshStandardMaterial({ color: 0x3a4250, map: metal.map, bumpMap: metal.bump, bumpScale: 0.3, roughness: 0.35, metalness: 0.6 }), carCount);
  const headMaterial = new THREE.MeshStandardMaterial({ color: 0x111111, map: metal.map, emissive: 0xfff0cc, emissiveIntensity: 5 });
  const tailMaterial = new THREE.MeshStandardMaterial({ color: 0x110000, map: metal.map, emissive: 0xff2211, emissiveIntensity: 3 });
  const heads = new THREE.InstancedMesh(mergeGeometries([block(-0.65, 0.6, 2.25, 0.45, 0.3, 0.1), block(0.65, 0.6, 2.25, 0.45, 0.3, 0.1)]), headMaterial, carCount);
  const tails = new THREE.InstancedMesh(mergeGeometries([block(-0.65, 0.7, -2.25, 0.45, 0.22, 0.1), block(0.65, 0.7, -2.25, 0.45, 0.22, 0.1)]), tailMaterial, carCount);
  const beamMaterial = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0xffe2ac, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
  const beams = new THREE.InstancedMesh(new THREE.PlaneGeometry(6, 13).rotateX(-Math.PI / 2).translate(0, 0.12, 8), beamMaterial, carCount);
  for (const m of [carBody, heads, tails, beams]) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); }

  // ---- warning lamps on the masts, which run on batteries ---------------------
  const beacon = new THREE.MeshStandardMaterial({ color: 0x220000, map: metal.map, emissive: 0xff2a18, emissiveIntensity: 3 });
  const masts: Array<{ x: number; y: number; z: number }> = [];
  for (const b of city.buildings) for (const p of b.props) if (p.kind === 'mast') masts.push({ x: p.x, y: p.y + 9 * p.size, z: p.z });
  const beaconMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 8, 6), beacon, Math.max(1, masts.length));
  masts.forEach((m, n) => beaconMesh.setMatrixAt(n, matrix.makeTranslation(m.x, m.y, m.z)));
  beaconMesh.frustumCulled = false;
  scene.add(beaconMesh);

  // ---- sky -------------------------------------------------------------------
  const sky = { uTime: { value: 0 }, uGlow: { value: 0 }, uMoon: { value: moonAt }, uFlash: { value: 0 }, uBolt: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 20), new THREE.ShaderMaterial({ uniforms: sky, vertexShader: SKY_VERTEX, fragmentShader: SKY_FRAGMENT, side: THREE.BackSide, depthWrite: false }));
  dome.frustumCulled = false;
  dome.renderOrder = 10; // after the city, so it is only worked out where it shows
  scene.add(dome);

  // ---- the lights coming back --------------------------------------------------
  const since: number[] = DISTRICTS.map(() => -1);
  const lit: number[] = DISTRICTS.map(() => 0);
  const dark = new THREE.Color(0x0b1420);
  const alight = new THREE.Color(0x201b20);
  const setLamp = (lamp: Lamp, time: number) => {
    const age = since[lamp.district] < 0 ? -1 : since[lamp.district] - lamp.delay;
    let level = 0;
    if (age > 0) {
      level = Math.min(1, age / 1.1);
      // A tube catching: on, off, on. Left out for a player who asked for less motion.
      if (!kit.reducedMotion && age < 0.9 && Math.sin(age * 34 + lamp.seed) < -0.1) level *= 0.25;
      else if (age > 4) level = 0.97 + 0.03 * Math.sin(time * 1.3 + lamp.seed);
    }
    if (skyline.strain > 0 && level > 0) {
      const dip = kit.reducedMotion ? 0.5 : Math.sin(time * 7 + lamp.seed * 1.7) + Math.sin(time * 2.3 + lamp.seed) > 0.9 ? 1 : 0.35;
      level *= 1 - skyline.strain * 0.85 * dip;
    }
    // In the dark a few candles still show, faintly.
    lamp.material.emissiveIntensity = Math.max(lamp.seed < 400 && lamp.full < 1.5 ? 0.024 : 0, level * lamp.full);
  };

  const skyline: Skyline = {
    moon,
    lit,
    strain: 0,
    flash: 0,
    bolt: 0,
    light(district) { since[district] = 0; },
    reset() { since.fill(-1); lit.fill(0); skyline.strain = 0; },
    update(dt, time, focus) {
      sky.uTime.value = time;
      sky.uFlash.value = skyline.flash;
      sky.uBolt.value = skyline.bolt;
      dome.position.copy(focus);
      moon.target.position.copy(focus);
      moon.position.copy(focus).addScaledVector(moonAt, 120);
      let total = 0;
      for (let i = 0; i < since.length; i += 1) {
        if (since[i] >= 0) since[i] += dt;
        lit[i] = since[i] < 0 ? 0 : Math.min(1, since[i] / 4);
        total += lit[i] / since.length;
      }
      sky.uGlow.value = total;
      if (scene.fog instanceof THREE.FogExp2) scene.fog.color.copy(dark).lerp(alight, total);
      fill.intensity = 1.55 + total * 0.35 + skyline.flash * 2.2;
      moon.intensity = 3 + skyline.flash * 3;
      for (const lamp of lamps) setLamp(lamp, time);
      beacon.emissiveIntensity = kit.reducedMotion ? 2 : 0.6 + 3 * Math.max(0, Math.sin(time * 2.2));
      cars.forEach((car, n) => {
        car.at += car.speed * dt;
        if (car.at > HALF + 40) car.at = -HALF - 40;
        if (car.at < -HALF - 40) car.at = HALF + 40;
        const facing = car.along ? (car.speed > 0 ? 0 : Math.PI) : car.speed > 0 ? Math.PI / 2 : -Math.PI / 2;
        matrix.makeRotationY(facing);
        // Keep right: the lane is on the driver's right whichever way the car runs.
        matrix.setPosition(car.along ? car.lane : car.at, 0, car.along ? car.at : car.lane);
        carBody.setMatrixAt(n, matrix);
        heads.setMatrixAt(n, matrix);
        tails.setMatrixAt(n, matrix);
        beams.setMatrixAt(n, matrix);
      });
      for (const m of [carBody, heads, tails, beams]) m.instanceMatrix.needsUpdate = true;
    },
  };
  return skyline;
}
