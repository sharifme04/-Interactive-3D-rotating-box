import * as THREE from 'three';

/** Builds the lighting rig: ambient base plus key, accent and fill lights. */
export function createLights(): THREE.Light[] {
  const ambient = new THREE.AmbientLight(0x404060, 0.5);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1);
  keyLight.position.set(5, 10, 7);
  keyLight.castShadow = true;

  const accentLight = new THREE.PointLight(0xff6b6b, 0.5);
  accentLight.position.set(-3, 2, 4);

  const fillLight = new THREE.DirectionalLight(0x4ecdc4, 0.3);
  fillLight.position.set(-3, 0, 2);

  return [ambient, keyLight, accentLight, fillLight];
}
