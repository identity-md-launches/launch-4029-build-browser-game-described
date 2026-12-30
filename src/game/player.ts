// How the Nightjar moves: running, jumping, gliding on the cloak, and riding the
// grapple line. Only movement: what he hits and what hits him is in index.ts.
import * as THREE from 'three';
import type { InputState } from '../platform/kit/types';
import { HALF, type City, type Ledge } from './city';

export const RUN = 9.5;
export const GLIDE = 17;
export const GRAPPLE_RANGE = 52;
const JUMP = 11.5;
const GRAVITY = 26;
const RADIUS = 0.45;
const TALL = 1.8;
const STRIKE_SPEED = 23;
const STRIKE_TIME = 0.26;
const STRIKE_WAIT = 0.75;

export type Mode = 'ground' | 'air' | 'glide' | 'reel' | 'strike';

export interface PlayerEvents {
  jump(): void;
  glide(open: boolean): void;
  land(speed: number): void;
  fire(): void;
  latch(): void;
  boost(): void;
  noLedge(): void;
  /** Grapple was pressed while the line was still winding in. */
  notReady(): void;
  strike(): void;
}

export class Player {
  readonly at = new THREE.Vector3();
  readonly velocity = new THREE.Vector3();
  readonly chest = new THREE.Vector3();
  mode: Mode = 'ground';
  facing = 0;
  bank = 0;
  pitch = 0;
  speed = 0;
  crouch = 0;
  throwing = 0;
  perched = false;
  grounded = true;
  /** The ledge the crosshair has found, when `aimed`. */
  readonly ledge: Ledge = { x: 0, y: 0, z: 0, nx: 0, nz: 0 };
  aimed = false;
  /** The end of the line while it is out. */
  readonly hook: Ledge = { x: 0, y: 0, z: 0, nx: 0, nz: 0 };
  lineOut = 0;
  strikeWait = 0;
  strikeLeft = 0;
  /** Set for one strike each: whoever it has already hit. */
  readonly struck = new Set<number>();
  /** Speed along the glide path, up or down included. */
  private air = 0;
  private coyote = 0;
  private reeling = 0;
  private grappleWait = 0;
  private readonly push = new THREE.Vector3();

  constructor(private city: City, private events: PlayerEvents) {}

  /** The line is wound in, and can go out again. */
  get lineReady(): boolean { return this.grappleWait <= 0; }

  /** Beaten: off the line and out of the glide, to fall from wherever he is. */
  drop(): void {
    this.lineOut = 0;
    this.bank = 0;
    this.mode = this.grounded ? 'ground' : 'air';
  }

  place(x: number, y: number, z: number, facing: number): void {
    this.at.set(x, y, z);
    this.velocity.set(0, 0, 0);
    this.mode = 'ground';
    this.facing = facing;
    this.bank = 0; this.pitch = 0; this.speed = 0; this.crouch = 0; this.throwing = 0;
    this.grounded = true; this.aimed = false; this.lineOut = 0; this.strikeWait = 0; this.strikeLeft = 0;
    this.coyote = 0; this.reeling = 0; this.grappleWait = 0;
    this.struck.clear();
    this.chest.set(x, y + 1.3, z);
  }

  /** Thrown by a blow or a burst: off the line, out of the glide. */
  knock(x: number, y: number, z: number): void {
    if (this.mode === 'reel' || this.mode === 'glide' || this.mode === 'strike') { this.mode = 'air'; this.lineOut = 0; }
    this.velocity.x += x;
    this.velocity.y = Math.max(this.velocity.y, y);
    this.velocity.z += z;
    if (y > 1) { this.grounded = false; if (this.mode === 'ground') this.mode = 'air'; }
  }

