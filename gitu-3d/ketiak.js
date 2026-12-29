// Episode "Ada orang yang kerjanya nyium ketiak?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { smin, ellipsoidD, polygonize } from './sdf.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['orang', 'gitu', 1.5, 'Hah? Orang itu|*nyium ketiak?!*', { tag: 'surprised', baca: 'Nggak percaya', blok: 1 }],
  ['gaji', 'tara', 0.5, 'Dia *digaji.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['nama', 'gitu', 0.9, 'Namanya *penguji bau.*', { baca: 'Jelas, istilah penting', blok: 2 }],
  ['tugas', 'gitu', 0.4, 'Tugasnya, ngecek *deodoran*|beneran mempan atau nggak.', { baca: 'Menjelaskan' }],
  ['cara', 'gitu', 0.6, 'Misalnya, satu ketiak dikasih|deodoran, satunya *nggak.*', { baca: 'Menjelaskan, pelan' }],
  ['nilai', 'gitu', 0.6, 'Terus dicium, dan baunya|*dikasih nilai.*', { baca: 'Serius' }],
  ['latih', 'gitu', 1.1, 'Hidungnya *dilatih* dulu, lho.', { baca: 'Kagum' }],
  ['tahu', 'gitu', 0.9, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['segar', 'gitu', 0.5, 'Keringat segar itu|hampir *nggak bau!*', { tag: 'surprised', baca: 'Heran' }],
  ['bakteri', 'gitu', 0.6, 'Yang bikin bau, *bakteri* di kulit|yang mengurai keringat.', { baca: 'Membuka rahasia' }],
  ['punyaku', 'gitu', 1.4, 'Kalau gitu, coba nilai *punyaku!*', { baca: 'Bangga', blok: 4 }],
  ['minus', 'tara', 1.0, '*Minus sepuluh.*', { baca: 'Sangat datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  orang: [0.00, 1.73], gaji: [27.55, 28.54], kaget: [2.18, 2.49], kokgitu: [30.42, 31.78], nama: [4.40, 5.82],
  tugas: [6.15, 8.67], cara: [8.84, 11.70], nilai: [12.05, 14.13], latih: [14.46, 15.51], tahu: [15.85, 16.82],
  segar: [16.82, 18.78], bakteri: [18.90, 21.52], punyaku: [21.82, 23.65], minus: [29.15, 30.22], tawa: [24.06, 24.54],
  hal: [32.18, 33.74],
};
function deodoran(s = 1) { const o = new THREE.Group(); lathe(o, TEAL, [[0, 0], [0.24, 0], [0.27, 0.1], [0.25, 0.62], [0.19, 0.74], [0, 0.74]]); lathe(o, '#FFFFFF', [[0, 0.7], [0.19, 0.7], [0.19, 0.8], [0, 0.8]], 0.003); ball(o, '#F4F8FA', 0, 0.84, 0, 0.16, undefined, undefined, 0.003); const l = label(o, 'DEO', 0.34, '#FFFFFF', TEAL, 0.22); l.position.set(0, 0.36, 0.28); l.scale.z = 0.2; o.scale.setScalar(s); return o; }
function buildLab() {
  const s = buildPanggung('#C9D6DB'); box(s, '#E6F0F2', 0, 9, -5, 60, 22, 0.3, 0.01, 0); box(s, TEAL, 0, 0.5, -4.8, 60, 1.0, 0.15, 0.03); for (let i = -6; i <= 6; i++) box(s, '#D3E2E6', i * 2.2, 9.6, -4.84, 0.06, 17, 0.06, 0.01, 0);
  const b = board(s, 5.6, 1.15, 1400, (c, w, h) => { c.fillStyle = TEAL; c.fillRect(0, 0, w, h); text(c, 'LAB UJI BAU', w / 2, h * 0.54, 170, '#FFFFFF'); }); b.position.set(0, 9.3, -4.5); s.userData.papan = b;
  const rak = new THREE.Group(); s.add(rak); box(rak, '#FFFFFF', 0, 3.7, -4.3, 9.4, 0.18, 0.9); for (let i = 0; i < 9; i++) { const d = deodoran(1.05); d.position.set(-4 + i, 3.8, -4.2); rak.add(d); } s.userData.rak = rak; return s;
}
const skor = () => floating(board(new THREE.Group(), 7.4, 3.5, 1480, (c, w, h, { a = 0, b = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); [['TANPA', a, RED, 190], ['PAKAI', b, TEAL, 490]].forEach(([n, v, col, y]) => { text(c, n, 60, y, 92, INK, 'left'); for (let i = 0; i < 10; i++) { c.fillStyle = i < v ? col : '#D3DAD9'; c.beginPath(); c.roundRect(430 + i * 84, y - 62, 66, 124, 18); c.fill(); } text(c, String(v), 1370, y + 4, 120, col); }); }));
function botol(c) { const o = new THREE.Group(); lathe(o, c, [[0, 0], [0.3, 0], [0.33, 0.08], [0.33, 0.6], [0.17, 0.82], [0.17, 1.0], [0.21, 1.02], [0.21, 1.08], [0, 1.08]]); box(o, '#FFFFFF', 0, 0.34, 0.31, 0.36, 0.3, 0.05, 0.02, 0.002); return o; }
function buildLatih() { const s = buildPanggung('#C9D6DB'); box(s, '#E6F0F2', 0, 9, -5, 60, 22, 0.3, 0.01, 0); box(s, TEAL, 0, 0.5, -4.8, 60, 1.0, 0.15, 0.03); box(s, '#FFFFFF', 0.9, 1.2, 1.9, 6.4, 2.4, 1.1, 0.1); box(s, TEAL, 0.9, 2.48, 1.9, 6.8, 0.2, 1.5); const b = [RED, '#F7C65B', '#7CBF5B', '#C96FB5', '#4DA3D9'].map((c, i) => { const q = botol(c); q.position.set(-1.6 + i * 1.25, 2.58, 2.0); s.add(q); return q; }); s.userData = { b }; return s; }
/** Kulit dari dekat: potongan kulit dengan pori, rambut halus, butir keringat, dan bakteri bergerombol seperti anggur. */
function buildKulit() {
  const s = buildPanggung('#EDC48F'), g = new THREE.Group(); s.add(g); const PORI = [-2.9, 0.1, 2.9];
  mesh(polygonize((x, y, z) => { const top = 0.75 + 0.1 * Math.sin(x * 1.1) + 0.06 * Math.sin(z * 2 + x); let d = Math.max(Math.abs(x) - 4.5, Math.abs(z) - 1.3, y - top, -1.6 - y) * 0.9; for (const p of PORI) d = -smin(-d, Math.hypot(x - p, (y - 0.95) * 0.55, z - 0.35) - 0.36, 0.16); return d; }, [-4.8, -1.8, -1.6], [4.8, 1.3, 1.6], 0.08), toon('#FEC79B', 0.0055), g); box(g, '#F2A08E', 0, -0.75, 0.02, 9.02, 0.75, 2.62, 0.05, 0); box(g, '#FFE3A3', 0, -1.35, 0.03, 9.03, 0.5, 2.63, 0.05, 0);
  for (const [x, z, a] of [[-4.0, -0.4, -0.35], [-1.4, -0.7, 0.25], [1.5, -0.6, -0.2], [4.1, -0.5, 0.3]]) { const c = new THREE.CatmullRomCurve3([V(x, 0.3, z), V(x + 0.3 * a, 1.6, z), V(x + 1.6 * a, 3.0, z + 0.2)]); mesh(new THREE.TubeGeometry(c, 24, 0.075, 8), toon('#5B3A2E', 0.003), g); }
  const tetes = [0, 1, 2, 3, 4, 5].map((i) => { const o = new THREE.Group(), r = 0.42 + 0.16 * rand(i, 3); ball(o, '#8FD3F2', 0, 0, 0, r, r * 0.9, r); ball(o, '#FFFFFF', -r * 0.35, r * 0.4, r * 0.75, r * 0.17, undefined, undefined, 0); g.add(o); return o; });
  const kuman = [0, 1, 2, 3].map((i) => { const o = new THREE.Group(), pts = [[0, 0, 0], [0.33, 0.05, 0.05], [-0.32, 0.06, 0], [0.16, 0.32, 0], [-0.17, 0.33, 0.04], [0.02, 0.05, 0.3]]; mesh(polygonize((x, y, z) => pts.reduce((d, [a, b, c]) => smin(d, ellipsoidD(x - a, y - b, z - c, 0.215, 0.215, 0.215), 0.04), 9), [-0.75, -0.4, -0.4], [0.75, 0.75, 0.7], 0.045), toon(i % 2 ? '#A06CC9' : '#8F5AB8', 0.004), o); for (const e of [-0.13, 0.13]) { ball(o, '#FFFFFF', e, 0.2, 0.42, 0.1, 0.12, 0.06, 0.002); ball(o, INK, e, 0.19, 0.48, 0.045, 0.06, 0.03, 0); } g.add(o); return o; });
  const bau = Array.from({ length: 12 }, () => { const m = ball(g, '#9DBB3C', 0, 0, 0, 0.32, 0.27, 0.2, 0.003); return m; }); floating(g); s.userData = { g, tetes, kuman, bau, PORI }; return s;
}
function papanNilai() { const o = new THREE.Group(); rod(o, '#B9783F', [0, -1.35, 0], [0, 0, 0.0], 0.085); const l = label(o, '-10', 1.75, '#FFFFFF', RED, 1.25); l.position.set(0, 0.6, 0.14); return o; }

const ANGKAT_R = { hands: { left: [1.05, 2.45, 0.1], right: [-1.35, 5.72, -0.15] }, poles: { left: [1, 0, -0.6], right: [-1, -0.1, 0.1] }, head: [0.02, 0.12, 0.08] };
const cium = (n) => every(0, 0.3, n);
export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/ketiak.wav', cut: CUT,
  beeps: (S, E) => [...[0.35, 0.65, 0.95].map((t) => [t, 1500, 0.16, 2600]), ...cium(3).map((d) => [S.nilai + 0.35 + d, 1500, 0.16, 2600]), [S.nilai + 1.7, 900, 0.07], [S.nilai + 2.1, 700, 0.07], ...cium(3).map((d) => [S.latih + 0.4 + d, 1500, 0.16, 2600]), ...every(S.segar + 0.3, 0.35, 5).map((t, i) => [t, 900 + 90 * i, 0.06]), ...every(S.bakteri + 0.6, 0.18, 4).map((t) => [t, 260, 0.06]), [S.minus - 0.15, 420, 0.1], [S.minus + 0.1, 260, 0.25]],
  build({ S, E, DURATION, actor, add, models, muka, grab, press }) {
    const TO_STUDIO = S.nama - 0.4, TO_CARA = S.cara - 0.3, TO_LATIH = S.latih - 0.35, TO_KULIT = S.tahu + 0.9 > S.segar ? S.segar - 0.3 : S.segar - 0.3, TO_END = S.punyaku - 0.85, SN = S.nilai + 0.3;
    const lab = add(buildLab()), latih = add(buildLatih()), kulit = add(buildKulit()), warung = add(buildWarung()), stik = add(deodoran()), raksasa = floating(deodoran(3.3)), nilai = skor(), vial = add(botol('#C96FB5')), papan = add(papanNilai()), kiri = floating(label(new THREE.Group(), 'TANPA', 1.9, RED, '#FFFFFF', 0.7)), kanan = floating(label(new THREE.Group(), 'PAKAI', 1.9, TEAL, '#FFFFFF', 0.7)); lab.add(raksasa, nilai, kiri, kanan);
    const sniff = (from, n) => cium(n).flatMap((d) => [[from + d, [0.05, 0.05, 0], 22, 0.6], [from + d + 0.15, [0, 0, 0], 16, 0.7]]);
    const jongkok = 1.12, catat = { hands: { left: [0.45, 2.75, 0.95], right: [-0.45, 2.65, 0.9] }, poles: { left: [1, -0.2, 0], right: [-1, -0.2, 0] }, head: [0.02, 0.05, 0.04], lean: 0.1 };
    const intro = {
      penguji: actor('penguji', { at: [-1.62, 0.5, 1.15], phase: 1.1, start: catat, sinks: [[-5, jongkok]], looks: sniff(0.35, 3), exprs: [[0, 'blink'], [1.45, 'curious'], [3.4, 'blink'], [4.3, 'happy']], blinks: [2.4] }),
      mas: actor('mas', { at: [0.7, 0.4, 0], phase: 0.3, start: ANGKAT_R, exprs: [[0, 'curious']], blinks: every(0.9, 2.2, 5) }),
      tara: actor('tara', { at: [3.35, 1.1, -0.4], phase: 0.8, looks: [[S.gaji - 0.2, [0, -0.1, 0]]], blinks: every(1.1, 2.4, 6) }),
      gitu: actor('gitu', { at: [-3.95, 1.7, 0.6], turns: [[S.kaget - 0.05, 0.05, 13]], moves: [[S.orang - 0.1, P.tunjukL, 13, 0.65], [S.gaji, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'surprised'], [S.orang + 1.4, 'panic'], [S.gaji + 0.4, 'surprised']], blinks: [3.2] }),
    };
    const kenal = {
      penguji: actor('penguji', { at: [1.5, 0.5, -0.15], phase: 1.1, moves: [[S.nama + 0.3, { hands: { left: [1.7, 4.3, 0.7], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.7, -1, 0], right: [-1, 0, -0.6] }, head: [-0.06, 0.1, 0.05] }, 12, 0.7], [S.tugas, P.angkat, 11, 0.75]], blinks: every(S.nama + 0.8, 2.3, 3) }),
      gitu: actor('gitu', { at: [-2.0, 1.2, 0.35], moves: [[S.nama, P.tunjukL, 12, 0.7], [S.tugas + 0.2, 'eureka', 12, 0.7], [S.tugas + 1.8, P.angkat, 12, 0.7]], exprs: [[0, 'curious'], [S.tugas, 'happy'], [S.tugas + 1.7, 'confused']], blinks: every(S.nama + 0.5, 2.5, 3) }),
    };
    const oles = (y) => ({ hands: { left: [1.4, 5.68, -0.1], right: [0.42, 3.5 + y, 0.95] }, poles: { left: [1, -0.1, 0.1], right: [-0.8, -0.9, 0.2] }, head: [0.14, 0.28, 0] });
    const uji = {
      mas: actor('mas', { at: [0.9, 0.4, 0], phase: 0.3, moves: [[S.cara + 0.1, oles(0), 11, 0.8], [S.cara + 0.9, oles(0.22), 14, 0.8], [S.cara + 1.25, oles(-0.05), 14, 0.8], [S.cara + 1.6, oles(0.22), 14, 0.8], [S.cara + 1.95, oles(-0.05), 14, 0.8], [E.cara - 0.5, { ...ANGKAT_R, hands: { left: [1.35, 5.72, -0.15], right: [-1.35, 5.72, -0.15] }, poles: { left: [1, -0.1, 0.1], right: [-1, -0.1, 0.1] } }, 9, 0.82]], exprs: [[0, 'happy'], [S.nilai, 'curious']], blinks: every(S.cara + 0.7, 2.2, 4) }),
      penguji: actor('penguji', { at: [-1.42, 0.5, 1.15], phase: 1.1, start: catat, sinks: [[-5, jongkok]], looks: sniff(SN + 0.05, 3), exprs: [[0, 'blink'], [SN + 1.1, 'surprised']] }),
      gitu: actor('gitu', { at: [-3.55, 1.6, 0.5], moves: [[S.cara, P.tunjukL, 12, 0.7], [SN + 0.2, 'kaget', 13, 0.65]], exprs: [[0, 'curious'], [SN + 0.1, 'surprised']], blinks: every(S.cara + 1, 2.4, 3) }),
    };
    const ambil = { hands: { left: [1.05, 2.9, 0.7], right: [-0.4, 4.05, 1.4] }, poles: { left: [1, 0, -0.3], right: [-1, -0.7, 0] }, head: [0.16, 0, 0] };
    const belajar = { penguji: actor('penguji', { at: [1.2, 0.3, 0], phase: 1.1, start: ambil, looks: sniff(S.latih + 0.4, 3), exprs: [[0, 'blink'], [S.latih + 1.5, 'eureka']] }), gitu: actor('gitu', { at: [-2.75, 1.1, 0.35], moves: [[S.latih, P.tunjukL, 12, 0.7], [S.tahu - 0.12, P.bisik, 10, 0.8]], turns: [[S.tahu - 0.15, 0.05, 9]], exprs: [[0, 'happy'], [S.tahu - 0.1, 'curious']], blinks: every(S.latih + 0.8, 2.2, 3) }) };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.segar, P.atas, 12, 0.7], [S.segar + 1.3, P.angkat, 12, 0.7], [S.bakteri, P.kiri, 12, 0.7], [S.bakteri + 1.7, 'kaget', 14, 0.62]], exprs: [[0, 'curious'], [S.segar + 1.2, 'surprised'], [S.bakteri, 'curious'], [S.bakteri + 1.6, 'panic']], blinks: every(S.segar + 0.8, 2.5, 5) });
    const pamer = { hands: { left: [1.42, 5.66, -0.1], right: [-0.95, 2.8, 0.55] }, poles: { left: [1, -0.1, 0.1], right: [-1, 0, -0.2] }, head: [-0.05, 0.2, -0.08] };
    const outro = {
      tara: actor('tara', { at: [2.2, 1.0, -0.2], phase: 0.8, moves: [[S.minus - 0.5, { hands: { left: [1.05, 2.45, 0.1], right: [-1.35, 3.0, 1.1] }, poles: { left: [1, 0, -0.6], right: [-1, -0.4, 0] }, head: [-0.05, -0.05, 0] }, 12, 0.72]], looks: [[S.punyaku + 0.6, [0, -0.35, 0.05]], [S.minus - 0.2, [0, 0, 0]]], exprs: [[0, 'happy'], [S.punyaku + 0.9, 'confused']], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.75, 1.2, 0.2], moves: [[S.punyaku - 0.25, pamer, 11, 0.7], [S.minus + 0.6, 'kaget', 14, 0.6], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.minus + 0.4, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0'), LAB = new THREE.Color('#E6F0F2'), hide = () => { for (const o of [stik, vial, papan]) o.visible = false; };
    const bersih = () => { hide(); raksasa.visible = nilai.visible = kiri.visible = kanan.visible = false; lab.userData.papan.visible = true; };
    return {
      cues: { TO_STUDIO, TO_CARA, TO_LATIH, TO_KULIT, TO_END, SN },
      scenes: [
        { from: 0, set: lab, bg: LAB, cast: intro, update: bersih, mulut: (n, t) => (n === 'penguji' ? 'smile' : n === 'mas' ? 'flat' : undefined) },
        { from: TO_STUDIO, set: lab, bg: LAB, cast: kenal, update(t) { bersih(); lab.userData.papan.visible = false; place(raksasa, 2.9 * show(S.tugas + 0.3, TO_CARA + 1, t)); raksasa.position.set(-0.1, 7.75, 0.2); raksasa.rotation.set(0.1, 0.35 * Math.sin(t * 1.5), 0.12); } },
        { from: TO_CARA, set: lab, wipe: false, bg: LAB, cast: uji, hidden: (n, t) => n === 'penguji' && t < SN - 0.35, mulut: (n) => (n === 'mas' || n === 'penguji' ? 'smile' : undefined), update(t) { bersih(); lab.userData.papan.visible = false; place(kanan, show(S.cara + 1.3, S.nilai - 0.1, t)); kanan.position.set(3.0, 3.7, 1.2); place(kiri, show(E.cara - 0.6, S.nilai - 0.1, t)); kiri.position.set(-1.6, 4.0, 1.2); place(nilai, show(SN + 0.9, TO_LATIH + 1, t)); nilai.position.set(-0.2, 8.7, 0.2); nilai.userData.draw({ a: Math.round(7 * smooth(SN + 1.1, SN + 1.6, t)), b: Math.round(2 * smooth(SN + 1.6, SN + 1.9, t)) }); },
          after(t) { if (t < E.cara - 0.45) grab('mas', 'R', stik, 'deodoran', 'wrap_grip', { rot: [0.1, 0, -0.5] }); const g = models.penguji; if (g.visible) g.position.x -= 2.2 * (1 - smooth(SN - 0.35, SN, t)); } },
        { from: TO_LATIH, set: latih, wipe: false, bg: LAB, cast: belajar, mulut: (n) => (n === 'penguji' ? 'smile' : undefined), update() { hide(); latih.userData.b[3].visible = false; }, after() { grab('penguji', 'R', vial, 'botol_sampel', 'wrap_grip', { rot: [0.12, 0, -0.08] }); } },
        { from: TO_KULIT, set: kulit, wipe: false, bg: WALL, cast: { gitu: jelas }, update(t) { hide(); const { g, tetes, kuman, bau, PORI } = kulit.userData; g.position.set(0, 7.35, 0); g.rotation.set(0.24, -0.1, 0); g.scale.setScalar(0.98 * pop(TO_KULIT + 0.05, t));
            tetes.forEach((o, i) => { const a = S.segar + 0.25 + i * 0.34, k = smooth(a, a + 0.55, t), x = PORI[i % 3], geser = smooth(a + 0.5, a + 1.2, t) * (i > 2 ? 0.85 : -0.75), makan = 1 - 0.75 * smooth(S.bakteri + 1.2 + 0.15 * i, S.bakteri + 2.4 + 0.15 * i, t); o.visible = k > 0.01; o.position.set(x + geser, mix(0.25, 1.05, k) - 0.12 * Math.abs(geser), 0.45 + 0.3 * (i > 2 ? 1 : 0)); const w = 1 + 0.06 * Math.sin(t * 7 + i); o.scale.set(k * makan * w, k * makan / w, k * makan * w); });
            kuman.forEach((o, i) => { const a = S.bakteri + 0.55 + i * 0.18, h = 5.5, G = 42, f = Math.sqrt(2 * h / G), u = t - a + f, X = -3.0 + i * 1.95, T = t - a, y = u < 0 ? h : T < 0 ? h - G * u * u / 2 : 0, q = T > 0 ? Math.exp(-7 * T) * Math.cos(20 * T) : 0; o.visible = u > 0; const jalan = T > 0.5 ? 0.22 * Math.sin(t * 3 + i) : 0; o.position.set(X + jalan, 1.12 + y + 0.05 * Math.abs(Math.sin(t * 8 + i)) * (T > 0.5 ? 1 : 0), 0.75); o.scale.set(1.25 * (1 + 0.2 * q), 1.25 * (1 - 0.25 * q), 1.25); o.rotation.z = 0.12 * Math.sin(t * 8 + i); });
            bau.forEach((m, i) => { const u = (t - S.bakteri - 1.5) * 0.55 - i / 12, v = u % 1; m.visible = u > 0; if (u > 0) { m.position.set(-3.0 + (i % 4) * 1.95 + 0.35 * Math.sin(v * 8 + i), 1.8 + 3.0 * v, 0.6); m.scale.setScalar(Math.max(0.01, (0.6 + 0.9 * v) * Math.min(1, 4 * v, 3 * (1 - v)))); } }); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update: hide, after(t) { if (t > S.minus - 0.62) grab('tara', 'R', papan, 'papan_nilai', 'wrap_grip', { rot: [0, -0.1, 0.05] }); papan.visible = t > S.minus - 0.62; papan.scale.setScalar(papan.visible ? pop(S.minus - 0.62, t, 0.2) + 0.001 : 1); } },
      ],
      shots: [['potong', 0], [0, -0.3, 5.0, 8.8], [1.35, -0.3, 5.0, 8.4], [S.orang + 0.3, -0.3, 6.0, 18.4], [E.gaji, -0.2, 6.0, 17.6], [S.kaget + 0.35, -3.95, 5.5, 8.6], [TO_STUDIO, -3.95, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, -0.2, 6.4, 17.6], [TO_CARA, -0.2, 6.5, 16.6], ['potong', TO_CARA], [TO_CARA, -0.1, 6.2, 17.4], [SN - 0.4, -0.1, 6.3, 17], [SN + 0.3, -0.3, 6.3, 16.2], [TO_LATIH, -0.3, 6.4, 16], ['potong', TO_LATIH], [TO_LATIH, 0, 5.8, 15.4], [E.latih, 0.3, 5.6, 14], [S.tahu + 0.15, -2.75, 5.4, 8.8], [TO_KULIT, -2.75, 5.4, 8.4],
        ['potong', TO_KULIT], [TO_KULIT, 0, 6.5, 18.6], [S.bakteri, 0, 6.5, 17.6], [TO_END, 0, 6.5, 17.0],
        ['potong', TO_END], [TO_END, 0.1, 6.1, 16.6], [E.punyaku, 0.1, 5.9, 15.4], [S.minus, 0.5, 5.8, 13.8], [E.minus, 0.5, 5.8, 13.4], [S.tawa, 0.1, 6.0, 15.4], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('SNIF SNIF', W / 2, 1540, 150, show(0.3, 1.3, t), TEAL, -0.08); stamp('PENGUJI BAU', W / 2, 1610, 115, show(S.nama + 0.6, S.tugas + 0.2, t), TEAL); stamp('DEODORAN', W / 2, 1610, 130, show(S.tugas + 0.9, TO_CARA, t), ORANGE); stamp('SNIF SNIF', W / 2, 1610, 140, show(SN + 0.05, SN + 1.0, t), TEAL, -0.06); stamp('DIKASIH NILAI', W / 2, 1610, 105, show(SN + 1.15, TO_LATIH, t), ORANGE); stamp('SNIF SNIF', W / 2, 1610, 140, show(S.latih + 0.4, E.latih, t), TEAL, -0.06);
        stamp('HAMPIR NGGAK BAU', W / 2, 1610, 80, show(S.segar + 1.0, S.bakteri - 0.05, t), '#4DA3D9'); stamp('BAKTERI!', W / 2, 1610, 140, show(S.bakteri + 0.6, TO_END - 0.3, t), '#8F5AB8');
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_CARA ? 'Ada standarnya: ASTM E1207' : t < TO_LATIH ? 'Angka di papan cuma contoh' : t < TO_KULIT ? 'Penguji dipilih dan dilatih dulu (ASTM E1207)' : 'Sumber: University of York. Ukuran cuma ilustrasi'], W / 2, 1765, t > S.tahu - 0.1 && t < S.segar - 0.3 ? 0 : 1);
      },
    };
  },
});
