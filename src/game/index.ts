// Nightjar Blackout. Vesper City has gone dark. Cross the roofs, restart the three
// district generators, and get to the Signal once it burns again. The street
// is the end of the run, and so is an empty health bar.
//
// A generator takes two power cells, which stand on roofs across the city and
// glow on him while he carries them. Risks taken in the air build a charge, spent
// on a shock or on a faster restart. Drones come after the first district, the
// searchlight after the second, and the airship itself after the third.
//
// This file is the rules of the run and the camera. The plan of the city is in
// city.ts and what is seen of it in skyline.ts, under weather.ts; the Nightjar is hero.ts (his look)
// and player.ts (his movement); foes.ts, balloons.ts and gear.ts hold the goons,
// the laughing gas, and the generators, quills and Signal; cells.ts, drones.ts,
// airship.ts and shock.ts the rest; and rules.ts the numbers and the difficulty.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Action, Game, GameDefinition, HudLayout, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Airship, type Jammer, type ShipEvents } from './airship';
import { createSound } from './audio';
import { Balloons, CLOUD_RADIUS, type Balloon } from './balloons';
import { Cells } from './cells';
import { City, DISTRICTS, STREET } from './city';
import { Drones, type DroneEvents, type Quarry } from './drones';
import { Foes, type Foe, type FoeEvents } from './foes';
import { buildGenerators, buildSignal, Line, Quills, THROW_RANGE, type QuillEvents } from './gear';
import { buildHero } from './hero';
import { clearOverlay, drawOverlay, NOTE_ROWS, NOTE_SECONDS, type Marker, type Note } from './overlay';
import { Particles } from './particles';
import { GLIDE, GRAPPLE_RANGE, Player, RUN, type PlayerEvents } from './player';
import { CELL_HEALS, CELLS_NEEDED, COUNTED, GLARE, JAMMER_SHOCK, JAMMER_STRIKE, JAMMER_THROW, RESTART_BOOST, RESTART_BURN, RESTART_SECONDS, rulesFor, SHOCK_COST, SHOCK_REACH } from './rules';
import { Shock } from './shock';
import { Shade } from './shade';
import { buildSkyline, reflections } from './skyline';
import { Weather } from './weather';

type Cause = 'thug' | 'gunner' | 'gas' | 'fall' | 'drone' | 'grid';

const MAX_QUILLS = 3;
const QUILL_SECONDS = 3.5;
/** Standing on one roof this long brings the goons to it. */
const LINGER_SECONDS = 24;
const FALL_MARK = 16;

const KEYS: Record<Action, [string, string, string]> = {
  primary: ['Left click', 'RT', 'Grapple'],
  secondary: ['Right click', 'LT', 'Throw'],
  jump: ['Space', 'A', 'Glide'],
  dash: ['Shift', 'B', 'Strike'],
  use: ['E', 'X', 'Power'],
};

/** Nobody at the controls. */
const RESTING: InputState = { move: { x: 0, y: 0 }, look: { x: 0, y: 0 }, held: () => false, pressed: () => false, device: 'keyboard' };