  /** Begins a strike towards a point, or straight ahead. */
  strikeAt(target: THREE.Vector3 | null, yaw: number, move: { x: number; y: number }, lift = false): void {
    this.strikeWait = STRIKE_WAIT;
    this.strikeLeft = STRIKE_TIME;
    this.struck.clear();
    this.lineOut = 0;
    if (target) {
      this.push.subVectors(target, this.at);
      // At something in the air he leaves the roof for it.
      if (lift) this.grounded = false; else if (this.grounded) this.push.y = 0;
      const far = this.push.length();
      // Never past the target: the strike ends where he stands.
      this.strikeLeft = Math.min(STRIKE_TIME * 1.6, Math.max(0.08, (far - 0.8) / STRIKE_SPEED));
      this.push.normalize();
    } else if (this.grounded && Math.hypot(move.x, move.y) > 0.2) {
      this.push.set(-Math.sin(yaw) * move.y + Math.cos(yaw) * move.x, 0, -Math.cos(yaw) * move.y - Math.sin(yaw) * move.x).normalize();
    } else {
      this.push.set(Math.sin(this.facing), this.grounded ? 0 : -0.25, Math.cos(this.facing)).normalize();
    }
    this.mode = 'strike';
    this.events.strike();
  }

  /** Springs off something he has just broken in the air: up again, and free to act at once. */
  bounce(): void {
    this.mode = 'air';
    this.grounded = false;
    this.strikeLeft = 0;
    this.strikeWait = 0;
    this.grappleWait = 0;
    this.velocity.set(this.push.x * 9, 13, this.push.z * 9);
  }

  private turnTo(angle: number, rate: number): void {
    let d = angle - this.facing;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    this.facing += d * rate;
  }

  update(dt: number, input: InputState, yaw: number, slow: number, drift: number): void {
    const v = this.velocity;
    this.strikeWait = Math.max(0, this.strikeWait - dt);
    this.grappleWait = Math.max(0, this.grappleWait - dt);
    this.crouch = Math.max(0, this.crouch - dt * 3.5);
    this.throwing = Math.max(0, this.throwing - dt * 4);
    let wantX = -Math.sin(yaw) * input.move.y + Math.cos(yaw) * input.move.x;
    let wantZ = -Math.cos(yaw) * input.move.y - Math.sin(yaw) * input.move.x;
    if (drift !== 0 && Math.hypot(wantX, wantZ) > 0.1) {
      const c = Math.cos(drift);
      const s = Math.sin(drift);
      const x = wantX * c - wantZ * s;
      wantZ = wantX * s + wantZ * c;
      wantX = x;
    }
    const want = Math.hypot(wantX, wantZ);

    // ---- the line -------------------------------------------------------------
    if (input.pressed('primary') && this.mode !== 'reel' && slow > 0.6) {
      if (this.aimed && this.grappleWait <= 0) {
        this.hook.x = this.ledge.x; this.hook.y = this.ledge.y; this.hook.z = this.ledge.z; this.hook.nx = this.ledge.nx; this.hook.nz = this.ledge.nz;
        this.mode = 'reel';
        this.reeling = 0;
        this.lineOut = 0.01;
        this.grounded = false;
        this.events.fire();
      } else if (this.grappleWait <= 0) this.events.noLedge();
      else this.events.notReady();
    }

    if (this.mode === 'reel') {
      this.reel(dt, input);
    } else if (this.mode === 'strike') {
      this.strikeLeft -= dt;
      v.copy(this.push).multiplyScalar(STRIKE_SPEED);
      this.turnTo(Math.atan2(this.push.x, this.push.z), Math.min(1, dt * 30));
      if (this.strikeLeft <= 0) {
        this.mode = this.grounded ? 'ground' : 'air';
        v.multiplyScalar(this.grounded ? 0.25 : 0.4);
        if (!this.grounded) v.y = Math.max(v.y, 3);
      }
      this.step(dt);
    } else if (this.mode === 'glide') {
      this.glide(dt, input, yaw);
      this.step(dt);
    } else {
      const top = RUN * slow;
      const ease = 1 - Math.exp(-dt * (this.grounded ? 13 : 3.2));
      if (this.grounded || want > 0.1) {
        v.x += (wantX * top - v.x) * ease;
        v.z += (wantZ * top - v.z) * ease;
      }
      if (want > 0.1) this.turnTo(Math.atan2(wantX, wantZ), Math.min(1, dt * 13));
      this.coyote = this.grounded ? 0.13 : Math.max(0, this.coyote - dt);
      if (input.pressed('jump')) {
        if (this.coyote > 0) {
          v.y = JUMP;
          this.coyote = 0;
          this.grounded = false;
          this.mode = 'air';
          this.events.jump();
        } else {
          this.open(yaw);
        }
      }
      if (!this.grounded && !this.gliding()) v.y = Math.max(-52, v.y - GRAVITY * dt);
      this.step(dt);
    }
    this.speed = Math.hypot(v.x, v.z);
    this.chest.set(this.at.x, this.at.y + 1.3, this.at.z);
  }

