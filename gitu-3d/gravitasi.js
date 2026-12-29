// Episode "Andai gravitasi Bumi hilang 10 detik?". Skala: Gitu 7,5 satuan = 1,6 meter.
import * as THREE from 'three';
import { mesh, toon } from './gitu.js';
import { box, board, text } from './toko.js';
import { buildWarung } from './warung.js';
import { gelas, sepatu } from './sarana.js';
import { INK, RED, ORANGE, TEAL, GREEN, W, stamp, note, show } from './alat.js';
import { direct, jatuh, label, P, V, ball, rod, lathe, place, every, rand, floating, buildPanggung, mix, pop, smooth, clamp } from './episode.js';
export { canvas, W, H, FPS, sampleRate } from './episode.js';

const LINES = [
  ['bisa', 'gitu', 0.8, 'Andai gravitasi hilang,|aku bisa *terbang!*', { baca: 'Girang, sambil lompat-lompat', blok: 1 }],
  ['terus', 'tara', 0.5, 'Terus *jatuh.*', { baca: 'Datar' }],
  ['kaget', 'gitu', 0.4, '', { tag: 'gasp' }], ['kokgitu', 'gitu', 0.05, '*Bentar, bongkar dulu!*', { baca: 'Frasa khas, paling ekspresif' }],
  ['lepas', 'gitu', 0.9, 'Begitu gravitasinya hilang,|nggak ada yang *nahan kita.*', { baca: 'Mulai menjelaskan', blok: 2 }],
  ['pelan', 'gitu', 0.6, 'Putaran Bumi bikin kita|*pelan-pelan lepas* dari tanah.', { baca: 'Pelan, melayang' }],
  ['meter', 'gitu', 0.7, 'Dalam 10 detik, naiknya|sekitar *satu setengah meter.*', { say: 'Dalam sepuluh detik, naiknya sekitar satu setengah meter.', baca: 'Angka dibaca jelas' }],
  ['lompat', 'gitu', 0.7, 'Kalau sempat lompat?|Bisa *lebih dari 20 meter!*', { say: 'Kalau sempat lompat? Bisa lebih dari dua puluh meter!', tag: 'surprised', baca: 'Heboh' }],
  ['air', 'gitu', 0.9, 'Air di gelas juga lepas,|jadi *gumpalan bulat.*', { baca: 'Kagum' }],
  ['tahu', 'gitu', 1.0, 'Tapi, *tahu nggak?*', { tag: 'whispers', baca: 'Berbisik', blok: 3 }],
  ['sebelas', 'gitu', 0.5, 'Yang paling bahaya justru|*detik ke-11.*', { say: 'Yang paling bahaya justru detik kesebelas.', baca: 'Tegang' }],
  ['balik', 'gitu', 0.6, 'Gravitasinya balik,|semuanya *jatuh bareng!*', { tag: 'surprised', baca: 'Heboh' }],
  ['tiang', 'gitu', 2.0, 'Kalau gitu, aku|*pegangan tiang ini!*', { baca: 'Yakin, sok aman', blok: 4 }],
  ['jemur', 'tara', 0.6, 'Itu *tiang jemuran.*', { baca: 'Datar' }],
  ['tawa', 'gitu', 0.9, '', { tag: 'laugh' }], ['hal', 'gitu', 0.15, 'Oke, *kebongkar!*', { baca: 'Hangat, penutup' }],
];
// potongan tiap kalimat dalam rekaman, [dari, sampai] detik
const CUT = {
  bisa: [0.73, 4.36], terus: [43.27, 44.37], kaget: [4.84, 4.99], kokgitu: [46.56, 47.92], lepas: [7.37, 9.95],
  pelan: [11.18, 13.84], meter: [14.83, 17.59], lompat: [18.28, 22.09], air: [23.25, 25.60], tahu: [26.63, 28.17],
  sebelas: [28.75, 30.68], balik: [31.36, 35.20], tiang: [36.05, 38.12], jemur: [44.91, 46.36], tawa: [38.12, 38.55],
  hal: [48.32, 49.88],
};
const M = 7.5 / 1.6; // satuan per meter
function kursi() { const o = new THREE.Group(); box(o, '#E8533F', 0, 1.25, 0, 1.5, 0.18, 1.4, 0.08); box(o, '#E8533F', 0, 2.1, -0.62, 1.5, 1.5, 0.16, 0.12); for (const x of [-0.6, 0.6]) for (const z of [-0.55, 0.55]) rod(o, '#C43F2E', [x, 0, z * 1.1], [x * 0.95, 1.2, z], 0.08); return o; }
function bola() { const o = new THREE.Group(); ball(o, '#F7C65B', 0, 0, 0, 0.62); for (const r of [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]]) { const m = mesh(new THREE.TorusGeometry(0.625, 0.025, 6, 48), toon('#A8683C', 0), o); m.rotation.set(...r); } return o; }
function buildLapang() { const s = buildPanggung('#D9C7A8'); box(s, '#9CCB7A', 0, -0.32, -7, 60, 0.8, 9, 0.02, 0); for (let i = -7; i <= 7; i++) { box(s, '#FFFFFF', i * 1.5, 1.0, -4.6, 0.55, 2.0, 0.16, 0.08); } box(s, '#FFFFFF', 0, 1.35, -4.72, 24, 0.22, 0.12, 0.03); for (const [x, h] of [[-5.2, 6.4], [5.4, 7.2]]) { rod(s, '#8F5A2E', [x, 0, -7], [x, h - 1.5, -7], 0.34, 0.25); for (const [a, b, r] of [[0, 0, 1.8], [-1.2, -0.8, 1.2], [1.2, -0.7, 1.2]]) ball(s, '#6DBB63', x + a, h + b, -7, r); } return s; }
/** Tongkat ukur 0 sampai 2 meter. */
function ukuran() { const o = new THREE.Group(); box(o, '#FFFFFF', 0, M, 0, 0.5, 2 * M, 0.16, 0.05); for (let i = 0; i <= 8; i++) { box(o, i % 2 ? INK : RED, 0.08, i * M / 4, 0.1, i % 2 ? 0.2 : 0.34, 0.07, 0.03, 0.01, 0); if (i % 2 === 0) { const l = label(o, `${String(i / 4).replace('.', ',')} m`, 1.15, '#FFFFFF', INK, 0.55); l.position.set(-0.95, i * M / 4 + (i ? 0 : 0.35), 0.05); } } return o; }
function gedung() { const o = new THREE.Group(); box(o, '#A9C4E8', 0, 2.1, 0, 4.2, 4.2, 1.6, 0.06); for (let f = 0; f < 8; f++) for (const x of [-1.45, -0.48, 0.48, 1.45]) box(o, (f + x * 2) % 3 > 1 ? '#FFF1B8' : '#FFFFFF', x, 0.34 + f * 0.5, 0.82, 0.55, 0.3, 0.05, 0.03, 0.002); box(o, '#7F9CC4', 0, 4.25, 0, 4.4, 0.16, 1.8, 0.03); return o; }
function jemuran() { const o = new THREE.Group(), L = new THREE.Group(), R = new THREE.Group(); o.add(L, R); for (const [g, x] of [[L, -2.1], [R, 3.6]]) { g.position.x = x; rod(g, '#B9783F', [0, -0.1, 0], [0, 6.6, 0], 0.13, 0.11); rod(g, '#B9783F', [-0.55, 6.25, 0], [0.55, 6.25, 0], 0.09); } const tali = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 8).translate(0, 0.5, 0), toon('#FFFFFF', 0.003), o), kain = [['#F7C65B', 1.35, 1.7], ['#FFFFFF', 1.2, 1.4], ['#E8533F', 1.05, 1.25]].map(([c, w, h]) => { const g = new THREE.Group(); o.add(g); box(g, c, 0, -h / 2, 0, w, h, 0.07, 0.05); box(g, c, 0, -0.18, 0, w + 0.75, 0.42, 0.07, 0.06); for (const x of [-w / 2.4, w / 2.4]) box(g, '#8F5A2E', x, 0.02, 0.05, 0.1, 0.24, 0.12, 0.03, 0.002); return g; }); o.userData = { L, R, tali, kain }; return o; }
const kecilkan = (o) => { const g = new THREE.Group(); o.scale.multiplyScalar(0.55); g.add(o); return g; };
const detik = () => floating(board(new THREE.Group(), 3.4, 2.1, 900, (c, w, h, { n = 0 }) => { c.fillStyle = '#16302E'; c.fillRect(0, 0, w, h); text(c, 'DETIK', w / 2, h * 0.2, 78, '#7FE0C8'); text(c, String(n), w / 2, h * 0.62, 300, n > 10 ? '#FF6B5A' : '#FFFFFF'); }, { frame: '#2D292E' }));

