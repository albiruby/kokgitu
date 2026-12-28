// Mobil 3D yang dipakai beberapa episode.
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box } from './toko.js';
import { RED } from './alat.js';
import { V, ball } from './episode.js';

export function mobil(color = '#4DA3D9') { // menghadap +x; roda diputar dari jarak tempuh
  const o = new THREE.Group(), sil = new THREE.Shape(); sil.moveTo(-2.05, 0.42); sil.lineTo(-2.1, 1.0); sil.quadraticCurveTo(-2.08, 1.25, -1.75, 1.28); sil.quadraticCurveTo(-1.45, 1.95, -1.05, 2.0); sil.lineTo(0.25, 2.0); sil.quadraticCurveTo(0.62, 1.95, 1.0, 1.32); sil.quadraticCurveTo(1.95, 1.24, 2.08, 0.95); sil.lineTo(2.1, 0.42); sil.closePath();
  mesh(new THREE.ExtrudeGeometry(sil, { depth: 1.5, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.14, bevelSegments: 4, curveSegments: 20 }).translate(0, 0, -0.75), toon(color), o);
  const kaca = (pts) => { const k = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? k.lineTo(x, y) : k.moveTo(x, y))); k.closePath(); mesh(new THREE.ExtrudeGeometry(k, { depth: 0.04, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.02 }), toon('#BDE7F0', 0.003), o, V(0, 0, 0.88)); }; kaca([[-1.36, 1.36], [-1.05, 1.84], [-0.48, 1.84], [-0.48, 1.36]]); kaca([[-0.32, 1.36], [-0.32, 1.84], [0.2, 1.84], [0.7, 1.36]]);
  const roda = [-1.25, 1.25].flatMap((x) => [0.72, -0.72].map((z) => { const r = new THREE.Group(); r.position.set(x, 0.42, z); mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.34, 32).rotateX(Math.PI / 2), toon('#2D292E'), r); if (z > 0) { mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 24).rotateX(Math.PI / 2), toon('#C9D3D2', 0.002), r, V(0, 0, 0.18)); for (let i = 0; i < 5; i++) { const a = i * Math.PI * 0.4; box(r, '#8A8496', 0.13 * Math.cos(a), 0.13 * Math.sin(a), 0.22, 0.07, 0.07, 0.02, 0.02, 0); } } o.add(r); return r; }));
  ball(o, '#FFE27A', 2.12, 0.95, 0.5, 0.1, 0.16, 0.22, 0.003); ball(o, RED, -2.13, 0.95, 0.5, 0.08, 0.14, 0.22, 0.003); box(o, '#1A1519', 0.15, 0.95, 0.9, 0.26, 0.05, 0.05, 0.02, 0); o.userData.gulir = (x) => roda.forEach((r) => { r.rotation.z = -x / 0.42; }); return o;
}
