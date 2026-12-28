// Memegang benda: benda menempel ke tulang pergelangan, bentuk tangan mengikuti bendanya.
import * as THREE from 'three';
import { SANGGA } from './gitu.js';
import { spek, ayunan } from './properti.js';
const V = (x, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const basis = (x, y, z) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
const KEY = { L: 'left', R: 'right' };

/** Arah benda (kanan, atas, depan) dilihat dari tangan. balik = muka benda menghadap ujung jari, bukan telapak. */
function frame(kind, s, balik, gantung) {
  const pinch = kind.startsWith('jepit'), rest = kind.startsWith('sangga'), up = rest ? V(0, -Math.cos(SANGGA), Math.sin(SANGGA)) : pinch ? V(0, gantung ? 1 : -1, 0) : V(0, 0, 1), front = V((pinch || rest) !== balik ? -s : s);
  return basis(up.clone().cross(front), up, front);
}
/**
 * Benda ikut tangan. bentuk: 'genggam:tebal:lebar' atau 'jepit:tebal' (ukuran pada karakter skala 1).
 * gantung = kain dijepit di ujung atasnya: jari menunjuk ke bawah dan kain menjuntai dari ujung jari.
 * rot: arah benda yang diinginkan di dunia; at: titik pada benda yang dipegang; dipanggil di `after`, setelah pose. Hanya untuk pegangProp.
 */
function hold(model, side, obj, { bentuk = 'genggam', rot = [0, 0, 0], at = [0, 0, 0], balik = false, gantung = false, bend } = {}) {
  const f = frame(bentuk, side === 'L' ? 1 : -1, balik, gantung), want = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot));
  const m = model.userData.grip(KEY[side], bentuk, want.multiply(f.clone().invert()), { bend }), q = new THREE.Quaternion(), p = V(0);
  m.decompose(p, q, V(0)); obj.quaternion.copy(q.multiply(f));
  obj.position.copy(p).sub(V(...at).multiply(obj.scale).applyQuaternion(obj.quaternion)); obj.visible = true; obj.updateMatrixWorld(true);
  return obj;
}
/**
 * Setara <HeldProp />: satu-satunya jalan memegang benda. propId dan grip dicek ke properti.js dan langsung error kalau salah.
 * Lapisan telapak, benda, dan jari depan terbentuk sendiri dari letak 3D-nya. Benda lemas berayun otomatis;
 * gerak = detik-detik lengan mulai bergerak, fase = pembeda kalau dua benda dipegang bersama.
 */
export function pegangProp(model, side, obj, propId, grip, t, { rot = [0, 0, 0], gerak = [], fase = 0 } = {}) {
  const p = spek(propId, grip, side), lemas = p.physics === 'SOFT_HANGING', a = ayunan(p, t, gerak, fase);
  return hold(model, side, obj, { bentuk: p.bentuk, at: p.at, balik: p.balik, gantung: lemas, bend: lemas ? 1.3 : undefined, rot: [rot[0] + 0.5 * a, rot[1], rot[2] + a] });
}
/** Tangan ikut benda: telapak menempel di titik dunia `at`. telapak dan jari = arah hadap di dunia, k = 0..1 menjangkau. Tanpa `at`, hanya memutar tangan. */
export function touch(model, side, at, { bentuk = 'buka', telapak, jari, k = 1, bend } = {}) {
  const s = side === 'L' ? 1 : -1, x = V(...telapak).normalize().multiplyScalar(-s), y = V(...jari).negate(); y.addScaledVector(x, -y.dot(x)).normalize();
  return k > 0 && model.userData.grip(KEY[side], bentuk, basis(x, y, x.clone().cross(y)), { at, k, bend });
}