function clockText(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.12, 900);
  camera.rotation.order = 'YXZ';
  kit.renderer.toneMappingExposure = 1.4;
  // One sky for every surface to reflect. Kept low: the moon, the torches and the windows do the lighting.
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.7;

  const city = new City();
  const skyline = buildSkyline(kit, scene, city);
  const particles = new Particles(kit.quality === 'low' ? 700 : 1800);
  scene.add(particles.points);
  const hero = buildHero(kit);
  scene.add(hero.group);
  const generators = buildGenerators(kit, scene, city);
  const signal = buildSignal(kit, scene, city);
  const foes = new Foes(kit, scene, city, particles);
  const balloons = new Balloons(kit, scene, city, particles);
  const quills = new Quills(kit, scene, city, particles);
  const line = new Line(kit, scene);
  const cells = new Cells(kit, scene, city);
  const drones = new Drones(kit, scene, city, particles);
  const airship = new Airship(kit, scene, city, particles);
  const shock = new Shock(scene, particles);
  const weather = new Weather(kit, scene, city, particles);
  const shade = new Shade(kit, scene, city);
  const sound = createSound(kit);

  // ---- the run -------------------------------------------------------------------
  let camYaw = 0;
  let camPitch = -0.12;
  let camReach = 6;
  let shake = 0;
  const focus = new THREE.Vector3();
  const look = new THREE.Vector3();
  const right = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  const handAt = new THREE.Vector3();
  const viewSize = new THREE.Vector2();

  let time = 0;
  let clock = 0;
  let score = 0;
  let progress = 0;
  let health = 1;
  let rules = rulesFor({});
  let over = false;
  let fell = false;
  let started = false;
  let invulnerable = 0;
  let hurtFlash = 0;
  let gas = 0;
  let lit = 0;
  let restart = 0;
  let restartAt = -1;
  /** The generator the progress in `restart` belongs to. */
  let restartOf = -1;
  /** Each engine rouses the building once. */
  const roused = new Set<number>();
  let prompted = -1;
  let charges = MAX_QUILLS;
  let refill = 0;
  let linger = 0;
  let lingerRoof = -1;
  let lingerCalls = 0;
  let warned = false;
  /** Seconds since the night was won, for the sparks over the roofs. 0: it has not been. */
  let victory = 0;
  let stepAt = 0;
  let fallWarned = 0;
  let hitStop = 0;
  let downed = 0;
  let popped = 0;
  let silent = 0;
  let lastCause: Cause = 'thug';
  let laughIn = 20;
  let lesson = 0;
  let lessonAt = 0;
  /** Power cells on him. */
  let carrying = 0;
  /** 0 to 1: what he can spend on a shock or a restart. */
  let charge = 0;
  let wrecked = 0;
  let skims = 0;
  /** The last fight, once the airship has moored: what is left of the grid, 1 to 0. */
  let grid = 1;
  let gridWarned = 0;
  const blow = { x: 0, z: 0, level: 0 };
  const notes: Note[] = [];
  /** How far each balloon was a frame ago, and when it was last skimmed. */
  const gaps = new Map<Balloon, number>();
  const skimmed = new Map<Balloon, number>();
  /** Help waits until this time, so it never talks over a notice. */
  let quiet = 0;
  const tell = (words: string, seconds: number): void => { kit.hud.say(words, seconds); quiet = time + seconds; };
  /** Things said once a run, the first time they are of use. */
  const told = new Set<string>();
  const once = (id: string, words: string, seconds: number): void => { if (!told.has(id)) { told.add(id); tell(words, seconds); } };
  /** Says why a press did nothing. Pressing again brings the same words back to the first row instead of stacking them. */
  const refuse = (words: string): void => {
    sound.play('empty');
    const said = notes.findIndex((n) => n.words === words);
    if (said >= 0) notes.splice(said, 1);
    note(words);
  };
  const note = (words: string): void => { notes.unshift({ words, age: 0 }); if (notes.length > NOTE_ROWS) notes.length = NOTE_ROWS; };

  const key = (input: InputState, action: Action): string => KEYS[action][input.device === 'touch' ? 2 : input.device === 'gamepad' ? 1 : 0];
  /** The same as the start of an instruction: a button on the screen is tapped. */
  const press = (input: InputState, action: Action): string => `${input.device === 'touch' ? 'Tap ' : ''}${key(input, action)}`;
  const shakeBy = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };
  const earn = (points: number) => { score += Math.round(points * rules.score); };
  const gain = (amount: number) => {
    const before = charge;
    charge = Math.min(1, charge + amount);
    if (before < SHOCK_COST && charge >= SHOCK_COST) sound.play('charged');
  };
  const nearness = (x: number, y: number, z: number, reach: number): number => Math.max(0, 1 - Math.hypot(x - camera.position.x, y - camera.position.y, z - camera.position.z) / reach);

  /** Which ear a sound belongs to: -1 left of the view, 1 right of it. */
  const side = (x: number, z: number): number => {
    const dx = x - camera.position.x;
    const dz = z - camera.position.z;
    return ((dx * Math.cos(camYaw) - dz * Math.sin(camYaw)) / Math.max(4, Math.hypot(dx, dz))) * 0.8;
  };
  /** Feathers shaken loose, and spray thrown up off a wet roof. */
  const shed = (count: number) => {
    const p = player.at;
    const v = player.velocity;
    const off = (wide: number): number => (Math.random() - 0.5) * wide;
    for (let n = 0; n < count; n += 1) {
      particles.emit({
        x: p.x + off(2.4), y: p.y + 1 + Math.random() * 0.8, z: p.z + off(2.4),
        vx: v.x * 0.4 + off(3), vy: 1 + Math.random() * 1.5, vz: v.z * 0.4 + off(3),
        life: 0.9 + Math.random() * 0.6, size: 0.13, r: 0.85, g: 0.42, b: 0.16, lift: -2.4, drag: 1.4,
      });
    }
  };
  const spray = (count: number, speed: number) => {
    for (let n = 0; n < count; n += 1) {
      const a = Math.random() * Math.PI * 2;
      const v = speed * (0.4 + Math.random() * 0.6);
      particles.emit({ x: player.at.x, y: player.at.y + 0.08, z: player.at.z, vx: Math.cos(a) * v, vy: 0.8 + Math.random() * speed * 0.5, vz: Math.sin(a) * v, life: 0.3 + Math.random() * 0.25, size: 0.09, r: 0.5, g: 0.64, b: 0.85, lift: -10, drag: 0.8 });
    }
  };

  const playerEvents: PlayerEvents = {
    jump() { sound.play('jump'); spray(9, 2.6); },
    glide(open) { sound.play(open ? 'cape' : 'fold'); if (open) shed(9); if (open && lesson === 1) { lesson = 2; lessonAt = time + 2.2; } },
    land(speed) {
      const p = player.at;
      if (speed > 24) { sound.play('heavy'); shakeBy(0.3); } else sound.play('land', 0.3 + speed / 30);
      if (speed > 9) particles.burst(p.x, p.y + 0.1, p.z, Math.min(26, Math.round(speed)), 3.4, 0.7, 0.45, 0.13, 0.14, 0.17);
      spray(Math.min(34, 6 + Math.round(speed)), 2 + speed * 0.16);
    },
    fire() { sound.play('fire'); },
    latch() { sound.play('latch'); particles.burst(player.hook.x, player.hook.y, player.hook.z, 12, 5, 0.35, 0.12, 2.6, 2, 1, -10); if (lesson === 2) { lesson = 3; lessonAt = time + 5; } },
    boost() { sound.play('boost'); shed(7); shock.puff(player.at.x, player.at.y + 0.6, player.at.z); },
    noLedge() { sound.play('empty'); },
    notReady() { refuse('Line winding in'); },
    strike() { sound.play('strike'); },
  };
  const player = new Player(city, playerEvents);

  const hurt = (amount: number, fromX: number, fromZ: number, cause: Cause) => {
    if (over || invulnerable > 0 || player.mode === 'strike') return;
    health = Math.max(0, health - amount * rules.hurt);
    lastCause = cause;
    invulnerable = 1;
    hurtFlash = 1;
    blow.x = fromX; blow.z = fromZ; blow.level = 1;
    shakeBy(0.4);
    shock.flash(player.at.x, player.at.y + 2, player.at.z, 0xff4a30, 0.6);
    sound.play('hurt');
    const d = Math.hypot(player.at.x - fromX, player.at.z - fromZ) || 1;
    // A blow on a roof shoves him; it never throws him off one by itself.
    const shove = cause === 'gunner' ? 1.5 : 5;
    player.knock(((player.at.x - fromX) / d) * shove, cause === 'gas' ? 3 : cause === 'drone' && !player.grounded ? 4 : 0, ((player.at.z - fromZ) / d) * shove);
    particles.burst(player.at.x, player.at.y + 1.2, player.at.z, 12, 4, 0.4, 0.2, 2, 0.4, 0.2);
    restart = Math.max(0, restart - 0.6);
  };

  const foeEvents: FoeEvents = {
    hurt,
    spotted(foe: Foe) { sound.play('spotted', 1, side(foe.at.x, foe.at.z)); if (foe.kind === 'gunner' && time > 5) tell('A gunner has you. Move when the red line stops.', 2.6); },
    swing() { sound.play('swing'); },
    shot(foe: Foe) { sound.play('shot', 0.25 + nearness(foe.at.x, foe.at.y, foe.at.z, 60), side(foe.at.x, foe.at.z)); },
  };

  const land = (foe: Foe, fromX: number, fromZ: number) => {
    const result = foes.hit(foe, fromX, fromZ);
    particles.burst(foe.at.x, foe.at.y + 1.3, foe.at.z, 14, 6, 0.35, 0.22, 2.4, 1.9, 1.1);
    shakeBy(result === 'hurt' ? 0.14 : 0.24);
    hitStop = kit.reducedMotion ? 0 : result === 'hurt' ? 0.04 : 0.08;
    sound.play(result === 'hurt' ? 'hit' : 'down');
    shock.flash(foe.at.x, foe.at.y + 2, foe.at.z, 0xffe0b0, result === 'hurt' ? 0.25 : 0.5);
    if (result === 'hurt') return;
    downed += 1;
    gain(result === 'silent' ? 0.3 : 0.12);
    if (result === 'silent') { silent += 1; earn(120); note('Silent takedown'); } else earn(downed <= 40 ? 60 : 5);
  };

  const burst = (balloon: Balloon) => {
    balloons.pop(balloon);
    sound.play('pop', 0.35 + nearness(balloon.at.x, balloon.at.y, balloon.at.z, 50), side(balloon.at.x, balloon.at.z));
    const caught = foes.gas(balloon.at.x, balloon.at.y, balloon.at.z, CLOUD_RADIUS + 1.5);
    if (caught > 0) { earn(caught * 40); sound.play('laugh', 0.6); tell(caught > 1 ? 'They breathed it in. Take them now.' : 'He breathed it in. Take him now.', 2.4); }
  };

  // ---- drones, the airship and its jammers ------------------------------------------
  const strikeQuarry = (quarry: Quarry, byHand: boolean) => {
    const drone = drones.list.find((d) => d === quarry);
    if (drone) {
      drones.down(drone);
      wrecked += 1;
      earn(90);
      gain(byHand ? 0.35 : 0.2);
      note(byHand ? 'Drone struck down' : 'Drone down');
      sound.play('wreck');
      shock.flash(drone.at.x, drone.at.y, drone.at.z, 0xffa040, 0.8);
      shakeBy(0.2);
    }
    const jammer = airship.jammers.find((j) => j === quarry);
    if (jammer) damage(jammer, byHand ? JAMMER_STRIKE : JAMMER_THROW);
    if (!byHand) return;
    hitStop = kit.reducedMotion ? 0 : 0.06;
    // Hit in the air, it throws him back up: he can glide on or strike the next.
    player.bounce();
    sound.play('boost');
  };
  const damage = (jammer: Jammer, blows: number) => {
    let result: 'hurt' | 'broken' = 'hurt';
    for (let n = 0; n < blows && jammer.alive; n += 1) result = airship.hit(jammer);
    particles.burst(jammer.at.x, jammer.at.y, jammer.at.z, 18, 8, 0.4, 0.2, 3, 1.7, 0.5, -8);
    shock.flash(jammer.at.x, jammer.at.y, jammer.at.z, 0xff9a40, result === 'broken' ? 1 : 0.4);
    if (result === 'hurt') { sound.play('clang'); shakeBy(0.12); note('Jammer cracked'); return; }
    sound.play('burst');
    shakeBy(0.45);
    earn(400);
    gain(0.25);
    grid = Math.min(1, grid + 0.1);
    if (airship.left > 0) {
      tell(airship.left === 1 ? 'One jammer left. They are sending everyone.' : 'A jammer is down. Two left, and more goons on the stairs.', 3.5);
      reinforce();
      return;
    }
    skyline.strain = 0;
    signal.set(true);
    sound.play('signal');
    tell('The airship is burning. The Signal is clear: get to the lamp.', 5);
  };
  /** The last fight sends more men and another drone each time a jammer breaks. */
  const reinforce = () => {
    const wave = 3 - airship.left;
    drones.wanted = rules.drones[3] + wave;
    const here = city.buildingAt(player.at.x, player.at.z);
    if (here === city.signal && player.grounded) { if (foes.hunting < 6 && foes.call(city.signal, player, 1 + wave, rules.guards > 1 ? 1 : 0) > 0) sound.play('door'); }
    else foes.garrison(city.signal, 1, wave > 1 ? 1 : 0);
  };
  const droneEvents: DroneEvents = {
    hurt,
    found(d) { sound.play('drone', 0.3 + nearness(d.at.x, d.at.y, d.at.z, 60), side(d.at.x, d.at.z)); once('drone', 'A drone. It calls goons to you, then lunges. Sidestep it, or lure it into a wall.', 5); },
    glare(d) { sound.play('glare', 0.4 + nearness(d.at.x, d.at.y, d.at.z, 40), side(d.at.x, d.at.z)); },
    lunge(d) { sound.play('lunge', 0.3 + nearness(d.at.x, d.at.y, d.at.z, 40), side(d.at.x, d.at.z)); },
    crashed(d) { wrecked += 1; earn(140); gain(0.25); note('Drone wrecked itself'); sound.play('wreck', 0.4 + nearness(d.at.x, d.at.y, d.at.z, 50), side(d.at.x, d.at.z)); shock.flash(d.at.x, d.at.y, d.at.z, 0xffa040, 0.7); },
  };
  const shipEvents: ShipEvents = {
    caught() {
      sound.play('alarm');
      shakeBy(0.15);
      once('caught', 'The searchlight has you. Get behind a building, or put it out with a shock.', 5);
      foes.tell(player.at, 48, 1);
      drones.rouse();
      const roof = player.grounded ? city.buildingAt(player.at.x, player.at.z) : null;
      if (roof && foes.hunting < 5 && foes.call(roof, player, 1, 1) > 0) sound.play('door');
    },
    moored() {
      signal.set(false);
      skyline.strain = 0.2;
      sound.play('horn');
      shakeBy(0.3);
      tell('It is jamming the Signal and draining the grid. Throw at the three jammers, or leap out and strike them for three times the damage.', 6);
      foes.garrison(city.signal, 1, 0);
    },
  };

  /** His own charge let go at once: men fall, drones drop, balloons burst and the searchlight goes out. */
  const fireShock = () => {
    charge -= SHOCK_COST;
    const p = player.chest;
    shock.fire(p.x, p.y, p.z);
    sound.play('shock');
    shakeBy(0.3);
    let caught = 0;
    for (const f of foes.list) {
      if (!f.used || f.state === 'down' || Math.hypot(f.at.x - p.x, (f.at.y + 1 - p.y) * 1.4, f.at.z - p.z) > SHOCK_REACH) continue;
      foes.stun(f, 4);
      particles.burst(f.at.x, f.at.y + 1.2, f.at.z, 8, 4, 0.5, 0.16, 0.8, 1.6, 3);
      caught += 1;
    }
    for (const d of drones.list) if (d.alive && d.at.distanceTo(p) < SHOCK_REACH + 6) { drones.down(d); wrecked += 1; caught += 1; earn(70); sound.play('wreck', 0.6); }
    for (const b of balloons.list) if (b.alive && b.at.distanceTo(p) < SHOCK_REACH - 3) { popped += 1; earn(15); burst(b); }
    for (const j of airship.jammers) if (j.alive && j.at.distanceTo(p) < SHOCK_REACH + 2) { caught += 1; damage(j, JAMMER_SHOCK); }
    if (airship.exposure > 0.05 || airship.locked > 0) { airship.shock(); note('Searchlight out'); }
    if (caught > 1) note(`Shocked ${caught}`);
  };

  /** Passing close to a balloon at speed, without touching it, builds charge. */
  const skim = (dt: number) => {
    const fast = !player.grounded && player.velocity.length() > 11;
    for (const b of balloons.list) {
      if (!b.alive) continue;
      const far = b.at.distanceTo(player.chest);
      const before = gaps.get(b) ?? 99;
      gaps.set(b, far);
      // Counted as he comes away from it, so a skim is one he got away with.
      if (!fast || far > b.size + 4.6 || far <= before || time - (skimmed.get(b) ?? -20) < 8) continue;
      skimmed.set(b, time);
      skims += 1;
      gain(0.17);
      earn(30);
      note('Close call');
      sound.play('skim');
      for (let n = 0; n < 9; n += 1) {
        const t = n / 9;
        particles.emit({ x: b.at.x + (player.chest.x - b.at.x) * t, y: b.at.y + (player.chest.y - b.at.y) * t, z: b.at.z + (player.chest.z - b.at.z) * t, vx: player.velocity.x * 0.7, vy: player.velocity.y * 0.7, vz: player.velocity.z * 0.7, life: 0.45, size: 0.26, r: 0.8, g: 1.7, b: 3 });
      }
    }
    // A long fast dive builds it too, slowly.
    if (player.mode === 'glide' && player.velocity.length() > 22) gain(dt * 0.05);
  };

  const quillEvents: QuillEvents = {
    foe(foe) {
      sound.play('hit');
      particles.burst(foe.at.x, foe.at.y + 1.4, foe.at.z, 8, 4, 0.3, 0.16, 1.4, 1.8, 2.4);
      const knocked = foe.state !== 'down' && (foe.hp <= 1 && foe.state !== 'patrol' && foe.kind === 'thug');
      if (knocked) land(foe, player.at.x, player.at.z); else foes.stun(foe, 3.2);
    },
    quarry(quarry) { strikeQuarry(quarry, false); },
    balloon(balloon) { popped += 1; earn(25); burst(balloon); },
    wall(x, y, z) { sound.play('clink'); particles.burst(x, y, z, 6, 4, 0.25, 0.1, 2.4, 1.9, 1); },
  };

  const lightDistrict = (n: number) => {
    const g = generators[n];
    g.on = true;
    lit += 1;
    restart = 0;
    skyline.light(n);
    health = Math.min(1, health + 0.4);
    charges = MAX_QUILLS;
    carrying -= CELLS_NEEDED[lit - 1];
    shock.flash(g.x, g.y + 4, g.z, DISTRICTS[n].colour, 1);
    sound.play('spill');
    shock.wave(g.x, g.y + 0.6, g.z, DISTRICTS[n].colour);
    earn(600 + Math.max(0, 240 - time * 0.5));
    foes.pace = rules.pace + lit * 0.1;
    drones.pace = rules.pace + lit * 0.08;
    drones.wanted = rules.drones[lit];
    if (lit >= rules.lampFrom && lit < 3) airship.search();
    particles.burst(g.x, g.y + 2.5, g.z, 70, 10, 1.3, 0.22, 3, 2.2, 1, -9);
    shakeBy(0.3);
    sound.play('power');
    sound.play('district');
    if (lit === generators.length) {
      signal.set(true);
      sound.play('signal');
      airship.moor(rules.jammer);
      foes.garrison(city.signal, Math.max(1, rules.guards - 1), 1);
      tell('All three districts are lit and your Signal burns. The airship is making for it. Go.', 6);
    } else {
      tell(lit === rules.lampFrom ? `${DISTRICTS[n].name} is lit. The airship has its searchlight on: keep out of the beam.${lit === 2 ? ' The last generator takes three cells.' : ''}` : `${DISTRICTS[n].name} is lit. Balloons are being cut loose, and drones are up.${lit === 2 ? ' The last generator takes three cells.' : ''}`, 5.5);
      laughIn = 1.6;
    }
  };

  const finish = (won: boolean) => {
    if (over) return;
    over = true;
    endLayout = null;
    kit.hud.say('', 0); // a notice timing out behind the end screen would look like the way to the title (choseTitle)
    sound.crank(0);
    line.hide();
    quills.clear();
    if (won) {
      victory = 0.01;
      // Folly's crew takes to its heels, and the storm goes with it.
      foes.clear();
      drones.clear();
      carrying = 0;
      progress = 1;
      earn(1000 + health * 500 + grid * 400 + Math.max(0, 480 - time) * 4);
      sound.play('win');
    } else {
      sound.play('lose');
      player.drop();
      foes.standDown();
      drones.standDown();
    }
    const why: Record<Cause, string> = {
      thug: 'The goons beat you down on the rooftops.',
      gunner: 'You stayed in a gunner\'s line too long.',
      gas: 'One lungful of laughing gas too many.',
      fall: 'You hit the street. The city stays in the dark.',
      drone: 'A drone ran you down.',
      grid: 'The airship drained the grid before you could break its jammers.',
    };
    kit.end({
      won,
      title: won ? 'The city has its lights back' : lit > 0 ? `Lost with ${lit} of 3 districts lit` : 'The blackout holds',
      reason: won ? 'Three districts lit, the airship driven off, and you answered the Signal.' : why[lastCause],
      results: [
        { label: 'Time', value: clockText(time) },
        { label: 'Districts lit', value: `${lit} of 3` },
        { label: 'Goons down', value: silent > 0 ? `${downed} (${silent} silent)` : String(downed) },
        { label: 'Drones wrecked', value: String(wrecked) },
        { label: 'Close calls', value: String(skims) },
        { label: 'Balloons popped', value: String(popped) },
      ],
    });
  };

  // ---- the camera ------------------------------------------------------------------
  const aimLook = () => {
    const c = Math.cos(camPitch);
    look.set(-Math.sin(camYaw) * c, Math.sin(camPitch), -Math.cos(camYaw) * c);
    right.set(Math.cos(camYaw), 0, -Math.sin(camYaw));
  };
  const placeCamera = (dt: number, snap: boolean) => {
    aimLook();
    const flying = player.mode === 'glide' || player.mode === 'reel';
    scratch.set(player.at.x, player.at.y + 1.6, player.at.z);
    if (snap) focus.copy(scratch); else {
      const e = 1 - Math.exp(-dt * (flying ? 16 : 13));
      focus.x += (scratch.x - focus.x) * Math.min(1, e * 1.4);
      focus.z += (scratch.z - focus.z) * Math.min(1, e * 1.4);
      focus.y += (scratch.y - focus.y) * e;
    }
    const wantReach = player.mode === 'glide' ? 8.2 : player.mode === 'reel' ? 7.4 : 5.6;
    camReach += (wantReach - camReach) * (snap ? 1 : 1 - Math.exp(-dt * 4));
    // An upright phone sees a narrow slice: stand further back and keep him nearer the middle.
    const narrow = Math.max(0, 1 - camera.aspect);
    // On the title he and the signal stand to the right of the menu.
    const side = !started ? (narrow > 0 ? 0 : -2.3) : player.mode === 'glide' ? 0 : 0.75 * (1 - narrow);
    const back = camReach * (1 + narrow * 0.5);
    scratch.set(-look.x * back + right.x * side, -look.y * back + 0.45, -look.z * back + right.z * side);
    const far = scratch.length();
    scratch.multiplyScalar(1 / far);
    const reach = Math.max(0.7, city.rayAll(focus, scratch, far, 0.28));
    camera.position.copy(focus).addScaledVector(scratch, reach);
    hero.group.visible = reach > 1.25;
    const floor = city.ground(camera.position.x, camera.position.z, camera.position.y + 0.4) + 0.35;
    // On a roof it stays above the parapet, so looking up at the airship never drops it over the edge.
    camera.position.y = Math.max(camera.position.y, floor, player.grounded ? player.at.y + 0.55 : floor);
    let roll = player.mode === 'glide' && !kit.reducedMotion ? -player.bank * 0.09 : 0;
    let yaw = camYaw;
    let pitch = camPitch;
    if (gas > 0 && !kit.reducedMotion) {
      const g = Math.min(1, gas / 1.5);
      roll += Math.sin(clock * 2.3) * 0.07 * g;
      pitch += Math.sin(clock * 1.7) * 0.018 * g;
    }
    if (shake > 0.002) {
      yaw += (Math.random() - 0.5) * shake * 0.06;
      pitch += (Math.random() - 0.5) * shake * 0.06;
      camera.position.y += (Math.random() - 0.5) * shake * 0.25;
      shake *= Math.max(0, 1 - dt * 6.5);
    }
    camera.rotation.set(pitch, yaw, roll);
    const rush = kit.reducedMotion ? 0 : Math.min(13, Math.max(0, player.velocity.length() - 11) * 0.62);
    const fov = 62 + rush;
    if (Math.abs(fov - camera.fov) > 0.05) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 5 + (snap ? 1 : 0)); camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld(true);
  };

  let storm = 0;
  /** What moves whether or not a run is being played. */
  const animate = (dt: number, working: number) => {
    clock += dt;
    hero.group.position.copy(player.at);
    hero.group.rotation.y = player.facing;
    hero.update(dt, {
      time: clock, mode: player.mode, speed: player.speed, rise: player.velocity.y, bank: player.bank, pitch: player.pitch,
      working, throwing: player.throwing, crouch: player.crouch, perched: player.perched, charge: started ? charge : 0.8,
    });
    let glow = 0;
    for (const level of skyline.lit) glow += level / 3;
    storm = victory > 0 ? 0 : started ? Math.min(1, lit * 0.24 + (airship.state === 'jam' ? 0.35 : 0)) : 0.25;
    weather.update(dt, clock, camera.position, storm, glow, (level) => sound.play('thunder', level * (started && !over ? 1 : 0.6), Math.sin(weather.bolt + camYaw) * 0.7));
    skyline.flash = weather.flash;
    skyline.bolt = weather.bolt;
    skyline.update(dt, clock, focus);
    // His shadow falls straight down in a glide, so he can see where he would land.
    shade.begin();
    shade.under(player.at.x, player.at.y, player.at.z, player.mode === 'glide' ? 1.7 : 0.8);
    for (const f of foes.list) if (f.used && f.at.distanceTo(player.at) < 90) shade.under(f.at.x, f.at.y, f.at.z, f.state === 'down' ? 1.2 : 0.75);
    for (const d of drones.list) if (d.alive && d.at.distanceTo(player.at) < 90) shade.under(d.at.x, d.at.y, d.at.z, 1.1);
    shade.end();
    for (const g of generators) g.update(dt, clock, g.district === restartAt ? working * (0.3 + restart / RESTART_SECONDS) : 0, kit.reducedMotion, Math.hypot(g.x - camera.position.x, g.z - camera.position.z));
    signal.update(dt, clock);
    shock.update(dt, player.at, started ? carrying : 0, kit.reducedMotion);
    // Smoke from the running generators, and paper and ash on the wind.
    for (const g of generators) {
      if (g.on && Math.random() < dt * 9 && Math.hypot(g.x - camera.position.x, g.z - camera.position.z) < 140) {
        particles.emit({ x: g.x + 1.2, y: g.y + 4.6, z: g.z, vx: 0.8, vy: 1.6, vz: 0.4, life: 2.6, size: 1.6, r: 0.03, g: 0.028, b: 0.026, lift: 0.3, drag: 0.3 });
      }
    }
    if (Math.random() < dt * 14) {
      const a = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 16;
      particles.emit({ x: camera.position.x + Math.cos(a) * r, y: camera.position.y - 4 + Math.random() * 9, z: camera.position.z + Math.sin(a) * r, vx: 1.6, vy: -0.3, vz: 0.7, life: 4, size: 0.07, r: 0.26, g: 0.32, b: 0.42 });
    }
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
  };

  const humNear = (): number => {
    let best = 0;
    for (const g of generators) if (g.on) best = Math.max(best, nearness(g.x, g.y, g.z, 40));
    return best;
  };

  const shipNear = (): number => airship.state === 'gone' ? 0 : nearness(airship.at.x, airship.at.y, airship.at.z, 130);
  /** The jammers are down and the way to the lamp is clear. */
  const freed = (): boolean => lit === 3 && (airship.state === 'flee' || airship.state === 'gone');

  // ---- drawing, with a soft glow on everything bright ---------------------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  let composedFor = kit.quality;
  const render = (renderer: THREE.WebGLRenderer) => {
    // The number of samples belongs to the quality it was made at, and low has no use for it.
    if (composer && composedFor !== kit.quality) {
      for (const pass of composer.passes) pass.dispose();
      composer.dispose();
      composer = null;
      composedAt = '';
    }
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      composedFor = kit.quality;
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      // Its sizes below are already in the drawing buffer's own pixels, so it must not scale them again.
      composer.setPixelRatio(1);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.42, 0.6, 0.95));
      composer.addPass(new OutputPass());
    }
    const size = `${sized.x}x${sized.y}`;
    if (size !== composedAt) { composedAt = size; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  /** A few lines of help, each when it is first of use. */
  const teach = (input: InputState) => {
    if (time < lessonAt || time < quiet) return;
    if (lesson === 0) {
      lesson = 1;
      tell(`${press(input, 'jump')} to leap, and again in the air to open your wings. Fly through the blue light below.`, 7);
    } else if (lesson === 2 && player.aimed) {
      lessonAt = time + 12;
      tell(`${press(input, 'primary')} to grapple to the bracketed ledge.`, 4);
    } else if (lesson === 3 && carrying > 0) {
      lesson = 4;
      lessonAt = time + 12;
      tell(`Forward dives, back climbs. ${press(input, 'secondary')} to throw a quill at a balloon or a goon.`, 6);
    } else if (charge >= SHOCK_COST && !told.has('charge')) {
      lessonAt = time + 6;
      once('charge', `Charged. ${press(input, 'use')} to let off a shock, or save it to start a generator twice as fast.`, 6);
    } else if (lesson === 4 && charge < SHOCK_COST && !told.has('skim')) {
      lessonAt = time + 8;
      once('skim', 'Fly close past balloons without touching them to build charge.', 5);
    }
  };

  const markers: Marker[] = [];
  const alerts: Array<{ x: number; y: number; z: number; level: number }> = [];

  /** The kit's layout while its end screen is up, and whether the view has changed size since it was read. */
  let endLayout: HudLayout | null = null;
  let resized = false;
  kit.hud.onLayout(() => { resized = true; });
  /**
   * True once the player has left the end screen for the title. The kit calls idle() on both, but it clears its
   * display on the way to the title, and layout() then hands back a new object though the view is the same size.
   */
  const choseTitle = (): boolean => {
    const now = kit.hud.layout();
    const left = endLayout !== null && now !== endLayout && !resized;
    endLayout = now;
    resized = false;
    return left;
  };

  /** The title: he stands on the edge of the first roof, over a dark city, with his Signal in the cloud. */
  const toPerch = () => {
    started = false; over = false; fell = false;
    lit = 0; carrying = 0; restart = 0; restartAt = -1; victory = 0;
    foes.clear();
    drones.clear();
    airship.reset();
    balloons.reset();
    quills.clear();
    shock.clear();
    particles.clear();
    line.hide();
    skyline.reset();
    for (const g of generators) g.on = false;
    signal.set(true);
    const s = city.start;
    player.place(s.x, s.roof + 0.45, s.tiers[s.tiers.length - 1].z0 + 0.3, Math.PI);
    player.perched = true;
    camYaw = -0.12; camPitch = 0.16; camReach = 5.6; shake = 0;
    placeCamera(0, true);
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      rules = rulesFor(options);
      const s = city.start;
      player.place(s.x, s.roof, s.z + 5, Math.PI);
      camYaw = 0; camPitch = -0.12; camReach = 5.6; shake = 0;
      time = 0; score = 0; progress = 0; health = 1; victory = 0; over = false; fell = false; started = true;
      invulnerable = 0; hurtFlash = 0; gas = 0; lit = 0; restart = 0; restartAt = -1; restartOf = -1; roused.clear(); prompted = -1;
      charges = MAX_QUILLS; refill = 0; linger = 0; lingerRoof = -1; lingerCalls = 0; warned = false; fallWarned = 0; hitStop = 0;
      downed = 0; popped = 0; silent = 0; lastCause = 'thug'; laughIn = 24; lesson = 0; lessonAt = 0.4; quiet = 0;
      carrying = 0; charge = 0; wrecked = 0; skims = 0; grid = 1; gridWarned = 0; blow.level = 0; notes.length = 0;
      gaps.clear(); skimmed.clear(); told.clear();
      drones.clear();
      drones.pace = rules.pace;
      drones.wanted = rules.drones[0];
      airship.reset();
      if (rules.lampFrom === 0) airship.search();
      shock.clear();
      foes.glare = 1;
      skyline.reset();
      signal.set(false);
      for (const g of generators) g.on = false;
      foes.clear();
      foes.pace = rules.pace;
      balloons.reset();
      quills.clear();
      particles.clear();
      line.hide();
      sound.crank(0);
      foes.garrison(city.generators[0], rules.guards, 0);
      foes.garrison(city.generators[1], rules.guards, 1);
      foes.garrison(city.generators[2], rules.guards, 1);
      // A man on every roof with a cell. The first one is alone, for learning on.
      const stocked = cells.reset();
      stocked.forEach((b, n) => foes.garrison(b, n % 3 === 2 ? 0 : 1, n % 3 === 2 ? 1 : 0));
      // A few roofs along the way have a man on them, different ones each night.
      const roofs = city.buildings.filter((b) => b.role === 'plain' && Math.abs(b.i - 4) <= 3 && b.j > 0 && b.j < 7 && !stocked.includes(b));
      for (let n = 0; n < rules.strays && roofs.length > 0; n += 1) {
        const b = roofs.splice(Math.floor(Math.random() * roofs.length), 1)[0];
        foes.garrison(b, n % 3 === 0 ? 0 : 1, n % 3 === 0 ? 1 : 0);
      }
      placeCamera(0, true);
    },
    update(dt: number, input: InputState) {
      if (over) return;
      time += dt;
      invulnerable = Math.max(0, invulnerable - dt);
      hurtFlash = Math.max(0, hurtFlash - dt * 2.4);
      blow.level = Math.max(0, blow.level - dt * 1.1);
      for (const n of notes) n.age += dt;
      while (notes.length > 0 && notes[notes.length - 1].age > NOTE_SECONDS) notes.pop();
      gas = Math.max(0, gas - dt);
      // A blow that lands holds the picture for a moment.
      const step = hitStop > 0 ? dt * 0.12 : dt;
      hitStop = Math.max(0, hitStop - dt);

      // ---- looking ---------------------------------------------------------------------
      // A mouse being captured can report one great leap: the first moments and any single wild step are held back.
      const calm = time < 0.25 ? 0 : 0.5;
      camYaw -= Math.max(-calm, Math.min(calm, input.look.x));
      camPitch = Math.max(-1.25, Math.min(1.32, camPitch + Math.max(-calm, Math.min(calm, input.look.y))));
      if (player.mode === 'glide') camYaw -= input.move.x * 1.75 * dt;
      else if (input.device === 'touch') camYaw -= input.move.x * 0.9 * dt;
      aimLook();
      const touch = input.device !== 'keyboard';
      player.aimed = player.mode !== 'reel' && city.ledge(camera.position, look, player.chest, GRAPPLE_RANGE, touch ? 0.55 : 0.4, player.ledge);

      // ---- the generator under his hands --------------------------------------------------
      let near = -1;
      if (player.grounded) for (const g of generators) if (!g.on && Math.abs(player.at.y - g.y) < 1.2 && Math.hypot(g.x - player.at.x, g.z - player.at.z) < 5.2) near = g.district;
      restartAt = near;
      if (near >= 0 && near !== restartOf) { restartOf = near; restart = 0; }
      const needed = CELLS_NEEDED[Math.min(lit, 2)];
      const fuelled = carrying >= needed;
      if (near >= 0 && near !== prompted) tell(fuelled ? `Hold ${key(input, 'use')} to restart the generator` : `This generator takes ${COUNTED[needed]} power cells. You have ${carrying}. Look for blue lights.`, 3.5);
      prompted = near;
      const working = near >= 0 && fuelled && input.held('use') && player.mode === 'ground';
      if (!(near >= 0 && fuelled) && input.pressed('use')) {
        if (charge >= SHOCK_COST) fireShock();
        else refuse('Not enough charge');
      }
      if (working) {
        // His own charge runs the engine up faster while it lasts.
        const jump = charge > 0;
        charge = Math.max(0, charge - dt * RESTART_BURN);
        restart += dt * (jump ? RESTART_BOOST : 1);
        const g = generators[near];
        player.facing = Math.atan2(g.x - player.at.x, g.z - player.at.z);
        if (Math.random() < dt * 22) particles.burst(g.x - 1, g.y + 1.4, g.z + (player.at.z > g.z ? 1.5 : -1.5), 2, 4, 0.4, 0.12, 2.8, 2, 0.9, -12);
        if (Math.random() < dt * 9) sound.play('spark', 0.5 + Math.random() * 0.5);
        if (!roused.has(near) && restart > 0.7) {
          roused.add(near);
          if (foes.call(g.building, player, 1 + (lit > 0 ? 1 : 0), lit > 1 || rules.guards > 2 ? 1 : 0) > 0) { sound.play('door'); tell('They heard the engine. More goons at the roof door.', 3); }
        }
        if (restart >= RESTART_SECONDS) lightDistrict(near);
      } else {
        restart = Math.max(0, restart - dt * 0.35);
      }
      sound.crank(working ? restart / RESTART_SECONDS + 0.02 : 0);

      // ---- striking and throwing ------------------------------------------------------------
      if (input.pressed('dash') && player.strikeWait <= 0 && player.mode !== 'reel') {
        const target = foes.near(player.at, camYaw, 8.5);
        // In the air he goes for a drone or a jammer first, on a roof for a man.
        let quarry: Quarry | null = null;
        let least = player.grounded ? 9 : 13;
        for (const list of [drones.list, airship.jammers]) {
          for (const q of list) {
            if (!q.alive) continue;
            const far = q.at.distanceTo(player.chest);
            if (far < least && scratch.copy(q.at).sub(camera.position).angleTo(look) < 0.75) { least = far; quarry = q; }
          }
        }
        if (quarry && (!target || !player.grounded)) player.strikeAt(scratch.copy(quarry.at).setY(quarry.at.y - 1.1), camYaw, input.move, true);
        else player.strikeAt(target ? target.at : null, camYaw, input.move);
      }
      if (charges < MAX_QUILLS) {
        refill += dt;
        if (refill >= QUILL_SECONDS) { refill = 0; charges += 1; sound.play('ready'); }
      }
      if (input.pressed('secondary')) {
        if (charges <= 0) refuse('Quills recharging');
        else {
          charges -= 1;
          player.throwing = 1;
          sound.play('throw');
          let foe: Foe | null = null;
          let least = touch ? 0.42 : 0.3;
          for (const f of foes.list) {
            if (!f.used || f.state === 'down') continue;
            scratch.set(f.at.x, f.at.y + 1.3, f.at.z).sub(camera.position);
            const far = scratch.length();
            const angle = scratch.angleTo(look);
            if (far > THROW_RANGE + 6 || angle >= least) continue;
            if (!city.clear(player.chest.x, player.chest.y, player.chest.z, f.at.x, f.at.y + 1.3, f.at.z)) continue;
            least = angle;
            foe = f;
          }
          let quarry: Quarry | null = null;
          for (const list of [drones.list, airship.jammers]) {
            for (const q of list) {
              if (!q.alive) continue;
              scratch.copy(q.at).sub(camera.position);
              const angle = scratch.angleTo(look);
              if (scratch.length() > THROW_RANGE + 6 || angle >= least || !city.clear(player.chest.x, player.chest.y, player.chest.z, q.at.x, q.at.y, q.at.z)) continue;
              least = angle;
              quarry = q;
            }
          }
          const drifting = balloons.nearest(camera.position, look, THROW_RANGE + 6, least, player.chest);
          const balloon = drifting ? drifting.balloon : null;
          scratch.copy(camera.position).addScaledVector(look, 40).sub(player.chest);
          quills.throwFrom(player.chest, scratch, balloon || quarry ? null : foe, balloon, balloon ? null : quarry);
          if (player.mode === 'ground' && player.speed < 2) player.facing = camYaw + Math.PI;
        }
      }

      // ---- moving -----------------------------------------------------------------------------
      const gassed = Math.min(1, gas / 1.5);
      player.update(step, input, camYaw, working ? 0.12 : 1, gassed * Math.sin(clock * 2.6) * 0.5);
      if (player.mode === 'strike') {
        for (const f of foes.list) {
          if (!f.used || f.state === 'down' || player.struck.has(f.id)) continue;
          if (Math.hypot(f.at.x - player.at.x, f.at.z - player.at.z) > 1.9 || Math.abs(f.at.y - player.at.y) > 2.2) continue;
          player.struck.add(f.id);
          land(f, player.at.x, player.at.z);
        }
        for (const list of [drones.list, airship.jammers]) {
          for (const q of list) if (q.alive && !player.struck.has(q.id) && q.at.distanceTo(player.chest) < 2.5) { player.struck.add(q.id); strikeQuarry(q, true); }
        }
      }

      // ---- what is against him ----------------------------------------------------------------
      foes.glare = 1 + carrying * GLARE;
      foes.update(step, clock, player, foeEvents);
      drones.update(step, clock, player, camera.position, droneEvents);
      // A drone that has him in sight tells the men below.
      if (drones.hunting > 0) foes.tell(player.at, 30, dt * 0.8);
      airship.update(step, clock, player, shipEvents, foes.glare);
      const touched = balloons.update(step, clock, player.chest, lit === 0 ? 0 : lit + rules.adrift, 3 + lit * 0.6 * rules.pace);
      skim(step);
      if (touched) {
        burst(touched);
        gas = 4;
        lastCause = 'gas';
        hurt(0.13, touched.at.x, touched.at.z, 'gas');
        sound.play('laugh', 0.8);
      }
      quills.update(step, quillEvents);
      const cell = cells.update(step, clock, player.chest, camera.position, carrying);
      if (cell) {
        cell.taken = true;
        carrying += 1;
        health = Math.min(1, health + CELL_HEALS);
        earn(80);
        gain(0.1);
        sound.play('cell');
        shock.flash(cell.at.x, cell.at.y + 1, cell.at.z, 0x3f8cff, 0.9);
        particles.burst(cell.at.x, cell.at.y, cell.at.z, 34, 8, 0.8, 0.22, 0.6, 1.4, 3.2);
        note('Power cell');
        if (carrying === 1) once('cell', 'One power cell. A generator takes two. Torches find you sooner while you carry them.', 5);
        else if (carrying === needed) once('cells', 'Two cells. Follow a red flare to a generator.', 3.5);
      }
      if (airship.state === 'jam') {
        grid = Math.max(0, grid - step / rules.grid);
        skyline.strain = Math.min(1, 0.2 + (1 - grid) * 0.8);
        if (gridWarned === 0 && grid < 0.4) { gridWarned = 1; sound.play('alarm'); tell('The grid is failing. Break the jammers.', 3); }
        else if (gridWarned === 1 && grid < 0.15) { gridWarned = 2; sound.play('alarm'); tell('Seconds of power left.', 3); }
      }

      const roof = player.grounded ? city.buildingAt(player.at.x, player.at.z) : null;
      if (roof) {
        if (roof.id !== lingerRoof) { lingerRoof = roof.id; linger = 0; lingerCalls = 0; warned = false; }
        // Slower in a fight, and where there is a generator to restart.
        linger += dt * (foes.hunting > 0 ? 0.5 : 1) * (roof.role === 'generator' ? 0.6 : 1);
        if (!warned && linger > LINGER_SECONDS - 8) { warned = true; tell('Torches on the stairs below. Do not stay on this roof.', 4); }
        if (linger > LINGER_SECONDS + lingerCalls * 9) {
          lingerCalls += 1;
          if (foes.hunting < 5 && foes.call(roof, player, 2, lingerCalls > 1 ? 1 : 0) > 0) sound.play('door');
        }
      }
      if (!player.grounded && player.at.y < FALL_MARK && player.mode !== 'reel' && time > fallWarned) {
        fallWarned = time + 4;
        tell(`Too low! ${press(input, 'primary')} to grapple up`, 2);
      }
      laughIn -= dt;
      if (laughIn <= 0) { laughIn = 26 + Math.random() * 20; sound.play('laugh', 0.45); }

      // ---- the state of the run ---------------------------------------------------------------
      progress = Math.max(progress, Math.min(0.9, lit * 0.25 + (lit < 3 ? (Math.min(carrying, needed) / needed) * 0.12 + (restart / RESTART_SECONDS) * 0.1 : 0)));
      if (airship.state === 'jam') progress = Math.max(progress, 0.77 + (3 - airship.left) * 0.05);
      if (freed()) {
        const far = Math.hypot(player.at.x - signal.at.x, player.at.z - signal.at.z);
        progress = Math.max(progress, Math.min(0.99, 0.9 + 0.09 * Math.max(0, 1 - far / 120)));
      }

      placeCamera(dt, false);
      animate(step, working ? 1 : 0);
      if (player.mode === 'reel') {
        hero.hand.getWorldPosition(handAt);
        line.draw(handAt, player.hook.x, player.hook.y, player.hook.z, player.lineOut);
      } else line.hide();
      if (player.mode === 'glide' && Math.random() < dt * player.speed * 1.4) {
        const s = Math.random() < 0.5 ? -1 : 1;
        particles.emit({ x: player.at.x + Math.cos(player.facing) * s * 2, y: player.at.y + 1, z: player.at.z - Math.sin(player.facing) * s * 2, vx: 0, vy: 0, vz: 0, life: 0.5, size: 0.12, r: 0.3, g: 0.38, b: 0.52 });
      }

      // Boots on a wet roof, a splash with each.
      if (player.mode === 'ground' && player.speed > 1.5) {
        stepAt += step * (4 + player.speed * 1.25);
        if (stepAt > Math.PI) { stepAt -= Math.PI; sound.play('step', 0.4 + Math.min(0.6, player.speed / 14), Math.random() * 0.2 - 0.1); spray(3, 1.4); }
      }
      // The wind of a fast dive, drawn past him.
      if (!player.grounded && player.velocity.length() > 19 && !kit.reducedMotion && Math.random() < dt * 40) {
        const a = Math.random() * Math.PI * 2;
        const r = 2.4 + Math.random() * 3;
        particles.emit({ x: camera.position.x + look.x * 9 + right.x * Math.cos(a) * r, y: camera.position.y + look.y * 9 + Math.sin(a) * r, z: camera.position.z + look.z * 9 + right.z * Math.cos(a) * r, vx: -player.velocity.x * 0.3, vy: -player.velocity.y * 0.3, vz: -player.velocity.z * 0.3, life: 0.3, size: 0.09, r: 0.5, g: 0.6, b: 0.8 });
      }

      const danger = Math.min(1, (foes.hunting + drones.hunting) / 3);
      sound.update(dt, { wind: player.grounded ? 0 : Math.min(1, player.velocity.length() / 30), lit, danger, hum: humNear(), ship: shipNear(), peak: airship.state === 'jam', rain: 0.45 + storm * 0.55, pain: 1 - health, playing: true });
      teach(input);

      // ---- read-outs --------------------------------------------------------------------------
      const hud = kit.hud;
      hud.crosshair(true);
      if (freed()) hud.objective('Reach the Signal');
      else if (airship.state === 'jam') hud.objective('Break the jammers over the Signal');
      else if (lit === 3) hud.objective('Get to the Signal');
      else if (carrying < CELLS_NEEDED[lit]) hud.objective(`Find ${COUNTED[CELLS_NEEDED[lit] - carrying]}${carrying > 0 ? ' more' : ''} power cell${CELLS_NEEDED[lit] - carrying > 1 ? 's' : ''}`);
      else if (restartAt >= 0) hud.objective(`Restart the ${DISTRICTS[restartAt].name.replace('The ', '')} generator`);
      else hud.objective(lit === 2 ? 'Take the cells to the last generator' : 'Take the cells to a generator');
      hud.meter('health', 'Health', health);
      // Whole quills only, so an empty bar means a throw will not go.
      hud.meter('quills', 'Quills', charges / MAX_QUILLS);
      hud.meter('charge', 'Charge', charge);
      hud.meter('grid', 'Grid', airship.state === 'jam' ? grid : null);
      hud.counter('lit', 'Districts', `${lit} / 3`);
      hud.counter('cells', 'Cells', lit === 3 ? null : `${carrying} / ${CELLS_NEEDED[lit]}`);
      hud.counter('jammers', 'Jammers', airship.state === 'jam' ? String(airship.left) : null);
      hud.counter('score', 'Score', String(Math.floor(score)));

      markers.length = 0;
      if (airship.state === 'jam') { for (const j of airship.jammers) if (j.alive) markers.push({ x: j.at.x, y: j.at.y + 2.4, z: j.at.z, color: 'rgba(255, 170, 84, 0.98)', urgent: true }); }
      else if (lit === 3) markers.push({ x: signal.at.x, y: signal.at.y + 6, z: signal.at.z, color: 'rgba(142, 244, 220, 0.98)', urgent: true });
      else if (carrying < CELLS_NEEDED[lit]) for (const c of cells.nearest(player.at, time < 12 ? 1 : 3)) markers.push({ x: c.at.x, y: c.at.y + 2.6, z: c.at.z, color: 'rgba(124, 178, 255, 0.98)', block: true });
      else for (const g of generators) if (!g.on) markers.push({ x: g.x, y: g.y + 6, z: g.z, color: 'rgba(255, 120, 92, 0.98)' });
      alerts.length = 0;
      for (const f of foes.list) {
        if (!f.used || f.state === 'down' || f.state === 'laughing' || f.state === 'stunned') continue;
        if (f.state === 'patrol' && f.alert < 0.08) continue;
        if (f.at.distanceTo(player.at) > 60) continue;
        alerts.push({ x: f.at.x, y: f.at.y + 2.35, z: f.at.z, level: f.state === 'patrol' ? f.alert : 1 });
      }
      // A balloon that is drifting after him gets the same warning as a goon.
      for (const b of balloons.list) if (b.alive && b.loose && b.at.distanceTo(player.at) < 32) alerts.push({ x: b.at.x, y: b.at.y + b.size + 1, z: b.at.z, level: 1 });
      for (const d of drones.list) if (d.alive && d.state !== 'roam' && d.state !== 'dazed' && d.at.distanceTo(player.at) < 55) alerts.push({ x: d.at.x, y: d.at.y + 1.3, z: d.at.z, level: 1 });
      drawOverlay(hud.canvas, hud.layout(), {
        camera, markers, playerX: player.at.x, playerZ: player.at.z, health, hurt: hurtFlash, gas: gassed,
        ledge: player.aimed ? { x: player.ledge.x, y: player.ledge.y, z: player.ledge.z, ready: player.lineReady && !working } : null,
        alerts,
        channel: restartAt >= 0 && restart > 0 ? { x: generators[restartAt].x, y: generators[restartAt].y + 3.4, z: generators[restartAt].z, progress: restart / RESTART_SECONDS } : null,
        blow: blow.level > 0 ? blow : null, exposure: airship.exposure, notes,
        reducedMotion: kit.reducedMotion, time: clock,
      });

      // ---- how it ends --------------------------------------------------------------------------
      if (player.at.y < STREET) { lastCause = 'fall'; health = 0; fell = true; sound.play('heavy'); finish(false); }
      else if (health <= 0) finish(false);
      else if (grid <= 0) { lastCause = 'grid'; finish(false); }
      else if (freed() && player.grounded && Math.abs(player.at.y - signal.at.y) < 1.5 && Math.hypot(player.at.x - signal.at.x, player.at.z - signal.at.z) < 5) finish(true);
    },
    idle(dt: number) {
      // Title: he stands on the edge with the signal in the cloud. End: the city goes on without him.
      // He gave the run up from the pause screen, or left the end screen for the title.
      if (started && (!over || choseTitle())) toPerch();
      hurtFlash = 0;
      gas = 0;
      const still = kit.reducedMotion;
      const falling = over && !player.grounded && !fell;
      if (!started) {
        camYaw = (camera.aspect < 1 ? -0.12 : 0.16) + (still ? 0 : Math.sin(clock * 0.07) * 0.1);
        camPitch = camera.aspect < 1 ? -0.06 : 0.16; // on an upright phone the signal shows over the menu
      } else if (!fell && !still) {
        camYaw += dt * 0.1;
        // Level out over the roofs, and up a little at the rockets after a win.
        camPitch += ((victory > 0 ? 0.08 : -0.1) - camPitch) * Math.min(1, dt * 1.2);
      }
      if (falling) {
        // Beaten in the air, he comes down: onto a roof, or into the street, where the camera leaves him.
        player.update(dt, RESTING, camYaw, 1, 0);
        if (player.at.y < STREET) { fell = true; sound.play('heavy'); }
      } else {
        player.velocity.set(0, 0, 0);
        player.speed = 0;
        if (!fell) player.mode = 'ground';
      }
      // Behind the end screen the picture holds still for a player who asked for less motion.
      if (fell || (over && still)) camera.updateMatrixWorld(true); else placeCamera(dt, false);
      if (victory > 0) {
        // The night is won: the rain lifts and rockets go up from the roofs.
        victory += dt;
        if (Math.floor(victory / 0.55) !== Math.floor((victory - dt) / 0.55) && victory < 40) {
          const a = camYaw + (Math.random() - 0.5) * 1.3;
          const r = 34 + Math.random() * 46;
          const warm = Math.random();
          particles.burst(player.at.x - Math.sin(a) * r, player.at.y + 10 + Math.random() * 20, player.at.z - Math.cos(a) * r, 46, 11, 1.7, 0.6, warm < 0.6 ? 3 : 0.8, warm < 0.6 ? 1.7 : 2.6, warm < 0.6 ? 0.6 : 2.2, -4);
          if (Math.random() < 0.5) sound.play('pop', 0.12, Math.random() - 0.5);
        }
      }
      animate(dt, 0);
      line.hide();
      balloons.update(dt, clock, scratch.set(player.at.x, -400, player.at.z), 0, 0);
      airship.update(dt, clock, player, null, 1);
      if (over) {
        foes.update(dt, clock, player, foeEvents);
        drones.update(dt, clock, player, camera.position, droneEvents);
      }
      sound.update(dt, { wind: 0.12, lit, danger: 0, hum: humNear(), ship: shipNear() * 0.5, peak: false, rain: victory > 0 ? 0.12 : 0.5, pain: 0, playing: false });
      sound.crank(0);
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: {
          moveSpeed: RUN, glideSpeed: GLIDE, grappleRange: GRAPPLE_RANGE, quills: MAX_QUILLS, quillsReady: charges,
          strikeDamage: 1, hitsToFall: Math.ceil(1 / (foes.damage * rules.hurt)), districtsLit: lit,
          cellsCarried: carrying, charge: Math.round(charge * 100), shockRange: SHOCK_REACH, dronesUp: drones.wanted, jammersLeft: airship.left, gridLeft: Math.round(grid * 100),
        },
      };
    },
  };

  toPerch();
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Nightjar Blackout',
  tagline: 'Glide and grapple across the rooftops to restore power.',
  briefing: 'Professor Folly has cut the power to Vesper City and strung laughing gas across the skyline. You are the Nightjar. Glide and grapple over the roofs, carry power cells to a generator in each district, then break the airship that guards your Signal.',
  theme: { accent: '#ffb347', ink: '#eef2fb', surface: '#0b111c' },
  actions: { primary: 'Grapple', secondary: 'Throw', jump: 'Glide', dash: 'Strike', use: 'Power' },
  options: [
    { id: 'difficulty', label: 'Difficulty', choices: [{ id: 'first', label: 'Easy' }, { id: 'patrol', label: 'Normal' }, { id: 'dark', label: 'Hard' }] },
  ],
  setup,
};
