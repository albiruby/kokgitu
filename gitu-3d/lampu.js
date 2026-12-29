// Episode "Kok lampu merah tahu kapan harus ganti?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { mobil } from './mobil.js';
import { smin, ellipsoidD, polygonize } from './sdf.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['lama', 'gitu', 0.9, 'Lama banget! Padahal|*jalannya kosong!*', { baca: 'Kesal', blok: 1 }],
  ['lihat', 'tara', 0.5, 'Lampunya *nggak tahu*|kamu di situ.', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['jadwal', 'gitu', 0.9, 'Ada lampu yang ganti|pakai *jadwal tetap.*', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['sama', 'gitu', 0.5, 'Mau rame, mau kosong,|hitungannya *sama aja.*', { baca: 'Pasrah' }],
  ['sensor', 'gitu', 0.7, 'Ada juga yang pakai *sensor.*', { baca: 'Semangat' }],
  ['kabel', 'gitu', 0.4, 'Misalnya, *kumparan kabel*|di bawah aspal.', { baca: 'Istilah penting, jelas' }],
  ['mobil', 'gitu', 0.5, 'Ada mobil di atasnya,|lampunya *dikasih tahu.*', { baca: 'Ceria' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['logam', 'gitu', 0.5, 'Yang dirasakan bukan beratnya,|tapi *logamnya!*', { tag: 'surprised', baca: 'Takjub' }],
  ['jakarta', 'gitu', 1.2, 'Di Jakarta, sebagian lampu|malah dibantu *kamera dan AI.*', { say: 'Di Jakarta, sebagian lampu malah dibantu kamera dan e-ai.', baca: '"AI" dibaca "e-ai"' }],
  ['wajan', 'gitu', 1.3, 'Kalau aku bawa *wajan,*|lampunya tahu nggak?', { baca: 'Penuh harap', blok: 4 }],
  ['malu', 'tara', 0.6, 'Nggak. *Malu-maluin,* iya.', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  lama: [0.00, 2.48], lihat: [34.73, 36.97], kaget: [2.97, 3.26], kokgitu: [39.82, 41.18], jadwal: [5.09, 7.59],
  sama: [8.08, 10.56], sensor: [11.18, 12.31], kabel: [12.94, 15.45], mobil: [16.03, 18.43], tahu: [19.09, 19.78],
  logam: [20.34, 23.34], jakarta: [24.18, 27.46], wajan: [28.27, 30.27], malu: [37.61, 39.62], tawa: [30.89, 31.21],
  hal: [41.58, 43.14],
};
const WARNA = { merah: '#FF4B3A', kuning: '#FFC83D', hijau: '#4BD96B' };
function lampu(s = 1) { // kotak lampu tiga warna dengan topi peneduh; nyala(warna)
  const o = new THREE.Group(); box(o, '#2D292E', 0, 0, 0, 1.15, 3.0, 0.7, 0.18); const bulb = {};
  Object.entries(WARNA).forEach(([k, c], i) => { const y = 0.95 - i * 0.95; mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 40).rotateX(Math.PI / 2), toon('#4A4750', 0.003), o, V(0, y, 0.38)); const on = new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.6) }), off = new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(0.16) }), m = mesh(new THREE.SphereGeometry(0.34, 32, 20).scale(1, 1, 0.35), off, o, V(0, y, 0.44)); const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.42, 40, 1, true, Math.PI / 2 - 0.1, Math.PI + 0.2).rotateX(Math.PI / 2), toon('#2D292E', 0).clone()); hood.material.side = THREE.DoubleSide; hood.position.set(0, y, 0.55); o.add(hood); bulb[k] = { m, on, off }; });
  o.userData.nyala = (k) => { for (const n in bulb) bulb[n].m.material = n === k ? bulb[n].on : bulb[n].off; }; o.userData.nyala('merah'); o.scale.setScalar(s); return o;
}
function buildJalan() { // simpang: trotoar di depan, zebra cross, gedung di seberang
  const s = new THREE.Group(); box(s, '#D9CFC4', 0, -0.35, 3.0, 60, 0.7, 6.0, 0.05); for (let i = -9; i <= 9; i++) box(s, i % 2 ? '#CFC3B6' : '#E2D9CF', i * 1.6, 0.0, 3.0, 1.55, 0.04, 5.9, 0.02, 0.0015); box(s, '#F4EFE8', 0, -0.05, 0.02, 60, 0.2, 0.3, 0.05);
  box(s, '#6F697C', 0, -0.75, -5.6, 60, 1.0, 11.2, 0.01, 0); for (let i = 0; i < 9; i++) box(s, '#F4F1EC', 0.15, -0.23, -0.9 - i * 1.15, 3.6, 0.03, 0.62, 0.02, 0); for (const x of [-12, -8, -4.6, 4.9, 8.4, 12]) box(s, '#F4F1EC', x, -0.23, -5.4, 1.9, 0.03, 0.22, 0.02, 0);
  box(s, '#D9CFC4', 0, -0.35, -13, 60, 0.7, 4, 0.05); [['#F2A283', 9, 4.4], ['#9FD3C7', 12, 4.0], ['#F7C65B', 8, 4.6], ['#A9C4E8', 11, 4.2], ['#E9B7CF', 9.5, 4.4], ['#F7E3A1', 12.5, 4.2]].forEach(([c, h, w], i) => { const x = -12.2 + i * 4.8; box(s, c, x, h / 2, -15, w, h, 2.4, 0.08); for (let r = 0; r < Math.floor(h / 2.1); r++) for (let k = -1; k <= 1; k++) box(s, '#BDE7F0', x + k * 1.25, 2.6 + r * 2.0, -13.75, 0.75, 1.1, 0.08, 0.04, 0.003); });
  for (const x of [-7.2, 6.9]) { rod(s, '#8F5A2E', [x, 0, -12], [x, 2.8, -12], 0.26, 0.2); for (const [a, b, r] of [[0, 3.9, 1.3], [-0.8, 3.4, 0.9], [0.8, 3.4, 0.9]]) ball(s, '#6DBB63', x + a, b, -12, r); }
  const tiang = new THREE.Group(); tiang.position.set(3.55, 0, 0.9); s.add(tiang); rod(tiang, '#4A4750', [0, 0, 0], [0, 8.0, 0], 0.15); lathe(tiang, '#4A4750', [[0, 0], [0.42, 0], [0.38, 0.3], [0.16, 0.45], [0, 0.45]]); const l = lampu(0.95); l.position.set(0, 8.2, 0.1); tiang.add(l); s.userData = { lampu: l }; return s;
}
function buildPenampang() { // jalan dipotong: aspal di atas, tanah di bawah, kumparan kabel di antaranya
  const s = buildPanggung('#CFE0C4'), g = new THREE.Group(); s.add(g); box(g, '#8F6A4A', 0, -1.55, 0, 9.4, 1.4, 2.8, 0.06); box(g, '#5A5566', 0, -0.45, 0, 9.4, 0.85, 2.8, 0.04); for (let i = 0; i < 26; i++) ball(g, i % 2 ? '#A98A66' : '#7A5638', -4.4 + 8.8 * rand(i), -2.1 + 1.0 * rand(i, 2), 1.4, 0.1 + 0.08 * rand(i, 3), 0.08, 0.04, 0.002); for (const x of [-3.6, 3.6]) box(g, '#F4F1EC', x, 0.0, 0, 1.4, 0.03, 0.2, 0.01, 0);
  // jendela potong di aspal supaya kumparannya terlihat
  box(g, '#3E3A49', 0.4, -0.42, 1.36, 3.9, 0.52, 0.12, 0.04, 0.002); const kabel = Array.from({ length: 3 }, (_, i) => { const pts = Array.from({ length: 64 }, (_, k) => { const a = k / 64 * Math.PI * 2, r = 0.72; return V(0.4 + 1.7 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** r, -0.27 - 0.14 * i, 1.0 + 0.55 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** r); }); return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 120, 0.055, 10, true), toon('#F0A23C', 0.003).clone(), g); }); kabel.forEach((k) => { k.material.userData = { line: 0 }; });
  const batas = new THREE.CatmullRomCurve3([V(2.1, -0.42, 1.52), V(3.6, -0.42, 1.52), V(4.0, -0.2, 1.52), V(4.0, 0.6, 1.4)]); mesh(new THREE.TubeGeometry(batas, 40, 0.06, 10), toon('#F0A23C', 0.003), g); const medan = Array.from({ length: 4 }, (_, i) => mesh(new THREE.TorusGeometry(1, 0.028, 8, 60, Math.PI), new THREE.MeshBasicMaterial({ color: '#FFB52E', transparent: true }), g, V(0.4, 0, 1.45))); const l = lampu(0.82); l.position.set(4.0, 1.75, 1.0); g.add(l); const m = mobil('#E8533F'); m.scale.setScalar(0.92); g.add(m);
  const karung = new THREE.Group(); /* karung bantal: badan menggembung, dua kuping di atas, jahitan */ mesh(polygonize((x, y, z) => { const u = Math.max(Math.abs(x) - 0.62, 0), v = Math.max(Math.abs(y - 0.98) - 0.58, 0), b = Math.hypot(u, v, z * 0.86) - 0.4 + 0.03 * Math.sin(x * 7 + y * 3) * Math.sin(y * 5); const e = Math.min(...[-1, 1].map((k) => ellipsoidD(x - k * 0.82, y - 1.86, z, 0.2, 0.26, 0.13))), l = ellipsoidD(x, y - 1.8, z, 0.92, 0.17, 0.12); return smin(smin(b, l, 0.18), e, 0.12) * 0.8; }, [-1.3, -0.15, -0.8], [1.3, 2.3, 0.8], 0.055), toon('#E9D9B8'), karung); for (let i = 0; i < 9; i++) rod(karung, '#B9783F', [-0.72 + i * 0.18, 1.72, 0.16], [-0.62 + i * 0.18, 1.72, 0.17], 0.022, 0.022, 0); const t = label(karung, 'BERAS', 1.3, '#FFFFFF', '#5A4632', 0.55); t.position.set(0, 0.88, 0.56); g.add(karung); floating(g); s.userData = { g, kabel, medan, lampu: l, mobil: m, karung }; return s;
}
const detik = () => floating(board(new THREE.Group(), 3.2, 3.2, 800, (c, w, h, { n = 0, col = RED }) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); text(c, String(n), w / 2, h / 2 + 20, 480, col); }, { frame: '#2D292E' }));

