// Episode "Andai Bumi berhenti berputar sedetik?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { mobil } from './mobil.js';
import { earthTexture } from './pantai.js';
import { INK, RED, ORANGE, TEAL, W, stamp, note, show } from './alat.js';
import { direct, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['andai', 'gitu', 1.7, 'Andai Bumi juga berhenti|sebentar aja. *Sedetik!*', { baca: 'Sempoyongan, habis muter-muter', blok: 1 }],
  ['terbang', 'tara', 0.5, 'Kamu bakal *terlempar.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['diam', 'gitu', 0.9, 'Sekarang pun, sebenarnya|kita *nggak diam.*', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['cepat', 'gitu', 0.5, 'Di Indonesia, tanah ikut berputar|hampir *1.700 km per jam!*', { say: 'Di Indonesia, tanah ikut berputar hampir seribu tujuh ratus kilometer per jam!', tag: 'surprised', baca: 'Angka dibaca jelas' }],
  ['bareng', 'gitu', 1.0, 'Nggak kerasa, karena kita|ikut bergerak *bareng Bumi.*', { baca: 'Menenangkan' }],
  ['bus', 'gitu', 0.4, 'Kayak di dalam *bus* yang mulus.', { baca: 'Santai' }],
  ['rem', 'gitu', 0.7, 'Nah, kalau *ngerem mendadak...*', { say: 'Nah, kalau ngerem mendadak...', baca: 'Menggantung, tegang' }],
  ['laju', 'gitu', 1.9, 'Bumi berhenti, tapi isinya|tetap melaju ke *timur!*', { tag: 'surprised', baca: 'Heboh' }],
  ['udara', 'gitu', 0.7, 'Udara sama laut|juga *ikut melaju.*', { baca: 'Ngeri' }],
  ['tahu', 'gitu', 1.1, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['lambat', 'gitu', 0.5, 'Bumi memang lagi *melambat.*', { baca: 'Membuka rahasia' }],
  ['mili', 'gitu', 0.5, 'Tiap seratus tahun, sehari jadi|lebih lama sekitar *2 milidetik.*', { say: 'Tiap seratus tahun, sehari jadi lebih lama sekitar dua milidetik.', baca: 'Angka dibaca jelas' }],
  ['tidur', 'gitu', 1.0, 'Berarti aku bisa *tidur*|lebih lama dua milidetik!', { baca: 'Girang', blok: 4 }],
  ['tunggu', 'tara', 0.6, 'Tunggu *seratus tahun* dulu.', { baca: 'Sangat datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  andai: [0.00, 3.24], terbang: [49.20, 50.54], kaget: [3.85, 4.08], kokgitu: [52.6, 53.96], diam: [6.03, 8.80],
  cepat: [9.82, 15.19], bareng: [15.95, 18.72], bus: [19.29, 20.87], rem: [21.62, 23.47], laju: [23.73, 27.68],
  udara: [28.31, 29.99], tahu: [31.34, 32.40], lambat: [33.37, 35.17], mili: [36.41, 40.69], tidur: [41.86, 44.89],
  tunggu: [51.31, 52.40], tawa: [44.97, 45.59], hal: [54.36, 55.92],
};
const RB = 2.05, GX = 0, GY = 7.75;
function rumah(c) { const o = new THREE.Group(); box(o, '#FFF6E2', 0, 0.2, 0, 0.5, 0.42, 0.46, 0.03, 0.003); const r = mesh(new THREE.ConeGeometry(0.46, 0.34, 4).rotateY(Math.PI / 4), toon(c, 0.003), o, V(0, 0.57)); r.scale.z = 0.95; box(o, '#8F5A2E', 0, 0.12, 0.24, 0.13, 0.25, 0.03, 0.01, 0.0015); box(o, '#BDE7F0', 0.16, 0.24, 0.24, 0.1, 0.1, 0.03, 0.01, 0.0015); return o; }
function pohon() { const o = new THREE.Group(); rod(o, '#8F5A2E', [0, -0.05, 0], [0, 0.36, 0], 0.05, 0.04, 0.003); for (const [x, y, r] of [[0, 0.58, 0.25], [-0.16, 0.44, 0.17], [0.16, 0.44, 0.17]]) ball(o, '#4E9A57', x, y, 0, r, undefined, undefined, 0.003); return o; }
/** Bumi dilihat dari atas Kutub Utara: putarannya berlawanan jarum jam, jadi arah putar = timur. */
function buildBumi() {
  const s = buildPanggung('#C3CCE6'), o = new THREE.Group(); s.add(o); o.position.set(GX, GY, 0);
  for (let i = 0; i < 40; i++) mesh(new THREE.SphereGeometry(0.03 + 0.04 * rand(i, 5), 8, 6), new THREE.MeshBasicMaterial({ color: '#FFFFFF' }), s, V(-8 + 16 * rand(i), 5.5 + 10 * rand(i, 2), -5));
  const sumbu = new THREE.Group(); sumbu.rotation.x = Math.PI / 2; o.add(sumbu); const mat = toon('#FFFFFF', 0.0045).clone(); mat.map = earthTexture(); mat.userData = { line: 0.03 }; const globe = mesh(new THREE.SphereGeometry(RB, 64, 40), mat, sumbu);
  ball(o, '#FC6A01', 0, 0, RB, 0.13);
  // laut: gelombang yang melaju mengelilingi khatulistiwa
  const shape = new THREE.Shape(), n = 220, crest = (a) => { let h = 0.05; for (const c of [0.55, 2.65, 4.75]) { const d = Math.atan2(Math.sin(a - c), Math.cos(a - c)); h += 0.42 * Math.exp(-((d / (d > 0 ? 0.13 : 0.34)) ** 2)); } return RB + h; };
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r = crest(a); i ? shape.lineTo(r * Math.cos(a), r * Math.sin(a)) : shape.moveTo(r, 0); } const hole = new THREE.Path(); hole.absarc(0, 0, RB - 0.12, 0, Math.PI * 2, true); shape.holes.push(hole);
  const laut = mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.7, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, curveSegments: 90 }).translate(0, 0, -0.35), toon('#2468B8', 0.004), o);
  const angin = Array.from({ length: 9 }, (_, i) => { const m = mesh(new THREE.TorusGeometry(RB + 0.55 + 0.17 * (i % 3), 0.032, 8, 40, 0.42), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true }), o, V(0, 0, 0.35)); m.userData.a = i * Math.PI * 2 / 9; return m; });
  const isi = [['r', '#E8533F'], ['p'], ['m', '#4DA3D9'], ['r', '#20A6AB'], ['p'], ['m', '#F7C65B'], ['r', '#FC6A01'], ['p'], ['m', '#E8533F'], ['p']].map(([k, c], i) => { const pivot = new THREE.Group(), body = new THREE.Group(); o.add(pivot); pivot.add(body); const x = k === 'r' ? rumah(c) : k === 'p' ? pohon() : mobil(c); if (k === 'm') { x.scale.set(-0.17, 0.17, 0.17); x.scale.x = 0.17; x.rotation.y = Math.PI; } body.add(x); return { k, a: i * Math.PI * 2 / 10, pivot, body, i }; });
  const panah = new THREE.Group(); o.add(panah); mesh(new THREE.TorusGeometry(RB + 1.05, 0.075, 10, 60, 0.95), toon(ORANGE, 0.004), panah); const tip = mesh(new THREE.ConeGeometry(0.24, 0.45, 20), toon(ORANGE, 0.004), panah, V((RB + 1.05) * Math.cos(0.95), (RB + 1.05) * Math.sin(0.95))); tip.rotation.z = 0.95 + 0.1; panah.rotation.z = Math.PI / 2 - 0.45;
  floating(o); s.userData = { o, globe, laut, angin, isi, panah }; return s;
}
function buildBus() { // bagian dalam bus dilihat dari samping, melaju ke kanan
  const s = new THREE.Group(), luar = new THREE.Group(); s.add(luar); box(luar, '#BDE7F0', 0, 9, -9, 60, 26, 0.2, 0.01, 0); box(luar, '#9CCB7A', 0, 1.6, -8.6, 60, 5.6, 0.2, 0.01, 0);
  const lewat = Array.from({ length: 9 }, (_, i) => { const o = new THREE.Group(); if (i % 3 === 0) { box(o, ['#F2A283', '#9FD3C7', '#F7C65B'][i / 3], 0, 2.6, 0, 3.2, 6.5, 0.6, 0.08); for (let k = 0; k < 4; k++) box(o, '#FFF6E2', k % 2 ? 0.75 : -0.75, 3.0 + 1.6 * Math.floor(k / 2), 0.32, 0.8, 0.95, 0.06, 0.03, 0.002); } else { rod(o, '#8F5A2E', [0, 0, 0], [0, 3.6, 0], 0.24, 0.18); for (const [a, b, r] of [[0, 4.7, 1.25], [-0.8, 4.1, 0.85], [0.8, 4.1, 0.85]]) ball(o, '#6DBB63', a, b, 0, r); } o.position.z = -7.5; luar.add(o); return o; });
  box(s, '#8A8496', 0, -0.4, 0, 60, 0.8, 9, 0.01, 0); for (let i = -10; i <= 10; i++) box(s, '#7C768A', i * 1.6, 0.01, 0, 0.08, 0.03, 9, 0.01, 0);
  box(s, '#F7E8C8', 0, 1.6, -4.2, 60, 3.3, 0.4, 0.02); box(s, TEAL, 0, 3.0, -4.0, 60, 0.35, 0.2, 0.04); box(s, '#F7E8C8', 0, 14.0, -4.2, 60, 11.2, 0.4, 0.02); for (let i = -4; i <= 4; i++) box(s, '#F7E8C8', i * 5.2, 5.8, -4.2, 0.9, 5.4, 0.4, 0.1); 
  for (let i = -3; i <= 3; i++) { const g = new THREE.Group(); g.position.set(i * 3.4 - 0.4, 0, -3.0); s.add(g); box(g, '#4A7FC1', 0, 1.15, 0, 1.7, 0.45, 1.5, 0.18); box(g, '#4A7FC1', -0.78, 2.35, 0, 0.42, 2.5, 1.5, 0.18); box(g, '#4A4750', 0, 0.45, 0, 1.0, 0.9, 1.0, 0.05); }
  rod(s, '#F7C65B', [-20, 8.1, 0.9], [20, 8.1, 0.9], 0.11); rod(s, '#F7C65B', [3.75, 0, 0.35], [3.75, 8.1, 0.9], 0.11);
  const tali = new THREE.Group(); const pita = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 10).translate(0, -0.5, 0), toon('#2D292E', 0.003), tali), kait = new THREE.Group(); s.add(tali); mesh(new THREE.TorusGeometry(0.3, 0.065, 10, 32), toon('#2D292E', 0.003), kait, V(0, -0.3)); s.add(kait);
  const bebas = [-4.6, 1.1, 5.6].map((x) => { const g = new THREE.Group(); g.position.set(x, 8.1, 0.9); s.add(g); rod(g, '#2D292E', [0, 0, 0], [0, -0.75, 0], 0.055, 0.055, 0.003); mesh(new THREE.TorusGeometry(0.28, 0.06, 10, 32), toon('#2D292E', 0.003), g, V(0, -1.02)); return g; });
  const semangka = new THREE.Group(); ball(semangka, '#4E9A57', 0, 0, 0, 0.62); for (let i = 0; i < 6; i++) { const m = mesh(new THREE.TorusGeometry(0.622, 0.05, 6, 40, Math.PI), toon('#2F6B3C', 0), semangka); m.rotation.set(Math.PI / 2, 0, 0); m.rotation.order = 'YXZ'; m.rotation.y = i * Math.PI / 3; } rod(semangka, '#8F5A2E', [0, 0, 0.58], [0.06, 0.08, 0.78], 0.05, 0.04, 0.003); s.add(semangka);
  s.userData = { lewat, pita, tali, kait, bebas, semangka }; return s;
}
const jam = () => floating(board(new THREE.Group(), 7.6, 4.3, 1520, (c, w, h, { k = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); text(c, 'PANJANG SATU HARI', w / 2, 110, 84, INK); [['Sekarang', 1, '', TEAL, 330], ['100 tahun lagi', 1, '+ 0,002 detik', ORANGE, 590]].forEach(([n, v, x, col, y], i) => { text(c, n, 80, y - 70, 66, INK, 'left'); const L = (i ? k : 1) * 860; c.fillStyle = '#E4E9E8'; c.beginPath(); c.roundRect(80, y - 20, 1360, 96, 24); c.fill(); if (L > 40) { c.fillStyle = col; c.beginPath(); c.roundRect(80, y - 20, L, 96, 24); c.fill(); text(c, '1 hari', 80 + L / 2, y + 30, 64, '#FFFFFF'); } if (i && k > 0.98) { c.fillStyle = RED; c.fillRect(946, y - 34, 10, 124); text(c, x, 975, y + 30, 58, RED, 'left'); } }); }));

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/bumi.wav', cut: CUT,
  beeps: (S, E) => [...every(0.05, 0.28, 5).map((t, i) => [t, 420 + 40 * i, 0.2, 700 + 40 * i]), [S.cepat + 0.4, 180, 1.3, 520], ...every(S.bus - 0.2, 0.33, 5).map((t) => [t, 95, 0.1]), [E.rem + 0.15, 2100, 0.75, 1500], [E.rem + 0.75, 120, 0.2], [S.laju + 0.2, 1500, 0.3, 500], [S.laju + 0.35, 600, 1.8, 180], ...every(S.udara + 0.1, 0.5, 4).map((t) => [t, 380, 0.45, 760]), [S.mili + 1.6, 1320, 0.09], [S.mili + 1.75, 1760, 0.14]],
  build({ S, E, DURATION, actor, add, models, grab, scene }) {
    const TO_STUDIO = S.diam - 0.4, TO_BUS = S.bareng - 0.35, REM = E.rem + 0.15, TO_BUMI = S.laju - 0.5, STOP = S.laju + 0.15, TO_JAM = S.lambat - 0.3, TO_END = S.tidur - 0.85, HENTI = REM + 0.7;
    const warung = add(buildWarung()), bumi = add(buildBumi()), bus = add(buildBus()), papan = jam(); bumi.add(papan);
    const PUSING = { hands: { left: [1.75, 3.2, 0.25], right: [-1.75, 3.35, 0.25] }, poles: { left: [0.5, -1, -0.2], right: [-0.5, -1, -0.2] }, head: [0.06, 0, 0.16] }, MUTER = { hands: { left: [1.95, 4.1, 0.1], right: [-1.95, 4.1, 0.1] }, poles: { left: [0.3, -1, -0.2], right: [-0.3, -1, -0.2] }, head: [-0.1, 0, 0] };
    const intro = {
      tara: actor('tara', { at: [1.9, 1.2, -0.3], phase: 0.8, looks: [[S.terbang - 0.2, [0, -0.15, 0]]], blinks: every(1.1, 2.4, 5) }),
      gitu: actor('gitu', { at: [-1.6, 1.6, 0.2], start: MUTER, moves: [[1.35, PUSING, 9, 0.6], [S.andai + 1.1, P.angkat, 11, 0.7], [S.terbang, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], turns: [[S.kaget - 0.05, 0.05, 13]], exprs: [[0, 'laughing'], [1.35, 'confused'], [S.andai + 1.2, 'happy'], [S.terbang + 0.6, 'surprised']], blinks: [S.andai + 2.2] }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.diam, P.atas, 12, 0.7], [S.cepat, P.angkat, 12, 0.7], [S.cepat + 1.8, 'eureka', 13, 0.65], [STOP, 'kaget', 15, 0.6], [S.laju + 1.7, P.atas, 12, 0.7], [S.udara, P.kiri, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.lambat, P.atas, 12, 0.7], [S.mili, P.kiri, 12, 0.7], [S.mili + 1.7, P.angkat, 12, 0.7]], exprs: [[0, 'curious'], [S.cepat, 'surprised'], [S.cepat + 1.9, 'eureka'], [STOP - 0.3, 'surprised'], [S.laju + 1.0, 'panic'], [S.udara + 1.4, 'panic'], [S.tahu - 0.1, 'curious'], [S.lambat, 'happy'], [S.mili + 1.6, 'surprised']], blinks: every(S.diam + 1, 2.7, 12) });
    const gantung = { hands: { left: [1.05, 2.45, 0.1], right: [-1.75, 5.2, 0.7] }, poles: { left: [1, 0, -0.6], right: [-1, -0.5, 0] }, head: [0, 0.05, 0.03] };
    const naik = {
      gitu: actor('gitu', { at: [-1.15, 0.5, 0.12], start: gantung, exprs: [[0, 'happy'], [S.rem + 0.5, 'curious'], [REM, 'panic']], blinks: every(S.bareng + 0.8, 2.3, 5) }),
      tara: actor('tara', { at: [2.35, 0.1, 0.0], phase: 0.8, start: { hands: { left: [1.12, 4.15, 0.75], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.8, -1, 0], right: [-1, 0, -0.6] }, head: [0, 0, 0] }, exprs: [[0, 'happy'], [REM + 0.1, 'surprised'], [REM + 1.0, 'confused']], blinks: every(S.bareng + 1.2, 2.5, 4) }),
    };
    const outro = {
      tara: actor('tara', { at: [1.9, 1.2, -0.3], phase: 0.8, looks: [[S.tunggu - 0.3, [0, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.6, 1.4, 0.25], moves: [[S.tidur - 0.1, P.sorak, 13, 0.62], [S.tidur + 1.2, { hands: { left: [0.55, 4.55, 0.85], right: [0.2, 4.35, 1.0] }, poles: { left: [1, -0.6, 0], right: [-1, -0.7, 0] }, head: [0.05, 0, -0.32] }, 9, 0.8], [E.tidur + 0.2, P.angkat, 11, 0.7], [S.tunggu + 0.7, 'kaget', 14, 0.6], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.tidur + 1.25, 'blink'], [E.tidur + 0.2, 'happy'], [S.tunggu + 0.7, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), MALAM = new THREE.Color('#2B3563'), OM = 1.1;
    // posisi: jarak tempuh bus; mengerem dengan perlambatan tetap dari REM sampai HENTI
    const jarak = (t) => { const v = 9, a = Math.min(t, REM), b = clamp((t - REM) / (HENTI - REM)); return v * a + v * (HENTI - REM) * (b - b * b / 2); };
    // condong badan dan tali: ditarik ke depan selama rem, lalu mengayun balik dan reda
    const condong = (t) => { const u = t - REM, d = HENTI - REM; if (u < 0) return 0; if (u < d) return 1 - Math.exp(-7 * u) * Math.cos(5 * u); return Math.exp(-3.2 * (u - d)) * Math.cos(8.5 * (u - d)); };
    const layout = (t) => {
      const { o, globe, laut, angin, isi, panah } = bumi.userData, akhir = t >= TO_BUMI && t < TO_JAM, lambat = t >= TO_JAM;
      const th = akhir ? OM * (Math.min(t, STOP) - TO_BUMI) : lambat ? 0.8 * (t - TO_JAM) - 0.045 * (t - TO_JAM) ** 2 : OM * (t - TO_STUDIO), u = akhir ? Math.max(0, t - STOP) : 0;
      globe.rotation.y = th; const s = pop((akhir ? TO_BUMI : lambat ? TO_JAM : TO_STUDIO) + 0.05, t), up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t) * (t < TO_JAM ? 1 : 0); o.scale.setScalar(s * (lambat ? 0.8 : 1)); o.position.set(0, (lambat ? 7.0 : GY) + up + (u > 0 ? 0.12 * Math.exp(-6 * u) * Math.sin(40 * u) : 0), 0);
      const wv = smooth(S.udara - 0.1, S.udara + 0.6, t) * (akhir ? 1 : 0); laut.visible = wv > 0.01; laut.scale.setScalar(mix(0.8, 1, wv)); laut.rotation.z = th + OM * 0.95 * u;
      angin.forEach((m, i) => { m.visible = u > 0; m.rotation.z = m.userData.a + th + (1.5 + 0.25 * (i % 3)) * u; m.material.opacity = smooth(0.1, 0.6, u) * 0.85; });
      isi.forEach(({ k, a, pivot, body, i }) => { // terlempar searah putaran, melompat rendah, berguling, lalu berhenti karena gesekan
        const T = 1.5 + 0.5 * rand(i, 7), q = clamp(u / T), geser = (k === 'm' ? 1.15 : 0.85) * OM * T * (q - q * q / 2), hop = u > 0 ? (0.42 + 0.35 * rand(i, 3)) * Math.max(0, 4 * clamp(u / (0.6 * T)) * (1 - clamp(u / (0.6 * T)))) : 0, guling = (k === 'm' ? Math.PI : Math.PI / 2 * 1.0) * smooth(0, 0.75, q);
        pivot.rotation.z = a + th + geser - Math.PI / 2; const tengah = k === 'm' ? 0.18 : 0.26; body.position.set(0, RB - 0.03 + hop + tengah + (k !== 'm' ? 0.02 * smooth(0.3, 0.8, q) : 0), 0.15); body.rotation.z = guling; body.children[0].position.y = -tengah; if (k === 'm') body.children[0].userData.gulir?.(0); });
      panah.visible = !lambat; const kedip = akhir ? 1 : show(S.cepat, TO_BUS + 1, t); panah.scale.setScalar(Math.max(0.01, kedip)); panah.rotation.z = Math.PI / 2 - 0.45 + 0.06 * Math.sin(t * 5);
      papan.visible = false;
    };
    return {
      cues: { TO_STUDIO, TO_BUS, REM, HENTI, TO_BUMI, STOP, TO_JAM, TO_END },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, after(t) { const g = models.gitu, q = clamp(t / 1.45), w = Math.max(0, t - 1.3); g.rotation.y += -Math.PI * 4 * (1 - q) ** 2; const o = 0.13 * Math.exp(-0.75 * w) * Math.sin(5.2 * w) * smooth(1.3, 1.6, t); g.rotation.z += o; g.position.x -= 0.5 * o; } },
        { from: TO_STUDIO, set: bumi, bg: MALAM, cast: { gitu: jelas }, update: layout },
        { from: TO_BUS, set: bus, bg: SKY, cast: naik, update(t) { const { lewat, bebas, semangka } = bus.userData, d = jarak(t); lewat.forEach((o, i) => { o.position.x = 27 - ((d + i * 6) % 54); o.position.y = 0.4; }); const c = condong(t); bebas.forEach((g, i) => { g.rotation.z = 0.62 * c + 0.05 * Math.sin(t * 6 + i); }); const u = Math.max(0, t - REM), dd = HENTI - REM, x = -3.9 + Math.min(6.6, 9 * (u < dd ? u * u / (2 * dd) : dd / 2 + (1 - Math.exp(-1.1 * (u - dd))) / 1.1) * 0.75); semangka.position.set(x, 0.64, 2.4); semangka.rotation.z = -(x + 3.9) / 0.62; },
          after(t) { const c = condong(t), bob = 0.025 * Math.sin(t * 13) * (t < REM ? 1 : 0), { tali, pita, kait } = bus.userData; for (const [n, k] of [['gitu', 0.2], ['tara', 0.07]]) { const g = models[n]; g.rotation.z -= k * c; g.position.y += Math.abs(bob); } scene.updateMatrixWorld(); grab('gitu', 'R', kait, 'pegangan_bus', 'wrap_grip'); scene.updateMatrixWorld(); const p = bus.worldToLocal(kait.localToWorld(V(0, 0, 0))), a = V(-2.7, 8.1, 0.9), v = p.clone().sub(a); tali.position.copy(a); tali.quaternion.setFromUnitVectors(V(0, -1, 0), v.clone().normalize()); pita.scale.y = v.length(); } },
        { from: TO_BUMI, set: bumi, wipe: false, bg: MALAM, cast: { gitu: jelas }, update: layout },
        { from: TO_JAM, set: bumi, wipe: false, bg: MALAM, cast: { gitu: jelas }, update(t) { layout(t); const k = smooth(S.mili - 0.25, S.mili + 0.15, t), { o } = bumi.userData; o.scale.multiplyScalar(Math.max(0.01, 1 - k)); o.visible = k < 0.99; place(papan, show(S.mili - 0.05, TO_END + 1, t)); papan.position.set(0, 7.95, 0.3); papan.userData.draw({ k: smooth(S.mili + 0.6, S.mili + 1.5, t) }); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro },
      ],
      shots: [['potong', 0], [0, -0.5, 5.6, 13.4], [1.5, -0.4, 5.7, 12.6], [S.andai + 1.2, 0.1, 5.9, 16], [E.terbang, 0.1, 5.9, 15.4], [S.kaget + 0.35, -1.6, 5.5, 8.6], [TO_STUDIO, -1.6, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.4, 19], [S.cepat, 0, 6.4, 18], [TO_BUS, 0, 6.4, 17.4], ['potong', TO_BUS], [TO_BUS, 0.2, 5.8, 17], [S.rem, 0.2, 5.8, 16.2], [REM, 0.2, 5.6, 15.4], [TO_BUMI, 0.5, 5.6, 15.8],
        ['potong', TO_BUMI], [TO_BUMI, 0, 6.4, 18.4], [STOP + 0.8, 0, 6.6, 17], [S.tahu - 0.15, 0, 6.4, 17.4], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_JAM, 0, 4.0, 8.0], ['potong', TO_JAM], [TO_JAM, 0, 6.4, 18.6], [TO_END, 0, 6.4, 17.2],
        ['potong', TO_END], [TO_END, 0.1, 6.0, 16.6], [E.tidur, 0, 5.8, 14.8], [S.tunggu, 0.2, 5.8, 14.8], [S.tawa, 0.1, 6.0, 15.4], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('1.700 KM/JAM', W / 2, 1610, 118, show(S.cepat + 1.4, TO_BUS - 0.2, t), ORANGE); stamp('CIIIT!', W / 2, 1560, 170, show(REM, REM + 0.95, t), RED, -0.08); stamp('BERHENTI!', W / 2, 1610, 130, show(STOP, STOP + 0.9, t), RED); stamp('KE TIMUR!', W / 2, 1610, 135, show(STOP + 1.05, S.udara, t), ORANGE); stamp('WUUUSH!', W / 2, 1610, 140, show(S.udara + 0.5, S.tahu - 0.2, t), '#4DA3D9', -0.06); stamp('+2 MILIDETIK', W / 2, 1610, 112, show(S.mili + 1.6, TO_END - 0.2, t), ORANGE);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_BUS ? 'Dilihat dari atas Kutub Utara. Sekitar 1.670 km/jam di khatulistiwa' : t < TO_BUMI ? 'Cuma perumpamaan' : t < TO_JAM ? 'Ilustrasi, ukuran tidak sesuai skala' : t < S.mili ? 'Sumber: Scientific American' : 'Rata-rata 1,7 milidetik per abad. Panjang batang tidak sesuai skala'], W / 2, 1765, t > S.tahu - 0.1 && t < S.lambat - 0.3 ? 0 : 1, t < TO_BUS || t > TO_BUMI ? '#2B3563' : '#FFFFFF');
      },
    };
  },
});
