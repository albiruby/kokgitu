// Anjing duduk 3D: badan dan kepala satu mesh menyatu (SDF) dengan tulang; rahang, telinga, dan ekor punya engsel sendiri. Menghadap +x.
import * as THREE from 'three';
import { toon, hull, mesh, ellipsoid } from './gitu.js';
import { smin, ramp, coneD, ellipsoidD, polygonize, addSkin } from './sdf.js';

const V = (x, y = 0, z = 0) => new THREE.Vector3(x, y, z), COAT = '#E0A35C', DARK = '#A8683C', CREAM = '#FFF0DA', NECK = V(0.36, 2.15), JAW = V(0.72, 2.66);
function badanD(x, y, z) {
  const az = Math.abs(z);
  let d = smin(coneD(x, y, z, [-0.62, 0.72, 0], [0.22, 1.72, 0], 0.62, 0.5), ellipsoidD(x + 0.48, y - 0.56, az - 0.4, 0.58, 0.52, 0.3), 0.2);
  d = smin(d, smin(coneD(x, y, az, [-0.45, 0.15, 0.52], [0.1, 0.13, 0.56], 0.16, 0.15), smin(coneD(x, y, az, [0.32, 1.5, 0.27], [0.42, 0.22, 0.29], 0.21, 0.15), ellipsoidD(x - 0.52, y - 0.13, az - 0.29, 0.25, 0.14, 0.17), 0.08), 0.05), 0.12);
  d = smin(d, coneD(x, y, z, [0.24, 1.8, 0], [0.44, 2.6, 0], 0.44, 0.38), 0.22);
  const kepala = smin(ellipsoidD(x - 0.48, y - 2.95, z, 0.6, 0.55, 0.54), coneD(x, y, z, [0.82, 2.86, 0], [1.28, 2.8, 0], 0.28, 0.21), 0.16);
  return smin(d, kepala, 0.14);
}
export function buildAnjing() {
  const root = new THREE.Group(), dasar = new THREE.Bone(), leher = new THREE.Bone(); leher.position.copy(NECK); dasar.add(leher); root.add(dasar); root.updateMatrixWorld(true);
  const rangka = new THREE.Skeleton([dasar, leher]), geo = addSkin(polygonize(badanD, [-1.45, -0.1, -0.95], [1.65, 3.7, 0.95], 0.042), (x, y) => { const k = ramp(1.85, 2.45, y); return [[0, 1 - k], [1, k]]; });
  // dada dan kaus kaki berwarna krem
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), a = new THREE.Color(COAT), b = new THREE.Color(CREAM); for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], k = Math.max(ramp(0.52, 0.42, y) * ramp(0.05, 0.15, x), ramp(0.42, 0.56, x - 0.18 * (y - 1.6)) * ramp(0.9, 1.1, y) * ramp(2.25, 2.1, y) * ramp(0.42, 0.3, Math.abs(z)), ramp(0.95, 1.05, x) * ramp(2.4, 2.5, y)); a.clone().lerp(b, k).toArray(col, i * 3); } geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const kulit = toon('#FFFFFF', 0.0055).clone(); kulit.vertexColors = true; for (const m of [kulit, hull(0.036)]) { const s = new THREE.SkinnedMesh(geo, m); s.frustumCulled = false; s.bind(rangka, new THREE.Matrix4()); root.add(s); }
  const kepala = new THREE.Group(); kepala.position.copy(NECK).negate(); leher.add(kepala);
  const rahang = new THREE.Group(); rahang.position.copy(JAW); kepala.add(rahang); const di = new THREE.Group(); di.position.copy(JAW).negate(); rahang.add(di);
  mesh(polygonize((x, y, z) => smin(coneD(x, y, z, [0.74, 2.64, 0], [1.22, 2.6, 0], 0.2, 0.135), ellipsoidD(x - 1.2, y - 2.6, z, 0.16, 0.11, 0.17), 0.05), [0.4, 2.3, -0.4], [1.55, 2.95, 0.4], 0.035), toon(CREAM, 0.0045), di);
  const mulut = ellipsoid(kepala, toon('#7A1D1B', 0), V(1.0, 2.62, 0), 0.34, 0.1, 0.17), lidah = ellipsoid(di, toon('#EE6A5E', 0.002), V(1.04, 2.71, 0), 0.27, 0.05, 0.11);
  ellipsoid(kepala, toon('#1A1519', 0), V(1.5, 2.9, 0), 0.1, 0.085, 0.12); const buka = new THREE.Group(), tutup = new THREE.Group(); kepala.add(buka, tutup);
  const taring = [1, -1].map((s) => mesh(new THREE.ConeGeometry(0.035, 0.12, 10).rotateX(Math.PI), toon('#FFFFFF', 0.001), kepala, V(1.24, 2.62, 0.11 * s)));
  for (const s of [1, -1]) {
    ellipsoid(buka, toon('#1A1519', 0), V(0.93, 3.06, 0.29 * s), 0.09, 0.13, 0.1); ellipsoid(buka, toon('#FFFFFF', 0), V(1.0, 3.11, 0.33 * s), 0.03, 0.04, 0.03);
    const lid = mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 20, Math.PI), toon('#1A1519', 0), tutup, V(0.95, 3.0, 0.32 * s)); lid.rotation.y = Math.PI / 2 - 0.75 * s;
    ellipsoid(kepala, toon(DARK, 0), V(0.93, 3.3, 0.25 * s), 0.05, 0.05, 0.1);
  }
  const telinga = [1, -1].map((s) => { const g = new THREE.Group(); g.position.set(0.32, 3.32, 0.36 * s); kepala.add(g); mesh(polygonize((x, y, z) => smin(coneD(x, y, z, [0, 0, 0], [-0.06, -0.34, 0.2 * s], 0.15, 0.2), coneD(x, y, z, [-0.06, -0.34, 0.2 * s], [-0.03, -0.62, 0.22 * s], 0.2, 0.13), 0.08), [-0.4, -0.95, -0.55], [0.35, 0.3, 0.55], 0.04), toon(DARK, 0.0045), g); return g; });
  const ekor = new THREE.Group(); ekor.position.set(-1.05, 0.55, 0); root.add(ekor); mesh(polygonize((x, y, z) => smin(coneD(x, y, z, [0, 0, 0], [-0.5, 0.25, 0], 0.17, 0.17), coneD(x, y, z, [-0.5, 0.25, 0], [-0.7, 0.8, 0], 0.17, 0.05), 0.1), [-1, -0.3, -0.3], [0.3, 1.05, 0.3], 0.04), toon(COAT, 0.0045), ekor);
  const kalung = mesh(new THREE.TorusGeometry(0.43, 0.06, 10, 40), toon('#20A6AB', 0.003), dasar, V(0.33, 2.02)); kalung.rotation.set(Math.PI / 2, 0.22, 0); ellipsoid(dasar, toon('#F7C65B', 0.003), V(0.8, 1.86, 0), 0.06, 0.1, 0.1);
  /** uap 0..1 = seberapa lebar menguap; t menggerakkan ekor dan napas. */
  root.userData.gerak = (t, uap = 0, noleh = 0) => { leher.rotation.set(0, noleh, 0.42 * uap + 0.03 * Math.sin(t * 1.7)); rahang.rotation.z = -0.95 * uap; mulut.visible = uap > 0.06; mulut.scale.set(1, 1 + 0.6 * uap, 1); lidah.scale.set(1 + 0.25 * uap, 1, 1); buka.visible = uap < 0.25; tutup.visible = !buka.visible; taring.forEach((c) => { c.visible = uap > 0.2; }); telinga.forEach((g, i) => { g.rotation.z = 0.3 * uap; g.rotation.x = (i ? -1 : 1) * -0.06 * Math.sin(t * 1.7 - 0.6); }); ekor.rotation.y = 0.55 * Math.sin(t * 9) * (1 - uap); dasar.scale.y = 1 + 0.008 * Math.sin(t * 2.4) + 0.02 * uap; };
  root.userData.gerak(0); return root;
}
