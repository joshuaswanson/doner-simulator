import * as THREE from 'three';

/** Calls back with every triangle's number and corners in world space. */
export function eachTriangle(mesh, visit) {
  const { index } = mesh.geometry;
  const position = mesh.geometry.getAttribute('position');
  const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  for (let triangle = 0; triangle < index.count / 3; triangle++) {
    corners.forEach((corner, i) => corner.fromBufferAttribute(position, index.getX(triangle * 3 + i)).applyMatrix4(mesh.matrixWorld));
    visit(triangle, ...corners);
  }
}

/** Collapses triangles so that they are no longer drawn. */
export function hideTriangles({ geometry }, triangles) {
  for (const triangle of triangles) {
    const corner = geometry.index.getX(triangle * 3);
    for (let i = 1; i < 3; i++) geometry.index.setX(triangle * 3 + i, corner);
  }
  geometry.index.needsUpdate = true;
}

/** Takes the matching triangles out of a merged mesh and returns them as a mesh of their own, placed the same. */
export function split(mesh, belongs) {
  const taken = [];
  eachTriangle(mesh, (triangle, a, b, c) => belongs(a, b, c) && taken.push(triangle));
  if (!taken.length) return null;
  const geometry = new THREE.BufferGeometry();
  for (const [name, attribute] of Object.entries(mesh.geometry.attributes)) geometry.setAttribute(name, attribute);
  geometry.setIndex(taken.flatMap((triangle) => [0, 1, 2].map((i) => mesh.geometry.index.getX(triangle * 3 + i))));
  hideTriangles(mesh, taken);
  const part = new THREE.Mesh(geometry, mesh.material);
  part.applyMatrix4(mesh.matrixWorld);
  part.frustumCulled = false;
  return part;
}