  private gliding(): boolean { return this.mode === 'glide'; }

  private open(yaw: number): void {
    this.mode = 'glide';
    const forward = Math.max(14, Math.hypot(this.velocity.x, this.velocity.z) + Math.max(0, -this.velocity.y) * 0.45);
    this.air = Math.min(30, forward);
    this.facing = yaw + Math.PI;
    this.pitch = Math.max(-0.5, Math.min(0.1, this.velocity.y * 0.02));
    this.events.glide(true);
  }

  /**
   * Gliding trades height for speed and back. Forward dives and gathers speed,
   * back pulls up and spends it, and with none left the cloak stalls.
   */
  private glide(dt: number, input: InputState, yaw: number): void {
    const v = this.velocity;
    const stick = input.move.y;
    let aim = stick > 0.2 ? -0.17 - 0.42 * stick : stick < -0.2 ? 0.42 * -stick : -0.17;
    let speed = Math.max(4, this.air);
    if (speed < 9.5) aim = Math.min(aim, -0.3);
    this.pitch += (aim - this.pitch) * (1 - Math.exp(-dt * 3.4));
    speed += (-Math.sin(this.pitch) * 24 - 0.0142 * speed * speed) * dt;
    this.air = speed;
    let d = yaw + Math.PI - this.facing;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    this.facing += d * (1 - Math.exp(-dt * 4.5));
    const bank = Math.max(-1, Math.min(1, input.move.x * 0.8 - d * 1.3));
    this.bank += (bank - this.bank) * (1 - Math.exp(-dt * 5));
    const flat = Math.cos(this.pitch) * speed;
    v.set(Math.sin(this.facing) * flat, Math.sin(this.pitch) * speed, Math.cos(this.facing) * flat);
    if (input.pressed('jump')) {
      this.mode = 'air';
      this.bank = 0;
      this.events.glide(false);
    }
  }

  private reel(dt: number, input: InputState): void {
    const v = this.velocity;
    const h = this.hook;
    // The line flies first, then takes his weight.
    if (this.lineOut < 1) {
      const far = Math.hypot(h.x - this.at.x, h.y - this.at.y, h.z - this.at.z);
      this.lineOut = Math.min(1, this.lineOut + (dt * 170) / Math.max(8, far));
      v.multiplyScalar(Math.max(0, 1 - dt * 6));
      this.at.addScaledVector(v, dt);
      this.turnTo(Math.atan2(h.x - this.at.x, h.z - this.at.z), Math.min(1, dt * 18));
      if (this.lineOut >= 1) this.events.latch();
      return;
    }
    this.reeling += dt;
    this.push.set(h.x + h.nx * 0.7 - this.at.x, h.y + 0.15 - this.at.y, h.z + h.nz * 0.7 - this.at.z);
    const far = this.push.length();
    const speed = Math.min(40, 14 + this.reeling * 75);
    this.push.multiplyScalar(1 / Math.max(0.001, far));
    this.turnTo(Math.atan2(h.x - this.at.x, h.z - this.at.z), Math.min(1, dt * 18));
    if (input.pressed('jump')) {
      // Let go on the way: keep the speed, thrown upwards into the next glide.
      v.copy(this.push).multiplyScalar(speed * 0.62);
      v.y = Math.max(v.y, 0) * 0.5 + 13;
      this.letGo();
      this.events.boost();
      return;
    }
    if (far < speed * dt + 0.35 || this.reeling > 2.6) {
      this.at.set(h.x + h.nx * 0.5, h.y + 0.1, h.z + h.nz * 0.5);
      v.set(-h.nx * 6.5, 6, -h.nz * 6.5);
      this.letGo();
      return;
    }
    v.copy(this.push).multiplyScalar(speed);
    this.at.addScaledVector(v, dt);
    // A corner on the way is slid round, not flown through.
    this.city.resolve(this.at, RADIUS * 0.6, TALL);
  }

