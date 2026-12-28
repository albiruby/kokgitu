// Kuda 3D: satu mesh menyatu (SDF) dengan tulang, garis luar dan bayangan sama seperti pemeran.
import * as THREE from 'three';
import { toon, hull, mesh, ellipsoid } from './gitu.js';
import { smin, smax, ramp, coneD, ellipsoidD, polygonize, addSkin } from './sdf.js';

const V = (x, y = 0, z = 0) => new THREE.Vector3(x, y, z), COAT = '#A8683C', MANE = '#3B2620', LIGHT = '#F1D3AE', HOOF = '#3A3036';
const Z = 0.33; // jarak kaki dari tengah badan; kuda menghadap +x
const FORE = [[0.92, 2.25], [0.98, 1.3], [0.93, 0.5], [1.02, 0.24]], HIND = [[-0.98, 2.35], [-0.72, 1.62], [-1.22, 1.02], [-1.12, 0.46], [-1.02, 0.24]];
const legD = (x, y, z, pts, r) => { let d = 9; for (let i = 1; i < pts.length; i++) d = smin(d, coneD(x, y, z, [...pts[i - 1], Z], [...pts[i], Z], r[i - 1], r[i]), 0.06); return d; };
const foreD = (x, y, z) => legD(x, y, z, FORE, [0.33, 0.19, 0.145, 0.17]), hindD = (x, y, z) => legD(x, y, z, HIND, [0.46, 0.3, 0.18, 0.145, 0.17]);
function bodyD(x, y, z) {
  const az = Math.abs(z);
  let d = smin(ellipsoidD(x, y - 2.5, z, 1.25, 0.66, 0.6), smin(ellipsoidD(x - 0.85, y - 2.6, z, 0.62, 0.7, 0.58), ellipsoidD(x + 0.92, y - 2.62, z, 0.66, 0.68, 0.62), 0.25), 0.25);
  d = smin(d, smin(foreD(x, y, az), hindD(x, y, az), 0.05), 0.14);
  d = smin(d, coneD(x, y, z, [0.98, 2.85, 0], [1.72, 4.0, 0], 0.52, 0.34), 0.28);
  let head = smin(ellipsoidD(x - 1.95, y - 4.2, z, 0.52, 0.48, 0.42), coneD(x, y, z, [2.0, 4.1, 0], [2.72, 3.68, 0], 0.36, 0.3), 0.18); // kepala dan moncong
  head = smin(head, coneD(x, y, az, [1.72, 4.55, 0.2], [1.66, 4.98, 0.25], 0.14, 0.035), 0.06);
  return smin(d, head, 0.12);
}
const blobs = (list) => (x, y, z) => { let d = 9; for (const [a, b, c, r, q = 0.16] of list) d = smin(d, ellipsoidD(x - a, y - b, z - c, r, r, q), 0.07); return d; };
const maneD = blobs([[2.12, 4.68, 0, 0.2, 0.17], [1.86, 4.78, 0, 0.25], [1.56, 4.62, 0, 0.29], [1.32, 4.3, 0, 0.31], [1.1, 3.93, 0, 0.31], [0.88, 3.56, 0, 0.29], [0.68, 3.26, 0, 0.23]]);
const TAIL = [[-1.45, 2.98], [-1.85, 2.92], [-2.15, 2.35], [-2.22, 1.6]];
const tailD = (x, y, z) => smin(coneD(x, y, z * 1.1, [...TAIL[0], 0], [...TAIL[1], 0], 0.13, 0.22), smin(coneD(x, y, z * 1.1, [...TAIL[1], 0], [...TAIL[2], 0], 0.22, 0.29), coneD(x, y, z * 1.1, [...TAIL[2], 0], [...TAIL[3], 0], 0.29, 0.06), 0.12), 0.12);

