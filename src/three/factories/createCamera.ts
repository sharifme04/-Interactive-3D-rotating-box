import * as THREE from 'three';

import { CAMERA } from '../sceneConfig';

/** Builds the perspective camera, framed on the scene origin. */
export function createCamera(aspect: number): THREE.PerspectiveCamera {
  const camera = new THREE.PerspectiveCamera(CAMERA.fov, aspect, CAMERA.near, CAMERA.far);
  camera.position.set(...CAMERA.position);
  camera.lookAt(0, 0, 0);
  return camera;
}
