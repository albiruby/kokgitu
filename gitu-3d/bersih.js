// Episode "Kok kabin pesawat bisa cepat rapi lagi?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildKabin, orang } from './sarana.js';
import { barisKartu } from './ikon.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp, LINE } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['rapi', 'gitu', 1.7, 'Kok kabinnya *rapi lagi?*|Padahal tadi berantakan!', { tag: 'surprised', baca: 'Kaget', blok: 1 }],
  ['ngebut', 'tara', 0.5, 'Ada yang *ngebut.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['tim', 'gitu', 0.9, 'Itu kerjaan *tim|kebersihan kabin!*', { baca: 'Mulai menjelaskan, kagum', blok: 2 }],
  ['jam', 'gitu', 0.6, 'Begitu penumpang turun,|*jam mulai jalan.*', { baca: 'Tegang' }],
  ['tugas', 'gitu', 0.6, 'Sampah diangkat, sabuk dirapikan,|*toilet dibersihin.*', { baca: 'Berurutan, cepat' }],
  ['menit', 'gitu', 0.6, 'Di pesawat kecil, waktunya|cuma sekitar *15 sampai 25 menit.*', { say: 'Di pesawat kecil, waktunya cuma sekitar lima belas sampai dua puluh lima menit.', baca: 'Angka dibaca jelas' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['delapan', 'gitu', 0.5, 'Kadang mereka cuma|dikasih *8 menit!*', { say: 'Kadang mereka cuma dikasih delapan menit!', tag: 'surprised', baca: 'Heboh' }],
  ['meja', 'gitu', 0.7, 'Makanya, meja lipatnya|*belum tentu dilap.*', { baca: 'Jijik' }],
  ['bawa', 'gitu', 1.2, 'Sampahku aku|*bawa sendiri!*', { baca: 'Bangga', blok: 4 }],
  ['akhirnya', 'tara', 0.6, '*Akhirnya.*', { baca: 'Datar, lega' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  rapi: [0.52, 3.41], ngebut: [35.40, 36.18], kaget: [4.07, 4.42], kokgitu: [37.8, 39.16], tim: [5.96, 8.30],
  jam: [9.28, 11.66], tugas: [12.11, 15.55], menit: [16.36, 20.23], tahu: [21.10, 22.28], delapan: [23.09, 24.90],
  meja: [25.75, 28.22], bawa: [29.06, 30.84], akhirnya: [36.94, 37.60], tawa: [31.27, 31.51], hal: [39.56, 41.12],
};
/** Kantong sampah plastik: diikat di atas, menggembung di bawah. Titik nol di ujung ikatan. */
function kantong(warna = '#4A4750', s = 1) {
  const o = new THREE.Group(), g = new THREE.SphereGeometry(1, 40, 28), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), a = Math.atan2(v.z, v.x), h = (1 - v.y) / 2, r = 0.09 + 0.5 * Math.pow(Math.sin(Math.PI * Math.min(0.93, 0.08 + h * 0.86)), 0.8) * Math.pow(h, 0.55), lipat = 1 + 0.07 * Math.sin(a * 5 + h * 4) * (1 - h * 0.5) + 0.04 * Math.sin(a * 9 - h * 6), k = v.y > 0.995 || v.y < -0.995 ? 0 : 1; p.setXYZ(i, k * r * lipat * Math.cos(a), -0.24 - 1.3 * h, k * r * 0.85 * lipat * Math.sin(a)); }
  g.computeVertexNormals(); mesh(g, toon(warna, LINE), o); lathe(o, RED, [[0, -0.3], [0.13, -0.3], [0.13, -0.2], [0, -0.2]], 0.003);
  const kuncup = new THREE.Shape(); kuncup.moveTo(-0.07, -0.24); kuncup.quadraticCurveTo(-0.24, -0.1, -0.2, 0.03); kuncup.quadraticCurveTo(-0.1, -0.03, 0, 0.02); kuncup.quadraticCurveTo(0.1, -0.03, 0.2, 0.03); kuncup.quadraticCurveTo(0.24, -0.1, 0.07, -0.24); mesh(new THREE.ExtrudeGeometry(kuncup, { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.02, curveSegments: 16 }), toon(warna, LINE), o, V(0, 0, -0.025));
  const luar = new THREE.Group(); o.scale.setScalar(s); luar.add(o); return luar;
}
/** Kursi kabin menghadap penonton; sabuk punya dua keadaan: terjuntai dan tersilang rapi. */
function kursiKabin() {
  const o = new THREE.Group(), K = '#3F6FA8', G = '#8A93A3'; for (const x of [-0.75, 0.75]) rod(o, G, [x, 0, 0], [x * 0.9, 1.35, -0.1], 0.09);
  box(o, K, 0, 1.6, 0.25, 1.85, 0.5, 1.7, 0.2); box(o, K, 0, 3.25, -0.6, 1.8, 3.1, 0.5, 0.22); box(o, '#5686BF', 0, 2.95, -0.3, 1.3, 1.9, 0.12, 0.06); box(o, '#FFFFFF', 0, 4.35, -0.31, 1.45, 0.75, 0.14, 0.06); for (const x of [-1.05, 1.05]) { box(o, G, x, 2.5, 0.1, 0.24, 0.22, 1.5, 0.1); rod(o, G, [x, 1.5, -0.4], [x, 2.45, -0.4], 0.08); }
  const rapi = new THREE.Group(), lepas = new THREE.Group(); o.add(rapi, lepas); rod(rapi, INK, [-0.85, 1.92, 0.2], [0.1, 1.94, 0.75], 0.07); rod(rapi, INK, [0.85, 1.92, 0.2], [-0.1, 1.94, 0.75], 0.07); box(rapi, '#C9D3D2', 0, 1.97, 0.72, 0.42, 0.12, 0.3, 0.05);
  const juntai = new THREE.CatmullRomCurve3([V(0.8, 1.9, 0.3), V(0.6, 1.98, 0.95), V(0.52, 1.6, 1.22), V(0.55, 0.85, 1.25)]); mesh(new THREE.TubeGeometry(juntai, 20, 0.07, 10), toon(INK, 0.003), lepas); box(lepas, '#C9D3D2', 0.55, 0.75, 1.25, 0.32, 0.36, 0.1, 0.04); rod(lepas, INK, [-0.85, 1.92, 0.2], [-0.35, 1.94, 0.5], 0.07);
  o.userData.rapi = (b) => { rapi.visible = b; lepas.visible = !b; }; return o;
}
const gelas = () => { const o = new THREE.Group(); lathe(o, '#FFFFFF', [[0, 0], [0.16, 0], [0.22, 0.5], [0.19, 0.5], [0.14, 0.04], [0, 0.04]]); lathe(o, ORANGE, [[0.187, 0.17], [0.21, 0.34], [0.2, 0.34], [0.18, 0.17]], 0); return o; };
const remas = (w) => { const g = new THREE.IcosahedronGeometry(0.26, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)); v.multiplyScalar(1 + 0.16 * Math.sin(v.x * 23 + v.y * 17) * Math.sin(v.z * 19 + v.y * 11)); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); const o = new THREE.Group(); mesh(g, toon(w, LINE), o); return o; };
const bungkus = (w) => { const o = new THREE.Group(); box(o, w, 0, 0, 0, 0.6, 0.42, 0.14, 0.06); for (const x of [-0.36, 0.36]) box(o, w, x, 0, 0, 0.12, 0.46, 0.05, 0.02); box(o, '#FFFFFF', 0, 0, 0.07, 0.34, 0.16, 0.02, 0.01, 0); return o; };
/** Pesawat dari samping, hidung ke kiri, dengan pintu depan dan tangga. */
function pesawat() {
  const o = new THREE.Group(), badan = lathe(o, '#FFFFFF', [[0, -3.6], [0.12, -3.55], [0.34, -3.1], [0.62, -2.2], [0.78, -1.2], [0.8, 0], [0.8, 1.9], [0.72, 2.6], [0.45, 3.2], [0.12, 3.5], [0, 3.52]]); badan.rotation.z = Math.PI / 2; badan.rotation.y = 0;
  const sirip = new THREE.Shape(); sirip.moveTo(2.0, 0.6); sirip.lineTo(2.75, 2.2); sirip.quadraticCurveTo(2.85, 2.35, 3.05, 2.35); sirip.lineTo(3.4, 2.35); sirip.lineTo(3.3, 0.3); sirip.closePath(); mesh(new THREE.ExtrudeGeometry(sirip, { depth: 0.1, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 }), toon(ORANGE), o, V(0, 0, -0.05));
  for (let i = 0; i < 9; i++) if (i !== 4) box(o, '#7FC4E6', -1.55 + i * 0.44, 0.24, 0.755, 0.22, 0.3, 0.06, 0.03, 0.002); box(o, TEAL, 0.3, -0.12, 0.765, 5.0, 0.13, 0.08, 0.03, 0);
  const kaca = box(o, '#4A6A80', -2.62, 0.3, 0.42, 0.5, 0.24, 0.2, 0.06, 0.002); kaca.rotation.set(0, -0.5, 0.18); box(o, '#4A4750', -2.02, 0.02, 0.69, 0.46, 0.92, 0.1, 0.05, 0.003);
  const sayap = new THREE.Shape(); sayap.moveTo(-0.6, 0); sayap.lineTo(0.75, -0.9); sayap.lineTo(1.25, -0.9); sayap.lineTo(0.85, 0); sayap.closePath(); mesh(new THREE.ExtrudeGeometry(sayap, { depth: 0.12, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 }), toon('#DDE3EA'), o, V(0.1, -0.3, 0.85)); const mesin = lathe(o, '#C9D3DE', [[0, -0.5], [0.24, -0.5], [0.32, -0.38], [0.32, 0.2], [0.2, 0.5], [0, 0.5]]); mesin.rotation.z = -Math.PI / 2; mesin.position.set(0.1, -0.72, 1.05);
  for (const x of [-2.2, 0.9]) { rod(o, '#8A93A3', [x, -0.6, 0.1], [x, -1.15, 0.1], 0.06); const r = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.2, 28).rotateX(Math.PI / 2), toon('#2D292E'), o, V(x, -1.2, 0.2)); ball(o, '#C9D3D2', r.position.x, -1.2, 0.31, 0.08, undefined, 0.03, 0); }
  for (let i = 0; i < 6; i++) box(o, '#F7C65B', -2.12 - i * 0.24, -0.52 - i * 0.17, 1.1, 0.3, 0.1, 0.75, 0.02); rod(o, '#8A93A3', [-2.0, 0.05, 1.45], [-3.4, -0.9, 1.45], 0.035); return o;
}
/** Jarum henti: juring oranye dari menit a sampai b, jarum di menit m (satu putaran = 60 menit). */
const stopwatch = () => { const o = new THREE.Group(); mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.35, 64).rotateX(Math.PI / 2), toon('#C9D3D2'), o); box(o, '#C9D3D2', 0, 1.72, 0, 0.42, 0.42, 0.3, 0.08); box(o, RED, 0, 1.98, 0, 0.62, 0.24, 0.4, 0.09); const k = box(o, '#C9D3D2', 1.2, 1.25, 0, 0.36, 0.3, 0.28, 0.07); k.rotation.z = -0.78;
  const cv = document.createElement('canvas'); cv.width = cv.height = 720; const c = cv.getContext('2d'), map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; mesh(new THREE.CircleGeometry(1.38, 64), new THREE.MeshBasicMaterial({ map }), o, V(0, 0, 0.18)); const jarum = new THREE.Group(); o.add(jarum); jarum.position.z = 0.24; rod(jarum, INK, [0, -0.2, 0], [0, 1.0, 0], 0.05, 0.025, 0); ball(o, RED, 0, 0, 0.27, 0.12, undefined, 0.05, 0.002); let last;
  o.userData.atur = (m, a = 0, b = 0) => { jarum.rotation.z = -m / 60 * Math.PI * 2; const key = `${Math.round(a * 4)}|${Math.round(b * 4)}`; if (key === last) return; last = key; const q = (x) => x / 60 * Math.PI * 2 - Math.PI / 2; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 720, 720); if (b > a) { c.fillStyle = '#FFB37A'; c.beginPath(); c.moveTo(360, 360); c.arc(360, 360, 345, q(a), q(b)); c.closePath(); c.fill(); } c.lineCap = 'round'; c.strokeStyle = INK; for (let i = 0; i < 12; i++) { const r = q(i * 5); c.lineWidth = i % 3 ? 10 : 18; c.beginPath(); c.moveTo(360 + 335 * Math.cos(r), 360 + 335 * Math.sin(r)); c.lineTo(360 + (i % 3 ? 310 : 290) * Math.cos(r), 360 + (i % 3 ? 310 : 290) * Math.sin(r)); c.stroke(); } for (const n of [15, 30, 45, 60]) { const r = q(n); text(c, String(n), 360 + 228 * Math.cos(r), 360 + 228 * Math.sin(r) + 6, 84); } map.needsUpdate = true; }; o.userData.atur(0); return floating(o); };
