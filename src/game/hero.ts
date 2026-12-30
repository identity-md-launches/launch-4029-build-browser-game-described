// The Batman: a jointed figure built from simple solids, and a cape worked out
// point by point every frame, so it hangs and trails on the ground and stretches
// into wings in a glide.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { batPath, grainMaps } from './textures';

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
}

export interface Hero {
  group: THREE.Group;
  /** The hand the line runs from. */
  hand: THREE.Object3D;
  update(dt: number, pose: HeroPose): void;
}

const COLUMNS = 18;
const ROWS = 9;

export function buildHero(kit: Kit): Hero {
  const cloth = grainMaps(kit, 'cloth', 211);
  const hide = grainMaps(kit, 'metal', 213);
  const suit = new THREE.MeshStandardMaterial({ color: 0x5a6170, map: cloth.map, bumpMap: cloth.bump, bumpScale: 1.2, roughness: 0.62, metalness: 0.1, envMapIntensity: 2 });
  const armour = new THREE.MeshStandardMaterial({ color: 0x232833, map: hide.map, bumpMap: hide.bump, bumpScale: 0.5, roughness: 0.38, metalness: 0.45, envMapIntensity: 2.4 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd8a02c, map: hide.map, roughness: 0.35, metalness: 0.75, envMapIntensity: 2, emissive: 0x3a2400, emissiveIntensity: 0.6 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xc49a80, map: cloth.map, roughness: 0.7 });
  const eyes = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdfeaff, emissiveIntensity: 1.6 });
  const capeMaterial = new THREE.MeshStandardMaterial({ color: 0x2a3142, map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.8, roughness: 0.5, metalness: 0.12, side: THREE.DoubleSide, envMapIntensity: 2.2 });

  const group = new THREE.Group();
  group.name = 'batman';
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

  // Torso: a turned shape, broad at the shoulder.
  const profile = [[0.001, 0], [0.17, 0], [0.165, 0.1], [0.155, 0.18], [0.2, 0.34], [0.245, 0.48], [0.225, 0.56], [0.1, 0.63], [0.001, 0.64]].map(([x, y]) => new THREE.Vector2(x, y));
  const torso = put(new THREE.LatheGeometry(profile, 20), suit, body);
  torso.scale.set(1.12, 1, 0.74);
  put(new THREE.SphereGeometry(0.12, 14, 10), armour, body, -0.27, 0.51, 0).scale.set(1.05, 0.85, 0.95);
  put(new THREE.SphereGeometry(0.12, 14, 10), armour, body, 0.27, 0.51, 0).scale.set(1.05, 0.85, 0.95);
  put(new THREE.TorusGeometry(0.175, 0.034, 8, 24).rotateX(Math.PI / 2), gold, body, 0, 0.06, 0).scale.set(1.12, 1, 0.78);
  put(new THREE.BoxGeometry(0.1, 0.075, 0.05), gold, body, 0, 0.06, 0.15);
  for (const x of [-0.14, 0.14]) put(new THREE.CylinderGeometry(0.03, 0.03, 0.09, 8), gold, body, x, 0.05, 0.115);
  put(new THREE.CylinderGeometry(0.16, 0.14, 0.18, 14), armour, body, 0, -0.06, 0).scale.set(1.1, 1, 0.8);

  // The mark on his chest.
  const badge = kit.canvas2d(256, 128);
  const ink = badge.getContext('2d') as CanvasRenderingContext2D;
  ink.translate(128, 66);
  ink.fillStyle = '#ffffff';
  batPath(ink, 118);
  ink.fill();
  const badgeMap = new THREE.CanvasTexture(badge);
  const badgeMesh = put(new THREE.PlaneGeometry(0.34, 0.17), new THREE.MeshStandardMaterial({ color: 0x07080b, alphaMap: badgeMap, alphaTest: 0.5, roughness: 0.4 }), body, 0, 0.43, 0.182);
  badgeMesh.rotation.x = -0.14;

  // Head and cowl.
  const head = new THREE.Group();
  head.position.set(0, 0.74, 0.01);
  body.add(head);
  put(new THREE.CylinderGeometry(0.085, 0.13, 0.16, 12), armour, head, 0, -0.1, -0.01);
  put(new THREE.SphereGeometry(0.135, 18, 14), armour, head, 0, 0.04, 0).scale.set(0.92, 1.15, 1.05);
  put(new THREE.SphereGeometry(0.1, 14, 10), skin, head, 0, -0.035, 0.048).scale.set(0.86, 0.72, 0.92);
  put(new THREE.ConeGeometry(0.03, 0.08, 4).rotateX(Math.PI / 2 + 0.5), armour, head, 0, 0.025, 0.145);
  for (const s of [-1, 1]) {
    const ear = put(new THREE.ConeGeometry(0.036, 0.23, 5), armour, head, s * 0.083, 0.24, -0.015);
    ear.rotation.z = -s * 0.06;
    const eye = put(new THREE.SphereGeometry(0.02, 8, 6), eyes, head, s * 0.048, 0.055, 0.126);
    eye.scale.set(1.35, 0.55, 0.5);
    eye.rotation.z = s * 0.35;
  }

  // Limbs: each hangs from a joint with a second joint half way.
  interface Limb { root: THREE.Group; joint: THREE.Group; end: THREE.Group }
  const limb = (x: number, y: number, upper: number, lower: number, thick: number, arm: boolean): Limb => {
    const root = new THREE.Group();
    root.position.set(x, y, 0);
    body.add(root);
    put(new THREE.CapsuleGeometry(thick, upper - thick, 5, 12), suit, root, 0, -upper / 2, 0);
    const joint = new THREE.Group();
    joint.position.y = -upper;
    root.add(joint);
    put(new THREE.CapsuleGeometry(thick * 0.92, lower - thick, 5, 12), armour, joint, 0, -lower / 2, 0);
    const end = new THREE.Group();
    end.position.y = -lower;
    joint.add(end);
    if (arm) {
      put(new THREE.SphereGeometry(0.062, 10, 8), armour, end, 0, -0.03, 0.01);
      for (let k = 0; k < 3; k += 1) {
        const fin = put(new THREE.ConeGeometry(0.024, 0.13, 4), armour, joint, (x < 0 ? -1 : 1) * 0.075, -0.1 - k * 0.07, -0.02);
        fin.rotation.z = (x < 0 ? 1 : -1) * 0.9;
      }
    } else {
      put(new THREE.BoxGeometry(0.115, 0.09, 0.27), armour, end, 0, -0.02, 0.06);
      put(new THREE.CylinderGeometry(0.094, 0.076, 0.16, 10), armour, joint, 0, -0.09, 0);
    }
    return { root, joint, end };
  };
  const armL = limb(-0.31, 0.5, 0.31, 0.29, 0.066, true);
  const armR = limb(0.31, 0.5, 0.31, 0.29, 0.066, true);
  const legL = limb(-0.1, -0.06, 0.44, 0.44, 0.09, false);
  const legR = limb(0.1, -0.06, 0.44, 0.44, 0.09, false);

  // The cape.
  const points = new Float32Array((COLUMNS + 1) * (ROWS + 1) * 3);
  const uvs = new Float32Array((COLUMNS + 1) * (ROWS + 1) * 2);
  const faces: number[] = [];
  for (let r = 0; r <= ROWS; r += 1) {
    for (let c = 0; c <= COLUMNS; c += 1) {
      const n = r * (COLUMNS + 1) + c;
      uvs[n * 2] = (c / COLUMNS) * 3;
      uvs[n * 2 + 1] = (r / ROWS) * 2;
      if (r < ROWS && c < COLUMNS) faces.push(n, n + COLUMNS + 1, n + 1, n + 1, n + COLUMNS + 1, n + COLUMNS + 2);
    }
  }
  const capeGeometry = new THREE.BufferGeometry();
  const capeAt = new THREE.BufferAttribute(points, 3).setUsage(THREE.DynamicDrawUsage);
  capeGeometry.setAttribute('position', capeAt);
  capeGeometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  capeGeometry.setIndex(faces);
  const cape = new THREE.Mesh(capeGeometry, capeMaterial);
  cape.castShadow = true;
  cape.receiveShadow = true;
  cape.frustumCulled = false;
  body.add(cape);

  let spread = 0;
  let trail = 0;
  let lift = 0;
  let stride = 0;
  const drape = (time: number) => {
    const ease = spread * spread * (3 - 2 * spread);
    for (let r = 0; r <= ROWS; r += 1) {
      const v = r / ROWS;
      for (let c = 0; c <= COLUMNS; c += 1) {
        const u = (c / COLUMNS) * 2 - 1;
        const wide = Math.abs(u);
        const n = (r * (COLUMNS + 1) + c) * 3;
        // Hanging: round the shoulders, falling to the calves, blown back by speed.
        const back = 1 - u * u;
        const fold = Math.sin(u * 11 + 0.6) * 0.055 * v;
        const flap = Math.sin(time * 9 - v * 4 + u * 2) * 0.05 * v * (0.25 + trail * 1.4);
        const hx = u * (0.36 + 0.17 * v + trail * 0.12 * v);
        const hy = 0.63 - wide * wide * 0.07 - 1.34 * v + trail * v * v * 0.6 + lift * v * v * 0.5;
        const hz = -0.05 - back * 0.13 - 0.1 * v + fold + flap - trail * v * (0.75 + 0.2 * v) - lift * v * 0.35;
        // Spread: wings from wrist to ankle with a scalloped edge.
        const scallop = Math.abs(Math.sin(u * Math.PI * 2.5));
        const gx = u * (2.15 - 0.35 * v * wide);
        const gy = 0.62 - wide * wide * 0.12 - v * (1.42 - wide * 0.72 - scallop * 0.3 * v);
        const gz = -0.12 + Math.sin(v * Math.PI) * -0.16 - wide * wide * 0.32 + Math.sin(time * 13 + u * 5 + v * 3) * 0.028 * (v + wide);
        points[n] = hx + (gx - hx) * ease;
        points[n + 1] = hy + (gy - hy) * ease;
        points[n + 2] = hz + (gz - hz) * ease;
      }
    }
    capeAt.needsUpdate = true;
    capeGeometry.computeVertexNormals();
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
      trail += ((pose.mode === 'ground' ? run : pose.mode === 'reel' || pose.mode === 'strike' ? 1.3 : 0.5) - trail) * (1 - Math.exp(-dt * 6));
      lift += (Math.max(0, Math.min(1.2, -pose.rise / 16)) * (gliding ? 0 : 1) - lift) * (1 - Math.exp(-dt * 6));
      stride += dt * (4 + pose.speed * 1.25);
      let lean = 0;
      let roll = 0;
      let drop = 0;
      let poseArmL: [number, number, number] = [0, 0.12, -0.25];
      let poseArmR: [number, number, number] = [0, -0.12, -0.25];
      let poseLegL: [number, number] = [0, 0.05];
      let poseLegR: [number, number] = [0, 0.05];
      if (pose.mode === 'ground') {
        const swing = Math.sin(stride) * run;
        const breathe = Math.sin(pose.time * 1.8) * 0.03 * (1 - run);
        lean = run * 0.3;
        drop = Math.abs(Math.cos(stride)) * 0.06 * run + breathe * 0.3;
        poseArmL = [swing * 0.95 - run * 0.1, 0.16, -0.25 - run * 1.1];
        poseArmR = [-swing * 0.95 - run * 0.1, -0.16, -0.25 - run * 1.1];
        poseLegL = [-swing * 1.05 - run * 0.2, 0.08 + run * (0.55 + Math.cos(stride) * 0.6)];
        poseLegR = [swing * 1.05 - run * 0.2, 0.08 + run * (0.55 - Math.cos(stride) * 0.6)];
        const squat = Math.max(pose.crouch, pose.perched && run < 0.2 ? 0.75 : 0, pose.working * 0.35);
        if (squat > 0.02) {
          drop += squat * 0.36;
          lean += squat * 0.55;
          poseLegL = [poseLegL[0] - squat * 1.35, poseLegL[1] + squat * 1.75];
          poseLegR = [poseLegR[0] - squat * 0.95, poseLegR[1] + squat * 1.7];
        }
        if (pose.working > 0.05) {
          poseArmL = [-1.2 + Math.sin(pose.time * 11) * 0.12, 0.05, -0.5];
          poseArmR = [-1.25 - Math.sin(pose.time * 11) * 0.12, -0.05, -0.5];
        }
      } else if (gliding) {
        lean = 1.2 - pose.pitch * 0.9;
        roll = pose.bank * 0.55;
        poseArmL = [-0.15, -1.5, -0.12];
        poseArmR = [-0.15, 1.5, -0.12];
        poseLegL = [0.1, 0.12];
        poseLegR = [0.02, 0.2];
      } else if (pose.mode === 'reel') {
        lean = 0.35;
        poseArmR = [-2.75, -0.1, -0.08];
        poseArmL = [0.5, 0.35, -0.6];
        poseLegL = [0.25, 0.5];
        poseLegR = [-0.5, 1.1];
      } else if (pose.mode === 'strike') {
        lean = -0.35;
        poseLegR = [-1.55, 0.05];
        poseLegL = [-0.5, 1.7];
        poseArmL = [0.6, 0.7, -0.9];
        poseArmR = [0.7, -0.7, -0.9];
      } else {
        lean = pose.rise > 0 ? 0.25 : 0.05;
        poseArmL = [-0.35, -0.75, -0.5];
        poseArmR = [-0.35, 0.75, -0.5];
        poseLegL = [-0.85, 1.25];
        poseLegR = [-0.1, 0.6];
      }
      if (pose.throwing > 0.02) poseArmR = [-1.9 + pose.throwing * -0.9, 0.35 - pose.throwing * 1.1, -0.3];
      body.rotation.x += (lean - body.rotation.x) * rate;
      body.rotation.z += (roll - body.rotation.z) * rate;
      body.position.y += (0.96 - drop - body.position.y) * rate;
      head.rotation.x += (-body.rotation.x * (gliding ? 0.75 : 0.7) - head.rotation.x) * rate;
      turn(armL.root, poseArmL[0], poseArmL[1], rate);
      turn(armR.root, poseArmR[0], poseArmR[1], rate);
      turn(armL.joint, poseArmL[2], 0, rate);
      turn(armR.joint, poseArmR[2], 0, rate);
      turn(legL.root, poseLegL[0], -0.03, rate);
      turn(legR.root, poseLegR[0], 0.03, rate);
      turn(legL.joint, poseLegL[1], 0, rate);
      turn(legR.joint, poseLegR[1], 0, rate);
      drape(pose.time);
    },
  };
}
