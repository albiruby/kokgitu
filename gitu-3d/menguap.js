// Episode "Kok nguap bisa nular?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { buildAnjing } from './anjing.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, nguap, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['uapt', 'tara', 0.35, '', { tag: 'yawn', lama: 1.9, baca: 'Menguap panjang' }],
  ['ngantuk', 'gitu', 1.97, 'Kamu *ngantuk,* ya?', { baca: 'Perhatian', blok: 1 }],
  ['uapg', 'gitu', 0.3, '', { tag: 'yawn', lama: 1.9, baca: 'Menguap lebih heboh' }],
  ['ikut', 'gitu', 0.3, 'Lho, kok aku *ikutan nguap?*', { baca: 'Bingung' }],
  ['tular', 'tara', 0.5, 'Kamu *ketularan.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['nular', 'gitu', 0.9, 'Nguap memang *bisa nular.*', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['orang', 'gitu', 0.5, 'Di satu penelitian, *328 orang*|nonton video orang nguap.', { say: 'Di satu penelitian, tiga ratus dua puluh delapan orang nonton video orang nguap.', baca: 'Angka dibaca jelas' }],
  ['dua', 'gitu', 0.7, 'Sekitar *dua pertiganya*|ikut nguap!', { tag: 'surprised', baca: 'Takjub' }],
  ['pasti', 'gitu', 1.5, 'Penyebabnya? *Belum pasti.*', { baca: 'Jujur' }],
  ['empati', 'gitu', 0.5, 'Sering dikaitkan sama *empati,*|tapi buktinya masih campur.', { baca: 'Menjelaskan, pelan' }],
  ['tahu', 'gitu', 0.7, 'Dan, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['anjing', 'gitu', 0.5, 'Anjing juga bisa *ketularan*|nguap dari *manusia!*', { baca: 'Gemas' }],
  ['kamu', 'gitu', 2.6, 'Kamu yang nonton,|*ikut nguap* nggak?', { baca: 'Ke penonton, jail', blok: 4 }],
  ['pura', 'tara', 0.6, 'Tadi aku cuma *pura-pura.*', { baca: 'Sangat datar' }],
  ['tawa', 'gitu', 0.9, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  uapt: [35.17, 35.35], ngantuk: [0.00, 0.88], uapg: [1.49, 3.48], ikut: [3.93, 5.69], tular: [35.62, 38.49],
  kaget: [6.06, 6.29], kokgitu: [40.75, 42.11], nular: [7.84, 9.08], orang: [9.81, 13.70], dua: [14.13, 16.73],
  pasti: [17.53, 19.31], empati: [19.85, 22.89], tahu: [23.57, 24.79], anjing: [25.50, 27.55], kamu: [28.00, 30.86],
  pura: [39.25, 40.55], tawa: [31.35, 31.90], hal: [42.51, 44.07],
};
const lubang = (p, w, h, r) => { p.moveTo(-w + r, -h); p.lineTo(w - r, -h); p.quadraticCurveTo(w, -h, w, -h + r); p.lineTo(w, h - r); p.quadraticCurveTo(w, h, w - r, h); p.lineTo(-w + r, h); p.quadraticCurveTo(-w, h, -w, h - r); p.lineTo(-w, -h + r); p.quadraticCurveTo(-w, -h, -w + r, -h); };
/** Ruang nonton: layarnya lubang di dinding dengan orang sungguhan di belakangnya. */
function buildNonton() {
  const s = buildPanggung('#7D6FA3'), d = new THREE.Shape(); d.moveTo(-20, -9); d.lineTo(20, -9); d.lineTo(20, 14); d.lineTo(-20, 14); const h = new THREE.Path(); lubang(h, 3.5, 2.5, 0.25); d.holes.push(h); mesh(new THREE.ExtrudeGeometry(d, { depth: 0.3, bevelEnabled: false }), toon('#574A7D', 0), s, V(0, 8.9, -4.6));
  const f = new THREE.Shape(); lubang(f, 3.85, 2.85, 0.45); const q = new THREE.Path(); lubang(q, 3.48, 2.48, 0.25); f.holes.push(q); mesh(new THREE.ExtrudeGeometry(f, { depth: 0.35, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 }), toon('#2D292E'), s, V(0, 8.9, -4.35)); mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ color: '#9FE0E3' }), s, V(0, 8.9, -9.5));
  box(s, '#C96F4A', 0, 1.35, 3.2, 9.6, 2.7, 0.5, 0.2); for (let i = -1; i <= 1; i++) box(s, '#E0855C', i * 3.0, 1.5, 3.5, 2.6, 2.1, 0.3, 0.25); return s;
}
function buildDeret() { const s = buildPanggung('#7D6FA3'); box(s, '#574A7D', 0, 9, -5, 60, 22, 0.3, 0.01, 0); for (let i = -2; i <= 2; i++) box(s, '#66588F', i * 2.7, 9, -4.8, 1.9, 22, 0.1, 0.02, 0); box(s, '#C96F4A', 0, 2.6, -1.0, 9.8, 3.6, 0.5, 0.3); for (let i = -1; i <= 1; i++) box(s, '#E0855C', i * 2.95, 2.7, -0.75, 2.7, 3.2, 0.3, 0.3); for (let i = -1; i <= 1; i++) box(s, '#E0855C', i * 2.95, 0.6, -0.1, 2.7, 1.15, 1.7, 0.25); const skor = [0, 1, 2].map((i) => { const l = label(s, i === 1 ? 'NGGAK' : 'NGUAP', 2.0, i === 1 ? '#D3DAD9' : ORANGE, i === 1 ? INK : '#FFFFFF', 0.72); l.position.set(-2.95 + i * 2.95, 7.85, 0.6); return floating(l); }); s.userData = { skor }; return s; }
function timbangan() { // masih seimbang goyah: bukti yang mendukung dan yang tidak
  const o = new THREE.Group(); lathe(o, '#8F5A2E', [[0, 0], [1.3, 0], [1.25, 0.25], [0.35, 0.4], [0.16, 0.7], [0.14, 3.7], [0, 3.75]]); const palang = new THREE.Group(); palang.position.y = 3.75; o.add(palang); box(palang, '#F7C65B', 0, 0, 0, 5.4, 0.2, 0.22, 0.08); ball(o, '#F7C65B', 0, 3.8, 0, 0.26); const piring = [-1, 1].map((s) => { const g = new THREE.Group(); o.add(g); for (const [x, z] of [[-0.8, 0], [0.8, 0], [0, 0.7]]) rod(g, '#6F697C', [0, 0, 0], [x, -1.35, z], 0.025, 0.025, 0.002); lathe(g, '#F7C65B', [[0, -1.5], [0.7, -1.48], [0.98, -1.3], [0.92, -1.28], [0, -1.4]]); for (let i = 0; i < 3; i++) box(g, [[RED, '#F2A283', '#C96FB5'], [TEAL, '#7CBF5B', '#4DA3D9']][s > 0 ? 1 : 0][i], 0.06 * (i % 2), -1.24 + i * 0.26, 0.0, 1.15 - i * 0.1, 0.24, 0.8, 0.04); const l = label(g, s < 0 ? 'ADA' : 'NGGAK', 1.7, '#FFFFFF', INK, 0.6); l.position.set(0, -2.0, 0.6); return g; }); o.userData.miring = (a) => { palang.rotation.z = a; piring.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(s * 2.6 * Math.cos(a), 3.72 + s * 2.6 * Math.sin(a), 0); }); }; return floating(o); }

