// The Nightjar: a line worker who flies the roofs. A jointed figure built from
// simple solids: quilted jacket, climbing harness, round goggles, a scarf, and on
// his back the capacitor that holds his charge, which glows as it fills. The cloak
// is feathers, worked out point by point every frame: it hangs and trails on the
// ground, and opens into long swept wings and a forked tail in a glide.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { featherMaps, grainMaps } from './textures';

export interface HeroPose {
  time: number;
  mode: 'ground' | 'air' | 'glide' | 'reel' | 'strike';
  /** Speed over the ground, in metres a second. */
  speed: number;
  /** Upward speed. */
  rise: number;
  /** -1 to 1: how hard he is turning in a glide. */
  bank: number;
  /** Radians: nose up or down in a glide. */
  pitch: number;
  /** 0 to 1: working at a generator. */
  working: number;
  /** 1 right after throwing, falling to 0. */
  throwing: number;
  /** 1 right after landing, falling to 0. */
  crouch: number;
  /** Standing on a parapet. */
  perched: boolean;
  /** 0 to 1: the charge in his pack. */
  charge: number;
}

export interface Hero {
  group: THREE.Group;
  /** The hand the line runs from. */
  hand: THREE.Object3D;
  update(dt: number, pose: HeroPose): void;
}

const COLUMNS = 40;
const ROWS = 12;
const TAIL = 0.2;
const RIBBON = 12;