  private letGo(): void {
    this.mode = 'air';
    this.lineOut = 0;
    this.grounded = false;
    this.grappleWait = 0.8;
  }

  private step(dt: number): void {
    const v = this.velocity;
    const pieces = Math.max(1, Math.ceil((v.length() * dt) / 0.4));
    const h = dt / pieces;
    for (let n = 0; n < pieces; n += 1) {
      this.at.x += v.x * h;
      this.at.z += v.z * h;
      const edge = HALF + 6;
      this.at.x = Math.max(-edge, Math.min(edge, this.at.x));
      this.at.z = Math.max(-edge, Math.min(edge, this.at.z));
      const wasX = this.at.x;
      const wasZ = this.at.z;
      const wall = this.city.resolve(this.at, RADIUS, TALL);
      if (wall) {
        const pushX = this.at.x - wasX;
        const pushZ = this.at.z - wasZ;
        const over = wall.y1 - this.at.y;
        if (!this.grounded && over < 2.4 && v.y > -24) {
          // Close enough to the top to catch it: up and over.
          v.y = Math.max(v.y, Math.sqrt(2 * GRAVITY * (over + 0.9)));
          if (this.mode === 'glide') { this.mode = 'air'; this.events.glide(false); }
          const back = Math.hypot(pushX, pushZ) || 1;
          v.x = (-pushX / back) * 5;
          v.z = (-pushZ / back) * 5;
        } else {
          if (Math.abs(pushX) > 0) v.x = 0;
          if (Math.abs(pushZ) > 0) v.z = 0;
          if (this.mode === 'glide') {
            this.mode = 'air';
            v.x = Math.sign(pushX) * 3;
            v.z = Math.sign(pushZ) * 3;
            this.events.glide(false);
          }
        }
      }
      const floor = this.city.ground(this.at.x, this.at.z, this.at.y);
      if (this.grounded) {
        if (floor > this.at.y - 0.6) {
          // Steps and parapets are climbed smoothly.
          this.at.y += (floor - this.at.y) * Math.min(1, h * 22);
          v.y = 0;
        } else {
          this.grounded = false;
          if (this.mode === 'ground') this.mode = 'air';
        }
      } else {
        this.at.y += v.y * h;
        if (v.y <= 0 && this.at.y <= floor + 0.02 && floor > 0) {
          const hard = -v.y;
          this.at.y = floor;
          this.grounded = true;
          const flying = this.mode === 'glide';
          if (this.mode !== 'strike') this.mode = 'ground';
          this.bank = 0;
          v.y = 0;
          if (flying) this.events.glide(false);
          this.crouch = Math.min(1, 0.25 + hard / 26);
          this.events.land(hard);
        }
      }
    }
    const b = this.city.buildingAt(this.at.x, this.at.z);
    this.perched = false;
    if (this.grounded && b) for (const t of b.tiers) if (Math.abs(this.at.y - t.y1 - 0.45) < 0.12) this.perched = true;
  }
}