// kunci gerak satu langkah (0 = kuku mendarat, 0.35 = lepas): sudut tiap sendi, positif = ke depan
const FORE_KEYS = [[[0, 0.62], [0.35, -0.62], [0.55, -0.3], [0.8, 0.72]], [[0, 0], [0.2, 0.03], [0.35, -0.2], [0.56, -1.55], [0.78, -0.95], [0.93, -0.05]], [[0, 0.25], [0.17, 0.55], [0.35, -0.35], [0.58, -0.9], [0.85, -0.3]]];
const HIND_KEYS = [[[0, 0.62], [0.35, -0.62], [0.55, -0.25], [0.8, 0.75]], [[0, 0.05], [0.35, 0.3], [0.6, -0.95], [0.8, -0.65]], [[0, 0], [0.17, -0.05], [0.35, -0.3], [0.6, 1.05], [0.8, 0.6]], [[0, 0.2], [0.17, 0.5], [0.35, -0.4], [0.6, -0.8], [0.85, -0.2]]];
function cycle(keys, p) { // kurva tertutup yang mulus
  p -= Math.floor(p); const n = keys.length; let i = 0; while (i < n - 1 && p >= keys[i + 1][0]) i++;
  const at = (j) => { const w = Math.floor(j / n); return [keys[j - w * n][0] + w, keys[j - w * n][1]]; }, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  const h = c[0] - b[0], u = (p - b[0]) / h, m = (q, r) => (r[1] - q[1]) / (r[0] - q[0]) * h, s = 1 - u;
  return b[1] * (1 + 2 * u) * s * s + m(a, c) * u * s * s + c[1] * u * u * (3 - 2 * u) - m(b, d) * u * u * s;
}
/** Saat kuku menyentuh tanah dalam satu langkah: belakang dua kali, depan dua kali ("klotak klotok"). */
export const BEATS = { HR: 0, HL: 0.155, FR: 0.5, FL: 0.655 };

