// What is drawn over the view on the kit's HUD canvas: a compass strip, a marker
// for each place the player has to go, the bracket on the ledge his grapple would
// take, the warning over a goon who has seen him, the ring that fills at a
// generator, and the edges of the screen.
//
// The compass and the markers are laid out three ways: for a wide view, for an
// upright phone and for a phone on its side. On a phone they keep to the room
// the kit's own heads-up display leaves (see hudroom.ts).
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { hudRoom, keepClear } from './hudroom';

export interface Marker { x: number; y: number; z: number; color: string; urgent?: boolean; /** A power cell is a block, a place is a diamond. */ block?: boolean }
/** A few words that rise under the crosshair when he has earned something. `age` is in seconds. */
export interface Note { words: string; age: number }
export const NOTE_SECONDS = 1.3;
/** At most this many at once, this far apart. */
export const NOTE_ROWS = 3;
const NOTE_STEP = 22;
/** What a row takes below its middle: half its backing and a little air. */
const NOTE_ROOM = 12;

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  markers: Marker[];
  playerX: number;
  playerZ: number;
  health: number;
  /** 1 right after a hit, falling to 0. */
  hurt: number;
  /** 0 to 1: how much laughing gas he has breathed. */
  gas: number;
  /** The ledge the grapple would take, or null. `ready` is false while the line cannot go out. */
  ledge: { x: number; y: number; z: number; ready: boolean } | null;
  /** Goons who are looking for him or have found him, and balloons that are after him. */
  alerts: Array<{ x: number; y: number; z: number; level: number }>;
  /** Where the restarting ring goes and how full it is, or null. */
  channel: { x: number; y: number; z: number; progress: number } | null;
  /** The way the last blow came from, and how fresh it is (1 falling to 0), or null. */
  blow: { x: number; z: number; level: number } | null;
  /** 0 to 1: how nearly the searchlight has him. */
  exposure: number;
  notes: Note[];
  reducedMotion: boolean;
  time: number;
}

const view = new THREE.Vector3();
const forward = new THREE.Vector3();
const FONT = '600 13px system-ui, -apple-system, Segoe UI, sans-serif';
const placed: number[] = [];
/** What the restart ring takes from its centre out: its radius, half its line, and a little air. */
const RING_ROOM = 24;