/** Kota kecil dilihat kamera: jalan dan mobil 3D, kotak penanda digambar di atas layar monitor. */
function buildPantau() { const s = buildPanggung('#C9CFE0'), m = new THREE.Group(); s.add(m); box(m, '#2D292E', 0, 0, -0.35, 8.2, 5.4, 0.5, 0.2); box(m, '#6F697C', 0, 0, -0.05, 7.7, 4.9, 0.06, 0.02, 0); for (const y of [-1.75, 1.75]) box(m, '#A8CF8E', 0, y, 0, 7.7, 1.4, 0.06, 0.02, 0); for (let i = -4; i <= 4; i++) box(m, '#F4F1EC', i * 0.95, 0, 0.01, 0.5, 0.07, 0.03, 0.01, 0); const cars = ['#4DA3D9', '#E8533F', '#F7C65B', '#7CBF5B', '#C96FB5'].map((c) => { const k = mobil(c); k.scale.setScalar(0.42); m.add(k); return k; }); const bingkai = cars.map(() => { const b = new THREE.Group(); for (const [x, y, w, h] of [[0, 0.62, 2.1, 0.06], [0, -0.32, 2.1, 0.06], [-1.05, 0.15, 0.06, 1.0], [1.05, 0.15, 0.06, 1.0]]) mesh(new THREE.BoxGeometry(w, h, 0.03), new THREE.MeshBasicMaterial({ color: '#7CFF9B' }), b, V(x, y, 0.95)); m.add(b); return b; });
  const cam = new THREE.Group(); box(cam, '#FFFFFF', 0, 0, 0, 1.5, 0.75, 0.75, 0.16); mesh(new THREE.CylinderGeometry(0.27, 0.3, 0.3, 30).rotateZ(Math.PI / 2), toon('#2D292E'), cam, V(-0.85)); ball(cam, '#4DA3D9', -1.0, 0, 0, 0.06, 0.2, 0.2, 0.002); rod(cam, '#4A4750', [0.4, 0.3, 0], [0.7, 1.3, 0], 0.1); s.add(cam); floating(m); floating(cam); s.userData = { m, cars, bingkai, cam }; return s; }
