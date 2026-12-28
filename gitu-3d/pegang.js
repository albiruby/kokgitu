// Memegang benda: benda menempel ke tulang pergelangan, bentuk tangan mengikuti bendanya.
import * as THREE from 'three';
import { SANGGA } from './gitu.js';
const V = (x, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const basis = (x, y, z) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
const KEY = { L: 'left', R: 'right' };

/** Arah benda (kanan, atas, depan) dilihat dari tangan. balik = muka benda menghadap ujung jari, bukan telapak. */
function frame(kind, s, balik) {
  const pinch = kind.startsWith('jepit'), rest = kind.startsWith('sangga'), up = rest ? V(0, -Math.cos(SANGGA), Math.sin(SANGGA)) : pinch ? V(0, -1, 0) : V(0, 0, 1), front = V((pinch || rest) !== balik ? -s : s);
  return basis(up.clone().cross(front), up, front);
}
/**
 * Benda ikut tangan. bentuk: 'genggam:tebal:lebar' atau 'jepit:tebal' (ukuran pada karakter skala 1).
 * rot: arah benda yang diinginkan di dunia; at: titik pada benda yang dipegang; dipanggil di `after`, setelah pose.
 */
export function hold(model, side, obj, { bentuk = 'genggam', rot = [0, 0, 0], at = [0, 0, 0], balik = false, bend } = {}) {
  const f = frame(bentuk, side === 'L' ? 1 : -1, balik), want = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot));
  const m = model.userData.grip(KEY[side], bentuk, want.multiply(f.clone().invert()), { bend }), q = new THREE.Quaternion(), p = V(0);
  m.decompose(p, q, V(0)); obj.quaternion.copy(q.multiply(f));
  obj.position.copy(p).sub(V(...at).multiply(obj.scale).applyQuaternion(obj.quaternion)); obj.visible = true; obj.updateMatrixWorld(true);
  return obj;
}
/** Tangan ikut benda: telapak menempel di titik dunia `at`. telapak dan jari = arah hadap di dunia, k = 0..1 menjangkau. Tanpa `at`, hanya memutar tangan. */
export function touch(model, side, at, { bentuk = 'buka', telapak, jari, k = 1, bend } = {}) {
  const s = side === 'L' ? 1 : -1, x = V(...telapak).normalize().multiplyScalar(-s), y = V(...jari).negate(); y.addScaledVector(x, -y.dot(x)).normalize();
  return k > 0 && model.userData.grip(KEY[side], bentuk, basis(x, y, x.clone().cross(y)), { at, k, bend });
}