export function buildHero(kit: Kit): Hero {
  const cloth = grainMaps(kit, 'cloth', 211);
  const hide = grainMaps(kit, 'metal', 213);
  const feathers = featherMaps(kit);
  const jacket = new THREE.MeshStandardMaterial({ color: 0x3d7a7c, map: cloth.map, bumpMap: cloth.bump, bumpScale: 1.6, roughness: 0.74, metalness: 0.04, envMapIntensity: 1.8 });
  const leather = new THREE.MeshStandardMaterial({ color: 0x5a4032, map: hide.map, bumpMap: hide.bump, bumpScale: 0.9, roughness: 0.5, metalness: 0.12, envMapIntensity: 1.8 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xc98a45, map: hide.map, bumpMap: hide.bump, bumpScale: 0.4, roughness: 0.32, metalness: 0.85, envMapIntensity: 2.4 });
  const saffron = new THREE.MeshStandardMaterial({ color: 0xf09a34, map: cloth.map, bumpMap: cloth.bump, bumpScale: 1, roughness: 0.8, side: THREE.DoubleSide, emissive: 0x4a2206, emissiveIntensity: 0.6 });
  const lens = new THREE.MeshStandardMaterial({ color: 0x0c2a2c, map: hide.map, emissive: 0x7ff0dc, emissiveIntensity: 1.5, roughness: 0.12 });
  const cellGlow = new THREE.MeshStandardMaterial({ color: 0x0c1c30, map: hide.map, emissive: 0x2f8cff, emissiveIntensity: 0.4, roughness: 0.2 });
  const plume = new THREE.MeshStandardMaterial({ map: feathers.map, bumpMap: feathers.bump, bumpScale: 1.6, roughness: 0.68, metalness: 0.05, side: THREE.DoubleSide, envMapIntensity: 1.9 });

  const group = new THREE.Group();
  group.name = 'nightjar';
  const body = new THREE.Group(); // turns about the hips
  body.position.y = 0.96;
  group.add(body);
  const put = (geometry: THREE.BufferGeometry, material: THREE.Material, into: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    into.add(mesh);
    return mesh;
  };

  // Torso: a turned shape, lean, with a flared jacket hem.
  const profile = [[0.001, -0.12], [0.2, -0.12], [0.185, -0.02], [0.152, 0.08], [0.15, 0.18], [0.18, 0.34], [0.2, 0.46], [0.17, 0.56], [0.08, 0.62], [0.001, 0.63]].map(([x, y]) => new THREE.Vector2(x, y));
  put(new THREE.LatheGeometry(profile, 22), jacket, body).scale.set(1.08, 1, 0.78);
  for (const s of [-1, 1]) {
    put(new THREE.SphereGeometry(0.092, 14, 10), jacket, body, s * 0.235, 0.5, 0);
    // The harness: straps crossed over the chest and back, buckled at the ribs.
    for (const face of [-1, 1]) {
      const strap = put(new THREE.BoxGeometry(0.045, 0.56, 0.018), leather, body, 0, 0.31, face * 0.148);
      strap.rotation.z = s * 0.52;
      strap.rotation.x = face * -0.08;
    }
    put(new THREE.BoxGeometry(0.06, 0.05, 0.03), brass, body, s * 0.13, 0.11, 0.118);
  }
  put(new THREE.CylinderGeometry(0.052, 0.052, 0.03, 16).rotateX(Math.PI / 2), brass, body, 0, 0.315, 0.165);
  put(new THREE.TorusGeometry(0.163, 0.026, 8, 26).rotateX(Math.PI / 2), leather, body, 0, 0.03, 0).scale.set(1.12, 1.4, 0.84);
  // A coil of cable on one hip and a tool roll on the other.
  put(new THREE.TorusGeometry(0.085, 0.024, 8, 20).rotateY(Math.PI / 2), brass, body, -0.21, -0.04, 0.02);
  put(new THREE.CapsuleGeometry(0.042, 0.12, 4, 10), leather, body, 0.205, -0.04, 0.03);

  // The capacitor on his back: read from behind, it is his charge.
  const pack = new THREE.Group();
  pack.position.set(0, 0.37, -0.27);
  body.add(pack);
  put(new THREE.CylinderGeometry(0.078, 0.078, 0.3, 18), cellGlow, pack);
  for (const y of [-0.155, 0, 0.155]) put(new THREE.CylinderGeometry(0.096, 0.096, 0.05, 18), brass, pack, 0, y, 0);
  for (const s of [-1, 1]) put(new THREE.CylinderGeometry(0.014, 0.014, 0.32, 8), brass, pack, s * 0.082, 0, 0);

  // Head: a close hood, goggles, a short beaked visor and three plumes laid back.
  const head = new THREE.Group();
  head.position.set(0, 0.75, 0.01);
  body.add(head);
  put(new THREE.SphereGeometry(0.142, 20, 16), jacket, head, 0, 0.03, 0).scale.set(0.94, 1.06, 1.06);
  put(new THREE.TorusGeometry(0.139, 0.014, 6, 24).rotateX(Math.PI / 2), leather, head, 0, 0.045, 0).scale.set(0.96, 1, 1.07);
  put(new THREE.ConeGeometry(0.05, 0.13, 4).rotateX(Math.PI / 2 + 0.55), leather, head, 0, 0.0, 0.165).scale.set(1.1, 0.7, 1);
  for (const s of [-1, 1]) {
    const rim = put(new THREE.TorusGeometry(0.043, 0.013, 8, 18), brass, head, s * 0.055, 0.045, 0.133);
    rim.rotation.y = s * 0.35;
    const glass = put(new THREE.SphereGeometry(0.04, 12, 8), lens, head, s * 0.054, 0.045, 0.126);
    glass.scale.set(1, 1, 0.45);
    glass.rotation.y = s * 0.35;
  }
  for (const [x, long, tilt] of [[0, 0.3, -1.02], [-0.05, 0.23, -1.2], [0.05, 0.23, -1.2]]) {
    const crest = put(new THREE.ConeGeometry(0.035, long, 6).translate(0, long / 2, 0), plume, head, x, 0.125, -0.03);
    crest.scale.z = 0.4;
    crest.rotation.set(tilt, 0, -x * 5);
  }

  // Limbs: each hangs from a joint with a second joint half way.
  interface Limb { root: THREE.Group; joint: THREE.Group; end: THREE.Group }
  const limb = (x: number, y: number, upper: number, lower: number, thick: number, arm: boolean): Limb => {
    const root = new THREE.Group();
    root.position.set(x, y, 0);
    body.add(root);
    put(new THREE.CapsuleGeometry(thick, upper - thick, 5, 12), arm ? jacket : leather, root, 0, -upper / 2, 0);
    const joint = new THREE.Group();
    joint.position.y = -upper;
    root.add(joint);
    put(new THREE.CapsuleGeometry(thick * 0.86, lower - thick, 5, 12), arm ? jacket : leather, joint, 0, -lower / 2, 0);
    const end = new THREE.Group();
    end.position.y = -lower;
    joint.add(end);
    if (arm) {
      // Long lineman's gloves, cuffed in brass.
      put(new THREE.CylinderGeometry(0.066, 0.05, 0.16, 12), leather, joint, 0, -lower + 0.06, 0);
      put(new THREE.TorusGeometry(0.066, 0.009, 6, 16).rotateX(Math.PI / 2), brass, joint, 0, -lower + 0.14, 0);
      put(new THREE.SphereGeometry(0.055, 10, 8), leather, end, 0, -0.03, 0.01);
    } else {
      put(new THREE.CapsuleGeometry(0.056, 0.14, 4, 10).rotateX(Math.PI / 2), leather, end, 0, -0.015, 0.06);
      put(new THREE.CylinderGeometry(0.095, 0.074, 0.24, 12), jacket, joint, 0, -lower + 0.13, 0);
      put(new THREE.SphereGeometry(0.07, 10, 8), brass, joint, 0, -0.005, 0.045).scale.set(1, 1, 0.55);
    }
    return { root, joint, end };
  };
  const armL = limb(-0.27, 0.49, 0.31, 0.29, 0.056, true);
  const armR = limb(0.27, 0.49, 0.31, 0.29, 0.056, true);
  const legL = limb(-0.095, -0.06, 0.44, 0.44, 0.08, false);
  const legR = limb(0.095, -0.06, 0.44, 0.44, 0.08, false);

  /** A sheet of points moved every frame, `across` by `down`. */
  const sheet = (across: number, down: number, material: THREE.Material, tileU: number, tileV: number): { points: Float32Array; at: THREE.BufferAttribute; geometry: THREE.BufferGeometry } => {
    const points = new Float32Array((across + 1) * (down + 1) * 3);
    const uvs = new Float32Array((across + 1) * (down + 1) * 2);
    const faces: number[] = [];
    for (let r = 0; r <= down; r += 1) {
      for (let c = 0; c <= across; c += 1) {
        const n = r * (across + 1) + c;
        uvs[n * 2] = (c / across) * tileU;
        uvs[n * 2 + 1] = 1 - (r / down) * tileV;
        if (r < down && c < across) faces.push(n, n + across + 1, n + 1, n + 1, n + across + 1, n + across + 2);
      }
    }
    const geometry = new THREE.BufferGeometry();
    const at = new THREE.BufferAttribute(points, 3).setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('position', at);
    geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geometry.setIndex(faces);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    body.add(mesh);
    return { points, at, geometry };
  };
  const cloak = sheet(COLUMNS, ROWS, plume, 3, 1);
  put(new THREE.TorusGeometry(0.105, 0.045, 10, 22).rotateX(Math.PI / 2 - 0.12), saffron, body, 0, 0.635, 0.01);
  const ends = [sheet(2, RIBBON, saffron, 0.3, 1.4), sheet(2, RIBBON, saffron, 0.3, 1.4)];

  let spread = 0;
  let trail = 0;
  let lift = 0;
  let stride = 0;
  let snap = 0;
  const drape = (time: number, bank: number) => {
    const ease = spread * spread * (3 - 2 * spread);
    const { points } = cloak;
    for (let r = 0; r <= ROWS; r += 1) {
      const v = r / ROWS;
      for (let c = 0; c <= COLUMNS; c += 1) {
        const u = (c / COLUMNS) * 2 - 1;
        const wide = Math.abs(u);
        const n = (r * (COLUMNS + 1) + c) * 3;
        // Hanging: round the shoulders to the backs of the knees, longest down the middle, with a ragged hem.
        const hem = (c % 2 ? 0.05 : 0) * v;
        const fold = Math.sin(u * 13 + 0.6) * 0.045 * v;
        const flap = Math.sin(time * 9 - v * 4 + u * 2.4) * 0.05 * v * (0.25 + trail * 1.5) + Math.sin(time * 1.6 + u * 3) * 0.012 * v;
        const hx = u * (0.31 + 0.2 * v + trail * 0.16 * v);
        const hy = 0.6 - wide * wide * 0.08 - (0.86 + (1 - wide) * 0.26) * v + hem + trail * v * v * 0.55 + lift * v * v * 0.5;
        const hz = -0.03 - (1 - u * u) * 0.17 - 0.09 * v + fold + flap - trail * v * (0.66 + 0.25 * v) - lift * v * 0.35;
        // Spread: long narrow wings swept back to a point, notched into flight feathers, and a forked tail.
        const inTail = Math.max(0, 1 - wide / TAIL);
        const reach = Math.max(0, (wide - TAIL * 0.6) / (1 - TAIL * 0.6));
        const lead = 0.6 + Math.sin(reach * Math.PI * 0.75) * 0.2 - reach * reach * 0.95;
        const notch = (c % 2 ? 1 : 0) * 0.16 * v * v * Math.min(1, reach * 2.4);
        const chord = (0.98 - reach * 0.62) * (1 - Math.pow(reach, 7)) + (inTail > 0 ? 0.42 + (wide / TAIL) * 0.36 : 0.78 * Math.pow(Math.max(0, 1 - (wide - TAIL) / 0.16), 2)) + 0.03;
        const beat = Math.sin(time * 3.1 - reach * 1.4) * 0.05 * reach;
        const gx = u * 2.75 * (1 - 0.42 * v * v * Math.max(0, 1 - Math.max(0, wide - TAIL) / 0.16));
        const gy = lead - v * (chord - notch);
        const gz = -0.15 - Math.sin(v * Math.PI) * 0.1 + reach * 0.34 - reach * reach * 0.62 + beat - u * bank * 0.18 * reach + Math.sin(time * 17 + u * 9 + v * 3) * 0.02 * v;
        points[n] = hx + (gx - hx) * ease;
        points[n + 1] = hy + (gy - hy) * ease;
        points[n + 2] = hz + (gz - hz) * ease;
      }
    }
    cloak.at.needsUpdate = true;
    cloak.geometry.computeVertexNormals();
    ends.forEach((end, k) => {
      const s = k === 0 ? -1 : 1;
      const long = k === 0 ? 0.95 : 0.72;
      const fly = Math.max(ease, Math.min(1, trail + snap * 0.6));
      for (let r = 0; r <= RIBBON; r += 1) {
        const v = r / RIBBON;
        const wave = Math.sin(time * (3 + fly * 9) - v * (3 + fly * 4) + k) * (0.03 + fly * 0.09) * v;
        const x = s * 0.07 + wave * (0.6 + fly) + s * v * 0.08;
        const y = 0.62 - v * long * (ease > 0.5 ? 1 : 1 - fly * 0.72) + fly * v * 0.1 * (1 - ease);
        const z = -0.17 - v * long * fly * (1 - ease) - (1 - fly) * (0.09 + v * 0.05) - ease * v * 0.16 + Math.sin(time * (4 + fly * 8) - v * 6 + k * 2) * 0.05 * v * (0.3 + fly);
        for (let c = 0; c <= 2; c += 1) {
          const n = (r * 3 + c) * 3;
          end.points[n] = x + (c - 1) * 0.055 * (1 - v * 0.3);
          end.points[n + 1] = y;
          end.points[n + 2] = z + (c === 1 ? 0.012 : 0);
        }
      }
      end.at.needsUpdate = true;
      end.geometry.computeVertexNormals();
    });
  };

  const turn = (joint: THREE.Object3D, x: number, z: number, rate: number) => {
    joint.rotation.x += (x - joint.rotation.x) * rate;
    joint.rotation.z += (z - joint.rotation.z) * rate;
  };

  return {
    group,
    hand: armR.end,
    update(dt, pose) {
      const rate = 1 - Math.exp(-dt * 14);
      const gliding = pose.mode === 'glide';
      spread += ((gliding ? 1 : pose.mode === 'air' && pose.rise < -4 ? 0.22 : 0) - spread) * (1 - Math.exp(-dt * 9));
      const run = Math.min(1, pose.speed / 9);
      trail += ((pose.mode === 'ground' ? run : pose.mode === 'reel' || pose.mode === 'strike' ? 1.2 : 0.5) - trail) * (1 - Math.exp(-dt * 6));
      lift += (Math.max(0, Math.min(1.2, -pose.rise / 16)) * (gliding ? 0 : 1) - lift) * (1 - Math.exp(-dt * 6));
      snap += (Math.min(1, Math.abs(pose.rise) / 10) - snap) * Math.min(1, dt * 5);
      stride += dt * (4 + pose.speed * 1.25);
      cellGlow.emissiveIntensity = 0.1 + pose.charge * (1.3 + (pose.charge >= 0.5 && !kit.reducedMotion ? Math.sin(pose.time * 7) * 0.35 : 0));
      let lean = 0;
      let roll = 0;
      let drop = 0;
      let glance = 0;
      let poseArmL: [number, number, number] = [0, -0.1, -0.25];
      let poseArmR: [number, number, number] = [0, 0.1, -0.25];
      let poseLegL: [number, number] = [0, 0.05];
      let poseLegR: [number, number] = [0, 0.05];
      if (pose.mode === 'ground') {
        const swing = Math.sin(stride) * run;
        const breathe = Math.sin(pose.time * 1.8) * 0.03 * (1 - run);
        lean = run * 0.34;
        glance = (1 - run) * Math.sin(pose.time * 0.5) * Math.max(0, Math.sin(pose.time * 0.23)) * 0.8;
        drop = Math.abs(Math.cos(stride)) * 0.06 * run + breathe * 0.3;
        poseArmL = [swing * 0.95 - run * 0.1 + breathe, -0.14, -0.25 - run * 1.15];
        poseArmR = [-swing * 0.95 - run * 0.1 + breathe, 0.14, -0.25 - run * 1.15];
        poseLegL = [-swing * 1.05 - run * 0.2, 0.08 + run * (0.55 + Math.cos(stride) * 0.6)];
        poseLegR = [swing * 1.05 - run * 0.2, 0.08 + run * (0.55 - Math.cos(stride) * 0.6)];
        const squat = Math.max(pose.crouch, pose.perched && run < 0.2 ? 0.75 : 0, pose.working * 0.35);
        if (squat > 0.02) {
          drop += squat * 0.36;
          lean += squat * 0.55;
          poseLegL = [poseLegL[0] - squat * 1.35, poseLegL[1] + squat * 1.75];
          poseLegR = [poseLegR[0] - squat * 0.95, poseLegR[1] + squat * 1.7];
          if (pose.perched && run < 0.2) poseArmL = [-0.5, -0.1, -0.5];
        }
        if (pose.working > 0.05) {
          poseArmL = [-1.2 + Math.sin(pose.time * 11) * 0.12, 0.05, -0.5];
          poseArmR = [-1.25 - Math.sin(pose.time * 11) * 0.12, -0.05, -0.5];
          glance = 0;
        }
      } else if (gliding) {
        lean = 1.24 - pose.pitch * 0.9;
        roll = pose.bank * 0.55;
        glance = -pose.bank * 0.4;
        poseArmL = [-0.15, -1.72, -0.12];
        poseArmR = [-0.15, 1.72, -0.12];
        poseLegL = [0.1 + Math.sin(pose.time * 2.2) * 0.04, 0.12];
        poseLegR = [0.02 - Math.sin(pose.time * 2.2) * 0.04, 0.2];
      } else if (pose.mode === 'reel') {
        lean = 0.35;
        poseArmR = [-2.75, -0.1, -0.08];
        poseArmL = [0.5, -0.35, -0.6];
        poseLegL = [0.25, 0.5];
        poseLegR = [-0.5, 1.1];
      } else if (pose.mode === 'strike') {
        lean = -0.35;
        poseLegR = [-1.55, 0.05];
        poseLegL = [-0.5, 1.7];
        poseArmL = [0.6, -0.7, -0.9];
        poseArmR = [0.7, 0.7, -0.9];
      } else {
        lean = pose.rise > 0 ? 0.25 : 0.05;
        poseArmL = [-0.35, -0.85, -0.5];
        poseArmR = [-0.35, 0.85, -0.5];
        poseLegL = [-0.85, 1.25];
        poseLegR = [-0.1, 0.6];
      }
      if (pose.throwing > 0.02) poseArmR = [-1.9 + pose.throwing * -0.9, 0.35 - pose.throwing * 1.1, -0.3];
      body.rotation.x += (lean - body.rotation.x) * rate;
      body.rotation.z += (roll - body.rotation.z) * rate;
      body.position.y += (0.96 - drop - body.position.y) * rate;
      head.rotation.x += (-body.rotation.x * (gliding ? 0.75 : 0.7) - head.rotation.x) * rate;
      head.rotation.y += (glance - head.rotation.y) * Math.min(1, dt * 4);
      turn(armL.root, poseArmL[0], poseArmL[1], rate);
      turn(armR.root, poseArmR[0], poseArmR[1], rate);
      turn(armL.joint, poseArmL[2], 0, rate);
      turn(armR.joint, poseArmR[2], 0, rate);
      turn(legL.root, poseLegL[0], -0.03, rate);
      turn(legR.root, poseLegR[0], 0.03, rate);
      turn(legL.joint, poseLegL[1], 0, rate);
      turn(legR.joint, poseLegR[1], 0, rate);
      drape(pose.time, pose.bank);
    },
  };
}
