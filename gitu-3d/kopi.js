// Episode "Ada orang yang kerjanya nyeruput kopi?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { buildKepala, AROMA, BIBIR } from './kepala.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['siapa', 'gitu', 1.35, 'Ih, siapa sih yang minum kopi|*berisik banget?*', { baca: 'Terganggu', blok: 1 }],
  ['kerja', 'tara', 0.5, 'Itu *lagi kerja.*', { baca: 'Datar' }],
  ['hah', 'gitu', 0.4, 'Hah? *Nyeruput kopi*|itu kerjaan?', { tag: 'surprised', baca: 'Nggak percaya' }],
  ['kaget', 'gitu', 0.3, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['nama', 'gitu', 0.9, 'Salah satunya namanya|*Q Grader.*', { baca: '"Kyu greder"', blok: 2 }],
  ['tugas', 'gitu', 0.4, 'Tugasnya, menilai *kualitas kopi.*', { baca: 'Jelas' }],
  ['cium', 'gitu', 0.5, 'Pertama, *dicium.*', { baca: 'Tenang' }],
  ['seruput', 'gitu', 0.9, 'Terus, *diseruput* dari sendok.', { baca: 'Mulai semangat' }],
  ['sengaja', 'gitu', 1.75, 'Berisiknya memang *disengaja!*', { tag: 'excited', baca: 'Seru' }],
  ['nyebar', 'gitu', 0.5, 'Kopinya jadi *nyebar di mulut,*|dan aromanya *naik ke hidung.*', { baca: 'Menjelaskan, pelan' }],
  ['rasa', 'gitu', 0.8, 'Soalnya, rasa kopi itu|gabungan *lidah* sama *hidung.*', { baca: 'Yakin', blok: 3 }],
  ['tahu', 'gitu', 0.7, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik' }],
  ['buang', 'gitu', 0.6, 'Habis diseruput, kopinya|boleh *dibuang lagi!*', { tag: 'surprised', baca: 'Heran' }],
  ['kafein', 'gitu', 0.4, 'Biar nggak *kebanyakan kafein.*', { baca: 'Santai' }],
  ['kursus', 'gitu', 0.7, 'Kursusnya aja *enam hari.*', { baca: 'Kagum' }],
  ['ujian', 'gitu', 0.4, 'Ujiannya *sembilan,*|dan semuanya harus lulus!', { baca: 'Makin kagum' }],
  ['bisa', 'gitu', 1.1, 'Sini, *aku juga bisa!*', { baca: 'Sok jago', blok: 4 }],
  ['tanah', 'gitu', 1.7, 'Hmm... rasanya kayak *tanah.*', { tag: 'confused', baca: 'Bingung' }],
  ['cuci', 'tara', 0.6, 'Itu air bekas *cuci sendok.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.9, '', { tag: 'laugh', baca: 'Tawa pasrah' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  siapa: [0.00, 2.55], kerja: [51.81, 52.98], hah: [3.05, 5.55], kaget: [5.96, 6.16], kokgitu: [55.33, 56.69],
  nama: [7.52, 9.66], tugas: [10.09, 11.87], cium: [12.54, 13.90], seruput: [14.76, 15.95], sengaja: [16.52, 17.99],
  nyebar: [18.43, 21.21], rasa: [21.79, 24.70], tahu: [25.28, 25.90], buang: [26.77, 29.06], kafein: [29.96, 31.41],
  kursus: [32.18, 33.43], ujian: [34.14, 36.62], bisa: [37.30, 38.47], tanah: [46.39, 47.58], cuci: [53.67, 55.13],
  tawa: [48.35, 48.70], hal: [57.09, 58.65],
};
const KOPI = '#5B3420';
function sendok(s = 1) { // gagang dari 0 ke +x, cekungan di ujung; 1 = ukuran asli
  const o = new THREE.Group(), pts = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; pts.push([0.2 * Math.sin(a), -0.13 * Math.cos(a)]); }
  rod(o, '#C9D3D2', [-0.12, 0.02, 0], [0.72, 0, 0], 0.045, 0.03, 0.0035); const bowl = lathe(o, '#C9D3D2', [...pts, [0.175, 0], [0.12, -0.07], [0, -0.1]], 0.0035); bowl.position.x = 0.86; bowl.scale.x = 1.25;
  const isi = ball(o, KOPI, 0.86, -0.02, 0, 0.2, 0.045, 0.15, 0); o.userData.isi = isi; o.scale.setScalar(s); return o;
}
const cangkir = (c = '#FFFFFF') => { const o = new THREE.Group(); lathe(o, c, [[0, 0], [0.34, 0], [0.5, 0.62], [0.45, 0.62], [0.4, 0.5], [0, 0.5]]); lathe(o, KOPI, [[0, 0.5], [0.42, 0.5], [0.42, 0.52], [0, 0.52]], 0); return o; };
function gelasCuci() { const o = new THREE.Group(); lathe(o, '#D6EEF2', [[0, 0], [0.33, 0], [0.4, 0.95], [0.36, 0.95], [0.34, 0.78], [0, 0.78]]); lathe(o, '#A08A70', [[0, 0.78], [0.345, 0.78], [0.345, 0.8], [0, 0.8]], 0); for (const [x, z, a, b] of [[0.1, -0.05, 0.28, 0.3], [-0.12, -0.12, -0.25, -0.2]]) { const s = sendok(1.05); s.userData.isi.visible = false; s.position.set(x, 0.5, z); s.rotation.set(b, 0, Math.PI / 2 - a); o.add(s); } return o; }
const uap = (parent, n = 5) => Array.from({ length: n }, () => { const m = ball(parent, '#FFFFFF', 0, 0, 0, 0.16, 0.16, 0.12, 0); m.material = new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, depthWrite: false }); return floating(m); });
const naik = (list, t, x, y, z, high, sway = 0.12, on = 1) => list.forEach((m, i) => { const u = (t * 0.55 + i / list.length) % 1; m.visible = on > 0.02; m.position.set(x + sway * Math.sin(u * 7 + i * 2), y + high * u, z); m.scale.setScalar(Math.max(0.01, on * (0.7 + 1.1 * u))); m.material.opacity = 0.75 * Math.sin(Math.PI * u); });

