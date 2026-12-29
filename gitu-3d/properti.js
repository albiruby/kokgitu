// @ts-check
// Daftar semua benda yang dipegang tangan. Benda yang tidak terdaftar, datanya kurang, atau memakai grip yang salah
// langsung menghentikan episode saat dibuka. Ukuran anchor dan pivot memakai satuan model (bukan 0..1), karena bendanya 3D.

/** @typedef {'RIGID_FLAT' | 'RIGID_CYLINDER' | 'SOFT_HANGING'} PropPhysics */
/** @typedef {'side_hold' | 'palm_cradle' | 'wrap_grip' | 'top_pinch'} GripType */
/** @typedef {[number, number, number]} Titik */
/**
 * @typedef {object} PropSpec
 * @property {string} id
 * @property {string} assetSrc            berkas#pembuat model 3D-nya
 * @property {PropPhysics} physics
 * @property {GripType[]} allowedGrips
 * @property {string} bentuk              bentuk tangan di gitu.js: genggam:tebal:lebar, sangga:tebal:lebar, atau jepit:tebal
 * @property {{ L?: Titik, R?: Titik }} anchor  titik kontak pada benda untuk tangan kiri/kanan karakter
 * @property {Titik} pivot                titik putar; untuk SOFT_HANGING harus di ujung atas yang dijepit
 * @property {number} [swayDegrees]       ayunan otomatis, wajib 5..10 untuk SOFT_HANGING
 * @property {boolean} [balik]            muka benda menghadap ujung jari
 */

/** Grip yang boleh untuk tiap sifat benda. @type {Record<PropPhysics, GripType[]>} */
export const GRIP_FISIKA = { RIGID_FLAT: ['side_hold', 'palm_cradle'], RIGID_CYLINDER: ['wrap_grip'], SOFT_HANGING: ['top_pinch'] };
/** Bentuk tangan yang boleh untuk tiap grip. @type {Record<GripType, string[]>} */
export const BENTUK_GRIP = { side_hold: ['sangga', 'jepit'], palm_cradle: ['sangga'], wrap_grip: ['genggam'], top_pinch: ['jepit'] };

