// Episode "Kok waktu terasa makin cepat saat dewasa?".
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { kamar, jamDinding } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['akhir', 'gitu', 1.0, 'Hah? Udah *akhir tahun* lagi?', { tag: 'surprised', baca: 'Kaget', blok: 1 }],
  ['januari', 'tara', 0.5, 'Kemarin masih *Januari.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['lima', 'gitu', 0.9, 'Waktu umur 5, setahun itu|*seperlima* hidup kita.', { say: 'Waktu umur lima, setahun itu seperlima hidup kita.', baca: 'Mulai menjelaskan', blok: 2 }],
  ['limapuluh', 'gitu', 0.6, 'Di umur 50, setahun cuma|*seperlima puluhnya.*', { say: 'Di umur lima puluh, setahun cuma seperlima puluhnya.', baca: 'Takjub' }],
  ['dugaan', 'gitu', 0.6, 'Tapi itu baru *satu dugaan.*', { baca: 'Hati-hati' }],
  ['baru', 'gitu', 0.6, 'Hari yang isinya hal baru|bikin *ingatan banyak.*', { baca: 'Ceria' }],
  ['sama', 'gitu', 0.6, 'Kalau tiap hari sama,|ingatannya *numpuk jadi satu.*', { baca: 'Melas' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['pasti', 'gitu', 0.5, 'Penyebab pastinya|*belum ketahuan!*', { tag: 'surprised', baca: 'Heran' }],
  ['coba', 'gitu', 0.7, 'Tapi nyoba hal baru|*nggak ada ruginya.*', { baca: 'Mengajak' }],
  ['pagi', 'gitu', 1.2, 'Besok aku|*bangun pagi!*', { baca: 'Penuh tekad', blok: 4 }],
  ['banget', 'tara', 0.6, 'Itu *baru banget.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.8, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  akhir: [0.00, 1.89], januari: [38.25, 39.90], kaget: [2.20, 2.65], kokgitu: [41.53, 42.89], lima: [4.46, 8.26],
  limapuluh: [8.92, 12.57], dugaan: [13.09, 15.51], baru: [16.23, 18.85], sama: [19.72, 22.89], tahu: [23.82, 25.01],
  pasti: [25.44, 28.14], coba: [28.48, 31.12], pagi: [31.43, 32.92], banget: [40.46, 41.33], tawa: [33.17, 33.43],
  hal: [43.29, 44.85],
};
const BULAN = ['JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI', 'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'], WARNA = [RED, '#F7C65B', '#4DA3D9', '#C96FB5', GREEN, ORANGE, TEAL];
const lembarBulan = (i, w = 2.9, h = 3.2) => board(new THREE.Group(), w, h, 700, (c, cw, ch) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, cw, ch); c.fillStyle = WARNA[i % 7]; c.fillRect(0, 0, cw, 190); text(c, BULAN[i], cw / 2, 102, 100, '#FFFFFF'); for (let d = 0; d < 28; d++) { c.fillStyle = d % 7 === 6 ? '#F9C9C0' : '#E8ECEB'; c.beginPath(); c.roundRect(50 + (d % 7) * 87, 240 + Math.floor(d / 7) * 128, 74, 104, 12); c.fill(); } }, { frame: '#FFFFFF', depth: 0.03, edge: 0.03 });
/** Kamar dengan kalender sobek di dinding. */
function buildKamar() { const s = kamar({ wall: '#D9E3F2', floor: '#C98F5A', jendela: [-4.1, 7.6] }), g = new THREE.Group(); g.position.set(0.95, 8.0, -4.05); s.add(g); box(g, '#8F5A2E', 0, 1.8, 0, 3.2, 0.4, 0.35, 0.06); const lem = Array.from({ length: 12 }, (_, i) => { const l = lembarBulan(i); g.add(l); return l; }); s.userData = { lem }; return s; }
/** Kue hidup: satu potong = satu tahun dari n tahun. */
function kue(n, warna) { const o = new THREE.Group(), a = Math.PI * 2 / n, irisan = (dari, lebar, c) => { const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, 1.75, dari, dari + lebar, false); s.closePath(); mesh(new THREE.ExtrudeGeometry(s, { depth: 0.55, bevelEnabled: false, curveSegments: 48 }).rotateX(-Math.PI / 2), toon(c), g); const t = new THREE.Shape(); t.moveTo(0, 0); t.absarc(0, 0, 1.78, dari, dari + lebar, false); t.closePath(); mesh(new THREE.ExtrudeGeometry(t, { depth: 0.16, bevelEnabled: false, curveSegments: 48 }).rotateX(-Math.PI / 2), toon('#FFFDF6'), g, V(0, 0.55, 0)); o.add(g); return g; }; lathe(o, '#C9D3D2', [[0, -0.12], [2.05, -0.12], [2.15, -0.03], [2.05, 0], [0, 0]]); const dari = -Math.PI / 2 - a / 2; irisan(dari + a, Math.PI * 2 - a, '#E8B67E'); const potong = irisan(dari, a, warna); o.userData = { potong }; return floating(o); }
/** Foto kenangan: adegan mini tiga dimensi di dalam bingkai. */
function foto(i) { const o = new THREE.Group(); box(o, '#FFFFFF', 0, 0, 0, 1.7, 1.9, 0.1, 0.04); const lat = ['#BDE7F0', '#FFE8A8', '#D7F0C9', '#F9D3E2', '#D9D3F2', '#CFCBD6'][i]; box(o, lat, 0, 0.14, 0.05, 1.45, 1.35, 0.04, 0.02, 0.002); const z = 0.16; if (i === 0) { box(o, '#F2DCA8', 0, -0.36, z - 0.04, 1.44, 0.34, 0.06, 0.02, 0); ball(o, '#F7C65B', 0.42, 0.5, z, 0.17, undefined, 0.06); rod(o, '#8F5A2E', [-0.3, -0.3, z], [-0.2, 0.3, z], 0.05); for (let k = 0; k < 5; k++) { const l = ball(o, GREEN, -0.2 + 0.24 * Math.cos(k * 1.05 - 0.5), 0.34 + 0.16 * Math.sin(k * 1.05 - 0.5), z, 0.22, 0.07, 0.05, 0.003); l.rotation.z = k * 1.05 - 0.5; } } else if (i === 1) { for (const q of [-0.32, 0.32]) mesh(new THREE.TorusGeometry(0.24, 0.045, 10, 32), toon(INK, 0), o, V(q, -0.2, z)); rod(o, RED, [-0.32, -0.2, z], [-0.05, 0.12, z], 0.04); rod(o, RED, [-0.05, 0.12, z], [0.25, 0.12, z], 0.04); rod(o, RED, [0.25, 0.12, z], [0.32, -0.2, z], 0.04); rod(o, RED, [-0.05, 0.12, z], [0.02, -0.2, z], 0.04); rod(o, RED, [0.02, -0.2, z], [0.25, 0.12, z], 0.04); box(o, INK, -0.08, 0.22, z, 0.26, 0.07, 0.1, 0.03, 0); } else if (i === 2) { const s = new THREE.Shape(); s.moveTo(-0.7, 0); s.lineTo(0.7, 0); s.lineTo(0.15, 0.72); s.lineTo(-0.02, 0.55); s.lineTo(-0.2, 0.8); s.closePath(); mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), toon('#6FA878', 0.003), o, V(0, -0.5, 0.09)); ball(o, '#FFFFFF', 0.35, 0.55, z, 0.2, 0.1, 0.05, 0.002); } else if (i === 3) { lathe(o, '#F7A8C4', [[0, 0], [0.42, 0], [0.42, 0.3], [0, 0.3]]).position.set(0, -0.4, z + 0.1); lathe(o, '#FFFFFF', [[0, 0], [0.3, 0], [0.3, 0.25], [0, 0.25]]).position.set(0, -0.1, z + 0.1); rod(o, TEAL, [0, 0.15, z + 0.1], [0, 0.42, z + 0.1], 0.04); ball(o, '#FFC857', 0, 0.5, z + 0.1, 0.06, 0.1); } else if (i === 4) { box(o, '#A9703C', 0, -0.12, z + 0.05, 0.34, 0.7, 0.12, 0.12); ball(o, '#C98F5A', 0, -0.25, z + 0.05, 0.36, 0.3, 0.1); ball(o, INK, 0, -0.2, z + 0.15, 0.1, undefined, 0.02, 0); rod(o, '#8F5A2E', [0, 0.1, z + 0.05], [0, 0.68, z + 0.05], 0.05); } else { box(o, '#8A8496', 0, -0.02, z, 0.95, 0.62, 0.08, 0.04); box(o, '#BDE7F0', 0, -0.02, z + 0.05, 0.8, 0.47, 0.03, 0.02, 0); box(o, '#6B6570', 0, -0.42, z + 0.05, 1.1, 0.08, 0.2, 0.03); } return floating(o); }

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/waktu.wav', cut: CUT,
  beeps: (S, E) => [...every(0.12, 0.085, 11).map((t, i) => [t, 900 - 30 * i, 0.05, 400]), [S.lima + 1.5, 500, 0.15, 800], [S.limapuluh + 1.5, 1300, 0.08], ...every(S.baru + 0.3, 0.3, 5).map((t, i) => [t, 600 + 80 * i, 0.08]), ...every(S.sama + 0.2, 0.2, 6).map((t) => [t, 280, 0.06]), [S.pasti + 0.9, 440, 0.25, 620], [S.pagi + 0.6, 1300, 0.08], [S.pagi + 0.75, 1300, 0.08], [S.pagi + 0.9, 1300, 0.08]],
  build({ S, E, DURATION, actor, add }) {
    const TO_STUDIO = S.lima - 0.4, TO_BARU = S.baru - 0.35, TO_PASTI = S.pasti - 0.35, TO_END = S.pagi - 0.95;
    const rumah = add(buildKamar()), studio = add(buildPanggung('#CFE0D6')), k5 = kue(5, ORANGE), k50 = kue(50, ORANGE), t5 = floating(label(new THREE.Group(), 'UMUR 5', 2.6, TEAL, '#FFFFFF', 0.75)), t50 = floating(label(new THREE.Group(), 'UMUR 50', 2.6, '#C96FB5', '#FFFFFF', 0.75)), ft = Array.from({ length: 5 }, (_, i) => foto(i)), sm = Array.from({ length: 6 }, () => foto(5)), tanda = floating(label(new THREE.Group(), '?', 2.4, '#FFFFFF', RED, 2.4)), jam = floating(jamDinding(1.7)); studio.add(k5, k50, t5, t50, ...ft, ...sm, tanda, jam);
    const intro = {
      gitu: actor('gitu', { at: [-1.75, 1.3, 0.2], start: { head: [-0.15, 0.35, 0] }, moves: [[0.9, 'kaget', 15, 0.6], [S.akhir + 0.6, P.angkat, 12, 0.7], [S.januari, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], turns: [[S.kaget - 0.05, 0.05, 13]], exprs: [[0, 'curious'], [0.85, 'surprised'], [S.januari, 'confused'], [S.januari + 0.8, 'surprised']], blinks: [2.6] }),
      tara: actor('tara', { at: [2.7, 1.1, -0.3], phase: 0.8, looks: [[S.januari - 0.2, [0, -0.2, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.lima, P.kiri, 12, 0.7], [S.limapuluh, P.atas, 12, 0.7], [S.limapuluh + 1.7, 'kaget', 14, 0.62], [S.dugaan, 'mikir', 12, 0.75], [S.baru, P.sorak, 13, 0.65], [S.sama, P.angkat, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8], [S.pasti, P.angkat, 12, 0.7], [S.coba, P.atas, 12, 0.7]], exprs: [[0, 'curious'], [S.lima + 1.5, 'happy'], [S.limapuluh + 1.7, 'surprised'], [S.dugaan, 'confused'], [S.baru, 'happy'], [S.sama + 0.3, 'confused'], [S.tahu - 0.1, 'curious'], [S.pasti, 'surprised'], [S.coba, 'happy']], blinks: every(S.lima + 0.9, 2.6, 11) });
    const outro = {
      gitu: actor('gitu', { at: [-1.75, 1.3, 0.2], moves: [[S.pagi, 'eureka', 13, 0.65], [S.pagi + 0.7, P.sorak, 13, 0.65], [S.banget + 0.4, 'diam', 10, 0.8], [S.tawa, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.pagi, 'eureka'], [S.banget + 0.7, 'surprised'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: every(TO_END + 0.5, 2.1, 6) }),
      tara: actor('tara', { at: [2.7, 1.1, -0.3], phase: 0.8, looks: [[S.banget - 0.3, [0, -0.3, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const WALL = new THREE.Color('#D9E3F2'), HIJAU = new THREE.Color('#E8F2EA'), hide = () => { [k5, k50, t5, t50, ...ft, ...sm, tanda, jam].forEach((o) => { o.visible = false; }); };
    const kalender = (t) => rumah.userData.lem.forEach((l, i) => { const at = i === 11 ? 99 : 0.12 + i * 0.085, u = Math.max(0, t - at), z = 0.06 + (11 - i) * 0.025; l.visible = u < 1.5; const k = clamp(u / 0.18); l.position.set(0.9 * Math.sin(i * 2.4) * u * 1.1, -k * 0.2 - 3.2 * u * u - 0.5 * u, z + 2.6 * Math.min(1, u * 1.6)); l.rotation.set(-0.7 * k + 0.4 * Math.sin(u * 7 + i) * k, 0.35 * Math.sin(u * 5 + i * 2) * k, 0.5 * Math.sin(i * 3.1) * u * 1.6); });
    return {
      cues: { TO_STUDIO, TO_BARU, TO_PASTI, TO_END },
      scenes: [
        { from: 0, set: rumah, bg: WALL, cast: intro, update(t) { hide(); kalender(t); } },
        { from: TO_STUDIO, set: studio, bg: HIJAU, cast: { gitu: jelas }, update(t) { hide(); const abu = smooth(S.dugaan, S.dugaan + 0.3, t); for (const [k, l, x, at, buka, n] of [[k5, t5, -2.15, TO_STUDIO + 0.05, S.lima + 1.4, 5], [k50, t50, 2.15, S.limapuluh - 0.15, S.limapuluh + 1.4, 50]]) { place(k, 0.92 * pop(at, t) * (1 - 0.12 * abu)); k.position.set(x, 8.35, 0); k.rotation.set(0.85, 0, 0); k.userData.potong.position.z = (n === 5 ? 0.75 : 0.9) * smooth(buka, buka + 0.3, t); k.userData.potong.position.y = 0.25 * smooth(buka, buka + 0.3, t); place(l, pop(at + 0.15, t)); l.position.set(x, 6.15, 0.8); } if (abu) { place(tanda, 0.6 * pop(S.dugaan + 0.1, t)); tanda.position.set(0, 9.2, 2.0); tanda.rotation.z = 0.1 * Math.sin(t * 5); } } },
        { from: TO_BARU, set: studio, wipe: false, bg: HIJAU, cast: { gitu: jelas }, update(t) { hide(); const up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t), g = 1 - smooth(S.sama - 0.35, S.sama - 0.1, t); ft.forEach((f, i) => { place(f, 1.12 * g * pop(S.baru + 0.3 * i, t)); f.position.set([-3.0, 0, 3.0, -1.55, 1.55][i], [9.4, 9.55, 9.4, 7.0, 7.0][i], 0.2 * (i % 2)); f.rotation.z = 0.07 * Math.sin(i * 2.7) + 0.02 * Math.sin(t * 2 + i); }); if (t > S.sama - 0.15) sm.forEach((f, i) => { const s = pop(S.sama + 0.05 + i * 0.12, t), u = smooth(S.sama + 1.5 + i * 0.06, S.sama + 2.2 + i * 0.06, t); place(f, mix(1.0, 1.5, u) * s); f.position.set(mix(-3.1 + (i % 3) * 3.1, 0.03 * i, u), mix(i < 3 ? 9.45 : 7.1, 8.2 - 0.03 * i, u) + up, mix(0, 0.12 * i, u)); f.rotation.z = mix(0, 0.05 * Math.sin(i * 2.2), u); }); } },
        { from: TO_PASTI, set: studio, wipe: false, bg: HIJAU, cast: { gitu: jelas }, update(t) { hide(); const g = 1 - smooth(S.coba - 0.35, S.coba - 0.1, t); place(jam, g * pop(TO_PASTI + 0.05, t)); jam.position.set(-1.6, 8.3, 0); jam.userData.jam(t * 1.6); place(tanda, g * pop(TO_PASTI + 0.25, t)); tanda.position.set(2.0, 8.3, 0.3); tanda.rotation.z = 0.08 * Math.sin(t * 5); if (t > S.coba - 0.15) ft.slice(0, 5).forEach((f, i) => { const a = -0.9 + i * 0.45; place(f, 1.05 * pop(S.coba + 0.12 * i, t)); f.position.set(3.4 * Math.sin(a), 6.0 + 3.0 * Math.cos(a) + 0.1 * Math.sin(t * 3 + i), 0.1 * i); f.rotation.z = -a * 0.5; }); } },
        { from: TO_END, set: rumah, bg: WALL, cast: outro, update() { hide(); kalender(50); } },
      ],
      shots: [['potong', 0], [0, -0.4, 6.8, 13.4], [1.0, -0.2, 6.6, 13.8], [E.akhir, 0.2, 6.2, 16.4], [E.januari, 0.3, 6.1, 16], [S.kaget + 0.35, -1.75, 5.5, 8.8], [TO_STUDIO, -1.75, 5.6, 8.0],
        ['potong', TO_STUDIO], [TO_STUDIO, 0, 6.5, 18.6], [TO_BARU, 0, 6.5, 17.6], ['potong', TO_BARU], [TO_BARU, 0, 6.5, 18.8], [S.tahu - 0.15, 0, 6.5, 18], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_PASTI, 0, 4.0, 8.0], ['potong', TO_PASTI], [TO_PASTI, 0, 6.5, 18.6], [TO_END, 0, 6.5, 17.6],
        ['potong', TO_END], [TO_END, -0.6, 5.8, 13], [E.pagi, 0, 6.0, 15.4], [S.banget + 0.4, 0.4, 6.0, 15.8], [S.tawa, 0.3, 6.0, 16.2], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('SEPERLIMA', W / 2, 1610, 130, show(S.lima + 1.7, S.limapuluh - 0.1, t), ORANGE); stamp('SEUPRIL!', W / 2, 1610, 150, show(S.limapuluh + 1.7, S.dugaan - 0.1, t), RED); stamp('MASIH DUGAAN', W / 2, 1610, 104, show(S.dugaan + 0.3, TO_BARU, t), TEAL); stamp('HAL BARU!', W / 2, 1610, 130, show(S.baru + 0.9, S.sama - 0.1, t), GREEN); stamp('JADI SATU', W / 2, 1610, 130, show(S.sama + 2.1, S.tahu - 0.2, t), '#8A8496'); stamp('BELUM PASTI', W / 2, 1610, 122, show(S.pasti + 0.9, S.coba - 0.1, t), RED); stamp('COBA AJA!', W / 2, 1610, 130, show(S.coba + 0.8, TO_END - 0.1, t), GREEN);
        if (t >= TO_STUDIO && t < TO_END) note(['Sumber: Discover Magazine, Psychology Today'], W / 2, 1765, t > S.tahu - 0.1 && t < S.pasti - 0.3 ? 0 : 1);
      },
    };
  },
});