function buildMeja() { // ruang uji: meja panjang dengan lima mangkuk
  const s = buildPanggung('#D8A56C'); box(s, '#CFE3DD', 0, 9, -6, 60, 20, 0.3, 0.01, 0); box(s, '#FFFFFF', 0, 0.4, -5.8, 60, 0.8, 0.15, 0.03);
  for (let r = 0; r < 2; r++) { box(s, '#9A6235', 1.4, 8.5 + r * 2.1, -5.3, 6.4, 0.16, 0.9); for (let i = 0; i < 6; i++) { const q = lathe(s, ['#E8533F', '#F7C65B', '#20A6AB'][(i + r) % 3], [[0, 0], [0.38, 0], [0.38, 0.95], [0.3, 1.05], [0, 1.05]]); q.position.set(-1.2 + i * 1.05, 8.58 + r * 2.1, -5.2); } }
  box(s, '#B9783F', 0.9, 1.2, 1.9, 5.8, 2.4, 1.1); box(s, '#8F5A2E', 0.9, 2.48, 1.9, 6.2, 0.2, 1.5);
  const cups = Array.from({ length: 5 }, (_, i) => { const c = cangkir(); c.position.set(-1.5 + i * 1.2, 2.58, 2.0); s.add(c); return c; }), ember = new THREE.Group();
  lathe(ember, '#B9C2C6', [[0, 0], [0.42, 0], [0.62, 0.9], [0.68, 0.95], [0.6, 0.95], [0.55, 0.85], [0, 0.4]]); ember.position.set(-0.35, 2.58, 2.0); s.add(ember); s.userData = { cups, ember }; return s;
}
const nilai = () => floating(board(new THREE.Group(), 4.4, 3.7, 1100, (c, w, h, { n = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); text(c, 'LEMBAR NILAI', w / 2, 110, 104, ORANGE); ['Aroma', 'Rasa', 'Asam', 'Tekstur'].forEach((r, i) => { const y = 280 + i * 165; text(c, r, 80, y, 92, INK, 'left'); for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(590 + k * 100, y - 4, 36, 0, 7); c.fillStyle = i * 5 + k < n && k < [4, 5, 3, 4][i] ? TEAL : '#D3DAD9'; c.fill(); } }); }));
const kalender = () => floating(board(new THREE.Group(), 4.6, 4.4, 1150, (c, w, h, { n = 1 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = RED; c.fillRect(0, 0, w, 250); text(c, 'HARI KE-', w / 2, 135, 130, '#FFFFFF'); text(c, String(n), w / 2, 700, 640, INK); }));
const ujian = () => floating(board(new THREE.Group(), 7.4, 5.0, 1480, (c, w, h, { n = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const x = 270 + (i % 3) * 470, y = 185 + Math.floor(i / 3) * 315; c.lineWidth = 8; c.strokeStyle = '#D3DAD9'; c.beginPath(); c.roundRect(x - 205, y - 130, 410, 260, 34); c.stroke(); if (i >= n) { text(c, String(i + 1), x, y + 6, 130, '#D3DAD9'); continue; } c.save(); c.translate(x, y); c.rotate(-0.12); c.lineWidth = 14; c.strokeStyle = GREEN; c.beginPath(); c.roundRect(-180, -72, 360, 144, 26); c.stroke(); text(c, 'LULUS', 0, 6, 94, GREEN); c.restore(); } }));

const KE_MULUT = { hands: { left: [0.62, 2.95, 1.3], right: [-0.86, 4.62, 1.45] }, poles: { left: [1, -0.2, 0], right: [-0.9, -0.8, 0] }, head: [0.02, 0.06, 0] };
const KE_CANGKIR = { ...KE_MULUT, hands: { left: [0.62, 2.95, 1.3], right: [-0.52, 3.75, 1.5] }, head: [0.12, 0, 0] };
const jalur = (pts, u) => { const n = pts.length - 1, q = clamp(u) * n, i = Math.min(n - 1, Math.floor(q)); return [mix(pts[i][0], pts[i + 1][0], q - i), mix(pts[i][1], pts[i + 1][1], q - i)]; };
const srup = (at) => [at, 900, 0.62, 3400], sluk = [0.25, 3.5, 4.7]; // detik seruput di pembuka

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES,
  vo: 'audio/kopi.wav', cut: CUT,
  beeps: (S, E) => [...[sluk[0], S.kerja - 0.1, E.seruput + 0.15, S.sengaja + 0.9, E.bisa + 0.65].map(srup), [E.buang - 0.6, 2600, 0.35, 900], ...every(S.kursus + 0.3, 0.2, 6).map((t) => [t, 700, 0.04]), ...every(S.ujian + 0.35, 0.17, 9).map((t) => [t, 210, 0.07]), [S.cuci + 0.4, 330, 0.08]],
  build({ S, E, DURATION, actor, add, muka, grab, press }) {
    const TO_STUDIO = S.nama - 0.4, TO_KEPALA = S.sengaja - 0.35, TO_MEJA = S.buang - 0.35, TO_PAPAN = S.kursus - 0.3, TO_END = S.bisa - 0.8;
    const A = [sluk[0], S.kerja - 0.1], SR = E.seruput + 0.15, SG = E.bisa + 0.65, SPIT = E.buang - 0.6;
    const warung = add(buildWarung()), meja = add(buildMeja()), studio = add(buildPanggung()), kepala = floating(buildKepala()), besar = floating(sendok(2.6)), sheet = nilai(), cal = kalender(), tests = ujian(); studio.add(kepala, cal, tests); kepala.add(besar); meja.add(sheet);
    const spoon = add(sendok()), cup = add(cangkir('#F7C65B')), cuci = add(gelasCuci()), steam = uap(meja, 6), hot = uap(warung, 4), kopi = Array.from({ length: 26 }, (_, i) => floating(ball(kepala, i % 4 ? KOPI : '#8E5A3C', 0, 0, 0, 0.07 + 0.05 * rand(i), undefined, undefined, 0))), bau = Array.from({ length: 12 }, () => floating(ball(kepala, ORANGE, 0, 0, 0, 0.11, undefined, undefined, 0.002)));
    const semprot = Array.from({ length: 16 }, (_, i) => floating(ball(meja, KOPI, 0, 0, 0, 0.05 + 0.05 * rand(i), undefined, undefined, 0))), lidahL = label(new THREE.Group(), 'LIDAH', 1.9, RED, '#FFFFFF', 0.75), hidungL = label(new THREE.Group(), 'HIDUNG', 2.2, ORANGE, '#FFFFFF', 0.75); studio.add(floating(lidahL), floating(hidungL));
    const minum = (at) => [[at - 0.75, KE_CANGKIR, 10, 0.85], [at - 0.3, KE_MULUT, 13, 0.85]];
    const tutup = { hands: { left: [1.4, 5.3, 0.3], right: [-1.4, 5.3, 0.3] }, poles: { left: [1, -0.6, 0], right: [-1, -0.6, 0] }, head: [0.1, 0, -0.08] };
    const intro = {
      bapak: actor('bapak', { at: [0.25, 0.7, 0.0], phase: 1.4, start: KE_MULUT, moves: [[1.5, KE_CANGKIR, 9, 0.85], ...minum(A[1]), [S.hah, KE_CANGKIR, 9, 0.85]], exprs: [[0, 'sruput'], [A[0] + 0.8, 'happy'], [A[1] - 0.3, 'sruput'], [A[1] + 0.75, 'happy']], blinks: every(1.6, 2.7, 5) }),
      tara: actor('tara', { at: [3.05, 0.8, -0.3], phase: 0.8, blinks: every(1.1, 2.4, 6) }),
      gitu: actor('gitu', { at: [-2.7, 1.5, 0.5], start: tutup, turns: [[S.kaget - 0.05, 0.05, 13]], moves: [[S.kerja + 0.3, 'diam', 11, 0.8], [S.hah, P.tunjukL, 12, 0.7], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'panic'], [S.siapa - 0.1, 'confused'], [S.kerja + 0.5, 'surprised'], [S.hah + 0.2, 'curious'], [S.kaget, 'surprised']], blinks: every(1.9, 2.3, 5) }),
    };
    const uji = {
      bapak: actor('bapak', { at: [1.9, 0.35, -0.12], phase: 1.4, start: { ...KE_CANGKIR, hands: { left: [0.95, 3.3, 1.2], right: [-0.95, 3.3, 1.2] } }, moves: [[S.cium - 0.35, { hands: { left: [0.52, 3.95, 1.45], right: [-0.52, 3.95, 1.45] }, poles: { left: [1, -0.6, 0], right: [-1, -0.6, 0] }, head: [0.22, 0, 0], lean: 0.05 }, 11, 0.8], [E.cium + 0.4, KE_CANGKIR, 11, 0.85], [SR - 0.35, KE_MULUT, 13, 0.85]], exprs: [[0, 'happy'], [S.cium - 0.2, 'blink'], [E.cium + 0.4, 'happy'], [SR - 0.3, 'sruput']], blinks: every(S.nama + 0.8, 2.6, 3) }),
      gitu: actor('gitu', { at: [-2.55, 1.2, 0.35], moves: [[S.nama, P.tunjukL, 12, 0.7], [S.tugas, P.angkat, 12, 0.7], [S.cium, P.tunjukL, 12, 0.7], [S.seruput, 'eureka', 13, 0.65]], exprs: [[0, 'happy'], [S.cium, 'curious'], [SR, 'surprised']], blinks: every(S.nama + 1, 2.5, 6) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.sengaja, P.sorak, 13, 0.65], [S.nyebar, P.atas, 12, 0.7], [S.nyebar + 1.9, P.kiri, 12, 0.7], [S.rasa, 'eureka', 13, 0.65], [S.rasa + 1.4, P.angkat, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.kursus - 0.2, P.atas, 12, 0.7], [S.ujian + 0.3, 'kaget', 14, 0.62]], exprs: [[0, 'happy'], [S.nyebar, 'curious'], [S.rasa, 'happy'], [S.tahu - 0.1, 'curious'], [S.kursus, 'surprised'], [S.ujian + 0.3, 'panic']], blinks: every(S.sengaja + 0.7, 2.7, 12) });
    const buang = {
      bapak: actor('bapak', { at: [1.35, 0.5, -0.45], phase: 1.4, start: KE_MULUT, moves: [[S.buang + 0.2, 'diam', 10, 0.85], [SPIT - 0.3, { hands: { left: [1.05, 2.9, 0.9], right: [-0.95, 2.95, 1.0] }, head: [0.2, -0.1, 0], lean: 0.14 }, 12, 0.8], [S.kafein, P.angkat, 11, 0.75]], exprs: [[0, 'blink'], [SPIT - 0.25, 'sruput'], [S.kafein - 0.1, 'happy']], blinks: [S.kafein + 0.8] }),
      gitu: actor('gitu', { at: [-2.75, 1.0, 0.4], moves: [[SPIT, 'kaget', 14, 0.62], [S.kafein, P.angkat, 12, 0.7]], exprs: [[0, 'curious'], [SPIT - 0.05, 'panic'], [S.kafein, 'happy']], blinks: [S.kafein + 0.4] }),
    };
    const outro = {
      tara: actor('tara', { at: [2.3, 0.9, -0.35], phase: 0.8, looks: [[S.cuci - 0.3, [0.05, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.6, 1.3, 0.2], start: KE_CANGKIR, moves: [...minum(SG), [SG + 1.0, KE_CANGKIR, 9, 0.85], [S.cuci + 0.7, { ...KE_CANGKIR, hands: { left: [0.62, 3.3, 1.45], right: [-1.0, 3.6, 1.2] }, head: [0.28, 0.12, 0] }, 11, 0.75], [S.tawa, { ...KE_CANGKIR, hands: { left: [1.15, 3.1, 1.1], right: [-1.2, 3.1, 1.0] }, head: [-0.05, 0, 0] }, 11, 0.7]], exprs: [[0, 'happy'], [SG - 0.3, 'sruput'], [SG + 0.75, 'blink'], [S.tanah - 0.1, 'confused'], [S.cuci + 0.6, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.4, 2.1, 7) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0'), LAB = new THREE.Color('#CFE3DD'), hide = () => { for (const o of [spoon, cup, cuci]) o.visible = false; };
    const isi = (list, t) => { let k = 1; for (const at of list) if (t > at && t < at + 1.4) k = 1 - smooth(at + 0.1, at + 0.55, t); spoon.userData.isi.scale.setScalar(Math.max(0.01, k)); };
    const pegangSendok = (who, sway = 0) => grab(who, 'R', spoon, 'sendok', 'side_hold', { rot: [0, 0.1 + sway, 0.02] });
    return {
      cues: { TO_STUDIO, TO_KEPALA, TO_MEJA, TO_PAPAN, TO_END, A, SR, SG, SPIT },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update(t) { hide(); isi(A, t); },
          after(t) { pegangSendok('bapak'); grab('bapak', 'L', cup, 'cangkir', 'wrap_grip'); naik(hot, t, cup.position.x, cup.position.y + 0.7, cup.position.z, 0.9, 0.07, 0.6);
            const k = 1 - smooth(S.kerja + 0.25, S.kerja + 0.6, t); for (const [s, x] of [['L', 1], ['R', -1]]) press('gitu', s, muka('gitu', x * 1.16, -0.1, 0.05), { bentuk: 'cekung', telapak: [-x, 0, x * 0.4], jari: [0, 1, -0.2], k }); } },
        { from: TO_STUDIO, set: meja, bg: LAB, cast: uji, update(t) { hide(); meja.userData.ember.visible = false; semprot.forEach((d) => { d.visible = false; }); isi([SR], t); const sniff = smooth(S.cium - 0.2, S.cium + 0.1, t) * (1 - smooth(E.cium + 0.4, E.cium + 0.65, t));
            place(sheet, show(S.tugas, S.cium - 0.2, t)); sheet.position.set(-2.1, 9.55, 1.0); sheet.rotation.set(0, 0.12, 0.03 * Math.sin(t * 2)); sheet.userData.draw({ n: Math.floor(clamp((t - S.tugas - 0.5) / 1.1) * 20) }); meja.userData.cups[2].visible = !(sniff > 0.02 || t > E.cium + 0.3); },
          after(t) { const lift = t > S.cium - 0.2 && t < E.cium + 0.55; if (lift) { cup.visible = true; const m = muka('bapak', 0, -1.28, 1.35); cup.position.set(m.x, m.y - 0.45, m.z); cup.rotation.set(0.1, 0, 0); for (const [s, x] of [['L', 1], ['R', -1]]) press('bapak', s, cup.position.clone().add(V(x * 0.47, 0.32, 0)), { bentuk: 'cekung', telapak: [-x, 0, 0], jari: [0, 0.35, 1], k: smooth(S.cium - 0.2, S.cium - 0.02, t) }); naik(steam, t, m.x, m.y + 0.15, m.z - 0.05, 1.1, 0.1, 1); }
            else { if (t > E.cium + 0.5) { pegangSendok('bapak'); grab('bapak', 'L', cup, 'cangkir', 'wrap_grip'); naik(steam, t, cup.position.x, cup.position.y + 0.6, cup.position.z, 0.9, 0.07, 0.7); } else naik(steam, t, 0.9, 3.2, 2.0, 1.3, 0.1, 1); } } },
        { from: TO_KEPALA, set: studio, bg: WALL, cast: { gitu: jelas }, update(t) { hide(); cal.visible = tests.visible = false; const up = 7 * smooth(S.tahu - 0.2, S.tahu + 0.2, t), X = -0.55, Y = 8.5 + up + 0.05 * Math.sin(t * 1.8), s = 0.88 * pop(TO_KEPALA + 0.05, t);
            kepala.visible = true; kepala.position.set(X, Y, -0.2); kepala.scale.setScalar(s); kepala.rotation.y = -0.32 + 0.05 * Math.sin(t * 0.9); // sedikit menoleh supaya terlihat belahan dan wajahnya
            const GO = S.sengaja + 0.9, near = smooth(S.sengaja, S.sengaja + 0.6, t) * (1 - smooth(S.nyebar + 0.5, S.nyebar + 0.9, t)); besar.visible = near > 0.01; besar.rotation.set(0.2, Math.PI, 0.06); besar.position.set(mix(9, BIBIR[0] + 2.55, near), BIBIR[1] - 0.05, 0.12); besar.userData.isi.scale.setScalar(Math.max(0.01, 1 - smooth(GO, GO + 1.0, t)));
            kopi.forEach((d, i) => { const a = GO + 0.05 + 0.9 * rand(i, 3), u = smooth(a, a + 0.5, t); d.visible = t > a && up < 6.9; const ex = 0.25 + 1.3 * rand(i, 4), end = [ex, -0.78 + 0.05 * ex + 0.2 * rand(i, 5)], p = u < 0.4 ? [mix(BIBIR[0] + 0.25, 1.75, u / 0.4), -0.88] : [mix(1.75, end[0], (u - 0.4) / 0.6), mix(-0.88, end[1], (u - 0.4) / 0.6)]; d.position.set(p[0] + 0.02 * Math.sin(t * 9 + i), p[1] + 0.02 * Math.cos(t * 8 + i), 0.02 - 0.3 * rand(i, 6) * smooth(0.3, 1, u)); });
            bau.forEach((b, i) => { const u = (t - S.nyebar - 1.7) * 0.6 - i / 12, on = u > 0 && up < 6.9; b.visible = on; if (on) { const v = u % 1, p = jalur(AROMA, v); b.position.set(p[0], p[1] + 0.03 * Math.sin(t * 6 + i), -0.02); b.scale.setScalar(Math.max(0.05, Math.min(1, 6 * v, 6 * (1 - v)))); } });
            kepala.userData.lidah.scale.setScalar(1 + 0.14 * show(S.rasa + 1.1, S.rasa + 1.6, t) * Math.abs(Math.sin(t * 9)));
            place(lidahL, show(S.rasa + 1.0, S.tahu - 0.1, t)); lidahL.position.set(3.2, 6.5, 0.6); place(hidungL, show(S.rasa + 1.8, S.tahu - 0.1, t)); hidungL.position.set(3.15, 9.9, 0.6); } },
        { from: TO_MEJA, set: meja, bg: LAB, cast: buang, update() { hide(); sheet.visible = false; steam.forEach((m) => { m.visible = false; }); meja.userData.ember.visible = true; meja.userData.cups.forEach((c, i) => { c.visible = i > 1; }); },
          after(t) { const m = muka('bapak', -0.02, -0.86, 0.95), e = meja.userData.ember.position, T = 0.42, g = 26; semprot.forEach((d, i) => { const u = t - SPIT - 0.3 * rand(i, 6); d.visible = u > 0 && u < T; const k = u / T, to = V(e.x + 0.25 * (rand(i, 7) - 0.5), e.y + 0.55, e.z + 0.2 * (rand(i, 8) - 0.5)); d.position.set(mix(m.x, to.x, k), mix(m.y, to.y, k) + g * T * T / 2 * (k - k * k), mix(m.z, to.z, k)); });
            if (t < S.buang + 0.25) pegangSendok('bapak'); const hit = clamp((t - SPIT - T) * 5); meja.userData.ember.rotation.z = hit > 0 && t < SPIT + 1.1 ? 0.03 * Math.sin(t * 40) * (1 - smooth(SPIT + 0.5, SPIT + 1.1, t)) : 0; } },
        { from: TO_PAPAN, set: studio, wipe: false, bg: WALL, cast: { gitu: jelas }, update(t) { hide(); for (const o of [kepala, besar, lidahL, hidungL, ...kopi, ...bau]) o.visible = false;
            place(cal, show(TO_PAPAN, S.ujian - 0.1, t)); cal.position.set(0, 8.5 + 0.06 * Math.sin(t * 2), 0); const u = clamp((t - S.kursus - 0.25) / 1.2) * 5; cal.userData.draw({ n: 1 + Math.floor(u + 0.001) }); cal.rotation.x = 0.12 * Math.sin(Math.PI * (u % 1)); place(tests, show(S.ujian - 0.05, TO_END + 1, t)); tests.position.set(0, 8.5 + 0.06 * Math.sin(t * 2), 0); tests.userData.draw({ n: Math.max(0, Math.min(9, Math.floor((t - S.ujian - 0.35) / 0.17) + 1)) }); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update(t) { hide(); hot.forEach((m) => { m.visible = false; }); isi([SG], t); }, after(t) { pegangSendok('gitu', 0.1); grab('gitu', 'L', cuci, 'mangkuk_cuci', 'wrap_grip'); } },
      ],
      shots: [['potong', 0], [0, 0.2, 4.9, 8.4], [0.85, 0.2, 5.0, 8.2], [1.5, 0.1, 6.2, 17.2], [E.siapa, 0.15, 6.1, 16.6], [E.hah, 0.1, 6.0, 16.2], [S.kaget + 0.35, -2.7, 5.5, 8.6], [TO_STUDIO, -2.7, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.6, 18.8], [S.tugas, 0, 6.6, 17.8], [E.tugas, 0, 6.5, 17.4], [S.cium, 1.0, 5.4, 12.2], [E.seruput, 0.9, 5.2, 11.2], [TO_KEPALA, 0.95, 5.2, 10.6],
        ['potong', TO_KEPALA], [TO_KEPALA, 0, 6.5, 19], [S.sengaja + 0.6, 0, 6.5, 17.6], [E.rasa, 0, 6.5, 17.2], [S.tahu + 0.15, 0, 4.0, 8.4], [TO_MEJA, 0, 4.0, 8.0],
        ['potong', TO_MEJA], [TO_MEJA, -0.3, 6.0, 15.6], [E.kafein, -0.3, 5.8, 14.6], ['potong', TO_PAPAN], [TO_PAPAN, 0, 6.5, 17.8], [TO_END, 0, 6.5, 17.2],
        ['potong', TO_END], [TO_END, 0.2, 6.1, 16.8], [S.bisa + 0.5, -0.3, 5.7, 13.6], [SG, -0.7, 5.3, 11.4], [E.tanah, -0.7, 5.3, 11.0], [S.cuci + 0.3, 0.2, 5.4, 13.4], [E.cuci, 0.1, 5.2, 12.4], [S.tawa + 0.3, 0.2, 5.9, 15.6], [S.hal + 0.1, 0.2, 7.6, 19.5], [DURATION, 0.2, 7.7, 19.9]],
      overlay(t) {
        stamp('SRUUUP!', W / 2, 1530, 190, show(A[0], A[0] + 0.85, t), ORANGE, -0.08); stamp('SRUUUP!', W / 2, 1600, 130, show(A[1], A[1] + 0.7, t), ORANGE, 0.05); stamp('SRUUUP!', W / 2, 1600, 150, show(SR, TO_KEPALA - 0.3, t), ORANGE, -0.06); stamp('SRUUUP!', W / 2, 1610, 150, show(S.sengaja + 0.9, S.nyebar, t), ORANGE, -0.06); stamp('SRUUUP!', W / 2, 1600, 150, show(SG, SG + 0.75, t), ORANGE, 0.05);
        stamp('Q GRADER', W / 2, 1610, 140, show(S.nama + 0.7, S.cium - 0.2, t), TEAL); stamp('1. CIUM', W / 2, 1600, 130, show(S.cium + 0.3, S.seruput - 0.2, t), TEAL); stamp('LIDAH + HIDUNG', W / 2, 1610, 100, show(S.rasa + 1.0, S.tahu - 0.1, t), RED); stamp('CUUUH!', 400, 1580, 130, show(SPIT, S.kafein, t), TEAL, -0.1); stamp('6 HARI', W / 2, 1610, 150, show(S.kursus + 0.4, S.ujian - 0.1, t), ORANGE); stamp('9 UJIAN', W / 2, 1610, 150, show(S.ujian + 0.3, TO_END - 0.3, t), GREEN);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_KEPALA ? 'Sumber: Specialty Coffee Association (SCA)' : t < TO_MEJA ? 'Model anatomi disederhanakan' : 'Sumber: SCA'], W / 2, 1765, t > S.tahu - 0.1 && t < TO_MEJA ? 0 : 1, (t > S.cium - 0.2 && t < TO_KEPALA) || (t >= TO_MEJA && t < TO_PAPAN) ? '#FFF1DC' : undefined);
      },
    };
  },
});