/** Punggung kursi dengan meja lipat terbuka dan noda gelas. */
function mejaLipat() { const o = new THREE.Group(); box(o, '#3F6FA8', 0, 1.6, -0.7, 3.4, 3.4, 0.5, 0.25); box(o, '#5686BF', 0, 2.55, -0.42, 2.6, 0.9, 0.1, 0.05); box(o, '#2F5686', 0, 0.55, -0.4, 2.7, 0.8, 0.16, 0.06); for (const x of [-1.25, 1.25]) rod(o, '#8A93A3', [x, 1.75, -0.4], [x, 1.42, 1.15], 0.06); const m = new THREE.Group(); m.position.set(0, 1.4, 0.55); m.rotation.x = 0.42; o.add(m); box(m, '#E8ECEF', 0, 0, 0, 3.0, 0.14, 1.75, 0.06); const cincin = mesh(new THREE.TorusGeometry(0.33, 0.035, 8, 40).rotateX(Math.PI / 2).scale(1, 0.3, 1), toon('#B98A5A', 0), m, V(-0.7, 0.08, 0.1)); mesh(new THREE.CircleGeometry(0.16, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#C9A37A' }), m, V(0.2, 0.08, 0.4)); mesh(new THREE.CircleGeometry(0.09, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#C9A37A' }), m, V(0.45, 0.08, 0.2)); for (let i = 0; i < 9; i++) ball(m, '#E0A24E', 0.55 + 0.6 * rand(i), 0.1, -0.5 + 0.9 * rand(i, 2), 0.035 + 0.03 * rand(i, 3), undefined, undefined, 0.002); o.userData = { cincin }; return floating(o); }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/bersih.wav', cut: CUT,
  beeps: (S, E) => [[0.12, 260, 1.3, 1100], ...every(0.3, 0.13, 8).map((t, i) => [t, 700 + 60 * i, 0.05]), [1.5, 1500, 0.2, 1900], [S.jam + 1.3, 1200, 0.1], ...every(S.jam + 1.5, 0.25, 5).map((t) => [t, 900, 0.03]), [S.tugas + 0.1, 700, 0.09], [S.tugas + 1.1, 850, 0.09], [S.tugas + 2.0, 1000, 0.12], ...every(S.menit + 1.0, 0.12, 12).map((t) => [t, 900, 0.03]), ...every(S.delapan + 0.4, 0.09, 9).map((t, i) => [t, 900 + 50 * i, 0.04]), [E.delapan - 0.3, 1500, 0.25, 700], [S.meja + 1.2, 320, 0.3, 200]],
  build({ S, E, DURATION, actor, add, grab, models, scene }) {
    const TO_STUDIO = S.tim - 0.4, TO_JAM = S.jam - 0.35, TO_TUGAS = S.tugas - 0.35, TO_MENIT = S.menit - 0.35, TO_DELAPAN = S.delapan - 0.35, TO_MEJA = S.meja - 0.35, TO_END = S.bawa - 0.95, SELESAI = 1.45;
    const kabin = add(buildKabin()), studio = add(buildPanggung('#CBD8E4')), sak = add(kantong('#4A4750', 1.25)), kresek = add(kantong('#E8F1F5', 0.85)), kursi = [-4.6, -2.3, 0, 2.3, 4.6].map((x) => { const k = kursiKabin(); k.position.set(x, 0, -2.0); kabin.add(k); return k; });
    const kotor = [[remas('#FFFFFF'), -4.4, 2.1, -1.5], [gelas(), -3.45, 2.62, -1.9], [bungkus(RED), -2.5, 3.0, -2.1], [remas('#F7C65B'), -1.9, 2.1, -1.4], [bungkus('#F7C65B'), -1.15, 2.68, -1.9], [remas('#FFFFFF'), 0.2, 4.95, -2.55], [gelas(), 1.15, 2.62, -1.9], [remas('#5CC9C4'), 2.4, 2.1, -1.5], [bungkus(TEAL), 3.45, 2.68, -1.9], [remas('#FFFFFF'), 4.5, 2.1, -1.5]]; kotor.forEach(([o], i) => { kabin.add(o); o.rotation.set(0.3 * Math.sin(i * 3), i, i % 3 === 2 ? 0.5 : 0); });
    const alas = floating(new THREE.Group()), pes = floating(pesawat()), jam = stopwatch(), meja = mejaLipat(), penumpang = [TEAL, RED, '#F7C65B', '#C96FB5'].map((c, i) => orang(c, ['#3A2620', INK, '#6B4A2E', INK][i])), nama = floating(label(new THREE.Group(), 'TIM KEBERSIHAN KABIN', 6.4, TEAL, '#FFFFFF', 0.95)), tanya = floating(label(new THREE.Group(), 'DILAP?', 2.2, '#FFFFFF', RED, 0.9)); box(alas, '#8A93A3', 0, 0, 0, 7.6, 0.28, 1.7, 0.1); const kecil = floating(new THREE.Group()); penumpang.forEach((p) => kecil.add(p)); floating(kecil); studio.add(alas, pes, jam, meja, nama, tanya, kecil);
    const LARI = { hands: { left: [1.35, 3.7, 0.9], right: [-1.35, 3.9, 0.9] }, poles: { left: [0.8, -1, 0], right: [-1, -0.4, 0] }, head: [0.05, 0.3, 0], lean: 0.12 }, JINJING = { hands: { left: [1.05, 2.45, 0.1], right: [-1.25, 4.1, 1.15] }, poles: { left: [1, 0, -0.6], right: [-1, 0.1, 0] }, head: [0, 0, 0.04] };
    const intro = {
      gitu: actor('gitu', { at: [-1.7, 1.7, 0.2], start: { head: [-0.02, 0.35, 0] }, moves: [[0.5, 'kaget', 15, 0.6], [S.rapi, P.angkat, 12, 0.7], [S.rapi + 1.6, P.tunjukR, 12, 0.7], [S.ngebut, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], turns: [[S.kaget - 0.05, 0.05, 13]], exprs: [[0, 'curious'], [0.45, 'surprised'], [S.rapi, 'confused'], [S.ngebut + 0.6, 'surprised']], blinks: [2.4] }),
      tara: actor('tara', { at: [2.0, 1.5, -0.3], phase: 0.8, looks: [[0.1, [0, -0.3, 0]], [0.9, [0, 0.35, 0]], [S.ngebut - 0.2, [0, -0.2, 0]]], blinks: every(1.1, 2.4, 5) }),
      kakak: actor('kakak', { at: [0, -3.4, 1.0], start: LARI, exprs: [[0, 'happy']] }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.tim, P.sorak, 13, 0.65], [S.jam, P.kiri, 12, 0.7], [S.jam + 1.3, P.atas, 12, 0.7], [S.tugas, P.angkat, 12, 0.7], [S.menit, P.atas, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.delapan, P.angkat, 12, 0.7], [E.delapan - 0.4, 'kaget', 14, 0.62], [S.meja, 'mikir', 12, 0.75]], exprs: [[0, 'happy'], [S.jam, 'curious'], [S.jam + 1.3, 'surprised'], [S.tugas, 'happy'], [S.menit, 'curious'], [S.tahu - 0.1, 'curious'], [S.delapan, 'surprised'], [E.delapan - 0.4, 'panic'], [S.meja, 'confused']], blinks: every(S.tim + 0.9, 2.6, 12) });
    const regu = { gitu: jelas, ibu: actor('ibu', { at: [-2.35, 0, 0.1], scale: 0.42, start: P.pegang, moves: [[S.tim + 0.7, P.sorak, 13, 0.65]], exprs: [[0, 'happy']], blinks: every(S.tim + 0.6, 1.7, 2) }), kakak: actor('kakak', { at: [0, 0, 0], scale: 0.42, start: JINJING, exprs: [[0, 'happy']], blinks: every(S.tim + 1.1, 1.7, 2) }), mas: actor('mas', { at: [2.35, 0, -0.1], scale: 0.42, start: 'diam', moves: [[S.tim + 0.9, P.angkat, 13, 0.65]], exprs: [[0, 'happy']], blinks: every(S.tim + 0.8, 1.7, 2) }) };
    const outro = {
      gitu: actor('gitu', { at: [-1.7, 1.7, 0.2], start: JINJING, moves: [[S.bawa - 0.1, { ...JINJING, hands: { ...JINJING.hands, right: [-1.3, 4.45, 1.1] } }, 12, 0.6]], exprs: [[0, 'happy'], [S.bawa, 'laughing'], [E.bawa, 'happy'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [2.0, 1.5, -0.3], phase: 0.8, looks: [[S.akhirnya - 0.3, [0, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const AIR = new THREE.Color('#DCE7F0'), BIRU = new THREE.Color('#E6EFF6'), X = (t) => mix(-8.5, 9.5, clamp(t / SELESAI)), hide = () => { sak.visible = kresek.visible = false; [alas, pes, jam, meja, nama, tanya, kecil].forEach((o) => { o.visible = false; }); };
    const awan = (t) => kabin.userData.clouds.forEach((c, i) => { c.position.x = ((i * 3.7 + 40 - t * 0.25) % 20) - 10; });
    const lewat = (x) => clamp((x + 8.5) / 18) * SELESAI;
    return {
      cues: { TO_STUDIO, TO_JAM, TO_TUGAS, TO_MENIT, TO_DELAPAN, TO_MEJA, TO_END, SELESAI },
      scenes: [
        { from: 0, set: kabin, bg: AIR, cast: intro, hidden: (n, t) => n === 'kakak' && t > SELESAI, mulut: (n) => (n === 'kakak' ? 'smile' : undefined), update(t) { hide(); awan(t); kursi.forEach((k) => k.userData.rapi(t > lewat(k.position.x))); }, after(t) {
          if (t < SELESAI) { const m = models.kakak; m.position.x = X(t); m.position.y = 0.28 * Math.abs(Math.sin(t * 15)); scene.updateMatrixWorld(); grab('kakak', 'R', sak, 'kantong_sampah', 'top_pinch', { rot: [0, 0.4, 0.12], gerak: [-0.2, 0.3, 0.8] }); sak.visible = true; }
          kotor.forEach(([o, x, y, z], i) => { const u = clamp((t - lewat(x) + 0.12) / 0.26); o.visible = u < 1; o.position.set(x, y, z); if (u > 0) { const q = sak.position; o.position.set(mix(x, q.x, u), mix(y, q.y - 0.4, u) + 1.6 * Math.sin(Math.PI * u), mix(z, q.z, u)); } o.scale.setScalar(1 - 0.5 * u); }); } },
        { from: TO_STUDIO, set: studio, bg: BIRU, cast: regu, mulut: (n) => (n === 'gitu' ? undefined : 'smile'), update(t) { hide(); place(alas, pop(TO_STUDIO + 0.05, t)); alas.position.set(0, 6.75, 0); place(nama, pop(S.tim + 0.5, t)); nama.position.set(0, 6.2, 1.0); }, after() { for (const n of ['ibu', 'kakak', 'mas']) models[n].position.y += 6.9; scene.updateMatrixWorld(); sak.scale.setScalar(0.42); grab('kakak', 'R', sak, 'kantong_sampah', 'top_pinch', { rot: [0, 0.3, 0] }); sak.visible = true; } },
        { from: TO_JAM, set: studio, wipe: false, bg: BIRU, cast: { gitu: jelas }, update(t) { hide(); sak.scale.setScalar(1); place(pes, 0.95 * pop(TO_JAM + 0.05, t)); pes.position.set(0.55, 7.35, 0); const JALAN = S.jam + 1.35; place(jam, 0.72 * pop(JALAN - 0.25, t)); jam.position.set(-2.6, 9.6, 0.4); jam.userData.atur(Math.max(0, t - JALAN) * 7); kecil.visible = t > TO_JAM + 0.2; penumpang.forEach((p, i) => { const u = (t - TO_JAM - 0.25 - i * 0.42) / 1.5; p.visible = u > 0; const a = clamp(u), L = Math.max(0, u - 1); p.scale.setScalar(0.95 * smooth(0, 0.08, u)); p.position.set(mix(-1.45, -2.95, a) - 1.6 * L, mix(6.95, 6.05, a) + 0.06 * Math.abs(Math.sin(t * 9 + i)), 1.2); p.visible = p.visible && p.position.x > -5.6; }); } },
        { from: TO_TUGAS, set: studio, wipe: false, bg: BIRU, cast: { gitu: jelas }, update: hide },
        { from: TO_MENIT, set: studio, wipe: false, bg: BIRU, cast: { gitu: jelas }, update(t) { hide(); const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t); place(jam, 1.25 * pop(TO_MENIT + 0.05, t)); jam.position.set(0, 8.2 + up, 0); const b = smooth(S.menit + 1.2, E.menit - 0.7, t); jam.userData.atur(mix(0, 25, b), 15, mix(15, 25, clamp((b * 25 - 15) / 10))); } },
        { from: TO_DELAPAN, set: studio, wipe: false, bg: BIRU, cast: { gitu: jelas }, update(t) { hide(); const b = smooth(S.delapan + 0.4, E.delapan - 0.4, t), g = t > E.delapan - 0.3 ? 0.1 * Math.exp(-4 * (t - E.delapan + 0.3)) * Math.sin(40 * t) : 0; place(jam, 1.25 * pop(TO_DELAPAN + 0.05, t)); jam.position.set(g, 8.2, 0); jam.userData.atur(8 * b, 0, 8 * b); } },
        { from: TO_MEJA, set: studio, wipe: false, bg: BIRU, cast: { gitu: jelas }, update(t) { hide(); place(meja, 1.15 * pop(TO_MEJA + 0.05, t)); meja.position.set(0, 6.45, 0); meja.rotation.y = 0.08 * Math.sin(t * 1.5); place(tanya, pop(S.meja + 1.2, t)); tanya.position.set(2.3, 9.9, 1.0); tanya.rotation.z = -0.08; } },
        { from: TO_END, set: kabin, bg: AIR, cast: outro, update(t) { hide(); awan(t); kursi.forEach((k) => k.userData.rapi(true)); kotor.forEach(([o]) => { o.visible = false; }); }, after() { grab('gitu', 'R', kresek, 'kantong_sampah', 'top_pinch', { rot: [0, 0.2, 0], gerak: [S.bawa - 0.1, S.tawa] }); kresek.visible = true; } },
      ],
      shots: [['potong', 0], [0, 0, 5.9, 17.4], [SELESAI + 0.1, 0.1, 5.9, 16.6], [E.rapi, 0, 5.9, 15.8], [E.ngebut, 0, 5.9, 15.4], [S.kaget + 0.35, -1.7, 5.5, 8.8], [TO_STUDIO, -1.7, 5.6, 8.0],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.8], [TO_JAM, 0, 6.5, 18], ['potong', TO_JAM], [TO_JAM, 0, 6.5, 18.8], [TO_TUGAS, 0, 6.5, 18.2], ['potong', TO_TUGAS], [TO_TUGAS, 0, 6.5, 18.8], [TO_MENIT, 0, 6.5, 18.2], ['potong', TO_MENIT], [TO_MENIT, 0, 6.5, 18.8], [S.tahu - 0.15, 0, 6.5, 18], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_DELAPAN, 0, 4.0, 8.0], ['potong', TO_DELAPAN], [TO_DELAPAN, 0, 6.5, 18.8], [TO_MEJA, 0, 6.5, 18.2], ['potong', TO_MEJA], [TO_MEJA, 0, 6.5, 18.8], [TO_END, 0, 6.5, 17.8],
        ['potong', TO_END], [TO_END, -0.6, 5.8, 13.4], [E.bawa, 0, 5.9, 15.2], [S.tawa, 0, 6.0, 16.2], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        if (t >= TO_TUGAS && t < TO_MENIT) barisKartu([['sampah', 'Sampah', 0.05], ['sabuk', 'Sabuk', 1.05], ['toilet', 'Toilet', 1.95]].map(([ikon, nama, d]) => ({ ikon, nama, muncul: pop(S.tugas + d, t) })), { geser: 6 * Math.sin(t * 2) });
        stamp('JALAN!', W / 2, 1610, 140, show(S.jam + 1.45, TO_TUGAS - 0.05, t), RED); stamp('BERES!', W / 2, 1610, 150, show(E.tugas - 0.3, TO_MENIT - 0.05, t), GREEN); stamp('± 15-25 MENIT', W / 2, 1610, 116, show(E.menit - 0.9, S.tahu - 0.2, t), ORANGE); stamp('8 MENIT!', W / 2, 1610, 150, show(E.delapan - 0.35, TO_MEJA - 0.05, t), RED); stamp('BELUM TENTU', W / 2, 1610, 120, show(S.meja + 1.3, TO_END - 0.1, t), RED);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_DELAPAN ? 'Sumber: AviationPros. Tiap maskapai bisa beda' : 'Sumber: Which?, Your Mileage May Vary'], W / 2, 1765, t > S.tahu - 0.1 && t < S.delapan - 0.3 ? 0 : 1);
      },
    };
  },
});
