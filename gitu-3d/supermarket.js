// Episode "Kok susu di supermarket sering ada di paling belakang?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { kamar } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['susu', 'gitu', 1.0, 'Aku cuma mau|*beli susu!*', { baca: 'Bingung lihat troli sendiri', blok: 1 }],
  ['penuh', 'tara', 0.5, 'Itu trolinya *penuh.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['belakang', 'gitu', 0.9, 'Susu sering ditaruh|di *paling belakang.*', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['lewat', 'gitu', 0.6, 'Jadi kita *lewatin* rak|yang lain dulu.', { baca: 'Pelan, mulai curiga' }],
  ['jauh', 'gitu', 0.7, 'Di satu penelitian, makin jauh|jalannya, *makin banyak belanjanya.*', { baca: 'Takjub' }],
  ['meter', 'gitu', 0.6, 'Tiap nambah 17 meter,|nambah sekitar *satu dolar.*', { say: 'Tiap nambah tujuh belas meter, nambah sekitar satu dolar.', baca: 'Angka dibaca jelas' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['gudang', 'gitu', 0.5, 'Alasannya bisa juga sederhana:|kulkasnya *diisi dari gudang.*', { baca: 'Membuka rahasia' }],
  ['daftar', 'gitu', 0.8, 'Biar aman,|bawa *daftar belanja!*', { baca: 'Memberi tips, ceria' }],
  ['mana', 'gitu', 1.3, 'Eh, *susunya mana?*', { tag: 'surprised', baca: 'Panik cari-cari', blok: 4 }],
  ['lupa', 'tara', 0.6, '*Kelupaan.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  susu: [0.00, 1.47], penuh: [32.47, 33.81], kaget: [1.80, 2.07], kokgitu: [35.83, 37.19], belakang: [3.81, 6.23],
  lewat: [6.86, 8.67], jauh: [9.13, 13.23], meter: [14.01, 17.02], tahu: [17.42, 18.58], gudang: [19.53, 23.52],
  daftar: [24.64, 26.39], mana: [27.02, 28.23], lupa: [34.78, 35.63], tawa: [28.56, 29.68], hal: [37.59, 39.15],
};
const WARNA = [RED, '#F7C65B', '#4DA3D9', '#7CBF5B', '#C96FB5', ORANGE, TEAL];
const kotakSusu = (parent, x, y, z, k = 1) => { const o = new THREE.Group(); box(o, '#FFFFFF', 0, 0.5, 0, 0.62, 1.0, 0.55, 0.04); box(o, '#4DA3D9', 0, 0.36, 0, 0.64, 0.36, 0.57, 0.04, 0.002); const a = new THREE.Shape(); a.moveTo(-0.28, 0); a.lineTo(0.28, 0); a.lineTo(0, 0.3); a.closePath(); mesh(new THREE.ExtrudeGeometry(a, { depth: 0.56, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), toon('#FFFFFF'), o, V(0, 1.0, -0.28)); box(o, '#4DA3D9', 0, 1.36, 0, 0.1, 0.2, 0.6, 0.03); o.position.set(x, y, z); o.scale.setScalar(k); parent.add(o); return o; };
/** Barang belanja: kotak, kaleng, botol, atau buah, tergantung nomor. */
function barang(parent, i, x, y, z, k = 1) { const o = new THREE.Group(), c = WARNA[i % 7]; if (i % 4 === 0) { box(o, c, 0, 0.55, 0, 0.75, 1.1, 0.4, 0.05); box(o, '#FFFFFF', 0, 0.6, 0.2, 0.5, 0.4, 0.03, 0.02, 0); } else if (i % 4 === 1) { lathe(o, c, [[0, 0], [0.3, 0], [0.32, 0.05], [0.32, 0.75], [0.3, 0.8], [0, 0.8]]); lathe(o, '#FFFFFF', [[0.325, 0.25], [0.33, 0.25], [0.33, 0.55], [0.325, 0.55]], 0); } else if (i % 4 === 2) lathe(o, c, [[0, 0], [0.26, 0], [0.28, 0.7], [0.11, 0.98], [0.11, 1.15], [0.14, 1.16], [0.14, 1.28], [0, 1.28]]); else { box(o, c, 0, 0.4, 0, 0.95, 0.8, 0.35, 0.16); box(o, '#FFFFFF', 0, 0.4, 0.17, 0.5, 0.35, 0.04, 0.05, 0); } o.position.set(x, y, z); o.scale.setScalar(k); parent.add(o); return o; }
/** Lorong toko: rak penuh barang dan papan nama. */
function buildToko() { const s = kamar({ wall: '#D7E8E4', floor: '#E3D9C8' }); for (const cx of [-4.6, 4.6]) { box(s, '#FFFFFF', cx, 3.6, -3.75, 8.4, 7.2, 0.3, 0.05); for (let r = 0; r < 4; r++) { box(s, '#F4F8FA', cx, 0.35 + r * 1.85, -3.0, 8.4, 0.16, 1.5, 0.03); box(s, r % 2 ? TEAL : ORANGE, cx, 0.35 + r * 1.85, -2.22, 8.4, 0.24, 0.06, 0.02); for (let i = 0; i < 9; i++) barang(s, (i >> 1) + r * 2 + (cx > 0 ? 1 : 0), cx - 3.7 + i * 0.93, 0.43 + r * 1.85, -2.75, 1.05); } } const l = label(s, 'SUPERMARKET', 6.2, TEAL, '#FFFFFF', 1.15); l.position.set(0, 9.1, -3.4); return s; }
/** Troli kawat sepanjang sumbu x, pegangan di kiri (x = -1.9, y = 3.55). */
function troli() {
  const o = new THREE.Group(), c = '#9AA7AC', L = (y) => mix(1.15, 1.55, (y - 1.5) / 1.6), D = (y) => mix(0.72, 0.95, (y - 1.5) / 1.6), r = 0.035;
  for (const y of [1.5, 2.03, 2.56, 3.1]) { const a = L(y), b = D(y), R = y > 3 ? 0.06 : r; for (const q of [-1, 1]) { rod(o, c, [-a, y, q * b], [a, y, q * b], R, R, 0.003); rod(o, c, [q * a, y, -b], [q * a, y, b], R, R, 0.003); } }
  for (let i = 0; i <= 8; i++) for (const q of [-1, 1]) { const u = i / 4 - 1; rod(o, c, [u * L(1.5), 1.5, q * D(1.5)], [u * L(3.1), 3.1, q * D(3.1)], r, r, 0.003); }
  for (let i = 0; i <= 4; i++) for (const q of [-1, 1]) { const u = i / 2 - 1; rod(o, c, [q * L(1.5), 1.5, u * D(1.5)], [q * L(3.1), 3.1, u * D(3.1)], r, r, 0.003); } box(o, '#C9D3D2', 0, 1.5, 0, 2.3, 0.06, 1.44, 0.02);
  for (const q of [-1, 1]) { rod(o, '#6B7A80', [-1.5, 3.1, q * 0.95], [-1.95, 3.5, q * 0.95], 0.06); rod(o, '#6B7A80', [-1.3, 0.55, q * 0.75], [-1.12, 1.5, q * 0.72], 0.07); rod(o, '#6B7A80', [-1.35, 0.5, q * 0.75], [1.2, 0.5, q * 0.62], 0.07); rod(o, '#6B7A80', [1.2, 0.5, q * 0.62], [1.1, 1.5, q * 0.7], 0.07); for (const x of [-1.3, 1.15]) { const w = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 24).rotateX(Math.PI / 2), toon('#2D292E'), o, V(x, 0.24, q * 0.68)); w.name = 'roda'; } } rod(o, RED, [-1.95, 3.5, -1.0], [-1.95, 3.5, 1.0], 0.1); return o;
}
const RUTE = [[-3.1, 2.3], [-3.1, 0.9], [-0.95, 0.9], [-0.95, -0.55], [1.25, -0.55], [1.25, 0.9], [3.2, 0.9], [3.2, -1.7], [0.6, -1.7]];
const PANJANG = RUTE.slice(1).map((p, i) => Math.hypot(p[0] - RUTE[i][0], p[1] - RUTE[i][1])), TOTAL = PANJANG.reduce((a, b) => a + b);
const titik = (k) => { let d = k * TOTAL, i = 0; while (i < PANJANG.length - 1 && d > PANJANG[i]) d -= PANJANG[i++]; const u = clamp(d / PANJANG[i]); return [mix(RUTE[i][0], RUTE[i + 1][0], u), mix(RUTE[i][1], RUTE[i + 1][1], u)]; };
/** Denah toko tiga dimensi, dilihat dari atas agak miring. Pintu di depan kiri, kulkas susu di belakang. */
function denah() {
  const o = new THREE.Group(); box(o, '#FFF6E2', 0, -0.12, 0, 8.4, 0.24, 5.6, 0.06); box(o, '#A9C4C0', 0, 0.35, -2.75, 8.4, 0.8, 0.16, 0.03); for (const q of [-1, 1]) box(o, '#A9C4C0', q * 4.15, 0.35, 0, 0.16, 0.8, 5.6, 0.03); box(o, '#A9C4C0', 0.85, 0.35, 2.75, 6.6, 0.8, 0.16, 0.03); box(o, GREEN, -3.1, 0.02, 2.75, 1.1, 0.06, 0.3, 0.02);
  for (const [x, z, w, d, n] of [[-2.05, -0.5, 0.75, 2.1, 0], [0.15, 0.85, 0.75, 1.9, 2], [2.2, -0.45, 0.75, 1.6, 4]]) { box(o, '#FFFFFF', x, 0.4, z, w, 0.8, d, 0.05); for (let i = 0; i < 5; i++) for (const q of [-1, 1]) box(o, WARNA[(i + n) % 7], x + q * 0.2, 0.95, z + (i / 4 - 0.5) * (d - 0.4), 0.28, 0.32, 0.26, 0.04, 0.003); }
  box(o, '#4DA3D9', -0.3, 0.6, -2.35, 1.5, 1.2, 0.6, 0.06); const susu = kotakSusu(o, -0.3, 1.2, -2.3, 0.75), jejak = Array.from({ length: 26 }, (_, i) => { const [x, z] = titik((i + 1) / 27); return ball(o, ORANGE, x, 0.08, z, 0.09, 0.05, 0.09, 0.002); }), aku = new THREE.Group(); o.add(aku); lathe(aku, TEAL, [[0, 0], [0.26, 0], [0.2, 0.42], [0, 0.46]]); ball(aku, '#F7BE92', 0, 0.66, 0, 0.27); mesh(new THREE.SphereGeometry(0.29, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), toon('#231F24'), aku, V(0, 0.69, 0)); const isi = Array.from({ length: 5 }, (_, i) => barang(o, i, 0, 0, 0, 0.5)); o.userData = { susu, jejak, aku, isi }; return floating(o);
}
/** Kulkas dibelah: kiri gudang, kanan toko. Kotak susu meluncur di rak miring. */
function buildGudang() { const s = buildPanggung('#D9C7A8'), g = new THREE.Group(), susu = []; s.add(g); g.position.set(0, 6.0, 0); box(g, '#C9D3D2', 0, -0.15, 0, 8.6, 0.3, 1.8, 0.05); box(g, '#5B8FB0', 0, 2.1, -0.85, 5.2, 4.2, 0.12, 0.04); box(g, '#FFFFFF', 0, 4.25, 0, 5.4, 0.25, 1.8, 0.05); for (let r = 0; r < 2; r++) { const rak = box(g, '#E4F4F8', 0, 0.55 + r * 1.95, 0, 5.2, 0.1, 1.3, 0.03); rak.rotation.z = -0.09; for (let i = 0; i < 5; i++) susu.push(Object.assign(kotakSusu(g, 0, 0, 0, 0.95), { userData: { r, i } })); } for (const [n, x, c] of [['GUDANG', -3.3, '#8F5A2E'], ['TOKO', 3.3, TEAL]]) { const l = label(g, n, 1.9, c, '#FFFFFF', 0.62); l.position.set(x, 3.6, 0.4); } s.userData = { g, susu }; floating(g); return s; }
const daftar = () => floating(board(new THREE.Group(), 3.5, 3.9, 900, (c, w, h, { k = 0 }) => { c.fillStyle = '#FFFDF6'; c.fillRect(0, 0, w, h); c.fillStyle = ORANGE; c.fillRect(0, 0, w, 190); text(c, 'BELANJA', w / 2, 100, 120, '#FFFFFF'); c.strokeStyle = INK; c.lineWidth = 14; c.strokeRect(110, 380, 130, 130); text(c, 'SUSU', 300, 450, 150, INK, 'left'); if (k > 0) { c.strokeStyle = GREEN; c.lineWidth = 34; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(125, 440); if (k > 0.3) c.lineTo(175, 495); if (k > 0.6) c.lineTo(275, 345); c.stroke(); } text(c, 'udah, itu aja', w / 2, 750, 84, '#8A8496'); }, { frame: '#8F5A2E' }));

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/supermarket.wav', cut: CUT,
  beeps: (S, E) => [...every(0.1, 0.16, 5).map((t) => [t, 1900, 0.03]), [0.85, 160, 0.1], ...every(S.lewat + 0.3, 0.42, 5).map((t, i) => [t, 620 + 90 * i, 0.07]), [S.meter + 0.9, 500, 0.1], [E.meter - 0.4, 1500, 0.06], [E.meter - 0.33, 1900, 0.14], ...every(S.gudang + 0.9, 0.55, 4).map((t) => [t, 200, 0.06]), [S.daftar + 1.1, 1320, 0.09], [S.daftar + 1.2, 1760, 0.14], ...every(S.mana - 0.7, 0.25, 4).map((t) => [t, 230, 0.05])],
  build({ S, E, DURATION, actor, add, press }) {
    const TO_STUDIO = S.belakang - 0.4, TO_JAUH = S.jauh - 0.35, TO_GUDANG = S.gudang - 0.35, TO_DAFTAR = S.daftar - 0.35, TO_END = S.mana - 1.0;
    const toko = add(buildToko()), studio = add(buildPanggung('#E7D3B4')), gudang = add(buildGudang()), tr = add(new THREE.Group()), cart = troli(), peta = denah(), list = daftar(); add(cart); tr.add(cart); studio.add(peta, list);
    Array.from({ length: 15 }, (_, i) => { const lap = Math.floor(i / 6), o = barang(tr, i, -0.95 + (i % 6 % 3) * 0.95 + 0.12 * lap, 1.55 + lap * 0.72, i % 6 < 3 ? -0.36 : 0.36, 0.98); o.rotation.set(0, rand(i) * 1.2 - 0.6, 0.3 * (rand(i, 2) - 0.5)); }); add(tr);
    const papan = ['+17 m', '+1 dolar'].map((n, i) => { const l = floating(label(new THREE.Group(), n, 3.6, i ? GREEN : TEAL, '#FFFFFF', 1.5)); studio.add(l); return l; }), jalan = new THREE.Group(), jejak = []; studio.add(jalan); for (let i = 0; i < 8; i++) { const f = new THREE.Group(); ball(f, INK, 0, 0, 0, 0.17, 0.1, 0.09, 0); ball(f, INK, -0.26, 0, 0, 0.1, 0.085, 0.09, 0); jalan.add(f); f.position.set(-3.6 + i * 1.0, i % 2 ? 0.2 : -0.2, 0); jejak.push(f); } floating(jalan);
    const DORONG = { hands: { left: [0.85, 3.35, 1.3], right: [-0.55, 3.35, 1.3] }, poles: { left: [1, -0.4, 0], right: [-1, -0.4, 0] }, head: [0.05, 0.05, 0] };
    const intro = {
      gitu: actor('gitu', { at: [-4.6, 0.75, 1.15], walks: [[0.05, 0.85, -2.35, 0.75, 1.15]], start: DORONG, turns: [[S.susu - 0.1, 0.5, 9], [S.kaget - 0.05, 0.15, 13]], moves: [[S.susu + 0.1, P.angkat, 11, 0.7], [S.penuh, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'happy'], [0.9, 'confused'], [S.penuh + 0.6, 'surprised']], blinks: [1.6, 3.2] }),
      tara: actor('tara', { at: [2.75, 0.0, -0.3], phase: 0.8, looks: [[S.penuh - 0.3, [0.16, -0.1, 0]], [S.kaget, [0, -0.2, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.belakang, P.atas, 12, 0.7], [S.lewat, P.angkat, 12, 0.7], [S.jauh, P.kiri, 12, 0.7], [S.meter, P.angkat, 12, 0.7], [E.meter - 0.4, P.sorak, 13, 0.65], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.gudang, P.atas, 12, 0.7], [S.daftar, P.sorak, 13, 0.65], [S.daftar + 1.2, P.angkat, 12, 0.7]], exprs: [[0, 'curious'], [S.lewat, 'confused'], [S.jauh, 'surprised'], [E.meter - 0.4, 'panic'], [S.tahu - 0.1, 'curious'], [S.gudang + 1.5, 'happy'], [S.daftar, 'eureka'], [S.daftar + 1.2, 'happy']], blinks: every(S.belakang + 0.9, 2.6, 10) });
    const RABA = { hands: { left: [1.0, 3.35, 1.35], right: [0.15, 3.45, 1.6] }, poles: { left: [1, -0.4, 0], right: [-1, 0.2, 0] }, head: [0.28, 0.1, 0] };
    const outro = {
      gitu: actor('gitu', { at: [-2.35, 0.75, 0.75], start: RABA, turns: [[S.mana - 0.05, 0.3, 11], [S.tawa, 0.2, 9]], moves: [[S.mana - 0.65, { ...RABA, hands: { left: [0.75, 3.55, 1.5], right: [-0.3, 3.35, 1.4] } }, 13, 0.8], [S.mana - 0.35, RABA, 13, 0.8], [S.mana, 'kaget', 14, 0.62], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'curious'], [S.mana - 0.05, 'panic'], [S.lupa + 0.4, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [2.75, 0.0, -0.3], phase: 0.8, looks: [[S.lupa - 0.2, [0.05, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const WALL = new THREE.Color('#D7E8E4'), KREM = new THREE.Color('#F6E6CC'), kosong = () => { peta.visible = list.visible = jalan.visible = false; papan.forEach((p) => { p.visible = false; }); };
    const kereta = (x) => { tr.visible = true; tr.position.set(x, 0, 1.35); cart.children.forEach((m) => { if (m.name === 'roda') m.rotation.z = -x / 0.24; }); };
    return {
      cues: { TO_STUDIO, TO_JAUH, TO_GUDANG, TO_DAFTAR, TO_END },
      scenes: [
        { from: 0, set: toko, bg: WALL, cast: intro, update(t) { kereta(mix(-2.05, 0.2, smooth(0.05, 0.85, t))); }, after(t) { const k = 1 - smooth(S.susu + 0.05, S.susu + 0.2, t); if (k > 0) for (const [sd, z] of [['L', 0.55], ['R', -0.35]]) press('gitu', sd, V(tr.position.x - 1.95, 3.6, 1.35 + (sd === 'L' ? -0.4 : 0.5)), { bentuk: 'cekung', telapak: [0.35, -1, 0], jari: [1, 0.1, 0], k }); } },
        { from: TO_STUDIO, set: studio, bg: KREM, cast: { gitu: jelas }, update(t) { tr.visible = false; kosong(); const { susu, jejak: j, aku, isi } = peta.userData; place(peta, 0.92 * pop(TO_STUDIO + 0.05, t)); peta.position.set(0, 7.8, 0); peta.rotation.set(0.95, 0, 0); const k = smooth(S.lewat - 0.1, E.lewat + 0.35, t), [x, z] = titik(k); aku.position.set(x, 0.02 + 0.08 * Math.abs(Math.sin(k * 40)), z); j.forEach((d, i) => { d.visible = k > (i + 1) / 27; }); susu.position.y = 1.2 + (t > S.belakang + 1 ? 0.18 * Math.abs(Math.sin((t - S.belakang - 1) * 5)) : 0); isi.forEach((b, i) => { const a = 0.14 + i * 0.17, u = clamp((k - a) / 0.08), [bx, bz] = titik(Math.max(a, k)); b.visible = u > 0; b.scale.setScalar(0.5 * pop(0, u * 0.3, 0.3)); b.position.set(bx + 0.42 * Math.cos(i * 1.26 + 0.5), 0.75 + 0.1 * i, bz + 0.1); }); } },
        { from: TO_JAUH, set: studio, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { tr.visible = false; kosong(); const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t), u = smooth(S.jauh + 0.2, S.meter + 0.6, t); jalan.visible = true; jalan.position.y = 9.6 + up; jejak.forEach((f, i) => { const s = pop(S.jauh + 0.25 + i * 0.32, t, 0.25); f.visible = s > 0.01; f.scale.setScalar(Math.max(0.01, 1.5 * s)); }); place(papan[0], pop(S.meter + 0.1, t)); papan[0].position.set(-2.2, 7.4 + up, 0); place(papan[1], pop(E.meter - 0.45, t)); papan[1].position.set(2.2, 7.4 + up, 0); } },
        { from: TO_GUDANG, set: gudang, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { tr.visible = false; const { g, susu } = gudang.userData; g.scale.setScalar(pop(TO_GUDANG + 0.05, t)); const u = Math.max(0, t - S.gudang - 0.8) / 0.55, n = Math.min(3, Math.floor(u)), geser = Math.min(3, n + smooth(0, 0.75, u - n)); susu.forEach((o) => { const { r, i } = o.userData, x = -4.35 + (i + geser) * 0.92 + (r ? 0.3 : 0); o.visible = x < 2.35 || i + geser < 7; const xx = Math.min(x, 2.2 + (x > 2.2 ? (x - 2.2) : 0)); o.position.set(xx, 0.62 + r * 1.95 - 0.09 * clamp(xx, -2.6, 2.6), 0); o.rotation.z = Math.abs(xx) < 2.6 ? -0.09 : 0; }); } },
        { from: TO_DAFTAR, set: studio, wipe: false, bg: KREM, cast: { gitu: jelas }, update(t) { tr.visible = false; kosong(); place(list, pop(TO_DAFTAR + 0.05, t)); list.position.set(0, 8.25, 0); list.rotation.z = 0.03 * Math.sin(t * 2); list.userData.draw({ k: Math.round(10 * clamp((t - S.daftar - 1.0) / 0.3)) / 10 }); } },
        { from: TO_END, set: toko, bg: WALL, cast: outro, update() { kereta(0.2); } },
      ],
      shots: [['potong', 0], [0, -0.3, 5.2, 14.8], [0.9, -0.2, 5.0, 14], [S.susu + 0.6, 0, 5.8, 16], [E.penuh, 0.1, 5.8, 15.6], [S.kaget + 0.35, -2.35, 5.3, 9], [TO_STUDIO, -2.35, 5.4, 8.2],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.6], [S.lewat, 0, 6.5, 18.2], [TO_JAUH, 0, 6.5, 17.4], ['potong', TO_JAUH], [TO_JAUH, 0, 6.5, 18.6], [S.tahu - 0.15, 0, 6.5, 17.8], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_GUDANG, 0, 4.0, 8.0], ['potong', TO_GUDANG], [TO_GUDANG, 0, 6.5, 19], [TO_DAFTAR, 0, 6.5, 18], ['potong', TO_DAFTAR], [TO_DAFTAR, 0, 6.5, 18.6], [TO_END, 0, 6.5, 17.6],
        ['potong', TO_END], [TO_END, -0.5, 5.0, 13.4], [S.mana + 0.4, 0, 5.7, 15.6], [S.tawa, 0.1, 5.8, 15.8], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('PALING BELAKANG', W / 2, 1610, 100, show(S.belakang + 1.3, S.lewat, t), RED); stamp('LEWAT SINI DULU', W / 2, 1610, 102, show(S.lewat + 1.1, TO_JAUH, t), ORANGE); stamp('+17 M = +1 DOLAR', W / 2, 1610, 96, show(E.meter - 0.35, S.tahu - 0.2, t), GREEN); stamp('DARI GUDANG', W / 2, 1610, 116, show(S.gudang + 1.7, TO_DAFTAR, t), '#8F5A2E'); stamp('CATAT!', W / 2, 1610, 150, show(S.daftar + 0.4, TO_END - 0.1, t), TEAL);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_JAUH ? 'Nggak semua toko begini. Denah cuma contoh' : t < TO_GUDANG ? 'Hui dkk., Journal of Marketing 2013' : 'Dugaan umum, dibahas Mental Floss'], W / 2, 1765, t > S.tahu - 0.1 && t < S.gudang - 0.3 ? 0 : 1);
      },
    };
  },
});
