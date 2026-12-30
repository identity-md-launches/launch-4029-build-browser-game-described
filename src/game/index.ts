// Gotham Blackout. The city has gone dark. Cross the roofs, restart the three
// district generators, and get to the Bat-Signal once it burns again. The street
// is the end of the run, and so is an empty health bar.
//
// This file is the rules of the run and the camera. The plan of the city is in
// city.ts and what is seen of it in skyline.ts; the Batman is hero.ts (his look)
// and player.ts (his movement); foes.ts, balloons.ts and gear.ts hold the goons,
// the laughing gas, and the generators, batarangs and signal.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Action, Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { Balloons, CLOUD_RADIUS, type Balloon } from './balloons';
import { City, DISTRICTS, STREET } from './city';
import { Foes, type Foe, type FoeEvents } from './foes';
import { Batarangs, buildGenerators, buildSignal, Line, THROW_RANGE, type BatarangEvents } from './gear';
import { buildHero } from './hero';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { GLIDE, GRAPPLE_RANGE, Player, RUN, type PlayerEvents } from './player';
import { buildSkyline, reflections } from './skyline';

type Cause = 'thug' | 'gunner' | 'gas' | 'fall';

const RESTART_SECONDS = 6;
const MAX_BATARANGS = 3;
const BATARANG_SECONDS = 3.5;
/** Standing on one roof this long brings the goons to it. */
const LINGER_SECONDS = 24;
const FALL_MARK = 16;

const KEYS: Record<Action, [string, string, string]> = {
  primary: ['Left click', 'RT', 'Grapple'],
  secondary: ['Right click', 'LT', 'Batarang'],
  jump: ['Space', 'A', 'Glide'],
  dash: ['Shift', 'B', 'Strike'],
  use: ['E', 'X', 'Restart'],
};

