// Model anatomi: separuh kepala manusia yang dibelah di tengah, menghadap +x. Tiap organ satu mesh dengan garis luar yang sama.
import * as THREE from 'three';
import { toon, mesh, ellipsoid } from './gitu.js';
import { smin, smax, coneD, polygonize, clamp01 } from './sdf.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), X0 = -3.2, Y0 = -3.6, H = 0.04, NX = 162, NY = 180;
/** Jarak ke kurva tertutup yang mulus (negatif di dalam), disimpan di kisi supaya cepat. */
function kurva(points) {
  const p = new THREE.CatmullRomCurve3(points.map(([x, y]) => V(x, y)), true, 'centripetal').getPoints(points.length * 6), n = p.length - 1, grid = new Float32Array(NX * NY);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const x = X0 + i * H, y = Y0 + j * H; let best = 99, inside = false;
    for (let k = 0; k < n; k++) { const a = p[k], b = p[k + 1], dx = b.x - a.x, dy = b.y - a.y, t = clamp01(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1)); best = Math.min(best, Math.hypot(x - a.x - dx * t, y - a.y - dy * t)); if ((a.y > y) !== (b.y > y) && x < a.x + (y - a.y) / (b.y - a.y) * dx) inside = !inside; }
    grid[i + NX * j] = inside ? -best : best;
  }
  return (x, y) => { const u = Math.min(NX - 1.001, Math.max(0, (x - X0) / H)), v = Math.min(NY - 1.001, Math.max(0, (y - Y0) / H)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, q = i + NX * j; return (grid[q] * (1 - a) + grid[q + 1] * a) * (1 - b) + (grid[q + NX] * (1 - a) + grid[q + NX + 1] * a) * b; };
}
const pipa = (x, y, a, b, r, q = r) => coneD(x, y, 0, [...a, 0], [...b, 0], r, q);

const KULIT = [[0.62, -3.3], [0.6, -2.65], [0.78, -2.22], [1.3, -2.06], [1.68, -1.95], [1.86, -1.66], [1.76, -1.32], [1.9, -1.12], [1.86, -0.9], [1.97, -0.72], [1.87, -0.46], [2.04, -0.36], [2.38, -0.3], [2.48, -0.08], [2.2, 0.36], [1.9, 0.8], [1.95, 1.1], [1.88, 1.65], [1.48, 2.24], [0.72, 2.64], [-0.2, 2.76], [-1.2, 2.5], [-1.95, 1.86], [-2.26, 0.95], [-2.12, 0.05], [-1.76, -0.6], [-1.62, -1.4], [-1.68, -2.4], [-1.78, -3.3]];
const OTAK = [[1.42, 0.98], [1.42, 1.45], [1.1, 1.95], [0.42, 2.26], [-0.4, 2.32], [-1.15, 2.05], [-1.66, 1.5], [-1.8, 0.88], [-1.55, 0.42], [-1.0, 0.36], [-0.4, 0.55], [0.3, 0.62], [0.95, 0.76]];
const HIDUNG = [[2.12, -0.5], [2.26, -0.26], [2.02, 0.12], [1.72, 0.44], [1.1, 0.52], [0.4, 0.4], [-0.02, 0.2], [-0.2, -0.05], [0.1, -0.17], [0.8, -0.16], [1.5, -0.18], [1.92, -0.24]];
const MULUT = [[2.3, -0.84], [1.7, -0.62], [1.1, -0.46], [0.5, -0.46], [0.0, -0.66], [-0.3, -1.0], [-0.28, -1.7], [0.2, -1.8], [0.9, -1.7], [1.4, -1.42], [1.62, -1.14], [2.3, -0.96]];
const LIDAH = [[1.56, -1.0], [1.3, -0.86], [0.85, -0.8], [0.42, -0.84], [0.12, -1.06], [0.02, -1.42], [0.16, -1.78], [0.6, -1.86], [1.1, -1.66], [1.42, -1.3]];

/** Isi rongga untuk butiran kopi: x 0.35..1.6, tepat di atas lidah. Jalur aroma: mulut, belakang langit-langit, lalu rongga hidung. */
export const AROMA = [[0.7, -0.64], [0.1, -0.78], [-0.2, -0.62], [-0.16, -0.05], [0.35, 0.12], [1.1, 0.16], [1.7, 0.08], [2.02, -0.16]];
export const BIBIR = [2.0, -0.9];