/** Held between two limits, or midway where there is no room between them. */
function within(value: number, low: number, high: number): number {
  return low > high ? (low + high) / 2 : Math.max(low, Math.min(high, value));
}

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/** A word or two on a dark backing, so it reads over anything. */
function label(ctx: CanvasRenderingContext2D, words: string, x: number, y: number, color: string, alpha: number): void {
  const half = ctx.measureText(words).width / 2 + 8;
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = 'rgba(8, 12, 20, 0.6)';
  ctx.fillRect(x - half, y - 10, half * 2, 20);
  ctx.fillStyle = color;
  ctx.fillText(words, x, y + 0.5);
  ctx.globalAlpha = 1;
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, state: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Dark corners always; red edges when he is badly hurt or was just hit.
  const corner = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.56);
  corner.addColorStop(0, 'rgba(0, 0, 0, 0)');
  corner.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
  ctx.fillStyle = corner;
  ctx.fillRect(0, 0, w, h);
  const low = Math.max(0, 0.55 - state.health) / 0.55;
  const throb = state.reducedMotion ? 0.8 : 0.7 + 0.3 * Math.sin(state.time * 5);
  const red = Math.min(0.75, low * 0.4 * throb + (state.reducedMotion ? 0 : state.hurt * 0.5));
  if (red > 0.01) {
    const edge = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.55);
    edge.addColorStop(0, 'rgba(190, 30, 20, 0)');
    edge.addColorStop(1, `rgba(190, 30, 20, ${red.toFixed(3)})`);
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, w, h);
  }

  if (state.gas > 0.01) {
    const mist = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.hypot(w, h) * 0.55);
    mist.addColorStop(0, 'rgba(230, 110, 190, 0)');
    mist.addColorStop(1, `rgba(214, 84, 168, ${(state.gas * 0.5).toFixed(3)})`);
    ctx.fillStyle = mist;
    ctx.fillRect(0, 0, w, h);
  }

  const camera = state.camera;
  camera.getWorldDirection(forward);
  const heading = Math.atan2(forward.x, -forward.z);

  // Compass strip. Top centre on a wide view, where the objective leaves room for it there. Otherwise in the gap
  // between the objective and what is to its right, or under the objective if that gap is too small.
  const room = hudRoom(layout);
  let stripWidth = Math.min(360, w * 0.5);
  let cx = w / 2;
  let top = room.slot.t + 10;
  // The part of the view the markers may use: under the compass, above and beside what the kit shows.
  let fieldTop = room.clear.t;
  const gap = room.slot.r - room.slot.l;
  if (room.shape !== 'wide' || cx - stripWidth / 2 < room.slot.l || cx + stripWidth / 2 > room.slot.r) {
    if (room.shape !== 'upright' && gap >= 150) {
      stripWidth = Math.min(360, gap);
      cx = room.shape === 'wide' ? Math.min(room.slot.r - stripWidth / 2, Math.max(room.slot.l + stripWidth / 2, w / 2)) : (room.slot.l + room.slot.r) / 2;
    } else {
      stripWidth = Math.min(360, room.clear.r - room.clear.l);
      cx = (room.clear.l + room.clear.r) / 2;
      top = room.clear.t + 10;
    }
  }
  fieldTop = Math.max(fieldTop, top + 24);
  const fieldLeft = layout.free.left;
  const fieldRight = room.shape === 'upright' ? layout.free.right : room.clear.r;
  const fieldBottom = Math.max(fieldTop + 60, room.clear.b);
  ctx.font = FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(8, 12, 20, 0.6)';
  ctx.fillRect(cx - stripWidth / 2, top - 10, stripWidth, 20);
  const span = Math.PI * 0.6;
  const onStrip = (bearing: number): number | null => {
    let rel = bearing - heading;
    while (rel > Math.PI) rel -= Math.PI * 2;
    while (rel < -Math.PI) rel += Math.PI * 2;
    if (Math.abs(rel) > span) return null;
    return cx + (rel / span) * (stripWidth / 2 - 8);
  };
  const letters: Array<[string, number]> = [['N', 0], ['E', Math.PI / 2], ['S', Math.PI], ['W', -Math.PI / 2]];
  for (const [letter, bearing] of letters) {
    const x = onStrip(bearing);
    if (x === null) continue;
    ctx.fillStyle = letter === 'N' ? 'rgba(255, 220, 130, 0.95)' : 'rgba(224, 232, 246, 0.85)';
    ctx.fillText(letter, x, top);
  }
  for (let tick = 0; tick < 8; tick += 1) {
    const x = onStrip((tick / 8) * Math.PI * 2 + Math.PI / 8);
    if (x === null) continue;
    ctx.fillStyle = 'rgba(210, 220, 240, 0.3)';
    ctx.fillRect(x - 0.5, top - 4, 1, 8);
  }
  ctx.fillStyle = 'rgba(255, 220, 130, 0.9)';
  ctx.beginPath();
  ctx.moveTo(cx, top + 15);
  ctx.lineTo(cx - 5, top + 21);
  ctx.lineTo(cx + 5, top + 21);
  ctx.closePath();
  ctx.fill();

  // Markers.
  const margin = room.shape === 'wide' ? 46 : 34;
  placed.length = 0;
  const tanHalf = Math.tan((camera.fov * Math.PI) / 360);
  {
    // The arrows at the edges step clear of the markers in view: note where those are first.
    for (const marker of state.markers) {
      if (Math.hypot(marker.x - state.playerX, marker.z - state.playerZ) < 6) continue;
      view.set(marker.x, marker.y, marker.z).applyMatrix4(camera.matrixWorldInverse);
      if (view.z >= -0.1) continue;
      const qx = w / 2 + (view.x / (-view.z * tanHalf * camera.aspect)) * (w / 2);
      const qy = h / 2 - (view.y / (-view.z * tanHalf)) * (h / 2);
      if (qx > fieldLeft + margin && qx < fieldRight - margin && qy > fieldTop + 12 && qy < fieldBottom - 26) placed.push(qx, qy + 9, 24, 16);
    }
  }
  /** Whether a box that size, centred there, would touch anything already placed. */
  const taken = (x: number, y: number, halfWide: number, halfTall: number): boolean => {
    for (let i = 0; i < placed.length; i += 4) if (Math.abs(placed[i] - x) < placed[i + 2] + halfWide && Math.abs(placed[i + 1] - y) < placed[i + 3] + halfTall) return true;
    return false;
  };
  for (const marker of state.markers) {
    const distance = Math.hypot(marker.x - state.playerX, marker.z - state.playerZ);
    const bearing = Math.atan2(marker.x - camera.position.x, -(marker.z - camera.position.z));
    const pip = onStrip(bearing);
    ctx.fillStyle = marker.color;
    if (pip !== null) {
      ctx.beginPath();
      ctx.arc(pip, top + 6, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    view.set(marker.x, marker.y, marker.z).applyMatrix4(camera.matrixWorldInverse);
    const depth = -view.z;
    let sx = 0;
    let sy = 0;
    let inside = false;
    if (depth > 0.1) {
      sx = w / 2 + (view.x / (depth * tanHalf * camera.aspect)) * (w / 2);
      sy = h / 2 - (view.y / (depth * tanHalf)) * (h / 2);
      inside = sx > fieldLeft + margin && sx < fieldRight - margin && sy > fieldTop + 12 && sy < fieldBottom - 26;
    }
    if (distance < 6) continue;
    const pulse = marker.urgent && !state.reducedMotion ? 1 + 0.15 * Math.sin(state.time * 6) : 1;
    if (inside) {
      const size = 6 * pulse;
      ctx.globalAlpha = Math.min(1, 0.35 + distance / 40);
      ctx.beginPath();
      if (marker.block) ctx.rect(sx - size * 0.62, sy - size, size * 1.24, size * 2);
      else {
        ctx.moveTo(sx, sy - size);
        ctx.lineTo(sx + size, sy);
        ctx.lineTo(sx, sy + size);
        ctx.lineTo(sx - size, sy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(240, 236, 226, 0.9)';
      ctx.fillText(`${Math.round(distance)} m`, sx, sy + size + 11);
      ctx.globalAlpha = 1;
    } else {
      // Off screen: an arrow on the edge, pointing the way.
      let dx = view.x;
      let dy = -view.y;
      // Behind the camera: send the arrow to the bottom edge, on the side to turn towards.
      if (depth <= 0.1) { dy = Math.abs(dy) + Math.abs(view.z) * 0.5 + 0.001; if (Math.abs(dx) < 0.001) dx = 0.001; }
      const angle = Math.atan2(dy, dx);
      const rx = (fieldRight - fieldLeft) / 2 - margin;
      const ry = Math.max(20, (fieldBottom - fieldTop) / 2 - 18);
      const scale = 1 / Math.max(Math.abs(Math.cos(angle)) / rx, Math.abs(Math.sin(angle)) / ry);
      const ex = (fieldLeft + fieldRight) / 2 + Math.cos(angle) * scale;
      let ey = (fieldTop + fieldBottom) / 2 + Math.sin(angle) * scale;
      const words = `${Math.round(distance)} m`;
      const wordsX = ex - Math.cos(angle) * 26;
      const wordsDown = -Math.sin(angle) * 20;
      let worded = false;
      {
        // An arrow and its distance take the nearest free row on their edge, instead of sitting on
        // another arrow or on a marker in view. With no row free the arrow goes without its distance.
        const half = ctx.measureText(words).width / 2 + 3;
        for (let step = 0; step < 28 && !worded; step += 1) {
          for (const sign of step === 0 ? [1] : [1, -1]) {
            const y = ey + sign * step * 8;
            if (y < fieldTop + 10 || y > fieldBottom - 10) continue;
            if (taken(ex, y, 13, 10) || taken(wordsX, y + wordsDown, half, 9)) continue;
            ey = y;
            worded = true;
            break;
          }
        }
        if (worded) placed.push(ex, ey, 13, 10, wordsX, ey + wordsDown, half, 9);
      }
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(11 * pulse, 0);
      ctx.lineTo(-6, -7 * pulse);
      ctx.lineTo(-2, 0);
      ctx.lineTo(-6, 7 * pulse);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = 'rgba(240, 236, 226, 0.85)';
      if (worded) ctx.fillText(words, wordsX, ey + wordsDown);
    }
  }

  // The ledge in reach, and who has seen him. Kept off the kit's own pieces.
  const project = (x: number, y: number, z: number): { x: number; y: number } | null => {
    view.set(x, y, z).applyMatrix4(camera.matrixWorldInverse);
    if (view.z > -0.1) return null;
    return { x: w / 2 + (view.x / (-view.z * tanHalf * camera.aspect)) * (w / 2), y: h / 2 - (view.y / (-view.z * tanHalf)) * (h / 2) };
  };
  ctx.save();
  keepClear(ctx, layout);
  if (state.ledge) {
    const p = project(state.ledge.x, state.ledge.y, state.ledge.z);
    if (p) {
      // Bright means press now. While the line winds in it is small, grey and still.
      const ready = state.ledge.ready;
      const size = !ready ? 9 : 13 + (state.reducedMotion ? 0 : Math.sin(state.time * 5) * 1.5);
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      for (const pass of [0, 1]) {
        ctx.strokeStyle = pass === 0 ? 'rgba(6, 10, 18, 0.65)' : ready ? 'rgba(150, 226, 255, 0.98)' : 'rgba(176, 186, 202, 0.6)';
        ctx.lineWidth = pass === 0 ? 5 : ready ? 2.4 : 1.6;
        ctx.beginPath();
        for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          ctx.moveTo(p.x + sx * size, p.y + sy * size * 0.4);
          ctx.lineTo(p.x + sx * size, p.y + sy * size);
          ctx.lineTo(p.x + sx * size * 0.4, p.y + sy * size);
        }
        ctx.stroke();
      }
      if (ready) {
        ctx.fillStyle = 'rgba(150, 226, 255, 0.98)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  for (const alert of state.alerts) {
    const p = project(alert.x, alert.y, alert.z);
    if (!p) continue;
    const found = alert.level >= 1;
    ctx.fillStyle = 'rgba(8, 10, 16, 0.75)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = found ? 'rgba(255, 84, 64, 1)' : 'rgba(255, 208, 96, 1)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.05, alert.level));
    ctx.stroke();
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fillText(found ? '!' : '?', p.x, p.y + 0.5);
  }

  // Round the crosshair: where the last blow came from, the searchlight closing on him, and what he has just earned.
  const my = h / 2;
  if (state.blow && state.blow.level > 0.02) {
    const from = Math.atan2(state.blow.x - state.playerX, -(state.blow.z - state.playerZ)) - heading - Math.PI / 2;
    ctx.lineCap = 'round';
    ctx.lineWidth = 7;
    ctx.strokeStyle = `rgba(255, 84, 64, ${(state.blow.level * 0.95).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(w / 2, my, 64, from - 0.42, from + 0.42);
    ctx.stroke();
  }
  if (state.exposure > 0.03) {
    const found = state.exposure >= 1;
    ctx.lineCap = 'butt';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(8, 10, 16, 0.6)';
    ctx.beginPath();
    ctx.arc(w / 2, my, 38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    const tone = found ? 'rgba(255, 84, 64, 1)' : 'rgba(255, 208, 96, 1)';
    ctx.strokeStyle = tone;
    ctx.beginPath();
    ctx.arc(w / 2, my, 38, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * state.exposure);
    ctx.stroke();
    label(ctx, found ? 'Caught in the light' : 'Searchlight', w / 2, my - 54, tone, 1);
  }
  // The newest is on top. On a phone on its side the free area ends sooner, so the rows start nearer the crosshair,
  // but never on the searchlight's ring: with that up, the oldest wait until there is room.
  const lastRow = layout.free.bottom - NOTE_ROOM;
  const firstRow = Math.min(lastRow, Math.max(my + (state.exposure > 0.03 ? 54 : 24), Math.min(my + 58, lastRow - (NOTE_ROWS - 1) * NOTE_STEP)));
  let row = 0;
  for (const n of state.notes) {
    const y = firstRow + row * NOTE_STEP;
    if (y > lastRow) break;
    const t = n.age / NOTE_SECONDS;
    label(ctx, n.words, w / 2, y - (state.reducedMotion ? 0 : t * 12), 'rgba(150, 226, 255, 1)', Math.min(1, (1 - t) * 3));
    row += 1;
  }
  ctx.restore();

  // The ring that fills while a generator is restarted. He is holding a button for it, so it is always
  // in view: where the generator is, or as near to that as the kit's free area allows.
  if (state.channel) {
    view.set(state.channel.x, state.channel.y, state.channel.z).applyMatrix4(camera.matrixWorldInverse);
    // Behind the camera, the way to turn still tells which side it goes to.
    const depth = Math.max(0.1, Math.abs(view.z));
    const free = layout.free;
    const sx = within(w / 2 + (view.x / (depth * tanHalf * camera.aspect)) * (w / 2), free.left + RING_ROOM, free.right - RING_ROOM);
    const sy = within(h / 2 - (view.y / (depth * tanHalf)) * (h / 2), Math.min(fieldTop, free.bottom - RING_ROOM * 2) + RING_ROOM, free.bottom - RING_ROOM);
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(10, 14, 22, 0.6)';
    ctx.beginPath();
    ctx.arc(sx, sy, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 190, 110, 0.95)';
    ctx.beginPath();
    ctx.arc(sx, sy, 20, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, state.channel.progress));
    ctx.stroke();
  }
}
