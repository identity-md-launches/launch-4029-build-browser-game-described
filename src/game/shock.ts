// The light his own charge gives: the ring of a shock going out over the roofs,
// and one lamp that flares for whatever just happened near him.
import * as THREE from 'three';
import type { Particles } from './particles';
import { SHOCK_REACH } from './rules';

export class Shock {
  private ring: THREE.Mesh;
  private dome: THREE.Mesh;
  private ringMaterial: THREE.MeshBasicMaterial;
  private domeMaterial: THREE.MeshBasicMaterial;
  private lamp = new THREE.PointLight(0x6fb4ff, 0, 34, 1.6);
  private halo: THREE.Mesh;
  private haloMaterial: THREE.MeshBasicMaterial;
  private haloAge = 9;
  private haloSpan = 1;
  private haloSize = 1;
  private age = 9;
  private flare = 0;

  constructor(scene: THREE.Scene, private particles: Particles) {
    this.ringMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.7, 1.5, 3), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.domeMaterial = new THREE.MeshBasicMaterial({ color: 0x3f8cff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false });
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 8, 72).rotateX(Math.PI / 2), this.ringMaterial);
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16), this.domeMaterial);
    this.haloMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.halo = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 72).rotateX(-Math.PI / 2), this.haloMaterial);
    this.halo.visible = false;
    scene.add(this.ring, this.dome, this.halo, this.lamp);
  }

  clear(): void { this.age = 9; this.flare = 0; this.haloAge = 9; }

  /** A wave of a district's light, running out across the roofs from its generator. */
  wave(x: number, y: number, z: number, colour: number): void {
    this.halo.position.set(x, y, z);
    this.haloMaterial.color.setHex(colour);
    this.haloAge = 0; this.haloSpan = 2.4; this.haloSize = 130;
  }

  /** The air he kicks off when he is thrown upward. */
  puff(x: number, y: number, z: number): void {
    if (this.haloAge < this.haloSpan && this.haloSize > 10) return;
    this.halo.position.set(x, y, z);
    this.haloMaterial.color.setHex(0x9fc4ff);
    this.haloAge = 0; this.haloSpan = 0.45; this.haloSize = 3.6;
  }

  fire(x: number, y: number, z: number): void {
    this.age = 0;
    this.ring.position.set(x, y - 0.4, z);
    this.dome.position.set(x, y, z);
    this.flash(x, y + 3.5, z, 0x6fb4ff, 0.8);
    for (let n = 0; n < 60; n += 1) {
      const a = (n / 60) * Math.PI * 2;
      this.particles.emit({ x, y: y - 0.4 + Math.random(), z, vx: Math.cos(a) * 26, vy: Math.random() * 4 - 1, vz: Math.sin(a) * 26, life: 0.55, size: 0.28, r: 0.8, g: 1.6, b: 3.2, drag: 1.5 });
    }
  }

  /** One flash of light on everything near a blow, a pick-up or a burst. */
  flash(x: number, y: number, z: number, colour: number, level: number): void {
    this.lamp.position.set(x, y + 1.2, z);
    this.lamp.color.setHex(colour);
    this.flare = Math.max(this.flare, level);
  }

  /** `carried` lights the ground round him while he has cells on him. */
  update(dt: number, at: THREE.Vector3, carried: number, reduced: boolean): void {
    this.age += dt;
    this.flare = Math.max(0, this.flare - dt * 3);
    const t = Math.min(1, this.age / 0.5);
    const size = 0.5 + (1 - Math.pow(1 - t, 3)) * SHOCK_REACH;
    this.ring.visible = t < 1;
    this.dome.visible = t < 1;
    this.ring.scale.set(size, size * 2, size);
    this.dome.scale.setScalar(size);
    this.ringMaterial.opacity = 1 - t;
    this.domeMaterial.opacity = (1 - t) * 0.22;
    this.haloAge += dt;
    const h = Math.min(1, this.haloAge / this.haloSpan);
    this.halo.visible = h < 1;
    this.halo.scale.setScalar(0.3 + (1 - Math.pow(1 - h, 2)) * this.haloSize);
    this.haloMaterial.opacity = (1 - h) * (1 - h) * 0.8;
    if (this.flare > 0.02) this.lamp.intensity = this.flare * this.flare * (reduced ? 30 : 120);
    else {
      this.lamp.color.setHex(0x3f8cff);
      this.lamp.position.set(at.x, at.y + 1.6, at.z);
      this.lamp.intensity = Math.min(3, carried) * 9;
    }
  }
}
