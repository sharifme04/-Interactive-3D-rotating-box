import * as THREE from 'three';

/** A box mesh with a typed standard material, ready for colour mutation. */
export type InteractiveBox = THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>;

/** Builds the central, shadow-casting box. */
export function createInteractiveBox(): InteractiveBox {
  const geometry = new THREE.BoxGeometry(2, 2, 2);
  const material = new THREE.MeshStandardMaterial({
    color: 0x4a9eff,
    roughness: 0.3,
    metalness: 0.1,
    emissive: new THREE.Color(0x1a3a6a),
    emissiveIntensity: 0.1,
  });

  const box = new THREE.Mesh(geometry, material);
  box.castShadow = true;
  box.receiveShadow = true;
  return box;
}