export function buildKepala() {
  const root = new THREE.Group(), kulit = kurva(KULIT), otak = kurva(OTAK), hidung = kurva(HIDUNG), mulut = kurva(MULUT), lidah = kurva(LIDAH);
  const udara = (x, y) => smin(smin(smin(hidung(x, y), mulut(x, y), 0.03), pipa(x, y, [-0.18, 0.02], [-0.2, -1.95], 0.17), 0.1), smin(pipa(x, y, [-0.02, -1.95], [0.14, -3.6], 0.15, 0.17), pipa(x, y, [-0.3, -1.9], [-0.33, -3.6], 0.07), 0.05), 0.1);
  const R = 1.35, tebal = (y) => 1.5 - 0.45 * clamp01((-1.2 - y) / 1.2);
  const luar = (x, y, z) => { const near = clamp01((x - 1.75) / 0.6), q = Math.max(0, kulit(x, y) + R); return Math.hypot(q, z * R / (tebal(y) * (1 - 0.35 * near))) - R; };
  const bawah = (y) => -3.05 - y;
  /** Lempeng organ setebal z0..z1 dengan tepi membulat, sedikit menonjol dari bidang belah. */
  const organ = (d2, color, z0, z1, { round = 0.06, line = 0.0042, box = [-2.4, -3.2, 2.6, 2.9], h = 0.045 } = {}) => mesh(polygonize((x, y, z) => smax(smax(d2(x, y), Math.abs(z - (z0 + z1) / 2) - (z1 - z0) / 2, round), bawah(y), 0.02), [box[0], box[1], z0 - 0.15], [box[2], box[3], z1 + 0.15], h), toon(color, line), root);

  mesh(polygonize((x, y, z) => smax(smax(smax(luar(x, y, z), z, 0.04), bawah(y), 0.04), -smax(udara(x, y), -0.55 - z, 0.04), 0.03), [-2.5, -3.2, -1.75], [2.75, 3.0, 0.15], 0.05), toon('#FEC79B', 0.0055), root);
  organ((x, y) => smax(kulit(x, y) + 0.15, -udara(x, y) + 0.03, 0.05), '#F29C8E', -0.2, 0.035);              // jaringan
  organ((x, y) => smax(udara(x, y) - 0.02, kulit(x, y) + 0.1, 0.03), '#A8383A', -0.62, -0.46, { line: 0 });      // dinding rongga
  // tulang: tengkorak, langit-langit keras, rahang, ruas leher
  organ((x, y) => { const d = otak(x, y); return smax(d - 0.17, -(d - 0.03), 0.02); }, '#FFF1D6', -0.1, 0.075, { round: 0.04 });
  organ((x, y) => pipa(x, y, [0.72, -0.315], [1.72, -0.36], 0.075, 0.1), '#FFF1D6', -0.1, 0.08, { box: [0.4, -0.6, 2, 0], h: 0.03, round: 0.04 });
  organ((x, y) => smin(pipa(x, y, [1.6, -1.3], [1.58, -1.66], 0.11, 0.17), pipa(x, y, [1.58, -1.66], [1.42, -1.78], 0.15, 0.1), 0.06), '#FFF1D6', -0.1, 0.08, { box: [1.1, -2.1, 2, -1], h: 0.03, round: 0.04 });
  for (let i = 0; i < 6; i++) { const x = -0.72 - 0.035 * i, y = -0.62 - i * 0.44; organ((a, b) => Math.max(Math.abs(a - x) - 0.13, Math.abs(b - y) - 0.09) - 0.08, '#FFF1D6', -0.1, 0.08, { box: [x - 0.35, y - 0.35, x + 0.35, y + 0.35], h: 0.035, round: 0.04 }); }
  // otak dengan lipatan, otak kecil, batang otak, sumsum
  /** Lempeng berkerut: alur di antara lipatan lebih dalam dan lebih gelap. */
  const berkerut = (d2, g, color, dark, box, h, tinggi) => { const geo = polygonize((x, y, z) => smax(d2(x, y), Math.abs(z + 0.02) - 0.1 - tinggi * Math.sqrt(Math.min(1, Math.abs(g(x, y)) * 1.6)), 0.08) * 0.6, [box[0], box[1], -0.4], [box[2], box[3], 0.4], h), p = geo.attributes.position, col = new Float32Array(p.count * 3), a = new THREE.Color(color), b = new THREE.Color(dark); for (let i = 0; i < p.count; i++) a.clone().lerp(b, 1 - clamp01((Math.abs(g(p.getX(i), p.getY(i))) - 0.1) / 0.16)).toArray(col, i * 3); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); const m = toon('#FFFFFF', 0.0042).clone(); m.vertexColors = true; m.userData = { line: 0 }; return mesh(geo, m, root); };
  berkerut((x, y) => otak(x, y) + 0.03, (x, y) => Math.sin(4.3 * x + 1.9 * Math.sin(2.9 * y + 0.6) + 0.8 * Math.sin(5.1 * x)) * 0.75 + 0.5 * Math.sin(5.6 * y + 2.2 * Math.sin(2.6 * x + 1)), '#F6BCC8', '#C96F86', [-2, 0.2, 1.7, 2.5], 0.034, 0.12);
  organ((x, y) => smin(pipa(x, y, [-0.62, 0.42], [-0.9, -0.5], 0.2, 0.13), pipa(x, y, [-0.9, -0.5], [-1.2, -3.6], 0.09), 0.1), '#F7D9A8', -0.1, 0.085, { box: [-1.6, -3.2, -0.2, 0.7], h: 0.035 });
  berkerut((x, y) => Math.hypot((x + 1.36) / 1.25, y - 0.04) - 0.34, (x, y) => Math.sin(9 * Math.atan2(y - 0.04, x + 0.7)), '#EFA6B6', '#B85C74', [-1.95, -0.45, -0.75, 0.55], 0.028, 0.08);
  // konka: tiga lipatan di dinding rongga hidung
  for (const [a, b, r] of [[[0.45, 0.32], [1.35, 0.36], 0.07], [[0.4, 0.12], [1.6, 0.16], 0.085], [[0.45, -0.07], [1.7, -0.06], 0.075]]) organ((x, y) => pipa(x, y, a, b, r, r * 0.8), '#D9655F', -0.5, -0.32, { box: [0.1, -0.35, 2, 0.65], h: 0.035, line: 0.002 });
  const l = new THREE.Group(); root.add(l); const lm = organ(lidah, '#EE6A5E', -0.42, 0.06, { box: [-0.3, -2.1, 1.9, -0.6], h: 0.04, round: 0.12 }); l.add(lm); root.userData.lidah = l;
  organ((x, y) => pipa(x, y, [0.02, -1.92], [-0.16, -1.6], 0.045, 0.06), '#F7D9A8', -0.4, 0.03, { box: [-0.4, -2.2, 0.3, -1.3], h: 0.025, round: 0.03 }); // epiglotis
  for (const [y, len] of [[-0.66, 0.13], [-1.12, 0.11]]) ellipsoid(root, toon('#FFFFFF', 0.003), V(1.72, y, -0.06), 0.075, len, 0.12);
  // rambut: tebal di luar kulit, berujung runcing, terbelah di bidang yang sama
  const jambul = [[1.5, 1.95, 2.35, 1.75, 0.42], [0.95, 2.35, 1.75, 2.85, 0.5], [0.05, 2.5, 0.5, 3.35, 0.55], [-0.85, 2.35, -1.05, 3.1, 0.55], [-1.55, 1.85, -2.45, 2.35, 0.5], [-1.85, 1.0, -2.85, 0.95, 0.5], [-1.8, 0.15, -2.55, -0.25, 0.42]];
  const garis = (x, y) => Math.min((y + 0.62) * 0.9, (y - 1.62) * 0.55 + (1.75 - x) * 0.62); // batas rambut di dahi dan tengkuk
  mesh(polygonize((x, y, z) => { let d = luar(x, y, z) - 0.2; for (const [a, b, c, e, q] of jambul) for (const zz of [-0.12, -0.75]) d = smin(d, coneD(x, y, z, [a, b, zz], [mixv(a, c, zz), mixv(b, e, zz), zz * 1.15], q, 0.04), 0.2); return smax(smax(smax(d, -garis(x, y), 0.08), z + 0.03, 0.03), -(luar(x, y, z) + 0.03), 0.02); }, [-3.0, -1.0, -2.0], [2.5, 3.5, 0.1], 0.055), toon('#1F1C22', 0.0055), root);
  return root;
}
const mixv = (a, b, zz) => a + (b - a) * (zz < -0.5 ? 0.75 : 1);