/** @type {Record<string, PropSpec>} */
export const PROP_REGISTRY = {
  // pipih dan kaku: jari di belakang, jempol di depan
  hp: { id: 'hp', assetSrc: 'sarana.js#hape', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'sangga:0.12:0.56', anchor: { L: [-0.28, -0.2, 0] }, pivot: [0, 0, 0] },
  hp_belanja: { id: 'hp_belanja', assetSrc: 'pantai.js#buildPhone', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'sangga:0.12:0.62', anchor: { R: [0.31, -0.15, 0] }, pivot: [0, 0, 0] },
  cokelat: { id: 'cokelat', assetSrc: 'penyerbuk.js#choc', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'sangga:0.17:0.66', anchor: { R: [0.33, -0.12, 0] }, pivot: [0, 0, 0] },
  papan_cek: { id: 'papan_cek', assetSrc: 'hotel.js#papan', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'sangga:0.1:1.5', anchor: { R: [0.75, -0.35, 0] }, pivot: [0, 0, 0] },
  dompet: { id: 'dompet', assetSrc: 'atm.js#dompet', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'sangga:0.1:1.4', anchor: { L: [-0.68, -0.1, 0.2] }, pivot: [0, 0, 0] },
  uang_mainan: { id: 'uang_mainan', assetSrc: 'internet.js#buildCash', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'jepit:0.16', anchor: { R: [0, -0.3, 0.05] }, pivot: [0, -0.3, 0.05] },
  sobekan_bungkus: { id: 'sobekan_bungkus', assetSrc: 'keripik.js#sobek', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'jepit:0.08', anchor: { R: [-0.95, 0, 0] }, pivot: [-0.95, 0, 0] },
  keripik: { id: 'keripik', assetSrc: 'keripik.js#satu', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'jepit:0.08', anchor: { R: [-0.36, 0, 0] }, pivot: [-0.36, 0, 0] },
  sendok: { id: 'sendok', assetSrc: 'kopi.js#spoon', physics: 'RIGID_FLAT', allowedGrips: ['side_hold'], bentuk: 'jepit:0.09', anchor: { R: [0, 0.02, 0] }, pivot: [0, 0.02, 0] },
  // bulat atau bergagang: jari melingkar di depan
  cangkir: { id: 'cangkir', assetSrc: 'kopi.js#cup', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.8:0.6', anchor: { L: [0, 0.3, 0] }, pivot: [0, 0.3, 0] },
  mangkuk_cuci: { id: 'mangkuk_cuci', assetSrc: 'kopi.js#cuci', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.7:0.6', anchor: { L: [0, 0.42, 0] }, pivot: [0, 0.42, 0] },
  deodoran: { id: 'deodoran', assetSrc: 'ketiak.js#stik', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.44:0.44', anchor: { R: [0, 0.3, 0] }, pivot: [0, 0.3, 0] },
  botol_sampel: { id: 'botol_sampel', assetSrc: 'ketiak.js#vial', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.6:0.6', anchor: { R: [0, 0.32, 0] }, pivot: [0, 0.32, 0] },
  papan_nilai: { id: 'papan_nilai', assetSrc: 'ketiak.js#papan', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.17:0.17', anchor: { R: [0, -0.95, 0] }, pivot: [0, -0.95, 0] },
  wajan: { id: 'wajan', assetSrc: 'lampu.js#pan', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.19:0.19', anchor: { R: [0, -1.45, 0] }, pivot: [0, -1.45, 0] },
  kaca_pembesar: { id: 'kaca_pembesar', assetSrc: 'teaser.js#kacaTangan', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.24:0.24', anchor: { R: [0, -1.55, 0] }, pivot: [0, -1.55, 0] },
  koper: { id: 'koper', assetSrc: 'hotel.js#tas', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.16:0.2', anchor: { R: [0, 2.75, 0] }, pivot: [0, 2.75, 0] },
  pegangan_bus: { id: 'pegangan_bus', assetSrc: 'bumi.js#kait', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.13:0.4', anchor: { R: [0, -0.58, 0] }, pivot: [0, -0.58, 0] },
  bungkus_keripik: { id: 'bungkus_keripik', assetSrc: 'keripik.js#bungkus', physics: 'RIGID_CYLINDER', allowedGrips: ['wrap_grip'], bentuk: 'genggam:0.14:0.5', anchor: { L: [1.13, 0.3, 0] }, pivot: [1.13, 0.3, 0], balik: true }, // menggembung kencang, jadi dilingkari di tepinya
  // lemas: dijepit dari atas dan menjuntai
  kantong_sampah: { id: 'kantong_sampah', assetSrc: 'bersih.js#kantong', physics: 'SOFT_HANGING', allowedGrips: ['top_pinch'], bentuk: 'jepit:0.12', anchor: { L: [0, -0.12, 0], R: [0, -0.12, 0] }, pivot: [0, -0.12, 0], swayDegrees: 9 },
  kaus_kaki: { id: 'kaus_kaki', assetSrc: 'cokelat.js#kausKaki', physics: 'SOFT_HANGING', allowedGrips: ['top_pinch'], bentuk: 'jepit:0.12', anchor: { L: [0, -0.16, 0], R: [0, -0.16, 0] }, pivot: [0, -0.16, 0], swayDegrees: 8 },
};

/** @param {string} kunci @param {PropSpec} p */
function periksa(kunci, p) {
  /** @type {string[]} */ const salah = [];
  if (p.id !== kunci) salah.push(`id "${p.id}" beda dengan kuncinya`);
  if (!/^[\w-]+\.(js#\w+|png|svg)$/.test(p.assetSrc || '')) salah.push('assetSrc harus "berkas.js#pembuat" atau berkas png/svg');
  if (!GRIP_FISIKA[p.physics]) salah.push(`physics "${p.physics}" tidak dikenal`);
  else for (const g of p.allowedGrips?.length ? p.allowedGrips : [undefined]) if (!g || !GRIP_FISIKA[p.physics].includes(g)) salah.push(`grip "${g}" dilarang untuk ${p.physics}`);
  if (!p.allowedGrips?.every((g) => BENTUK_GRIP[g]?.includes(p.bentuk?.split(':')[0]))) salah.push(`bentuk tangan "${p.bentuk}" tidak cocok dengan ${p.allowedGrips}`);
  const titik = Object.values(p.anchor || {});
  if (!titik.length || ![...titik, p.pivot].every((q) => Array.isArray(q) && q.length === 3 && q.every(Number.isFinite))) salah.push('anchor dan pivot wajib [x, y, z]');
  else if (p.physics === 'SOFT_HANGING') {
    if (!titik.every((q) => Math.hypot(q[0] - p.pivot[0], q[1] - p.pivot[1], q[2] - p.pivot[2]) < 0.05)) salah.push('pivot benda lemas harus tepat di titik jepitnya');
    if (!(Number(p.swayDegrees) >= 5 && Number(p.swayDegrees) <= 10)) salah.push('swayDegrees benda lemas harus 5..10');
  }
  if (salah.length) throw new Error(`Properti "${kunci}": ${salah.join('; ')}`);
}
for (const [kunci, p] of Object.entries(PROP_REGISTRY)) periksa(kunci, p);

/** Ambil data benda sekaligus memastikan grip dan tangannya boleh. @param {string} propId @param {GripType} grip @param {'L' | 'R'} side */
export function spek(propId, grip, side) {
  const p = PROP_REGISTRY[propId];
  if (!p) throw new Error(`Properti "${propId}" belum didaftarkan di properti.js`);
  if (!p.allowedGrips.includes(grip)) throw new Error(`Grip "${grip}" salah untuk "${propId}" (${p.physics}); yang boleh: ${p.allowedGrips.join(', ')}`);
  const at = p.anchor[side];
  if (!at) throw new Error(`"${propId}" belum punya anchor untuk tangan ${side}`);
  return { ...p, at };
}
/**
 * Ayunan bandul benda lemas, dalam radian: menyusul gerak lengan 3 frame kemudian, lalu mereda.
 * @param {PropSpec} p @param {number} t @param {number[]} gerak detik-detik lengan mulai bergerak @param {number} fase
 */
export function ayunan(p, t, gerak = [], fase = 0) {
  if (!p.swayDegrees) return 0;
  const maks = p.swayDegrees * Math.PI / 180; let a = 0.2 * maks * Math.sin(t * 2.1 + fase);
  for (const g of gerak) { const u = t - g - 0.1; if (u > 0) a += 0.85 * maks * Math.exp(-1.5 * u) * Math.sin(6.2 * u + 0.25 * fase); }
  return Math.max(-maks, Math.min(maks, a));
}