function wajan() { const o = new THREE.Group(), pts = [[0, -0.32]]; for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2; pts.push([0.78 * Math.sin(a), -0.32 * Math.cos(a)]); } for (let i = 8; i >= 0; i--) { const a = i / 8 * Math.PI / 2; pts.push([0.72 * Math.sin(a), -0.26 * Math.cos(a) + 0.01]); } const p = lathe(o, '#4A4750', pts); p.rotation.x = Math.PI / 2; rod(o, '#4A4750', [0, -0.74, 0], [0, -1.05, 0], 0.07); rod(o, '#8F5A2E', [0, -1.0, 0], [0, -1.85, 0], 0.095); return o; }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/lampu.wav', cut: CUT,
  beeps: (S, E) => [...every(0.1, 0.5, 2).map((t) => [t, 880, 0.05]), ...every(S.jadwal + 0.5, 0.42, 9).map((t) => [t, 1000, 0.035]), [S.mobil - 0.1, 160, 0.8, 420], [S.mobil + 1.25, 1320, 0.09], [S.mobil + 1.4, 1760, 0.12], [S.logam + 0.75, 110, 0.14], [S.logam + 1.05, 220, 0.2], [E.logam - 0.35, 1320, 0.09], [E.logam - 0.2, 1760, 0.12], ...every(S.jakarta + 1.3, 0.2, 5).map((t) => [t, 1500, 0.04]), [S.wajan - 0.55, 1250, 0.3], [S.wajan - 0.55, 1870, 0.22]],
  build({ S, E, DURATION, actor, add, grab }) {
    const TO_STUDIO = S.jadwal - 0.4, TO_KABEL = S.sensor - 0.3, TO_AI = S.jakarta - 0.45, TO_END = S.wajan - 0.95, ON = S.mobil + 1.2, DROP = S.logam + 0.75, ON2 = E.logam - 0.4;
    const jalan = add(buildJalan()), papan = add(buildPanggung('#CFE0C4')), potong = add(buildPenampang()), pantau = add(buildPantau()), pan = add(wajan()), besar = floating(lampu(1.65)), angka = detik(), lewat = floating(mobil('#F7C65B')), antre = ['#E8533F', '#4DA3D9', '#7CBF5B'].map((c) => floating(mobil(c))), jalur = new THREE.Group(); papan.add(besar, angka, jalur); box(jalur, '#6F697C', 0, -0.12, 0, 9.6, 0.24, 2.0, 0.06); antre.forEach((m, i) => { m.scale.setScalar(0.62); m.position.set(-2.9 + i * 2.9, 0, 0); jalur.add(m); }); floating(jalur); jalan.add(lewat); lewat.visible = false;
    const silang = { hands: { left: [-0.35, 3.3, 0.95], right: [0.35, 3.15, 1.0] }, poles: { left: [1, -0.4, 0], right: [-1, -0.4, 0] }, head: [0.02, 0.18, -0.05] };
    const intro = {
      tara: actor('tara', { at: [1.9, 1.6, -0.3], phase: 0.8, looks: [[S.lihat - 0.2, [0, -0.15, 0]]], blinks: every(1.1, 2.4, 6) }),
      gitu: actor('gitu', { at: [-1.6, 2.1, 0.3], start: silang, turns: [[S.kaget - 0.05, 0.05, 13]], moves: [[S.lama + 1.2, P.angkat, 12, 0.7], [S.lihat, silang, 11, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'confused'], [S.lihat + 0.9, 'surprised']], blinks: every(0.8, 2.3, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.jadwal, P.atas, 12, 0.7], [S.jadwal + 1.4, 'mikir', 11, 0.8], [S.sama, P.angkat, 12, 0.7], [S.sensor, 'eureka', 13, 0.65], [S.kabel, P.kiri, 12, 0.7], [S.mobil, P.atas, 12, 0.7], [ON, P.sorak, 14, 0.62], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.logam, P.angkat, 12, 0.7], [ON2, 'eureka', 13, 0.62], [S.jakarta, P.atas, 12, 0.7], [S.jakarta + 1.7, P.kiri, 12, 0.7]], exprs: [[0, 'curious'], [S.sama, 'confused'], [S.sensor, 'happy'], [S.kabel, 'curious'], [ON, 'happy'], [S.tahu - 0.1, 'curious'], [DROP, 'surprised'], [ON2, 'eureka'], [S.jakarta, 'curious'], [S.jakarta + 1.7, 'happy']], blinks: every(S.jadwal + 1, 2.7, 13) });
    const angkat = (y) => ({ hands: { left: [1.05, 2.45, 0.1], right: [-1.75, 4.3 + y, 1.05] }, poles: { left: [1, 0, -0.6], right: [-0.7, -1, 0] }, head: [-0.12, 0.05, 0.05] });
    const outro = {
      tara: actor('tara', { at: [1.9, 1.6, -0.3], phase: 0.8, looks: [[S.malu - 0.3, [0, -0.3, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.6, 2.1, 0.25], start: angkat(-0.6), moves: [[S.wajan - 0.7, angkat(0.25), 13, 0.65], [S.wajan + 1.2, angkat(-0.1), 10, 0.7], [S.wajan + 1.7, angkat(0.2), 10, 0.7], [S.malu + 0.5, { hands: { left: [1.05, 2.45, 0.1], right: [-1.65, 2.95, 1.0] }, poles: { left: [1, 0, -0.6], right: [-1, -0.3, 0] }, head: [0.16, 0.1, 0] }, 9, 0.8], [S.tawa, { hands: { left: [1.6, 3.15, 0.85], right: [-1.7, 3.1, 1.0] }, poles: { left: [0.6, -1, -0.3], right: [-1, -0.4, 0] }, head: [-0.05, 0, 0] }, 11, 0.7]], exprs: [[0, 'happy'], [S.wajan + 1.2, 'curious'], [S.malu + 0.5, 'confused'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#E3EDDA'), ROOM = new THREE.Color('#DFE3F0'), hide = () => { pan.visible = false; };
    const warna = new THREE.Color('#F0A23C'), nyala = new THREE.Color('#FFF08A');
    return {
      cues: { TO_STUDIO, TO_KABEL, TO_AI, TO_END, ON, DROP, ON2 },
      scenes: [
        { from: 0, set: jalan, bg: SKY, cast: intro, update(t) { hide(); jalan.userData.lampu.userData.nyala('merah'); } },
        { from: TO_STUDIO, set: papan, bg: WALL, cast: { gitu: jelas }, update(t) { hide(); const s = pop(TO_STUDIO + 0.05, t), u = Math.max(0, t - S.jadwal - 0.5) / 0.42, n = Math.floor(u), ph = n % 10, k = n >= 10 ? 'hijau' : 'merah', sisa = 9 - ph;
            besar.visible = true; besar.scale.setScalar(1.28 * s); besar.position.set(-2.1, 9.05, 0); besar.userData.nyala(k); angka.visible = true; angka.scale.setScalar(s); angka.position.set(2.1, 9.55, 0); angka.userData.draw({ n: sisa, col: k === 'merah' ? WARNA.merah : WARNA.hijau });
            jalur.visible = true; jalur.scale.setScalar(Math.max(0.01, show(S.jadwal + 0.2, TO_KABEL + 1, t))); jalur.position.set(0, 6.05, 0.4); antre.forEach((m, i) => { const a = S.sama + 0.05 + i * 0.08, out = smooth(S.sama + 0.75, S.sama + 1.25, t); m.visible = out < 0.99; m.scale.setScalar(0.62 * Math.max(0.01, 1 - out)); m.position.y = 0; }); } },
        { from: TO_KABEL, set: potong, wipe: false, bg: WALL, cast: { gitu: jelas }, update(t) { hide(); const { g, kabel, medan, lampu: l, mobil: m, karung } = potong.userData, up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t) * (1 - smooth(S.logam - 0.25, S.logam + 0.2, t)); g.position.set(0, 8.35 + up, 0); g.rotation.set(0.2, -0.12, 0); g.scale.setScalar(0.93 * pop(TO_KABEL + 0.05, t));
            const second = t > S.tahu + 0.5; let x; if (!second) x = mix(-9.5, 0.4, 1 - (1 - clamp((t - S.mobil + 0.1) / 1.25)) ** 2.2); else x = mix(-9.5, 0.4, 1 - (1 - clamp((t - ON2 + 1.05) / 1.05)) ** 2.2); m.visible = Math.abs(x) < 4.6 || x > -4.0; m.visible = x > -7.2; m.position.set(x, 0.02, 0.05); m.userData.gulir(x / 0.92);
            const pergi = second ? smooth(ON2 - 1.05, ON2 - 0.75, t) : 1; karung.visible = second && pergi < 0.99; const h = 4.2, T = t - DROP, G = 42, f = Math.sqrt(2 * h / G); const u = T + f; karung.position.set(0.4 + 6 * pergi, u < 0 ? h : T < 0 ? h - G * u * u / 2 : 0, 0.2); const q = T > 0 ? Math.exp(-9 * T) * Math.cos(24 * T) : 0; karung.scale.set(1.05 * (1 + 0.16 * q), 1.05 * (1 - 0.2 * q), 1.05 * (1 + 0.16 * q)); g.position.y += T > 0 ? -0.07 * Math.exp(-10 * T) * Math.cos(40 * T) : 0;
            const on = second ? t > ON2 : t > ON; l.userData.nyala(on ? 'hijau' : 'merah'); const near = clamp(1 - Math.abs(x - 0.4) / 2.6) * (second && t < ON2 - 1.05 ? 0 : 1), pulse = 0.5 + 0.5 * Math.sin(t * 14), tanya = t < S.mobil ? 0.45 * show(S.kabel + 0.1, S.mobil - 0.1, t) : 0; kabel.forEach((k) => { k.material.color.copy(warna).lerp(nyala, Math.max(near, tanya) * pulse); }); medan.forEach((w, i) => { const v = (t * 0.9 + i / 4) % 1, r = 0.7 + 1.9 * v; w.scale.set(r, r * 0.8, 1); w.material.opacity = Math.sin(Math.PI * v) * (t > S.kabel + 0.2 ? 0.75 : 0); }); } },
        { from: TO_AI, set: pantau, wipe: false, bg: ROOM, cast: { gitu: jelas }, update(t) { hide(); const { m, cars, bingkai, cam } = pantau.userData, s = pop(TO_AI + 0.05, t); m.position.set(0, 8.1, 0); m.scale.setScalar(s); m.rotation.x = 0; cars.forEach((c, i) => { const dir = i % 2 ? -1 : 1, v = ((t * 1.1 + i * 1.72) % 8.6) - 4.3, y = i % 2 ? 0.35 : -0.75; c.visible = Math.abs(v) < 2.95; c.position.set(dir * v, y, 0.1); c.rotation.y = dir > 0 ? 0 : Math.PI; c.userData.gulir(v / 0.42); const b = bingkai[i], a = S.jakarta + 1.3 + i * 0.2; b.visible = c.visible && t > a; b.position.set(dir * v, y + 0.35, 0); b.scale.setScalar(t > a ? pop(a, t, 0.2) : 0.01); }); place(cam, show(S.jakarta + 0.2, TO_END + 1, t)); cam.position.set(3.55, 10.35, 1.2); cam.rotation.set(0, 0.45, 0.35 + 0.08 * Math.sin(t * 1.5)); } },
        { from: TO_END, set: jalan, bg: SKY, cast: outro, update(t) { hide(); jalan.userData.lampu.userData.nyala('merah'); }, after(t) { grab('gitu', 'R', pan, 'wajan', 'wrap_grip', { rot: [-0.1, 0.1, 0.42 + 0.12 * Math.sin(t * 9) * show(S.wajan - 0.7, S.wajan + 0.3, t)] }); } },
      ],
      shots: [['potong', 0], [0, 0.3, 6.0, 17.2], [S.lama + 1, 0.2, 5.9, 16.2], [E.lihat, 0.3, 5.9, 15.8], [S.kaget + 0.35, -1.6, 5.5, 8.6], [TO_STUDIO, -1.6, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 19], [S.jadwal + 0.9, 0, 6.5, 17.8], [TO_KABEL, 0, 6.5, 17.4], ['potong', TO_KABEL], [TO_KABEL, 0, 6.5, 18.4], [S.kabel, 0, 6.5, 17.6], [S.tahu - 0.15, 0, 6.5, 17.4], [S.tahu + 0.25, 0, 4.0, 8.4], [E.tahu, 0, 4.0, 8.0], [S.logam + 0.4, 0, 6.5, 17.6], [TO_AI, 0, 6.5, 17.2], ['potong', TO_AI], [TO_AI, 0, 6.5, 18.2], [TO_END, 0, 6.5, 17.2],
        ['potong', TO_END], [TO_END, 0.1, 6.0, 17.4], [S.wajan + 0.4, -0.1, 5.9, 17], [S.malu, 0, 5.9, 16.4], [S.tawa, 0.3, 6.0, 15.8], [S.hal + 0.1, 0.2, 7.6, 19.5], [DURATION, 0.2, 7.7, 19.9]],
      overlay(t) {
        stamp('JADWAL TETAP', W / 2, 1610, 110, show(S.jadwal + 1.1, S.sama - 0.05, t), ORANGE); stamp('KOSONG!', W / 2, 1610, 140, show(S.sama + 1.0, TO_KABEL, t), RED); stamp('KUMPARAN KABEL', W / 2, 1610, 96, show(S.kabel + 0.6, S.mobil, t), ORANGE); stamp('HIJAU!', W / 2, 1610, 150, show(ON, S.tahu - 0.2, t), GREEN); stamp('BUK!', W / 2, 1610, 150, show(DROP, DROP + 0.55, t), '#8F5A2E', -0.08); stamp('LOGAM!', W / 2, 1610, 150, show(ON2, TO_AI, t), GREEN); stamp('KAMERA + AI', W / 2, 1610, 115, show(S.jakarta + 1.6, TO_END - 0.3, t), TEAL); stamp('TONG!', 300, 640, 110, show(S.wajan - 0.6, S.wajan - 0.1, t), ORANGE, -0.1);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_KABEL ? 'Tiap simpang bisa beda pengaturan' : t < TO_AI ? 'Sumber: FHWA Traffic Detector Handbook' : '115 dari 321 simpang di Jakarta, Feb 2026 (akurat.co)'], W / 2, 1765, t > S.tahu - 0.1 && t < S.logam + 0.3 ? 0 : 1);
      },
    };
  },
});
