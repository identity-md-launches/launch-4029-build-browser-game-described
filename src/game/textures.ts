// Every texture in the game is painted here, in code, when the game starts.
// Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Small repeatable random number generator, so Gotham is the same city every night. */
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
      rough.fillStyle = '#3a3a3a';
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

/** The Joker's painted grin, wrapped once round a balloon with the face towards +z. */
export function balloonTexture(kit: Kit): THREE.CanvasTexture {
  const ctx = context(kit.canvas2d(512, 256));
  const skin = ctx.createLinearGradient(0, 0, 0, 256);
  skin.addColorStop(0, '#d9f7a4');
  skin.addColorStop(0.55, '#7ed348');
  skin.addColorStop(1, '#2f6f2a');
  ctx.fillStyle = skin;
  ctx.fillRect(0, 0, 512, 256);
  // A sphere's u is 0.25 at +z.
  const cx = 128;
  ctx.fillStyle = '#1b1024';
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(cx + side * 30, 100);
    ctx.rotate(side * 0.35);
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#c2132b';
  ctx.beginPath();
  ctx.moveTo(cx - 70, 122);
  ctx.quadraticCurveTo(cx, 238, cx + 70, 122);
  ctx.quadraticCurveTo(cx, 176, cx - 70, 122);
  ctx.fill();
  ctx.fillStyle = '#fff6da';
  ctx.beginPath();
  ctx.moveTo(cx - 54, 142);
  ctx.quadraticCurveTo(cx, 212, cx + 54, 142);
  ctx.quadraticCurveTo(cx, 182, cx - 54, 142);
  ctx.fill();
  ctx.strokeStyle = '#1b1024';
  ctx.lineWidth = 2;
  for (let i = -4; i <= 4; i += 1) { ctx.beginPath(); ctx.moveTo(cx + i * 11, 146); ctx.lineTo(cx + i * 10, 200); ctx.stroke(); }
  return finish(ctx.canvas, false, true);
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

/** Traces a bat, centred on 0, 0 and about two units wide. */
export function batPath(ctx: CanvasRenderingContext2D, scale: number): void {
  const half: Array<[number, number]> = [[0, -0.2], [0.07, -0.24], [0.1, -0.42], [0.17, -0.24], [0.3, -0.2], [0.36, -0.42], [0.72, -0.4], [1, -0.02], [0.72, 0.02], [0.56, 0.18], [0.36, 0.1], [0.16, 0.2], [0, 0.46]];
  ctx.beginPath();
  half.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x * scale, y * scale); else ctx.lineTo(x * scale, y * scale); });
  for (let i = half.length - 2; i >= 0; i -= 1) ctx.lineTo(-half[i][0] * scale, half[i][1] * scale);
  ctx.closePath();
}

/** The signal as it lands on the cloud: a soft disc of light with the bat cut out of it. */
export function signalTexture(kit: Kit): THREE.CanvasTexture {
  const ctx = context(kit.canvas2d(512, 512));
  const disc = ctx.createRadialGradient(256, 256, 60, 256, 256, 250);
  disc.addColorStop(0, 'rgba(255, 246, 206, 1)');
  disc.addColorStop(0.72, 'rgba(255, 236, 176, 0.92)');
  disc.addColorStop(0.86, 'rgba(255, 226, 150, 0.35)');
  disc.addColorStop(1, 'rgba(255, 220, 140, 0)');
  ctx.fillStyle = disc;
  ctx.fillRect(0, 0, 512, 512);
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = '#000';
  ctx.translate(256, 250);
  ctx.scale(1, 1.05);
  batPath(ctx, 176);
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