function clockText(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.12, 900);
  camera.rotation.order = 'YXZ';
  kit.renderer.toneMappingExposure = 1.25;
  // One sky for every surface to reflect. Kept low: the moon, the torches and the windows do the lighting.
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.5;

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
  const batarangs = new Batarangs(kit, scene, city, particles);
  const line = new Line(scene);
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
  let hard = false;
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
  let charges = MAX_BATARANGS;
  let refill = 0;
  let linger = 0;
  let lingerRoof = -1;
  let lingerCalls = 0;
  let warned = false;
  let fallWarned = 0;
  let hitStop = 0;
  let downed = 0;
  let popped = 0;
  let silent = 0;
  let lastCause: Cause = 'thug';
  let laughIn = 20;
  let lesson = 0;
  let lessonAt = 0;

  const key = (input: InputState, action: Action): string => KEYS[action][input.device === 'touch' ? 2 : input.device === 'gamepad' ? 1 : 0];
  const shakeBy = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };
  const earn = (points: number) => { score += Math.round(points * (hard ? 1.5 : 1)); };
  const nearness = (x: number, y: number, z: number, reach: number): number => Math.max(0, 1 - Math.hypot(x - camera.position.x, y - camera.position.y, z - camera.position.z) / reach);

  const playerEvents: PlayerEvents = {
    jump() { sound.play('jump'); },
    glide(open) { sound.play(open ? 'cape' : 'fold'); if (open && lesson === 1) { lesson = 2; lessonAt = time + 2.2; } },
    land(speed) {
      const p = player.at;
      if (speed > 24) { sound.play('heavy'); shakeBy(0.3); } else sound.play('land', 0.3 + speed / 30);
      if (speed > 9) particles.burst(p.x, p.y + 0.1, p.z, Math.min(26, Math.round(speed)), 3.4, 0.7, 0.45, 0.13, 0.14, 0.17);
    },
    fire() { sound.play('fire'); },
    latch() { sound.play('latch'); particles.burst(player.hook.x, player.hook.y, player.hook.z, 12, 5, 0.35, 0.12, 2.6, 2, 1, -10); if (lesson === 2) { lesson = 3; lessonAt = time + 5; } },
    boost() { sound.play('boost'); },
    noLedge() { sound.play('empty'); },
    strike() { sound.play('strike'); },
  };
  const player = new Player(city, playerEvents);

  const hurt = (amount: number, fromX: number, fromZ: number, cause: Cause) => {
    if (over || invulnerable > 0 || player.mode === 'strike') return;
    health = Math.max(0, health - amount * (hard ? 1.35 : 1));
    lastCause = cause;
    invulnerable = 0.7;
    hurtFlash = 1;
    shakeBy(0.4);
    sound.play('hurt');
    const d = Math.hypot(player.at.x - fromX, player.at.z - fromZ) || 1;
    // A blow on a roof shoves him; it never throws him off one by itself.
    const shove = cause === 'gunner' ? 1.5 : 5;
    player.knock(((player.at.x - fromX) / d) * shove, cause === 'gas' ? 3 : 0, ((player.at.z - fromZ) / d) * shove);
    particles.burst(player.at.x, player.at.y + 1.2, player.at.z, 12, 4, 0.4, 0.2, 2, 0.4, 0.2);
    restart = Math.max(0, restart - 0.6);
  };

  const foeEvents: FoeEvents = {
    hurt,
    spotted(foe: Foe) { sound.play('spotted'); if (foe.kind === 'gunner' && time > 5) kit.hud.say('A gunner has you. Move when the red line stops.', 2.6); },
    swing() { sound.play('swing'); },
    shot(foe: Foe) { sound.play('shot', 0.25 + nearness(foe.at.x, foe.at.y, foe.at.z, 60)); },
  };

  const land = (foe: Foe, fromX: number, fromZ: number) => {
    const result = foes.hit(foe, fromX, fromZ);
    particles.burst(foe.at.x, foe.at.y + 1.3, foe.at.z, 14, 6, 0.35, 0.22, 2.4, 1.9, 1.1);
    shakeBy(result === 'hurt' ? 0.14 : 0.24);
    hitStop = kit.reducedMotion ? 0 : result === 'hurt' ? 0.04 : 0.08;
    sound.play(result === 'hurt' ? 'hit' : 'down');
    if (result === 'hurt') return;
    downed += 1;
    if (result === 'silent') { silent += 1; earn(120); kit.hud.say('Silent takedown', 1.4); } else earn(downed <= 40 ? 60 : 5);
  };

  const burst = (balloon: Balloon) => {
    balloons.pop(balloon);
    sound.play('pop', 0.35 + nearness(balloon.at.x, balloon.at.y, balloon.at.z, 50));
    const caught = foes.gas(balloon.at.x, balloon.at.y, balloon.at.z, CLOUD_RADIUS + 1.5);
    if (caught > 0) { earn(caught * 40); sound.play('laugh', 0.6); kit.hud.say(caught > 1 ? 'They breathed it in. Take them now.' : 'He breathed it in. Take him now.', 2.4); }
  };

  const batarangEvents: BatarangEvents = {
    foe(foe) {
      sound.play('hit');
      particles.burst(foe.at.x, foe.at.y + 1.4, foe.at.z, 8, 4, 0.3, 0.16, 1.4, 1.8, 2.4);
      const knocked = foe.state !== 'down' && (foe.hp <= 1 && foe.state !== 'patrol' && foe.kind === 'thug');
      if (knocked) land(foe, player.at.x, player.at.z); else foes.stun(foe, 3.2);
    },
    balloon(balloon) { popped += 1; earn(25); burst(balloon); },
    wall(x, y, z) { sound.play('clink'); particles.burst(x, y, z, 6, 4, 0.25, 0.1, 2.4, 1.9, 1); },
  };

  const lightDistrict = (n: number) => {
    const g = generators[n];
    g.on = true;
    lit += 1;
    restart = 0;
    skyline.light(n);
    health = Math.min(1, health + 0.35);
    charges = MAX_BATARANGS;
    earn(600 + Math.max(0, 240 - time * 0.5));
    foes.pace = (hard ? 1.15 : 1) + lit * 0.1;
    particles.burst(g.x, g.y + 2.5, g.z, 70, 10, 1.3, 0.22, 3, 2.2, 1, -9);
    shakeBy(0.3);
    sound.play('power');
    sound.play('district');
    if (lit === generators.length) {
      signal.set(true);
      sound.play('signal');
      foes.garrison(city.signal, hard ? 3 : 2, 2);
      kit.hud.say('All three districts are lit, and the Bat-Signal burns over police headquarters. Get to it.', 6);
    } else {
      kit.hud.say(`${DISTRICTS[n].name} is lit. The Joker is cutting balloons loose.`, 5);
      laughIn = 1.6;
    }
  };

  const finish = (won: boolean) => {
    if (over) return;
    over = true;
    sound.crank(0);
    line.hide();
    if (won) {
      progress = 1;
      earn(1000 + health * 500 + Math.max(0, 420 - time) * 4);
      sound.play('win');
    } else {
      sound.play('lose');
    }
    const why: Record<Cause, string> = {
      thug: 'The goons beat you down on the rooftops.',
      gunner: 'You stayed in a gunner\'s line too long.',
      gas: 'One lungful of laughing gas too many.',
      fall: 'You hit the street. Gotham stays in the dark.',
    };
    kit.end({
      won,
      title: won ? 'Gotham has its lights back' : lit > 0 ? `Lost with ${lit} of 3 districts lit` : 'The blackout holds',
      reason: won ? 'Three districts lit, and you answered the signal.' : why[lastCause],
      results: [
        { label: 'Time', value: clockText(time) },
        { label: 'Districts lit', value: `${lit} of 3` },
        { label: 'Goons down', value: silent > 0 ? `${downed} (${silent} silent)` : String(downed) },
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
    if (camera.position.y < floor) camera.position.y = floor;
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

  /** What moves whether or not a run is being played. */
  const animate = (dt: number, working: number) => {
    clock += dt;
    hero.group.position.copy(player.at);
    hero.group.rotation.y = player.facing;
    hero.update(dt, {
      time: clock, mode: player.mode, speed: player.speed, rise: player.velocity.y, bank: player.bank, pitch: player.pitch,
      working, throwing: player.throwing, crouch: player.crouch, perched: player.perched,
    });
    skyline.update(dt, clock, focus);
    for (const g of generators) g.update(dt, clock, g.district === restartAt ? working * (0.3 + restart / RESTART_SECONDS) : 0, kit.reducedMotion, Math.hypot(g.x - camera.position.x, g.z - camera.position.z));
    signal.update(dt, clock);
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

  // ---- drawing, with a soft glow on everything bright ---------------------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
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
    if (time < lessonAt) return;
    if (lesson === 0) {
      lesson = 1;
      kit.hud.say(`${key(input, 'jump')} to leap, and again in the air to open the cape. Follow a red flare to a generator.`, 7);
    } else if (lesson === 2 && player.aimed) {
      lessonAt = time + 12;
      kit.hud.say(`${key(input, 'primary')} to grapple to the bracketed ledge.`, 4);
    } else if (lesson === 3) {
      lesson = 4;
      lessonAt = time + 14;
      kit.hud.say(`Forward dives, back climbs. ${key(input, 'secondary')} throws a batarang at balloons and goons.`, 6);
    }
  };

  const markers: Marker[] = [];
  const alerts: Array<{ x: number; y: number; z: number; level: number }> = [];

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      hard = options.difficulty === 'dark';
      const s = city.start;
      player.place(s.x, s.roof, s.z + 5, Math.PI);
      camYaw = 0; camPitch = -0.12; camReach = 5.6; shake = 0;
      time = 0; score = 0; progress = 0; health = 1; over = false; fell = false; started = true;
      invulnerable = 0; hurtFlash = 0; gas = 0; lit = 0; restart = 0; restartAt = -1; restartOf = -1; roused.clear(); prompted = -1;
      charges = MAX_BATARANGS; refill = 0; linger = 0; lingerRoof = -1; lingerCalls = 0; warned = false; fallWarned = 0; hitStop = 0;
      downed = 0; popped = 0; silent = 0; lastCause = 'thug'; laughIn = 24; lesson = 0; lessonAt = 0.4;
      skyline.reset();
      signal.set(false);
      for (const g of generators) g.on = false;
      foes.clear();
      foes.pace = hard ? 1.15 : 1;
      balloons.reset();
      batarangs.clear();
      particles.clear();
      line.hide();
      sound.crank(0);
      foes.garrison(city.generators[0], hard ? 3 : 2, 0);
      foes.garrison(city.generators[1], hard ? 3 : 2, 1);
      foes.garrison(city.generators[2], hard ? 3 : 2, 1);
      // A few roofs along the way have a man on them, different ones each night.
      const roofs = city.buildings.filter((b) => b.role === 'plain' && Math.abs(b.i - 4) <= 3 && b.j > 0 && b.j < 7);
      for (let n = 0; n < (hard ? 9 : 7) && roofs.length > 0; n += 1) {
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
      gas = Math.max(0, gas - dt);
      // A blow that lands holds the picture for a moment.
      const step = hitStop > 0 ? dt * 0.12 : dt;
      hitStop = Math.max(0, hitStop - dt);

      // ---- looking ---------------------------------------------------------------------
      // A mouse being captured can report one great leap: the first moments and any single wild step are held back.
      const calm = time < 0.25 ? 0 : 0.5;
      camYaw -= Math.max(-calm, Math.min(calm, input.look.x));
      camPitch = Math.max(-1.25, Math.min(1.0, camPitch + Math.max(-calm, Math.min(calm, input.look.y))));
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
      if (near >= 0 && near !== prompted) kit.hud.say(`Hold ${key(input, 'use')} to restart the generator`, 3);
      prompted = near;
      const working = near >= 0 && input.held('use') && player.mode === 'ground';
      if (working) {
        restart += dt;
        const g = generators[near];
        player.facing = Math.atan2(g.x - player.at.x, g.z - player.at.z);
        if (Math.random() < dt * 22) particles.burst(g.x - 1, g.y + 1.4, g.z + (player.at.z > g.z ? 1.5 : -1.5), 2, 4, 0.4, 0.12, 2.8, 2, 0.9, -12);
        if (!roused.has(near) && restart > 0.7) {
          roused.add(near);
          if (foes.call(g.building, player, 1 + (lit > 0 ? 1 : 0), lit > 1 || hard ? 1 : 0) > 0) { sound.play('door'); kit.hud.say('They heard the engine. More goons at the roof door.', 3); }
        }
        if (restart >= RESTART_SECONDS) lightDistrict(near);
      } else {
        restart = Math.max(0, restart - dt * 0.35);
      }
      sound.crank(working ? restart / RESTART_SECONDS + 0.02 : 0);

      // ---- striking and throwing ------------------------------------------------------------
      if (input.pressed('dash') && player.strikeWait <= 0 && player.mode !== 'reel') {
        const target = foes.near(player.at, camYaw, 8.5);
        player.strikeAt(target ? target.at : null, camYaw, input.move);
      }
      if (charges < MAX_BATARANGS) {
        refill += dt;
        if (refill >= BATARANG_SECONDS) { refill = 0; charges += 1; sound.play('ready'); }
      }
      if (input.pressed('secondary')) {
        if (charges <= 0) sound.play('empty');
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
          const drifting = balloons.nearest(camera.position, look, THROW_RANGE + 6, least);
          const balloon = drifting ? drifting.balloon : null;
          scratch.copy(camera.position).addScaledVector(look, 40).sub(player.chest);
          batarangs.throwFrom(player.chest, scratch, balloon ? null : foe, balloon);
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
      }

      // ---- what is against him ----------------------------------------------------------------
      foes.update(step, clock, player, foeEvents);
      const touched = balloons.update(step, clock, player.chest, lit === 0 ? 0 : lit + (hard ? 2 : 1), 3 + lit * (hard ? 0.9 : 0.6));
      if (touched) {
        burst(touched);
        gas = 4;
        lastCause = 'gas';
        hurt(0.13, touched.at.x, touched.at.z, 'gas');
        sound.play('laugh', 0.8);
      }
      batarangs.update(step, batarangEvents);

      const roof = player.grounded ? city.buildingAt(player.at.x, player.at.z) : null;
      if (roof) {
        if (roof.id !== lingerRoof) { lingerRoof = roof.id; linger = 0; lingerCalls = 0; warned = false; }
        // Slower in a fight, and where there is a generator to restart.
        linger += dt * (foes.hunting > 0 ? 0.5 : 1) * (roof.role === 'generator' ? 0.6 : 1);
        if (!warned && linger > LINGER_SECONDS - 8) { warned = true; kit.hud.say('Torches on the stairs below. Do not stay on this roof.', 4); }
        if (linger > LINGER_SECONDS + lingerCalls * 9) {
          lingerCalls += 1;
          if (foes.hunting < 5 && foes.call(roof, player, 2, lingerCalls > 1 ? 1 : 0) > 0) sound.play('door');
        }
      }
      if (!player.grounded && player.at.y < FALL_MARK && player.mode !== 'reel' && time > fallWarned) {
        fallWarned = time + 4;
        kit.hud.say(`Too low! ${key(input, 'primary')} to grapple up`, 2);
      }
      laughIn -= dt;
      if (laughIn <= 0) { laughIn = 26 + Math.random() * 20; sound.play('laugh', 0.45); }

      // ---- the state of the run ---------------------------------------------------------------
      progress = Math.max(progress, Math.min(0.97, lit * 0.3 + (restart / RESTART_SECONDS) * 0.12));
      if (lit === 3) {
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

      const danger = Math.min(1, foes.hunting / 3);
      sound.update(dt, { wind: player.grounded ? 0 : Math.min(1, player.velocity.length() / 30), lit, danger, hum: humNear(), playing: true });
      teach(input);

      // ---- read-outs --------------------------------------------------------------------------
      const hud = kit.hud;
      hud.crosshair(true);
      if (lit === 3) hud.objective('Reach the Bat-Signal on police headquarters');
      else if (restartAt >= 0) hud.objective(`Restart the ${DISTRICTS[restartAt].name.replace('The ', '')} generator`);
      else hud.objective(lit === 0 ? 'Restart the three rooftop generators' : `Restart the last ${lit === 1 ? 'two generators' : 'generator'}`);
      hud.meter('health', 'Health', health);
      hud.meter('batarang', 'Batarangs', (charges + (charges < MAX_BATARANGS ? refill / BATARANG_SECONDS : 0)) / MAX_BATARANGS);
      hud.counter('lit', 'Districts', `${lit} / 3`);
      hud.counter('score', 'Score', String(Math.floor(score)));

      markers.length = 0;
      if (lit === 3) markers.push({ x: signal.at.x, y: signal.at.y + 6, z: signal.at.z, color: 'rgba(255, 226, 140, 0.98)', urgent: true });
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
      drawOverlay(hud.canvas, hud.layout(), {
        camera, markers, playerX: player.at.x, playerZ: player.at.z, health, hurt: hurtFlash, gas: gassed,
        ledge: player.aimed ? { x: player.ledge.x, y: player.ledge.y, z: player.ledge.z, distance: 0 } : null,
        alerts,
        channel: restartAt >= 0 && restart > 0 ? { x: generators[restartAt].x, y: generators[restartAt].y + 3.4, z: generators[restartAt].z, progress: restart / RESTART_SECONDS } : null,
        reducedMotion: kit.reducedMotion, time: clock,
      });

      // ---- how it ends --------------------------------------------------------------------------
      if (player.at.y < STREET) { lastCause = 'fall'; health = 0; fell = true; sound.play('heavy'); finish(false); }
      else if (health <= 0) finish(false);
      else if (lit === 3 && player.grounded && Math.abs(player.at.y - signal.at.y) < 1.5 && Math.hypot(player.at.x - signal.at.x, player.at.z - signal.at.z) < 5) finish(true);
    },
    idle(dt: number) {
      // Title: he stands on the edge with the signal in the cloud. End: the city goes on without him.
      hurtFlash = 0;
      gas = 0;
      player.velocity.set(0, 0, 0);
      player.speed = 0;
      if (!started) {
        camYaw = (camera.aspect < 1 ? -0.12 : 0.16) + Math.sin(clock * 0.07) * 0.1;
        camPitch = camera.aspect < 1 ? -0.06 : 0.16; // on an upright phone the signal shows over the menu
      }
      else if (!fell) camYaw += dt * 0.1;
      if (fell) camera.updateMatrixWorld(true); else { player.mode = 'ground'; placeCamera(dt, false); }
      animate(dt, 0);
      line.hide();
      balloons.update(dt, clock, scratch.set(player.at.x, -400, player.at.z), 0, 0);
      sound.update(dt, { wind: 0.12, lit, danger: 0, hum: humNear(), playing: false });
      sound.crank(0);
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: {
          moveSpeed: RUN, glideSpeed: GLIDE, grappleRange: GRAPPLE_RANGE, batarangs: MAX_BATARANGS, batarangsReady: charges,
          strikeDamage: 1, hitsToFall: Math.ceil(1 / (foes.damage * (hard ? 1.35 : 1))), districtsLit: lit,
        },
      };
    },
  };

  const s = city.start;
  player.place(s.x, s.roof + 0.45, s.tiers[s.tiers.length - 1].z0 + 0.3, Math.PI);
  player.perched = true;
  camPitch = 0.16;
  camYaw = -0.12;
  signal.set(true);
  placeCamera(0, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Gotham Blackout',
  tagline: 'Three generators. One signal. Do not touch the street.',
  briefing: 'The Joker has cut the power and strung laughing gas across the skyline. Glide and grapple over the roofs, restart a generator in each district, then reach the Bat-Signal.',
  theme: { accent: '#ffd35c', ink: '#eef2fb', surface: '#0a0f1a' },
  actions: { primary: 'Grapple', secondary: 'Batarang', jump: 'Glide', dash: 'Strike', use: 'Restart' },
  options: [
    { id: 'difficulty', label: 'Difficulty', choices: [{ id: 'patrol', label: 'Patrol' }, { id: 'dark', label: 'Dark Knight' }] },
  ],
  setup,
};