export function buildKuda() {
  const root = new THREE.Group(), bones = [], names = {}, at = {};
  const bone = (name, parent, x, y, z = 0) => { const b = new THREE.Bone(), p = V(x, y, z); b.position.copy(parent ? p.clone().sub(at[parent]) : p); (parent ? bones[names[parent]] : root).add(b); names[name] = bones.push(b) - 1; at[name] = p; return b; };
  bone('body', null, 0, 2.5); bone('neck', 'body', 0.95, 2.85); bone('head', 'neck', 1.75, 4.05); bone('tail0', 'body', ...TAIL[0]); bone('tail1', 'tail0', ...TAIL[1]); bone('tail2', 'tail1', ...TAIL[2]);
  for (const [s, z] of [['L', -Z], ['R', Z]]) { // R = sisi dekat kamera
    ['a', 'b', 'c'].forEach((k, i) => bone(`F${s}${k}`, i ? `F${s}${'abc'[i - 1]}` : 'body', ...FORE[i], z));
    ['a', 'b', 'c', 'd'].forEach((k, i) => bone(`H${s}${k}`, i ? `H${s}${'abcd'[i - 1]}` : 'body', ...HIND[i], z));
  }
  root.updateMatrixWorld(true); const skeleton = new THREE.Skeleton(bones), N = (n) => names[n];
  const skin = (geo, color, line) => { for (const m of [toon(color, line), hull(toon(color, line).userData.line)]) { const part = new THREE.SkinnedMesh(geo, m); part.frustumCulled = false; part.bind(skeleton, new THREE.Matrix4()); part.castShadow = m.isMeshToonMaterial; root.add(part); } };
  const blend = (list) => { const s = list.reduce((v, [, w]) => v + w, 0) || 1; return list.filter(([, w]) => w > 1e-4).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([i, w]) => [i, w / s]); };
  const chain = (pre, pts, y, w) => { // bobot sepanjang kaki, lembut di tiap sendi
    const out = []; let left = w; for (let i = 1; i < pts.length - 1; i++) { const k = ramp(pts[i][1] + 0.17, pts[i][1] - 0.17, y); out.push([N(pre + 'abcd'[i - 1]), left * (1 - k)]); left *= k; }
    out.push([N(pre + 'abcd'[pts.length - 2]), left]); return out;
  };
  skin(addSkin(polygonize(bodyD, [-1.85, 0.0, -0.9], [3.15, 5.15, 0.9], 0.042), (x, y, z) => {
    const s = z > 0 ? 'R' : 'L', az = Math.abs(z), f = foreD(x, y, az), h = hindD(x, y, az), front = f < h;
    const near = front ? f : h, leg = ramp(2.55, 1.85, y) * ramp(0.32, 0.04, near), up = (x - 0.98) * 0.54 + (y - 2.85) * 0.84;
    const neck = x > 0.5 && y > 2.6 ? ramp(-0.1, 0.45, up) : 0, head = ramp(1.1, 1.45, up + 0.35 * ramp(1.9, 2.4, x));
    return blend([[N('body'), (1 - leg) * (1 - neck)], [N('neck'), neck * (1 - head)], [N('head'), neck * head], ...chain((front ? 'F' : 'H') + s, front ? FORE : HIND, y, leg * (1 - neck))]);
  }), COAT);
  skin(addSkin(polygonize(maneD, [0.3, 2.9, -0.3], [2.5, 5.15, 0.3], 0.04), (x, y) => { const k = ramp(4.15, 4.5, y); return [[N('neck'), 1 - k], [N('head'), k]]; }), MANE);
  skin(addSkin(polygonize(tailD, [-2.7, 1.3, -0.4], [-1.2, 3.25, 0.4], 0.04), (x, y) => { const k = ramp(-1.65, -1.9, x), q = ramp(2.55, 2.15, y); return blend([[N('tail0'), 1 - k], [N('tail1'), k * (1 - q)], [N('tail2'), k * q]]); }), MANE);
  const on = (name) => { const g = new THREE.Group(); g.position.copy(at[name]).negate(); bones[N(name)].add(g); return g; }, head = on('head');
  ellipsoid(head, toon(LIGHT, 0), V(2.68, 3.68, 0), 0.36, 0.325, 0.325); // ujung moncong
  for (const z of [1, -1]) {
    ellipsoid(head, toon('#FFFFFF', 0.003), V(2.08, 4.3, 0.37 * z), 0.19, 0.235, 0.09); ellipsoid(head, toon('#1A1519', 0), V(2.13, 4.28, 0.445 * z), 0.105, 0.15, 0.045); ellipsoid(head, toon('#FFFFFF', 0), V(2.17, 4.35, 0.48 * z), 0.035, 0.045, 0.02);
    ellipsoid(head, toon('#5B3420', 0), V(2.9, 3.78, 0.2 * z), 0.045, 0.06, 0.05);
    for (const [name, x, y] of [[`F${z > 0 ? 'R' : 'L'}c`, 1.05, 0.13], [`H${z > 0 ? 'R' : 'L'}d`, -0.98, 0.13]]) mesh(new THREE.CylinderGeometry(0.19, 0.245, 0.28, 24), toon(HOOF), on(name), V(x, y, Z * z));
  }
  const tips = ['FL', 'FR', 'HL', 'HR'].map((k) => [bones[N(k + (k[0] === 'F' ? 'c' : 'd'))], V(0.07, k[0] === 'F' ? -0.49 : -0.45)]);
  const set = (name, z) => { bones[N(name)].rotation.z = z; };
  /** p = langkah (1 = satu putaran penuh). Badan ditempatkan supaya kuku terendah tepat di tanah, lalu melayang sesaat. */
  root.userData.gallop = (p) => {
    const w = (d) => Math.sin(2 * Math.PI * (p - d)), pitch = 0.085 * w(0.32);
    set('body', pitch); set('neck', -0.14 - pitch + 0.13 * w(0.1)); set('head', 0.1 - 0.11 * w(0.18)); set('tail0', -0.45 + 0.22 * w(0.2)); set('tail1', -0.35 + 0.3 * w(0.32)); set('tail2', -0.2 + 0.4 * w(0.45));
    for (const [k, beat] of Object.entries(BEATS)) (k[0] === 'F' ? FORE_KEYS : HIND_KEYS).forEach((keys, i) => set(k + 'abcd'[i], cycle(keys, p - beat) - (i ? 0 : pitch)));
    bones[0].position.y = 2.5; root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert();
    const low = tips.map(([b, v]) => b.localToWorld(v.clone()).applyMatrix4(inv).y).reduce((a, y) => { const h = Math.max(0.12 - Math.abs(a - y), 0) / 0.12; return Math.min(a, y) - h * h * 0.03; });
    bones[0].position.y = 2.5 - low + 0.22 * Math.max(0, Math.sin(2 * Math.PI * (p - 0.88) * 2)) * ((p - Math.floor(p) > 0.88) ? 1 : 0);
  };
  root.userData.gallop(0); return root;
}
