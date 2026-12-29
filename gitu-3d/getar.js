// Episode "Kok HP terasa getar, padahal nggak?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { buildOtak } from './otak.js';
import { ikon } from './ikon.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show, words } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, clamp, mix, pop, smooth } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['getar', 'gitu', 0.6, 'Eh, HP-ku *getar!*', { say: 'Eh, HP-ku getar!', baca: 'Kaget, "hape"', blok: 1 }],
  ['berhenti', 'gitu', 0.6, 'Lho, *berhenti?*', { baca: 'Bingung' }],
  ['lagi', 'gitu', 0.6, 'Eh, *getar lagi!*', { baca: 'Lebih heboh' }],
  ['meja', 'tara', 0.5, 'HP-mu *di meja.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.5, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['nama', 'gitu', 0.9, 'Ini ada namanya:|*getaran hantu!*', { baca: 'Sok misterius', blok: 2 }],
  ['survei', 'gitu', 0.6, 'Di satu survei staf rumah sakit,|*68 persen* pernah ngalamin.', { say: 'Di satu survei staf rumah sakit, enam puluh delapan persen pernah ngalamin.', baca: 'Angka dibaca jelas' }],
  ['pasti', 'gitu', 0.6, 'Penyebabnya *belum pasti.*', { baca: 'Jujur' }],
  ['otak', 'gitu', 0.35, 'Dugaannya, otak kita|*salah baca* rasa di kulit.', { baca: 'Menjelaskan, pelan' }],
  ['baju', 'gitu', 0.45, 'Gesekan baju aja|bisa *dikira getaran!*', { tag: 'surprised', baca: 'Heran' }],
  ['tahu', 'gitu', 0.7, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['saku', 'gitu', 0.5, 'Yang nyimpen di *saku dada*|lebih sering ngalamin...', { baca: 'Membuka rahasia' }],
  ['sabuk', 'gitu', 0.25, 'daripada yang di *sabuk.*', { baca: 'Menutup kalimat' }],
  ['paling', 'gitu', 1.9, 'Ah, paling *getaran hantu.*', { baca: 'Sok tahu, santai', blok: 4 }],
  ['ibu', 'tara', 0.5, 'Itu *ibumu.*|Udah lima kali.', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh', baca: 'Tawa gugup' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  getar: [0.00, 1.26], berhenti: [2.10, 3.04], lagi: [3.45, 4.44], meja: [35.00, 36.01], kaget: [4.91, 5.10],
  kokgitu: [39.59, 40.95], nama: [6.92, 9.70], survei: [10.08, 14.25], pasti: [14.90, 16.02], otak: [16.44, 18.99],
  baju: [19.58, 22.64], tahu: [23.27, 24.44], saku: [25.05, 27.46], sabuk: [28.15, 29.04], paling: [29.80, 31.28],
  ibu: [36.66, 39.39], tawa: [31.41, 31.87], hal: [41.35, 42.91],
};
function hape(size, draw) { return floating(board(new THREE.Group(), size, size * 1.8, 500, (c, w, h, st) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); draw?.(c, w, h, st); }, { frame: '#2D292E', edge: size * 0.12, depth: size * 0.12 })); }
function hantu() { // hantu memeluk HP
  const s = new THREE.Group(), pts = [[0, 3.6]]; for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI / 2; pts.push([1.35 * Math.sin(a), 2.25 + 1.35 * Math.cos(a)]); } pts.push([1.42, 1.2], [1.6, 0.25], [0, 0.35]);
  lathe(s, '#FFFFFF', pts.reverse()); for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9; ball(s, '#FFFFFF', 1.3 * Math.cos(a), 0.28, 1.3 * Math.sin(a), 0.36, 0.34, 0.36, 0.004); }
  for (const x of [-0.42, 0.42]) { ball(s, INK, x, 2.55, 1.28, 0.16, 0.25, 0.08, 0); ball(s, '#F9B4CC', x * 1.9, 2.15, 1.08, 0.18, 0.1, 0.06, 0); } ball(s, INK, 0, 2.05, 1.38, 0.17, 0.2, 0.06, 0);
  for (const x of [-1, 1]) ball(s, '#FFFFFF', x * 1.35, 1.5, 0.75, 0.32, 0.26, 0.42);
  const p = hape(0.95, (c, w, h) => { text(c, 'drrt', w / 2, h / 2, 170, '#7CF0C0'); }); p.position.set(0, 1.15, 1.75); s.add(p); s.userData.phone = p; return floating(s);
}
function otak() { // otak yang sama dengan episode Tanpa tidur, dimiringkan supaya lipatan dan dua belahannya terlihat
  const s = new THREE.Group(), o = buildOtak(); o.scale.setScalar(0.95); o.rotation.y = 0.35; s.add(o); return s;
}
const grid = () => floating(board(new THREE.Group(), 7.2, 5.2, 1440, (c, w, h, { n = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); for (let i = 0; i < 100; i++) { ikon(c, 'orang', 93 + (i % 20) * 66, 120 + Math.floor(i / 20) * 118, 66, i < n ? ORANGE : '#D3DAD9'); } text(c, `${n}%`, 300, 850, 200, ORANGE); text(c, 'pernah merasakan', 590, 815, 74, INK, 'left'); text(c, '169 staf medis, satu rumah sakit di AS', 590, 910, 38, '#5A4632', 'left', 700); }));
const banding = () => floating(board(new THREE.Group(), 7.6, 4.9, 1520, (c, w, h, { a = 0, b = 0 }) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); [['SAKU DADA', a, 1.66, ORANGE, 190], ['SABUK', b, 1, TEAL, 590]].forEach(([n, k, v, col, y]) => { text(c, n, 80, y - 70, 92, INK, 'left'); const l = 760 * v * k; if (l > 50) { c.fillStyle = col; c.beginPath(); c.roundRect(80, y + 10, l, 170, 44); c.fill(); } if (k > 0.95) text(c, v > 1 ? '± 1,7 kali' : '1 kali', 80 + l - 40, y + 98, 100, '#FFFFFF', 'right'); }); }));

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/getar.wav', cut: CUT,
  beeps: (S, E) => [[S.nama + 1.0, 520, 0.18], [S.nama + 1.2, 390, 0.3], [S.baju + 0.8, 130, 0.25], ...[0, 0.35].map((d) => [E.sabuk + 1.05 + d, 130, 0.25]), ...[0, 0.35].map((d) => [E.paling + 0.05 + d, 130, 0.2]), [S.survei + 1.8, 900, 0.07]],
  build({ S, E, DURATION, scene, actor, add, palm }) {
    const TO_STUDIO = S.nama - 0.4, TO_END = E.sabuk + 0.45;
    const warung = add(buildWarung()), studio = add(buildPanggung('#CDB7DC')), ghost = hantu(), brain = otak(), dots = grid(), bars = banding(); studio.add(ghost, brain, dots, bars);
    const shirt = new THREE.Group(); studio.add(shirt); box(shirt, TEAL, 0, 0, 0, 2.7, 2.9, 0.5, 0.3); for (const x of [-1, 1]) box(shirt, TEAL, x * 1.6, 0.85, 0, 1.1, 1.0, 0.48, 0.25).rotation.z = x * -0.5; box(shirt, '#178C91', 0.55, 0.4, 0.27, 0.9, 1.0, 0.1, 0.06); floating(shirt);
    const waves = Array.from({ length: 3 }, (_, i) => mesh(new THREE.TorusGeometry(0.75 + i * 0.35, 0.06, 8, 40), new THREE.MeshBasicMaterial({ color: '#FC6A01', transparent: true }), studio)); 
    const desk = hape(0.62, (c, w, h, { on = 0 }) => { if (on) { text(c, 'IBU', w / 2, 330, 190, '#FFFFFF'); text(c, '5x', w / 2, 560, 170, '#7CF0C0'); } }), call = hape(2.5, (c, w, h) => { c.fillStyle = '#F06FA0'; c.beginPath(); c.arc(w / 2, 270, 120, 0, 7); c.fill(); text(c, 'IBU', w / 2, 275, 105, '#FFFFFF'); text(c, '5 panggilan', w / 2, 500, 72, '#FFFFFF'); text(c, 'tak terjawab', w / 2, 585, 72, '#FFFFFF'); c.fillStyle = GREEN; c.beginPath(); c.arc(130, 770, 66, 0, 7); c.fill(); c.fillStyle = RED; c.beginPath(); c.arc(370, 770, 66, 0, 7); c.fill(); }); add(desk); add(call);
    const stool = add(new THREE.Group()); box(stool, '#8F5A2E', 0, 2.2, 0, 1.9, 0.18, 1.3); for (const x of [-0.75, 0.75]) box(stool, '#A86C37', x, 1.05, 0, 0.18, 2.1, 0.9); 
    const saku = { hands: { left: [0.72, 2.45, 0.62], right: [-1.05, 2.45, 0.1] }, poles: { left: [1, 0, -0.3], right: [-1, 0, -0.6] }, head: [0.15, 0.15, 0.05] };
    const intro = {
      tara: actor('tara', { at: [3.0, 0.9, -0.35], phase: 0.8, moves: [[S.meja - 0.15, P.tunjukR, 12, 0.7], [S.kaget, 'diam', 9, 0.85]], looks: [[S.meja - 0.2, [0, -0.1, 0]]], blinks: every(1.1, 2.4, 6) }),
      gitu: actor('gitu', { at: [-2.3, 1.5, 0.35], turns: [[S.meja + 0.7, 0.7, 9], [S.kaget - 0.05, 0, 13]], moves: [[S.getar - 0.15, saku, 16, 0.65], [S.berhenti, P.angkat, 12, 0.7], [S.lagi - 0.15, saku, 16, 0.62], [S.meja + 0.7, 'diam', 11, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], hops: [S.getar + 0.05, S.lagi + 0.05], exprs: [[0, 'happy'], [S.getar - 0.1, 'surprised'], [S.berhenti, 'confused'], [S.lagi - 0.1, 'panic'], [S.meja + 0.6, 'surprised']], blinks: every(1.9, 2.3, 5) }),
    };
    const mid = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.nama + 0.9, 'kaget', 14, 0.62], [S.survei, P.atas, 12, 0.7], [S.survei + 1.8, P.angkat, 12, 0.7], [S.pasti, P.angkat, 10, 0.8], [S.otak, P.atas, 12, 0.7], [S.baju, P.kiri, 12, 0.7], [S.baju + 1.1, 'kaget', 14, 0.62], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.saku, P.atas, 12, 0.7], [S.sabuk, P.perut, 12, 0.7]], exprs: [[0, 'curious'], [S.nama + 0.9, 'panic'], [S.survei, 'curious'], [S.survei + 1.8, 'surprised'], [S.pasti, 'confused'], [S.otak, 'curious'], [S.baju + 1, 'surprised'], [S.tahu - 0.1, 'curious'], [S.saku, 'happy']], blinks: every(S.nama + 0.7, 2.7, 12) });
    const outro = {
      tara: actor('tara', { at: [3.0, 0.9, -0.35], phase: 0.8, looks: [[S.ibu - 0.2, [0, -0.2, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.7, 2.4, 7) }),
      gitu: actor('gitu', { at: [-2.1, 1.5, 0.35], moves: [[S.paling - 0.1, { hands: { left: [1.6, 4.0, 1.0], right: [-1.05, 2.45, 0.1] }, poles: { left: [0.7, -1, 0], right: [-1, 0, -0.6] } }, 12, 0.7], [S.ibu + 0.9, 'kaget', 15, 0.6], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.ibu + 0.8, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), WALL = new THREE.Color('#EBDDF2'), DARK = new THREE.Color('#A896C4'), hide = () => { call.visible = false; };
    const buzz = (t, at, n = 2) => { for (let i = 0; i < n; i++) if (t > at + i * 0.35 && t < at + i * 0.35 + 0.27) return Math.sin(t * 90); return 0; };
    const table = (t, on) => { stool.visible = desk.visible = true; stool.position.set(0.5, 0, 1.3); desk.position.set(0.5, 2.36, 1.35); desk.rotation.set(-1.1, 0, 0.15); desk.userData.draw({ on: on ? 1 : 0 }); };
    return {
      cues: { TO_STUDIO, TO_END },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update(t) { hide(); table(t, false); desk.scale.setScalar(1 + 0.5 * show(S.meja + 0.2, S.kaget, t)); } },
        { from: TO_STUDIO, set: studio, bg: (t) => WALL.clone().lerp(DARK, show(S.nama - 0.3, S.survei - 0.3, t)), cast: { gitu: mid }, update(t) { hide(); stool.visible = desk.visible = false;
          place(ghost, 1.35 * show(S.nama + 0.75, S.survei - 0.1, t)); ghost.position.set(0.25 * Math.sin(t * 1.8), 6.3 + 0.25 * Math.sin(t * 2.5), 0); ghost.rotation.set(0, 0.25 * Math.sin(t * 1.4), 0.05 * Math.sin(t * 2)); ghost.userData.phone.rotation.z = 0.12 * Math.sin(t * 60);
          place(dots, show(S.survei, S.pasti - 0.1, t)); dots.position.set(0, 8.4 + 0.06 * Math.sin(t * 2), 0); dots.userData.draw({ n: Math.round(68 * smooth(S.survei + 0.7, S.survei + 2.2, t)) });
          const mind = show(S.pasti + 0.1, S.tahu - 0.2, t), side = smooth(S.baju - 0.1, S.baju + 0.35, t); place(brain, mind * mix(1.45, 1.05, side)); brain.position.set(2.5 * side, 8.6 + 0.08 * Math.sin(t * 2), 0); brain.rotation.set(0, 0.2 * Math.sin(t * 1.3), 0.06 * Math.sin(t * 1.7));
          place(shirt, show(S.baju, S.tahu - 0.2, t)); shirt.position.set(-2.3, 8.3 + 0.08 * Math.sin(t * 2 + 1), 0); shirt.rotation.z = 0.05 * Math.sin(t * 40) * (t > S.baju + 0.7 && t < S.baju + 1.7 ? 1 : 0.15);
          waves.forEach((w, i) => { const on = t > S.otak + 0.6 && t < S.tahu - 0.2; w.visible = on; const u = (t * 1.1 + i / 3) % 1; w.position.set(mix(brain.position.x, mix(-1.8, brain.position.x, u), side), 8.6, side > 0.5 ? 0.9 : -1.2); w.scale.setScalar(side > 0.5 ? 0.45 : 1.8 + 1.6 * u); w.material.opacity = side > 0.5 ? 0.9 * Math.sin(Math.PI * u) : 1 - u; });
          place(bars, show(S.saku - 0.05, TO_END + 1, t)); bars.position.set(0, 8.4 + 0.06 * Math.sin(t * 2), 0); const r = (v) => Math.round(v * 30) / 30; bars.userData.draw({ a: r(smooth(S.saku + 0.5, S.saku + 1.5, t)), b: r(smooth(S.sabuk + 0.2, S.sabuk + 0.9, t)) }); } },
        { from: TO_END, set: warung, bg: SKY, cast: outro, update(t) { hide(); table(t, true); const b = buzz(t, E.sabuk + 1.05) + buzz(t, E.paling + 0.05); desk.position.x += 0.05 * b; desk.rotation.z += 0.08 * b; desk.scale.setScalar(1.2); place(call, show(S.ibu + 0.1, S.tawa + 0.1, t)); call.position.set(0.5, 8.0, 1.5); call.rotation.z = 0.05 * Math.sin(t * 50); } },
      ],
      shots: [['potong', 0], [0, 0, 6.4, 18.6], [E.lagi, 0.1, 6.1, 16.8], [S.meja + 0.5, 0.6, 5.6, 14.6], [E.meja, 0.6, 5.5, 14.2], [S.kaget + 0.35, -2.3, 5.5, 8.6], [TO_STUDIO, -2.3, 5.6, 7.8],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 19.2], [S.nama + 1, 0, 6.5, 17.8], [E.baju, 0, 6.5, 17.4], [S.tahu + 0.15, 0, 4.0, 8.4], [E.tahu, 0, 4.0, 8.0], [S.saku + 0.5, 0, 6.5, 17.8], [TO_END, 0, 6.5, 17.2],
        ['potong', TO_END], [TO_END, 0.3, 6.0, 16.8], [S.paling, 0.2, 5.8, 15.4], [S.ibu, 0.3, 6.0, 16.6], [S.tawa, 0.3, 6.2, 17], [S.hal + 0.1, 0.3, 7.6, 19.5], [DURATION, 0.3, 7.7, 19.9]],
      overlay(t) {
        stamp('DRRT!', 330, 1500, 120, show(S.getar - 0.15, S.berhenti - 0.15, t), TEAL, -0.1); stamp('DRRT!', 330, 1500, 140, show(S.lagi - 0.15, S.meja - 0.1, t), RED, -0.1);
        stamp('BUUU!', W / 2, 1610, 150, show(S.nama + 0.9, S.survei - 0.1, t), TEAL); stamp('BELUM PASTI', W / 2, 1610, 110, show(S.pasti + 0.3, S.otak, t), RED); stamp('DRRT DRRT!', 620, 1500, 110, show(E.sabuk + 1.05, S.paling + 0.2, t), ORANGE, -0.06);
        if (t >= S.survei && t < TO_END) note([t < S.pasti ? 'Rothberg dkk., BMJ 2010' : t < S.tahu ? 'Masih dugaan' : 'Rothberg dkk., BMJ 2010. Hubungan, bukan penyebab pasti'], W / 2, 1765, t > S.tahu - 0.1 && t < S.saku + 0.4 ? 0 : 1);
      },
    };
  },
});
