// Columns of light: the flares over generators and power cells, and the Signal.
// Each is an open cylinder drawn bright through its middle and gone at its edges,
// so it reads as light in wet air and never as a solid pipe.
import * as THREE from 'three';

const VERTEX = `
varying vec3 vNormalAt;
varying vec3 vView;
varying float vAlong;
void main() {
  vec4 at = modelViewMatrix * vec4(position, 1.0);
  vNormalAt = normalMatrix * normal;
  vView = at.xyz;
  vAlong = uv.y;
  gl_Position = projectionMatrix * at;
}`;
const FRAGMENT = `
uniform vec3 uColor;
uniform float uPower;
uniform float uTail;
varying vec3 vNormalAt;
varying vec3 vView;
varying float vAlong;
void main() {
  float facing = abs(dot(normalize(vNormalAt), normalize(vView)));
  float soft = smoothstep(0.0, 0.9, facing);
  float near = smoothstep(1.5, 16.0, length(vView));
  float fade = mix(pow(1.0 - vAlong, 1.6), 1.0, uTail) * smoothstep(0.0, 0.04, vAlong);
  gl_FragColor = vec4(uColor * uPower * soft * soft * near * fade, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Beam { mesh: THREE.Mesh; set(colour: THREE.Color, power: number): void }

/** `tail` is how much of its strength it keeps at the far end, 0 to 1. The geometry runs along uv.y. */
export function buildBeam(geometry: THREE.BufferGeometry, tail: number): Beam {
  const look = { uColor: { value: new THREE.Color(1, 1, 1) }, uPower: { value: 0 }, uTail: { value: tail } };
  const material = new THREE.ShaderMaterial({ uniforms: look, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  return {
    mesh,
    set(colour, power) {
      look.uColor.value.copy(colour);
      look.uPower.value = power;
      mesh.visible = power > 0.004;
    },
  };
}
