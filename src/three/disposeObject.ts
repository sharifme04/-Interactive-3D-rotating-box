import * as THREE from 'three';

/**
 * Recursively frees the GPU resources (geometries, materials and their
 * textures) held by an object tree. Three.js does not do this automatically,
 * so calling it on teardown prevents memory leaks across remounts.
 */
export function disposeObject(root: THREE.Object3D): void {
  root.traverse((object) => {
    const mesh = object as Partial<THREE.Mesh>;
    mesh.geometry?.dispose();

    const material = mesh.material;
    if (Array.isArray(material)) {
      material.forEach(disposeMaterial);
    } else if (material) {
      disposeMaterial(material);
    }
  });
}

function disposeMaterial(material: THREE.Material): void {
  for (const value of Object.values(material)) {
    if (value instanceof THREE.Texture) value.dispose();
  }
  material.dispose();
}