const lelah = (y = 0) => ({ hands: { left: [1.35 + y * 0.2, 2.7 + y * 2.7, 0.3], right: [-1.35 - y * 0.2, 2.7 + y * 2.5, 0.3] }, poles: { left: [1, -0.4 - y, 0], right: [-1, -0.4 - y, 0] }, head: [-0.3, 0, 0.06], lean: -0.07 });
const NGUAP = { hands: { left: [1.05, 2.45, 0.1], right: [-0.62, 4.05, 1.2] }, poles: { left: [1, 0, -0.6], right: [-1, -0.7, 0] }, head: [-0.26, 0, -0.04], lean: -0.05 };
const desah = (at) => [[at + 0.25, 500, 0.9, 900], [at + 1.1, 900, 0.7, 350]];
export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/menguap.wav', cut: CUT,
  beeps: (S, E) => [...desah(S.uapt), ...desah(S.uapg), ...desah(E.orang - 1.5), ...desah(S.dua + 0.6), ...desah(S.anjing + 0.4), ...desah(E.anjing + 0.35), [S.dua + 0.5, 1320, 0.08], [S.dua + 1.0, 1560, 0.08], [S.pasti + 1.2, 360, 0.12], [S.pura + 0.5, 300, 0.1]],
  build({ S, E, DURATION, models, actor, add, muka, press }) {
    const TO_STUDIO = S.nular - 0.4, TO_DERET = S.dua - 0.25, TO_TIMBANG = S.pasti - 0.35, TO_ANJING = S.anjing - 0.35, TO_END = S.kamu - 0.8, TV = E.orang - 1.7, YA = S.dua + 0.55, YB = S.dua + 1.0, UT = S.anjing + 0.35, UA = E.anjing + 0.25;
    const warung = add(buildWarung()), nonton = add(buildNonton()), deret = add(buildDeret()), studio = add(buildPanggung()), taman = add(buildPanggung('#9CCB7A')), scale = timbangan(), tanya = label(new THREE.Group(), 'EMPATI?', 3.4, ORANGE, '#FFFFFF', 1.05), dog = add(buildAnjing()); studio.add(scale, floating(tanya)); dog.visible = false;
    for (let i = 0; i < 26; i++) { const x = -6 + i * 0.48; rod(taman, i % 2 ? '#6DAE55' : '#7CBF5B', [x, 0, -3 + rand(i)], [x + 0.2 * (rand(i, 2) - 0.5), 0.7 + rand(i, 3), -3 + rand(i)], 0.12, 0.02, 0.003); } for (const [x, h] of [[-4.6, 5.4], [4.6, 6.2]]) { rod(taman, '#8F5A2E', [x, 0, -5], [x, h - 1.5, -5], 0.32, 0.24); for (const [a, b, r] of [[0, 0, 1.7], [-1.1, -0.7, 1.1], [1.1, -0.6, 1.1]]) ball(taman, '#6DBB63', x + a, h + b, -5, r); }
    const merem = (at, d, base, after = base) => [[at + 0.28, 'nguap'], [at + d * 0.9, after]];
    const intro = {
      tara: actor('tara', { at: [1.7, 1.2, -0.25], phase: 0.8, moves: [[S.uapt + 0.05, lelah(0), 6, 0.9], [E.uapt - 0.15, 'diam', 8, 0.85]], exprs: [[0, 'happy'], ...merem(S.uapt, 1.9, 'happy')], looks: [[S.tular - 0.2, [0, -0.15, 0]]], blinks: [3.2, 5.7, 8.2] }),
      gitu: actor('gitu', { at: [-1.6, 1.3, 0.35], turns: [[S.uapg, 0.1, 6], [S.ikut, 0.3, 8], [S.kaget - 0.05, 0.05, 13]], moves: [[S.ngantuk, P.tunjukL, 12, 0.7], [S.uapg + 0.05, lelah(1), 6, 0.88], [S.ikut - 0.15, P.angkat, 11, 0.75], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'curious'], ...merem(S.uapg, 1.9, 'curious', 'surprised'), [S.ikut + 0.6, 'confused'], [S.tular + 0.6, 'surprised']], blinks: [1.2, 3.4, 8.4] }),
    };
    const tv = { kakak: actor('kakak', { at: [0, -6.6, 0], moves: [[TV, lelah(0), 6, 0.9]], exprs: [[0, 'happy'], [TV + 0.28, 'nguap'], [TV + 1.75, 'happy']], blinks: [S.nular + 0.9, S.nular + 2.6] }) }, belakang = (n, x, ph) => actor(n, { at: [x, 1.7, Math.PI], phase: ph });
    Object.assign(tv, { bapak: belakang('bapak', -3.0, 1.3), ibu: belakang('ibu', 0, 0.4), mas: belakang('mas', 3.0, 2.1) });
    const penonton = {
      bapak: actor('bapak', { at: [-2.95, 0.6, 0.05], sinks: [[-9, 1.0]], phase: 1.3, moves: [[YA, lelah(0), 6, 0.9], [YA + 1.7, 'diam', 8, 0.85]], exprs: [[0, 'curious'], [YA + 0.28, 'nguap'], [YA + 1.75, 'happy']] }), ibu: actor('ibu', { at: [0, 0.6, 0], sinks: [[-9, 1.0]], phase: 0.4, looks: [[YA + 0.5, [0, -0.35, 0]], [YB + 0.7, [0, 0.35, 0]]], exprs: [[0, 'curious'], [YB + 0.8, 'confused']], blinks: [S.dua + 0.3, S.dua + 2.1] }), mas: actor('mas', { at: [2.95, 0.6, -0.05], sinks: [[-9, 1.0]], phase: 2.1, moves: [[YB, lelah(1), 6, 0.9], [YB + 1.75, 'diam', 8, 0.85]], exprs: [[0, 'curious'], [YB + 0.28, 'nguap'], [YB + 1.75, 'happy']] }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.pasti, P.angkat, 11, 0.75], [S.empati, P.atas, 12, 0.7], [S.empati + 1.8, 'mikir', 11, 0.8], [S.tahu - 0.1, P.bisik, 10, 0.8]], exprs: [[0, 'curious'], [S.pasti + 0.8, 'confused'], [S.empati, 'curious'], [S.empati + 1.8, 'confused'], [S.tahu - 0.1, 'curious']], blinks: every(S.pasti + 0.9, 2.5, 6) });
    const piknik = { tara: actor('tara', { at: [-0.35, 0.7, 0.2], phase: 0.8, moves: [[UT, lelah(0), 6, 0.9], [UT + 1.7, 'diam', 8, 0.85]], exprs: [[0, 'happy'], ...merem(UT, 1.9, 'happy')], looks: [[UA, [0.05, 0.3, 0]]], blinks: [UT + 2.6] }), gitu: actor('gitu', { at: [-3.1, 1.0, 0.45], moves: [[S.anjing, P.tunjukL, 12, 0.7], [UA + 0.3, 'kaget', 13, 0.65]], exprs: [[0, 'happy'], [UA + 0.3, 'surprised'], [UA + 1.5, 'happy']], blinks: [S.anjing + 1.1, S.anjing + 2.8] }) };
    const outro = {
      tara: actor('tara', { at: [1.8, 1.2, -0.25], phase: 0.8, looks: [[S.pura - 0.2, [0, -0.2, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-1.6, 1.4, 0.05], moves: [[S.kamu - 0.1, { hands: { left: [0.55, 3.7, 1.75], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.8, -1, 0], right: [-1, 0, -0.6] }, head: [0.05, 0, 0.08], point: 'left' }, 12, 0.7], [S.pura + 0.6, 'kaget', 15, 0.6], [S.tawa, P.angkat, 12, 0.66]], turns: [[S.pura + 0.6, 0.35, 9], [S.tawa + 0.5, 0.1, 8]], exprs: [[0, 'happy'], [S.pura + 0.6, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#F6D9B0'), UNGU = new THREE.Color('#574A7D'), hide = () => { dog.visible = false; };
    return {
      cues: { TO_STUDIO, TO_DERET, TO_TIMBANG, TO_ANJING, TO_END, TV, YA, YB, UT, UA },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update: hide, mulut: (n, t) => (n === 'tara' ? nguap(S.uapt, t, 1.9) : nguap(S.uapg, t, 1.9)) },
        { from: TO_STUDIO, set: nonton, bg: UNGU, cast: tv, update: hide, after() { models.kakak.position.y += 3.15; }, mulut: (n, t) => (n === 'kakak' ? nguap(TV, t, 1.9) || 'smile' : undefined) },
        { from: TO_DERET, set: deret, wipe: false, bg: UNGU, cast: penonton, update(t) { hide(); deret.userData.skor.forEach((l, i) => place(l, pop([YA + 0.9, YB + 1.3, YB + 0.9][i], t))); }, mulut: (n, t) => (n === 'bapak' ? nguap(YA, t, 1.9) : n === 'mas' ? nguap(YB, t, 1.9) : 'flat') || 'smile' },
        { from: TO_TIMBANG, set: studio, bg: WALL, cast: { gitu: jelas }, update(t) { hide(); const up = 8 * smooth(S.tahu - 0.2, S.tahu + 0.25, t); place(scale, 1.15 * pop(TO_TIMBANG + 0.05, t)); scale.position.set(0, 5.75 + up, -0.4); scale.userData.miring(0.13 * Math.sin((t - S.pasti) * 1.9) * (1 + 0.4 * Math.sin(t * 0.7))); place(tanya, show(S.empati + 0.5, S.tahu, t)); tanya.position.set(0, 7.9, 0.8); } },
        { from: TO_ANJING, set: taman, bg: SKY, cast: piknik, update(t) { dog.visible = true; dog.position.set(2.75, 0, 1.2); dog.scale.setScalar(1.12); dog.rotation.y = -1.9; const u = (t - UA) / 1.9, k = u < 0 || u > 1 ? 0 : smooth(0, 0.35, u) * (1 - smooth(0.75, 1, u)); dog.userData.gerak(t, k, k > 0 ? 0 : -0.45 * show(UT + 0.4, UA - 0.2, t)); }, mulut: (n, t) => (n === 'tara' ? nguap(UT, t, 1.9) : undefined) },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update: hide },
      ],
      shots: [['potong', 0], [0, 1.6, 5.4, 9.4], [E.uapt - 0.3, 1.4, 5.5, 10], [S.ngantuk + 0.3, 0, 6.0, 15.2], [S.uapg + 0.3, -1.0, 5.8, 12], [E.uapg, -1.2, 5.8, 11], [S.ikut + 0.5, 0, 6.0, 15], [E.tular, 0, 5.9, 14.6], [S.kaget + 0.35, -1.6, 5.5, 8.6], [TO_STUDIO, -1.6, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.7, 18.2], [E.nular, 0, 6.8, 17.2], [TV, 0, 7.4, 14.6], [TO_DERET, 0, 7.6, 13.8], ['potong', TO_DERET], [TO_DERET, 0, 5.6, 17.4], [TO_TIMBANG, 0, 5.6, 16.6],
        ['potong', TO_TIMBANG], [TO_TIMBANG, 0, 6.5, 18.6], [S.empati, 0, 6.5, 17.8], [S.tahu - 0.15, 0, 6.5, 17.4], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_ANJING, 0, 4.0, 8.0], ['potong', TO_ANJING], [TO_ANJING, 0, 5.8, 17], [UT + 1.6, 0.3, 5.6, 15.4], [UA + 0.5, 1.9, 4.0, 9.6], [TO_END, 2.0, 3.9, 9.0],
        ['potong', TO_END], [TO_END, 0, 6.0, 16.4], [S.kamu + 0.5, -0.7, 5.7, 12.4], [E.kamu, -0.7, 5.7, 12], [S.pura + 0.2, 0.1, 5.8, 14.4], [S.tawa, 0.1, 6.0, 15.2], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('HOAAAM...', W / 2, 1560, 140, show(S.uapt + 0.45, E.uapt, t), TEAL, -0.08); stamp('HOAAAM!', W / 2, 1560, 160, show(S.uapg + 0.45, E.uapg, t), ORANGE, 0.06); stamp('328 ORANG', W / 2, 1610, 140, show(S.orang + 0.9, TV, t), ORANGE); stamp('HOAAAM...', W / 2, 1610, 130, show(TV + 0.35, TO_DERET, t), TEAL, -0.06); stamp('± 2 DARI 3', W / 2, 1610, 140, show(YB + 0.9, TO_TIMBANG - 0.25, t), ORANGE); stamp('BELUM PASTI', W / 2, 1610, 115, show(S.pasti + 0.9, S.empati, t), RED); stamp('HOAAAM...', 520, 1610, 130, show(UA + 0.4, UA + 1.7, t), ORANGE, -0.08);
        if (t >= TO_STUDIO && t < TO_END) note([t < TO_TIMBANG ? 'Bartholomew & Cirulli, PLOS ONE 2014: 222 dari 328 orang' : t < TO_ANJING ? 'Penelitiannya belum satu suara' : 'Hasil antarpenelitian pada anjing berbeda-beda'], W / 2, 1765, t > S.tahu - 0.1 && t < S.anjing - 0.3 || t > UA ? 0 : 1, t < TO_TIMBANG ? '#FFFFFF' : undefined);
      },
    };
  },
});
