// Every texture in the game is painted here, in code, when the game starts.
// Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Small repeatable random number generator, so Vesper City is the same every night. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling fractal noise, size x size values from 0 to 1. */
export function fbmField(size: number, basePeriod: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let period = basePeriod;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(period * period);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    const cell = size / period;
    for (let y = 0; y < size; y += 1) {
      const fy = y / cell;
      const y0 = Math.floor(fy) % period;
      const y1 = (y0 + 1) % period;
      let ty = fy - Math.floor(fy);
      ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x += 1) {
        const fx = x / cell;
        const x0 = Math.floor(fx) % period;
        const x1 = (x0 + 1) % period;
        let tx = fx - Math.floor(fx);
        tx = tx * tx * (3 - 2 * tx);
        const a = lattice[y0 * period + x0];
        const b = lattice[y0 * period + x1];
        const c = lattice[y1 * period + x0];
        const d = lattice[y1 * period + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
    period *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

/** Fills a canvas with noise: `paint` turns the noise at a pixel into red, green and blue from 0 to 255. */
function noisePaint(ctx: CanvasRenderingContext2D, size: number, field: Float32Array, grain: Float32Array, paint: (n: number, g: number, out: number[]) => void): void {
  const image = ctx.createImageData(size, size);
  const rgb = [0, 0, 0];
  for (let i = 0; i < size * size; i += 1) {
    paint(field[i], grain[i], rgb);
    image.data[i * 4] = Math.max(0, Math.min(255, rgb[0]));
    image.data[i * 4 + 1] = Math.max(0, Math.min(255, rgb[1]));
    image.data[i * 4 + 2] = Math.max(0, Math.min(255, rgb[2]));
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

export type Style = 'brick' | 'deco' | 'glass';

/** How many metres of wall one repeat of a facade texture covers. */
export const FACADE = 28;

export interface FacadeMaps { map: THREE.CanvasTexture; bump: THREE.CanvasTexture; glow: THREE.CanvasTexture; rough: THREE.CanvasTexture }

/**
 * One wall texture set: colour, relief, roughness, and the windows that are lit
 * once the power is back.
 */
export function facadeMaps(kit: Kit, style: Style, seed: number): FacadeMaps {
  const size = kit.quality === 'low' ? 512 : 1024;
  const make = (): CanvasRenderingContext2D => context(kit.canvas2d(size, size));
  const colour = make();
  const bump = make();
  const glow = make();
  const rough = make();
  const rand = makeRng(seed);
  // The noise is worked out once at half size and laid down four times: the windows hide the repeat.
  const half = size / 2;
  const body = fbmField(half, 5, 5, seed + 3);
  const grain = fbmField(half, 128, 2, seed + 9);
  const base: Record<Style, [number, number, number]> = { brick: [104, 66, 56], deco: [118, 114, 108], glass: [46, 58, 74] };
  const [br, bg, bb] = base[style];
  noisePaint(colour, half, body, grain, (n, g, out) => {
    const shade = 0.55 + n * 0.75 + (g - 0.5) * 0.35;
    out[0] = br * shade; out[1] = bg * shade; out[2] = bb * shade;
  });
  for (const [x, y] of [[half, 0], [0, half], [half, half]]) colour.drawImage(colour.canvas, 0, 0, half, half, x, y, half, half);
  bump.fillStyle = '#909090';
  bump.fillRect(0, 0, size, size);
  rough.fillStyle = style === 'glass' ? '#8a8a8a' : '#e8e8e8';
  rough.fillRect(0, 0, size, size);
  glow.fillStyle = '#000';
  glow.fillRect(0, 0, size, size);

  if (style === 'brick') {
    const row = size / 96;
    for (let r = 0; r < 96; r += 1) {
      colour.fillStyle = 'rgba(20, 16, 16, 0.42)';
      colour.fillRect(0, r * row, size, Math.max(1, row * 0.16));
      bump.fillStyle = 'rgba(60, 60, 60, 0.7)';
      bump.fillRect(0, r * row, size, Math.max(1, row * 0.18));
      const brick = size / 40;
      for (let c = 0; c < 40; c += 1) {
        const x = c * brick + (r % 2) * brick * 0.5;
        colour.fillStyle = `rgba(${rand() < 0.5 ? '10, 8, 8' : '190, 120, 96'}, ${(rand() * 0.14).toFixed(3)})`;
        colour.fillRect(x, r * row, brick, row);
        bump.fillStyle = 'rgba(60, 60, 60, 0.5)';
        bump.fillRect(x, r * row, 1, row);
      }
    }
  }

  const floors = 8;
  const columns = style === 'glass' ? 14 : style === 'deco' ? 12 : 10;
  const ch = size / floors;
  const cw = size / columns;
  const px = size / 1024;
  for (let f = 0; f < floors; f += 1) {
    if (style !== 'glass') {
      // A string course between floors.
      colour.fillStyle = style === 'deco' ? 'rgba(170, 164, 150, 0.35)' : 'rgba(150, 140, 128, 0.3)';
      colour.fillRect(0, f * ch, size, 8 * px);
      bump.fillStyle = '#d8d8d8';
      bump.fillRect(0, f * ch, size, 8 * px);
      colour.fillStyle = 'rgba(0, 0, 0, 0.4)';
      colour.fillRect(0, f * ch + 8 * px, size, 5 * px);
    }
    const officeRow = rand() < 0.35;
    for (let c = 0; c < columns; c += 1) {
      const wide = style === 'glass' ? 0.9 : style === 'deco' ? 0.44 : 0.5;
      const tall = style === 'glass' ? 0.84 : style === 'deco' ? 0.68 : 0.56;
      const x = c * cw + (cw * (1 - wide)) / 2;
      const y = f * ch + ch * (style === 'glass' ? 0.08 : 0.2);
      const w = cw * wide;
      const t = ch * tall;
      // Frame, then the dark pane.
      colour.fillStyle = style === 'brick' ? 'rgba(150, 142, 130, 0.75)' : style === 'deco' ? 'rgba(74, 70, 66, 0.9)' : 'rgba(20, 26, 34, 0.9)';
      colour.fillRect(x - 5 * px, y - 5 * px, w + 10 * px, t + 10 * px);
      const pane = colour.createLinearGradient(0, y, 0, y + t);
      pane.addColorStop(0, '#1d2838');
      pane.addColorStop(1, '#0b1018');
      colour.fillStyle = pane;
      colour.fillRect(x, y, w, t);
      bump.fillStyle = '#c8c8c8';
      bump.fillRect(x - 5 * px, y - 5 * px, w + 10 * px, t + 10 * px);
      bump.fillStyle = '#3c3c3c';
      bump.fillRect(x, y, w, t);
      rough.fillStyle = '#5c5c5c';
      rough.fillRect(x, y, w, t);
      colour.fillStyle = 'rgba(120, 128, 138, 0.35)';
      if (style !== 'glass') {
        colour.fillRect(x + w / 2 - px, y, 2 * px, t);
        colour.fillRect(x, y + t / 2 - px, w, 2 * px);
        colour.fillStyle = 'rgba(170, 164, 152, 0.7)';
        colour.fillRect(x - 8 * px, y + t + 4 * px, w + 16 * px, 6 * px);
        bump.fillStyle = '#f0f0f0';
        bump.fillRect(x - 8 * px, y + t + 4 * px, w + 16 * px, 6 * px);
      }
      if (rand() < (officeRow ? 0.85 : style === 'glass' ? 0.42 : 0.5)) {
        const warm = rand();
        const level = 0.5 + rand() * 0.5;
        const r = Math.round(255 * level);
        const g = Math.round((warm < 0.75 ? 186 : 214) * level);
        const b = Math.round((warm < 0.75 ? 104 : 238) * level);
        const lamp = glow.createLinearGradient(0, y, 0, y + t);
        lamp.addColorStop(0, `rgb(${r}, ${g}, ${b})`);
        lamp.addColorStop(1, `rgb(${Math.round(r * 0.5)}, ${Math.round(g * 0.45)}, ${Math.round(b * 0.4)})`);
        glow.fillStyle = lamp;
        glow.fillRect(x, y, w, t);
        glow.fillStyle = 'rgba(0, 0, 0, 0.7)';
        if (rand() < 0.4) glow.fillRect(x, y, w, t * (0.2 + rand() * 0.4)); // a blind half down
        if (style !== 'glass') { glow.fillRect(x + w / 2 - px, y, 2 * px, t); glow.fillRect(x, y + t / 2 - px, w, 2 * px); }
      }
    }
  }
  if (style === 'deco') {
    for (let c = 0; c < columns; c += 2) {
      bump.fillStyle = '#ececec';
      bump.fillRect(c * cw - 7 * px, 0, 14 * px, size);
      colour.fillStyle = 'rgba(176, 170, 156, 0.4)';
      colour.fillRect(c * cw - 7 * px, 0, 14 * px, size);
    }
  }
  // Soot running down from the sills.
  for (let i = 0; i < 70; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const length = size * (0.05 + rand() * 0.2);
    const streak = colour.createLinearGradient(0, y, 0, y + length);
    streak.addColorStop(0, `rgba(8, 9, 12, ${(0.15 + rand() * 0.25).toFixed(3)})`);
    streak.addColorStop(1, 'rgba(8, 9, 12, 0)');
    colour.fillStyle = streak;
    colour.fillRect(x, y, (3 + rand() * 12) * px, length);
  }
  return { map: finish(colour.canvas, true, true), bump: finish(bump.canvas, true, false), glow: finish(glow.canvas, true, true), rough: finish(rough.canvas, true, false) };
}

/** Tar and gravel with seams, patches and puddles. Repeats every 12 metres. */
export function roofMaps(kit: Kit): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  const size = 512;
  const body = fbmField(size, 4, 6, 71);
  const wet = fbmField(size, 3, 4, 77);
  const grain = fbmField(size, 128, 2, 79);
  const colour = context(kit.canvas2d(size, size));
  const bump = context(kit.canvas2d(size, size));
  const rough = context(kit.canvas2d(size, size));
  const puddle = (i: number): number => Math.min(1, Math.max(0, (wet[i] - 0.56) * 12));
  let at = 0;
  noisePaint(colour, size, body, grain, (n, g, out) => {
    const shade = (0.6 + n * 0.55 + (g - 0.5) * 0.3) * (1 - puddle(at) * 0.45);
    out[0] = 88 * shade; out[1] = 92 * shade; out[2] = 102 * shade;
    at += 1;
  });
  at = 0;
  noisePaint(bump, size, body, grain, (n, g, out) => {
    const level = (110 + n * 50 + (g - 0.5) * 70) * (1 - puddle(at)) + 70 * puddle(at);
    out[0] = level; out[1] = level; out[2] = level;
    at += 1;
  });
  at = 0;
  noisePaint(rough, size, body, grain, (n, g, out) => {
    const level = 235 * (1 - puddle(at)) + 34 * puddle(at) + (g - 0.5) * 20 + n * 4;
    out[0] = level; out[1] = level; out[2] = level;
    at += 1;
  });
  const rand = makeRng(83);
  for (let i = 0; i < 4; i += 1) {
    colour.fillStyle = 'rgba(14, 15, 19, 0.6)';
    colour.fillRect(0, i * 128 + 3, size, 4);
    bump.fillStyle = '#d0d0d0';
    bump.fillRect(0, i * 128 + 3, size, 5);
  }
  for (let i = 0; i < 7; i += 1) {
    colour.fillStyle = `rgba(${rand() < 0.5 ? '20, 21, 26' : '118, 120, 128'}, 0.3)`;
    colour.fillRect(rand() * size, rand() * size, 40 + rand() * 70, 30 + rand() * 60);
  }
  return { map: finish(colour.canvas, true, true), bump: finish(bump.canvas, true, false), rough: finish(rough.canvas, true, false) };
}

/** Neutral worn surface, tinted by the material: stone trim, painted metal, cloth and timber all use one. */
export function grainMaps(kit: Kit, kind: 'stone' | 'metal' | 'cloth' | 'wood', seed: number): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const body = fbmField(size, 4, 5, seed);
  const grain = fbmField(size, 64, 2, seed + 1);
  const colour = context(kit.canvas2d(size, size));
  const bump = context(kit.canvas2d(size, size));
  const spread = kind === 'metal' ? 0.35 : 0.6;
  noisePaint(colour, size, body, grain, (n, g, out) => {
    const level = 255 * Math.min(1, 1 - spread * 0.75 + n * spread + (g - 0.5) * 0.3);
    out[0] = level; out[1] = level; out[2] = level;
  });
  noisePaint(bump, size, body, grain, (n, g, out) => {
    const level = 128 + (n - 0.5) * 120 + (g - 0.5) * 90;
    out[0] = level; out[1] = level; out[2] = level;
  });
  if (kind === 'cloth') {
    for (let i = 0; i < size; i += 4) {
      bump.fillStyle = 'rgba(0, 0, 0, 0.28)';
      bump.fillRect(i, 0, 1, size);
      bump.fillRect(0, i, size, 1);
    }
  }
  if (kind === 'wood') {
    for (let i = 0; i < 8; i += 1) {
      colour.fillStyle = 'rgba(0, 0, 0, 0.6)';
      colour.fillRect(i * 32, 0, 3, size);
      bump.fillStyle = '#000';
      bump.fillRect(i * 32, 0, 3, size);
    }
  }
  if (kind === 'metal') {
    const rand = makeRng(seed + 4);
    for (let i = 0; i < 50; i += 1) {
      colour.strokeStyle = `rgba(${rand() < 0.5 ? '0, 0, 0' : '255, 255, 255'}, 0.12)`;
      colour.beginPath();
      const x = rand() * size;
      const y = rand() * size;
      colour.moveTo(x, y);
      colour.lineTo(x + (rand() - 0.5) * 60, y + (rand() - 0.5) * 60);
      colour.stroke();
    }
  }
  return { map: finish(colour.canvas, true, true), bump: finish(bump.canvas, true, false) };
}

/** One city block of street, seen from above: pavement, road, markings, and the pools under the street lamps. */
export function streetMaps(kit: Kit, pitch: number, block: number): { map: THREE.CanvasTexture; glow: THREE.CanvasTexture } {
  const size = 512;
  const colour = context(kit.canvas2d(size, size));
  const glow = context(kit.canvas2d(size, size));
  const body = fbmField(size, 6, 5, 91);
  const grain = fbmField(size, 128, 2, 93);
  noisePaint(colour, size, body, grain, (n, g, out) => {
    const shade = 0.5 + n * 0.6 + (g - 0.5) * 0.4;
    out[0] = 50 * shade; out[1] = 54 * shade; out[2] = 62 * shade;
  });
  const m = size / pitch;
  const edge = ((pitch - block) / 2) * m;
  colour.fillStyle = 'rgba(120, 124, 130, 0.45)';
  colour.fillRect(edge, edge, size - edge * 2, size - edge * 2);
  colour.fillStyle = 'rgba(200, 190, 140, 0.7)';
  for (let i = 0; i < 12; i += 1) {
    if (i < 2 || i > 9) continue;
    colour.fillRect((i / 12) * size, 0, size / 24, 2);
    colour.fillRect(0, (i / 12) * size, 2, size / 24);
    colour.fillRect((i / 12) * size, size - 2, size / 24, 2);
    colour.fillRect(size - 2, (i / 12) * size, 2, size / 24);
  }
  glow.fillStyle = '#000';
  glow.fillRect(0, 0, size, size);
  for (const [x, y] of [[0.28, 0.1], [0.72, 0.1], [0.28, 0.9], [0.72, 0.9], [0.1, 0.28], [0.1, 0.72], [0.9, 0.28], [0.9, 0.72]]) {
    const pool = glow.createRadialGradient(x * size, y * size, 0, x * size, y * size, size * 0.13);
    pool.addColorStop(0, 'rgba(255, 190, 110, 0.95)');
    pool.addColorStop(0.3, 'rgba(210, 130, 60, 0.45)');
    pool.addColorStop(1, 'rgba(120, 60, 20, 0)');
    glow.fillStyle = pool;
    glow.fillRect(0, 0, size, size);
  }
  return { map: finish(colour.canvas, true, true), glow: finish(glow.canvas, true, true) };
}

/** A carnival balloon: raspberry and cream gores, with a sleepy moon painted on the side facing +z. */
export function balloonTexture(kit: Kit): THREE.CanvasTexture {
  const ctx = context(kit.canvas2d(512, 256));
  for (let k = 0; k < 16; k += 1) {
    ctx.fillStyle = k % 2 ? '#f6e3c8' : '#c62a5c';
    ctx.fillRect(k * 32, 0, 32, 256);
  }
  // A sphere's u is 0.25 at +z.
  const cx = 128;
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(cx, 124, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a94a';
  ctx.beginPath();
  ctx.arc(cx, 124, 62, -1.25, 1.25);
  ctx.quadraticCurveTo(cx + 16, 124, cx + 20, 65);
  ctx.fill();
  ctx.strokeStyle = '#2a1636';
  ctx.lineCap = 'round';
  ctx.lineWidth = 7;
  // Heavy lids, lashes, and a small sly mouth.
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(cx + side * 24, 108, 13, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.lineWidth = 3;
    for (const a of [0.7, 1.57, 2.44]) { ctx.beginPath(); ctx.moveTo(cx + side * 24 + Math.cos(a) * 14, 108 + Math.sin(a) * 14); ctx.lineTo(cx + side * 24 + Math.cos(a) * 21, 108 + Math.sin(a) * 21); ctx.stroke(); }
    ctx.lineWidth = 7;
  }
  ctx.beginPath();
  ctx.moveTo(cx - 14, 150);
  ctx.quadraticCurveTo(cx + 6, 164, cx + 26, 144);
  ctx.stroke();
  const shade = ctx.createLinearGradient(0, 0, 0, 256);
  shade.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
  shade.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
  shade.addColorStop(1, 'rgba(50, 8, 50, 0.6)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 512, 256);
  return finish(ctx.canvas, false, true);
}

/** Rows of barred feathers, laid like tiles, in umber, rust and cream. Repeats sideways; the hem is at the bottom. */
export function featherMaps(kit: Kit): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 512;
  const colour = context(kit.canvas2d(size, size));
  const bump = context(kit.canvas2d(size, size));
  const rand = makeRng(303);
  colour.fillStyle = '#3a2318';
  colour.fillRect(0, 0, size, size);
  bump.fillStyle = '#404040';
  bump.fillRect(0, 0, size, size);
  const rows = 9;
  const across = 8;
  const w = size / across;
  const h = size / rows;
  const tongue = (ctx: CanvasRenderingContext2D, x: number, y: number, long: number) => {
    ctx.beginPath();
    ctx.moveTo(x - w * 0.54, y);
    ctx.lineTo(x - w * 0.5, y + long * 0.62);
    ctx.quadraticCurveTo(x - w * 0.4, y + long * 0.92, x, y + long);
    ctx.quadraticCurveTo(x + w * 0.4, y + long * 0.92, x + w * 0.5, y + long * 0.62);
    ctx.lineTo(x + w * 0.54, y);
    ctx.closePath();
  };
  // From the hem up, so each row lies over the one below it.
  for (let r = rows - 1; r >= -1; r -= 1) {
    const long = h * 2.1;
    for (let c = 0; c < across; c += 1) {
      const tone = rand();
      const tilt = rand();
      for (const wrap of [-size, 0, size]) {
        const x = (c + (r % 2 ? 0.5 : 0) + 0.25) * w + wrap;
        const y = r * h;
        if (x < -w || x > size + w) continue;
        colour.save();
        tongue(colour, x, y, long);
        const body = colour.createLinearGradient(0, y, 0, y + long);
        body.addColorStop(0, '#2c1a14');
        body.addColorStop(0.55, tone < 0.4 ? '#7a3f22' : tone < 0.8 ? '#94522c' : '#6a4630');
        body.addColorStop(1, tone < 0.4 ? '#b06a38' : '#c48448');
        colour.fillStyle = body;
        colour.fill();
        colour.clip();
        for (const [at, thick] of [[0.6, 0.05], [0.76, 0.06], [0.93, 0.05]]) {
          colour.strokeStyle = at > 0.9 ? 'rgba(248, 226, 184, 0.95)' : 'rgba(32, 18, 14, 0.8)';
          colour.lineWidth = thick * long;
          colour.beginPath();
          colour.moveTo(x - w * 0.6, y + long * (at - 0.07 + tilt * 0.03));
          colour.quadraticCurveTo(x, y + long * (at + 0.07), x + w * 0.6, y + long * (at - 0.07 - tilt * 0.03));
          colour.stroke();
        }
        colour.strokeStyle = 'rgba(240, 214, 168, 0.55)';
        colour.lineWidth = 2;
        colour.beginPath();
        colour.moveTo(x, y);
        colour.lineTo(x, y + long);
        colour.stroke();
        colour.restore();
        colour.strokeStyle = 'rgba(14, 8, 8, 0.75)';
        colour.lineWidth = 3;
        tongue(colour, x, y, long);
        colour.stroke();
        tongue(bump, x, y, long);
        const lift = bump.createLinearGradient(x - w * 0.5, 0, x + w * 0.5, 0);
        lift.addColorStop(0, '#3a3a3a');
        lift.addColorStop(0.47, '#c0c0c0');
        lift.addColorStop(0.5, '#ffffff');
        lift.addColorStop(0.53, '#c0c0c0');
        lift.addColorStop(1, '#3a3a3a');
        bump.fillStyle = lift;
        bump.fill();
      }
    }
  }
  return { map: finish(colour.canvas, true, true), bump: finish(bump.canvas, true, false) };
}

export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const ctx = context(kit.canvas2d(128, 128));
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.3, 'rgba(255, 255, 255, 0.42)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return finish(ctx.canvas, false, true);
}

/** Traces a nightjar in flight, centred on 0, 0: long curved wings raised to a point, a small head and a forked tail. */
export function birdPath(ctx: CanvasRenderingContext2D, scale: number): void {
  const p = (x: number, y: number): [number, number] => [x * scale, y * scale];
  ctx.beginPath();
  ctx.moveTo(...p(0, -0.2));
  for (const s of [1, -1]) {
    // Out along the leading edge to the wing tip and back along the trailing edge; the left side runs in reverse.
    if (s === 1) {
      ctx.quadraticCurveTo(...p(0.07, -0.2), ...p(0.08, -0.09));
      ctx.quadraticCurveTo(...p(0.4, -0.34), ...p(1, -0.62));
      ctx.quadraticCurveTo(...p(0.66, -0.12), ...p(0.12, 0.1));
      ctx.lineTo(...p(0.24, 0.6));
      ctx.lineTo(...p(0, 0.36));
    } else {
      ctx.lineTo(...p(-0.24, 0.6));
      ctx.lineTo(...p(-0.12, 0.1));
      ctx.quadraticCurveTo(...p(-0.66, -0.12), ...p(-1, -0.62));
      ctx.quadraticCurveTo(...p(-0.4, -0.34), ...p(-0.08, -0.09));
      ctx.quadraticCurveTo(...p(-0.07, -0.2), ...p(0, -0.2));
    }
  }
  ctx.closePath();
}

/** The Signal as it lands on the cloud: a nightjar drawn in light, inside two thin rings. */
export function signalTexture(kit: Kit): THREE.CanvasTexture {
  const ctx = context(kit.canvas2d(512, 512));
  const haze = ctx.createRadialGradient(256, 256, 30, 256, 256, 250);
  haze.addColorStop(0, 'rgba(150, 240, 224, 0.42)');
  haze.addColorStop(0.8, 'rgba(120, 220, 210, 0.16)');
  haze.addColorStop(1, 'rgba(100, 200, 200, 0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(206, 255, 244, 0.95)';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(256, 256, 214, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 256, 196, 0, Math.PI * 2);
  ctx.stroke();
  ctx.save();
  ctx.translate(256, 268);
  ctx.shadowColor = 'rgba(170, 255, 236, 0.9)';
  ctx.shadowBlur = 22;
  ctx.fillStyle = 'rgba(232, 255, 250, 1)';
  birdPath(ctx, 172);
  ctx.fill();
  ctx.restore();
  return finish(ctx.canvas, false, true);
}

/** Neon lettering for a rooftop sign. White on black: the material gives it its colour. */
export function signTexture(kit: Kit, words: string): THREE.CanvasTexture {
  const ctx = context(kit.canvas2d(512, 128));
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 512, 128);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let size = 104;
  ctx.font = `800 ${size}px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif`;
  while (ctx.measureText(words).width > 470 && size > 30) { size -= 4; ctx.font = `800 ${size}px Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif`; }
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.strokeText(words, 256, 68);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.fillText(words, 256, 68);
  return finish(ctx.canvas, false, true);
}