export const { voice, renderAt, DURATION, CUES, LINES: SCRIPT } = await direct({
  lines: LINES, vo: 'audio/gravitasi.wav', cut: CUT,
  beeps: (S, E) => [...every(0.1, 0.62, 3).flatMap((t) => [[t, 300, 0.14, 520], [t + 0.5, 120, 0.06]]), [S.lepas + 0.5, 240, 1.4, 620], ...every(S.meter + 0.1, 0.24, 11).map((t) => [t, 1000, 0.03]), [S.lompat + 0.95, 300, 1.3, 1200], [S.air + 0.6, 420, 0.5, 700], [S.sebelas + 1.3, 1000, 0.12], [E.balik - 0.75, 900, 0.55, 200], [E.balik - 0.2, 85, 0.25], [E.balik - 0.05, 110, 0.15], [E.balik + 0.12, 95, 0.12], [S.tiang + 1.6, 260, 0.35, 180], [E.jemur + 0.2, 90, 0.2]],
  build({ S, E, DURATION, actor, add, models, press }) {
    const TO_LAPANG = S.lepas - 0.4, TO_LOMPAT = S.lompat - 0.35, TO_AIR = S.air - 0.35, TO_JATUH = S.sebelas - 0.35, TO_END = S.tiang - 0.95, NOL = S.lepas + 0.55, LONCAT = S.lompat + 0.95, BALIK = E.balik - 0.75;
    const warung = add(buildWarung()), lapang = add(buildLapang()), kota = add(buildPanggung('#C9D6E3')), studio = add(buildPanggung('#BFDDE6')), jam = detik(), ukur = add(ukuran()), gd = gedung(), gl = gelas(), jem = add(jemuran()), panah = new THREE.Group();
    const benda = [[kursi(), -3.6, -0.6, 0], [bola(), 3.3, 1.2, 0.62], [kecilkan(sepatu('#4DA3D9')), 2.0, 2.4, 0], [lathe(new THREE.Group(), TEAL, [[0, 0], [0.55, 0], [0.75, 1.15], [0.68, 1.15], [0.48, 0.1], [0, 0.1]]).parent, -1.9, 2.3, 0]].map(([o, x, z, r], i) => { const g = add(new THREE.Group()); g.add(o); add(g); return { g, x, z, r, i }; });
    kota.add(gd, floating(panah)); gd.scale.setScalar(1.65); gd.position.set(1.2, 0, -1.6); rod(panah, ORANGE, [0, 0, 0], [0, 1, 0], 0.07); for (let i = 0; i < 5; i++) ball(kota, '#FFFFFF', -4 + 9 * rand(i), 9 + 4 * rand(i, 2), -5, 1.0, 0.45, 0.3, 0.002);
    studio.add(gl); gl.scale.setScalar(2.3); floating(gl); const air = ball(studio, '#4DB4EC', 0, 0, 0, 1.0), kilau = ball(studio, '#FFFFFF', 0, 0, 0, 0.16, 0.24, 0.08, 0), tetes = Array.from({ length: 6 }, (_, i) => ball(studio, '#4DB4EC', 0, 0, 0, 0.14 + 0.13 * rand(i, 3))); [air, kilau, ...tetes].forEach(floating);
    const layang = (t, dari, a) => { const u = Math.max(0, t - dari); return a * u * u / 2; };
    const MELAYANG = { hands: { left: [1.75, 3.75, 0.5], right: [-1.7, 3.95, 0.45] }, poles: { left: [0.4, -1, -0.2], right: [-0.4, -1, -0.2] }, head: [0.05, 0, 0.08] }, SAYAP = { hands: { left: [1.95, 4.5, 0.05], right: [-1.95, 4.5, 0.05] }, poles: { left: [0.3, -1, -0.2], right: [-0.3, -1, -0.2] }, head: [-0.12, 0, 0] };
    const intro = {
      gitu: actor('gitu', { at: [-1.6, 1.4, 0.2], start: SAYAP, hops: [0.1, 0.72, 1.34], turns: [[S.kaget - 0.05, 0.05, 13]], moves: [[S.bisa + 1.0, P.sorak, 12, 0.66], [S.terus, 'diam', 10, 0.8], [S.kaget, 'kaget', 15, 0.6, 0.1]], exprs: [[0, 'laughing'], [S.bisa, 'happy'], [S.terus + 0.5, 'surprised']], blinks: [2.4] }),
      tara: actor('tara', { at: [2.0, 1.0, -0.3], phase: 0.8, looks: [[S.terus - 0.2, [0, -0.15, 0]]], blinks: every(1.1, 2.4, 5) }),
    };
    const terbang = {
      gitu: actor('gitu', { at: [-0.9, 0.8, 0.1], start: P.angkat, moves: [[NOL, MELAYANG, 6, 0.75], [S.pelan + 0.5, SAYAP, 5, 0.75], [S.meter + 1.5, P.angkat, 7, 0.7]], exprs: [[0, 'curious'], [NOL, 'surprised'], [S.pelan, 'happy'], [S.meter, 'surprised']], blinks: every(S.lepas + 1.4, 2.3, 5) }),
      tara: actor('tara', { at: [2.6, 0.0, -0.3], phase: 0.8, moves: [[NOL + 0.1, { ...MELAYANG, head: [0, 0, -0.05] }, 5, 0.8]], blinks: every(S.lepas + 0.9, 2.5, 5) }),
    };
    const kecil = actor('gitu', { at: [-2.6, 1.6, 0.25], scale: 0.27, moves: [[LONCAT - 0.4, 'diam', 12, 0.8], [LONCAT - 0.02, P.sorak, 16, 0.65]], exprs: [[0, 'curious'], [LONCAT, 'surprised'], [LONCAT + 0.8, 'laughing']], sinks: [[LONCAT - 0.4, 0.55], [LONCAT - 0.04, 0, 20]] });
    const jelas = actor('gitu', { at: [0, 1.6, 0], scale: 0.72, moves: [[S.air, P.atas, 12, 0.7], [S.air + 1.4, P.angkat, 12, 0.7], [S.tahu - 0.1, P.bisik, 10, 0.8]], exprs: [[0, 'curious'], [S.air + 1.2, 'surprised'], [S.tahu - 0.1, 'curious']], blinks: every(S.air + 0.9, 2.4, 4) });
    const jatuhan = {
      gitu: actor('gitu', { at: [-1.3, 0.9, 0.1], start: MELAYANG, moves: [[BALIK, 'kaget', 15, 0.6], [E.balik + 0.05, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.sebelas + 1.2, 'surprised'], [BALIK, 'panic'], [E.balik + 0.35, 'confused']], sinks: [[E.balik - 0.18, 1.5, 22, 0.8], [E.balik + 0.5, 0, 7]], blinks: [S.sebelas + 0.5] }),
      tara: actor('tara', { at: [2.2, 0.2, -0.3], phase: 0.8, start: { ...MELAYANG, head: [0, 0, -0.05] }, moves: [[E.balik - 0.1, 'diam', 11, 0.7]], sinks: [[E.balik - 0.18, 1.0, 22, 0.8], [E.balik + 0.3, 0, 8]], exprs: [[0, 'happy'], [BALIK, 'surprised'], [E.balik + 0.3, 'confused']], blinks: [S.sebelas + 0.8] }),
    };
    const PEGANG = { hands: { left: [1.0, 3.9, 0.9], right: [0.5, 3.0, 1.1] }, poles: { left: [1, -0.4, 0], right: [-0.7, -0.8, 0] }, head: [0, 0.2, 0.1] };
    const outro = {
      gitu: actor('gitu', { at: [-3.0, 0.35, 0.35], start: PEGANG, moves: [[S.jemur + 0.9, { ...PEGANG, head: [-0.1, 0.1, -0.15] }, 12, 0.66], [S.tawa + 0.3, P.angkat, 12, 0.66]], exprs: [[0, 'happy'], [S.jemur + 0.5, 'surprised'], [S.jemur + 0.95, 'panic'], [S.tawa, 'laughing'], [S.hal - 0.05, 'happy'], [E.hal + 0.15, 'laughing']], blinks: [TO_END + 0.7, TO_END + 2.4] }),
      tara: actor('tara', { at: [1.6, 1.6, -0.25], phase: 0.8, looks: [[S.jemur - 0.3, [0, -0.25, 0]], [S.tawa, [0, 0, 0]]], blinks: every(TO_END + 0.8, 2.4, 7) }),
    };
    const SKY = new THREE.Color('#BDE7F0'), TEN = (t) => clamp((t - S.meter - 0.1) / 2.4), hide = () => { benda.forEach(({ g }) => { g.visible = false; }); ukur.visible = jem.visible = false; };
    const naik = (t) => 0.25 * Math.max(0, t - NOL) ** 1.6 * 0.42 * (1 - smooth(S.meter - 0.4, S.meter, t)) + (t > S.meter - 0.4 ? smooth(S.meter - 0.4, S.meter + 0.1, t) * TEN(t) ** 2 * 1.65 * M : 0);
    const RUANG = 2.1, mendarat = (t) => { const u = t - BALIK, T = E.balik - 0.18 - BALIK; return u < 0 ? RUANG : Math.max(0, RUANG * (1 - (u / T) ** 2)); };
    lapang.add(jam);
    return {
      cues: { TO_LAPANG, TO_LOMPAT, TO_AIR, TO_JATUH, TO_END, NOL, LONCAT, BALIK },
      scenes: [
        { from: 0, set: warung, bg: SKY, cast: intro, update: hide },
        { from: TO_LAPANG, set: lapang, bg: SKY, cast: terbang, update(t) { hide(); jam.visible = t > S.meter - 0.4; place(jam, show(S.meter - 0.35, TO_LOMPAT + 1, t)); jam.position.set(-3.85, 10.95, 0.6); jam.scale.multiplyScalar(0.58); jam.userData.draw({ n: Math.round(10 * TEN(t)) }); ukur.visible = t > S.meter - 0.4; ukur.position.set(-3.55, 0, 0.6); benda.forEach(({ g, x, z, r, i }) => { const u = Math.max(0, t - NOL - 0.1), y = naik(t - 0.05 * i) * (0.75 + 0.22 * i / 3) + 0.05 * u; g.visible = i !== 0 || t < S.meter - 0.4; g.position.set(x + 0.1 * u * (rand(i) - 0.5), r + y, z); g.rotation.set(0.16 * u * (rand(i, 4) - 0.3), 0.2 * u * (rand(i, 5) - 0.5), 0.22 * u * (rand(i, 6) - 0.5)); }); },
          after(t) { for (const [n, k] of [['gitu', 1], ['tara', 0.92]]) { const u = Math.max(0, t - NOL); models[n].position.y += naik(t) * k; models[n].rotation.z = 0.1 * k * Math.sin(u * 0.9) * smooth(0, 1.5, u) * (n === 'tara' ? -1 : 1); models[n].rotation.x = -0.05 * smooth(0, 2, u); } } },
        { from: TO_LOMPAT, set: kota, wipe: false, bg: SKY, cast: { gitu: kecil }, update(t) { hide(); const y = 0.1 + 6.6 * clamp((t - LONCAT) / 1.5); panah.visible = t > LONCAT + 0.1; panah.position.set(-3.7, 0, 1.6); panah.scale.set(1, y, 1); }, after(t) { models.gitu.position.y += 6.6 * clamp((t - LONCAT) / 1.5); } },
        { from: TO_AIR, set: studio, wipe: false, bg: SKY, cast: { gitu: jelas }, update(t) { hide(); const u = smooth(S.air + 0.4, S.air + 1.9, t), up = 9 * smooth(S.tahu - 0.2, S.tahu + 0.25, t), s = pop(TO_AIR + 0.05, t), b = Math.exp(-0.55 * Math.max(0, t - S.air - 1.2)); gl.position.set(-1.75 - 0.35 * u, 6.3 + up + 0.5 * u, 0); gl.rotation.z = 0.35 * u; gl.scale.setScalar(2.3 * s); gl.children.forEach((m, i) => { if (i === 1) m.visible = u < 0.03; }); air.visible = kilau.visible = u >= 0.03; const w = 0.2 * b * Math.sin(t * 7.5), x = mix(-1.75, 1.35, u), y = mix(7.35, 8.65, u) + up + 0.08 * Math.sin(t * 1.4); air.position.set(x, y, 0.4); const k = mix(0.8, 1.15, u), pj = 0.55 * (1 - u); air.scale.set(k * (1 + w - pj * 0.35), k * (1 - w + pj * 0.5), k * (1 + 0.5 * w)); kilau.position.set(x - 0.42 * k, y + 0.45 * k, 1.35); tetes.forEach((d, i) => { const v = smooth(S.air + 0.6 + 0.12 * i, S.air + 2.4, t), a = i * 1.05 + 0.3; d.visible = v > 0.05; d.position.set(x + (1.5 + 0.35 * rand(i, 7)) * v * Math.cos(a), y + (1.35 + 0.35 * rand(i, 8)) * v * Math.sin(a), 0.5); const q = 1 + 0.14 * Math.sin(t * 9 + i * 2) * b; d.scale.set(q, 2 - q, 1); }); } },
        { from: TO_JATUH, set: lapang, wipe: false, bg: SKY, cast: jatuhan, update(t) { hide(); jam.visible = true; jam.position.set(0.2, 11.6, -0.6); const n = t < S.sebelas + 1.25 ? 10 : 11; jam.scale.setScalar(0.8 * pop(TO_JATUH + 0.05, t) * (n > 10 ? 1 + 0.15 * Math.exp(-5 * (t - S.sebelas - 1.25)) : 1)); jam.userData.draw({ n }); benda.forEach(({ g, x, z, r, i }) => { const H = 3.6 + 1.2 * rand(i, 9), u = Math.max(0, t - BALIK), y = jatuh(H, u, 0.32, 24), k = 1 - smooth(0.2, 0.75, u); g.visible = true; g.position.set(x * 1.02, r + y + (u ? 0 : 0.12 * Math.sin(t * 1.3 + i)), z); g.rotation.set(0.5 * k * (rand(i, 4) - 0.3), 0.5 * (rand(i, 5) - 0.5), 0.9 * k * (rand(i, 6) - 0.5)); }); },
          after(t) { for (const [n, k] of [['gitu', 1], ['tara', 0.8]]) { const h = mendarat(t); models[n].position.y += h * k + (t < BALIK ? 0.1 * Math.sin(t * 1.4 + k) : 0); models[n].rotation.z = 0.12 * (n === 'tara' ? -1 : 1) * Math.sin(t * 1.1) * h / RUANG; } } },
        { from: TO_END, set: lapang, bg: SKY, cast: outro, update(t) { hide(); jam.visible = false; jem.visible = true; jem.position.set(0, 0, -0.2); const { L, R, tali, kain } = jem.userData, u = Math.max(0, t - S.jemur - 0.85), a = 0.3 * (1 - Math.exp(-5 * u) * Math.cos(9 * u)) * (u ? 1 : 0) + 0.025 * Math.sin(t * 2.4); L.rotation.z = a; jem.updateMatrixWorld(true); const p = jem.worldToLocal(L.localToWorld(V(0, 6.1, 0))), q = jem.worldToLocal(R.localToWorld(V(0, 6.1, 0))), d = q.clone().sub(p); tali.position.copy(p); tali.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); tali.scale.y = d.length(); kain.forEach((g, i) => { const v = 0.3 + i * 0.25, c = p.clone().lerp(q, v); g.position.copy(c); g.rotation.set(0.08 * Math.sin(t * 2 + i), 0, Math.atan2(d.y, d.x) + 0.05 * Math.sin(t * 1.7 + i)); }); },
          after(t) { if (t < S.tawa + 0.2) { const { L } = jem.userData; for (const [sd, y, x] of [['L', 4.3, 0.1], ['R', 3.4, -0.1]]) press('gitu', sd, L.localToWorld(V(x, y, 0.16)), { bentuk: 'cekung', telapak: [0, 0, -1], jari: [1, 0.25, 0] }); } } },
      ],
      shots: [['potong', 0], [0, -0.9, 6.4, 14], [S.bisa + 0.8, 0, 6.1, 15.6], [E.terus, 0, 5.9, 15], [S.kaget + 0.35, -1.6, 5.5, 8.8], [TO_LAPANG, -1.6, 5.6, 8.0],
        ['potong', TO_LAPANG], [TO_LAPANG, 0.2, 5.8, 17.4], [S.pelan, 0.2, 6.4, 17], [S.meter - 0.4, 0, 6.8, 17], [S.meter + 0.4, 0, 6.6, 18], [S.meter + 2.6, 0, 11.4, 20.5], [TO_LOMPAT, 0, 11.6, 20.5], ['potong', TO_LOMPAT], [TO_LOMPAT, -0.6, 4.6, 13], [LONCAT + 0.2, -0.4, 5.6, 16.4], [TO_AIR, -0.4, 6.0, 17.4],
        ['potong', TO_AIR], [TO_AIR, 0, 6.5, 18.6], [S.tahu - 0.15, 0, 6.5, 17.6], [S.tahu + 0.25, 0, 4.0, 8.4], [TO_JATUH, 0, 4.0, 8.0], ['potong', TO_JATUH], [TO_JATUH, 0.2, 7.4, 19.4], [BALIK, 0.2, 7.3, 19.2], [E.balik, 0.2, 7.1, 19], [TO_END, 0.2, 7.0, 18.8],
        ['potong', TO_END], [TO_END, -0.6, 5.9, 16.4], [E.tiang, -0.7, 5.8, 15.6], [S.tawa, -0.4, 5.9, 16.4], [S.hal + 0.1, 0, 7.6, 19.5], [DURATION, 0, 7.7, 19.9]],
      overlay(t) {
        stamp('LEPAS!', W / 2, 1610, 150, show(NOL + 0.3, S.pelan, t), ORANGE); stamp('± 1,5 METER', W / 2, 1610, 130, show(S.meter + 2.3, TO_LOMPAT, t), ORANGE); stamp('> 20 METER', W / 2, 1610, 140, show(LONCAT + 1.1, TO_AIR, t), RED); stamp('DETIK KE-11', W / 2, 1610, 125, show(S.sebelas + 1.3, S.balik, t), RED); stamp('BRUUUK!', W / 2, 1600, 180, show(E.balik - 0.18, E.balik + 0.8, t), RED, -0.08); stamp('KREK...', 330, 1250, 110, show(S.jemur + 0.95, S.tawa, t), '#8F5A2E', -0.1);
        if (t >= TO_LAPANG && t < TO_END) note([t < TO_LOMPAT ? 'Dihitung dari putaran Bumi di sekitar khatulistiwa' : t < TO_AIR ? 'Dihitung dari kecepatan lompat sekitar 2,5 m/detik' : 'Cuma pengandaian, bukan ramalan'], W / 2, t > S.meter - 0.3 && t < TO_LOMPAT ? 1865 : 1765, t > S.tahu - 0.1 && t < S.sebelas - 0.3 ? 0 : 1);
      },
    };
  },
});
